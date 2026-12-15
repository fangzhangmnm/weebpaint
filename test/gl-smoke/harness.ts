// GL smoke harness（真浏览器 WebGL2，Playwright 驱动）。四段：
//   A) Stage 1 GL 基础：BrowserGl2Port 起 / shader 编 / FBO 完整 / GLTileBackend 真 GPU 上传读回。
//   B) blend/clip parity：同引擎 2D-vs-GL 自 diff，12 blend + clip vs Canvas2D 原生（W3C 同规范）。
//   C) 多 tile：512²(2×2) + 空 tile 稀疏 vs Canvas2D 整图。
//   D) 组：隔离/pass-through/嵌套/组内 clip vs **真 layer-composite.ts compositeLayers**（产品 2D 合成器=golden）。
// Chromium≠iPad GPU，故不当像素美学真相；blend 公式确定性 → 自 diff 对 iPad 也有效。
// 结果 → window.__SMOKE__ = { ok, checks:[{name,ok,detail}], error, newGoldens }。

import { BrowserGl2Port, BrowserTileArena } from "../../src/shell/browser-gl2-port.ts";
import { SoftGl2Port } from "../../src/backend/soft-gl2-port.ts";
import { GpuTilePool, IndexTexture, GPU_TILE_BYTES } from "../../src/backend/gl/gpu-tile-pool.ts";
import type { PooledFBO, Gl2Texture, Gl2Port } from "../../src/common/gl2-port.ts";
import { TILE_SIZE, tilesAcross } from "../../src/common/tile-geometry.ts";
import { GLCompositor } from "../../src/backend/gl/gl-compositor.ts";
import { BLEND_MODES } from "../../src/backend/gl/blend-glsl.ts";
import { docTreeToComp, compositeTree } from "./reference-gl-compositor.ts";
import { GlRoom } from "../../src/backend/gl/gl-room.ts";
import { RenderTree } from "../../src/backend/gl/render-tree.ts";
import { RasterService } from "../../src/backend/gl/raster-service.ts";
import { LayerPixels } from "../../src/backend/tiles/tile-layer.ts";
import { DirtyCells } from "../../src/common/dirty-rects.ts";
import { GLBoard } from "../../src/shell/gl-board.ts";
import { materialize, editRegion, replaceFromCanvas } from "./canvas2d-facade.ts";
import { GLStampRasterizer } from "../../src/backend/gl/gl-stamp.ts";
import type { Stamp } from "../../src/backend/gl/gl-stamp.ts";
import { compositeLayers } from "./reference-2d.ts";
import { BrushEngine } from "../../src/backend/brush.ts";
import { resolveBrush } from "../../src/resolved-brush.ts";
import { PaintingWorkpiece } from "../../src/backend/workpiece/painting-workpiece.ts";
import { PaintingView } from "../../src/backend/workpiece/painting-view.ts";
import { History } from "../../src/backend/workpiece/history.ts";
import { LayersFace } from "../../src/backend/layers-face.ts";
import { setDocCompositorBytes } from "../../src/backend/doc-render.ts";
import { quadWarp } from "../../src/floating-transform.ts";
import { prefilterToSplinePlane, sampleSplinePremult } from "../../src/backend/algorithms/bspline.ts";
import type { SplinePlane } from "../../src/backend/algorithms/bspline.ts";
import { rotspriteUpscale } from "../../src/backend/algorithms/rotsprite.ts";
import type { U8Plane } from "../../src/backend/algorithms/rotsprite.ts";
import { WpReferenceWindow } from "@internal/reference-window";
// 2026-09-18 区域程序（手指 / wash）三方 golden 的第三方：真 GL vs SoftGl（第一方 = 旧 CPU 引擎 fixture，在 node 的 smudge-golden.test）。
import { SmudgeEngine } from "../../src/plugins/smudge-engine.ts";
import { SharpenBlurFilter } from "../../src/plugins/sharpen-blur.ts";
import { gpuLayer } from "../region-target.mjs";
import { CASES, DOC_W, DOC_H, buildImage, runCase, compareBytes } from "../smudge-golden-cases.mjs";
import { warmAllRegionPrograms, REGION_PROGRAM_IDS } from "../../src/backend/gl/region-programs.ts";
import { LiquifyEngine } from "../../src/plugins/liquify-engine.ts";
import { CASES as LQ_CASES, DOC_W as LQ_W, DOC_H as LQ_H, layerFill as lqLayerFill, leafSpecs as lqLeafSpecs, runCase as runLqCase, makeSelection as lqSelection } from "../liquify-golden-cases.mjs";

// ---- CPU warp 参照（golden 基准）：v355 从 src/floating-transform 归档进 harness（运行时单一 GPU SSoT；
//   这份 CPU 逐像素逆单应性 + 采样器只在测试里当 GPU warp 的对照基准，不在产品路径）。verbatim 复刻原实现，
//   唯一后续修正：bilinear/bicubic 喂 center 约定坐标（sx-0.5，v0.6.33 与 shader 同步修半 texel 相位）。----
type CpuMesh = { x: number; y: number }[][];
function cpuNearest(sdat: Uint8ClampedArray, w: number, h: number, sx: number, sy: number, ddat: Uint8ClampedArray, di: number) {
  const ix = Math.floor(sx), iy = Math.floor(sy);
  if (ix < 0 || ix >= w || iy < 0 || iy >= h) return;
  const p = (iy * w + ix) * 4;
  ddat[di] = sdat[p]; ddat[di + 1] = sdat[p + 1]; ddat[di + 2] = sdat[p + 2]; ddat[di + 3] = sdat[p + 3];
}
function cpuBicubic(sdat: Uint8ClampedArray, w: number, h: number, sx: number, sy: number, ddat: Uint8ClampedArray, di: number) {
  const ix = Math.floor(sx), iy = Math.floor(sy);
  const k = (t: number) => { const a = -0.5; const at = Math.abs(t); if (at < 1) return (a + 2) * at * at * at - (a + 3) * at * at + 1; if (at < 2) return a * at * at * at - 5 * a * at * at + 8 * a * at - 4 * a; return 0; };
  const kx = [k((ix - 1) - sx), k(ix - sx), k((ix + 1) - sx), k((ix + 2) - sx)];
  const ky = [k((iy - 1) - sy), k(iy - sy), k((iy + 1) - sy), k((iy + 2) - sy)];
  let r = 0, g = 0, b = 0, a = 0;
  for (let j = 0; j < 4; j++) { const yy = iy - 1 + j; if (yy < 0 || yy >= h) continue;
    for (let i = 0; i < 4; i++) { const xx = ix - 1 + i; if (xx < 0 || xx >= w) continue;
      const p = (yy * w + xx) * 4, ww = kx[i] * ky[j], av = sdat[p + 3];
      r += sdat[p] * av * ww; g += sdat[p + 1] * av * ww; b += sdat[p + 2] * av * ww; a += av * ww; } }
  // 反振铃限幅（v0.6.43，与 shader 逐位同步）：α clamp 进中央 2×2 [min,max]，premult RGB 等比缩。
  const nA = (xx: number, yy: number) => (xx < 0 || xx >= w || yy < 0 || yy >= h) ? 0 : sdat[(yy * w + xx) * 4 + 3];
  const n00 = nA(ix, iy), n10 = nA(ix + 1, iy), n01 = nA(ix, iy + 1), n11 = nA(ix + 1, iy + 1);
  const acl = Math.max(Math.min(n00, n10, n01, n11), Math.min(Math.max(n00, n10, n01, n11), a));
  if (acl !== a && a > 1e-4) { const sc = acl / a; r *= sc; g *= sc; b *= sc; a = acl; }
  ddat[di + 3] = Math.max(0, Math.min(255, a));
  if (a < 1e-4) { ddat[di] = ddat[di + 1] = ddat[di + 2] = 0; return; }
  ddat[di] = Math.max(0, Math.min(255, r / a)); ddat[di + 1] = Math.max(0, Math.min(255, g / a)); ddat[di + 2] = Math.max(0, Math.min(255, b / a));
}
function cpuBilinear(sdat: Uint8ClampedArray, w: number, h: number, sx: number, sy: number, ddat: Uint8ClampedArray, di: number) {
  const ix = Math.floor(sx), iy = Math.floor(sy), fx = sx - ix, fy = sy - iy;
  if (ix < -1 || ix >= w || iy < -1 || iy >= h) return;
  const x0 = ix < 0 ? 0 : (ix >= w ? w - 1 : ix), x1 = (ix + 1) < 0 ? 0 : ((ix + 1) >= w ? w - 1 : (ix + 1));
  const y0 = iy < 0 ? 0 : (iy >= h ? h - 1 : iy), y1 = (iy + 1) < 0 ? 0 : ((iy + 1) >= h ? h - 1 : (iy + 1));
  const p00 = (y0 * w + x0) * 4, p10 = (y0 * w + x1) * 4, p01 = (y1 * w + x0) * 4, p11 = (y1 * w + x1) * 4;
  const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
  const a00 = sdat[p00 + 3], a10 = sdat[p10 + 3], a01 = sdat[p01 + 3], a11 = sdat[p11 + 3];
  const a = a00 * w00 + a10 * w10 + a01 * w01 + a11 * w11;
  ddat[di + 3] = a;
  if (a < 1e-4) { ddat[di] = ddat[di + 1] = ddat[di + 2] = 0; return; }
  for (let c = 0; c < 3; c++) ddat[di + c] = (sdat[p00 + c] * a00 * w00 + sdat[p10 + c] * a10 * w10 + sdat[p01 + c] * a01 * w01 + sdat[p11 + c] * a11 * w11) / a;
}
function renderQuadPerPixel(srcImageData: ImageData, srcW: number, srcH: number, mesh: CpuMesh, sampleMode: string, plane?: SplinePlane): { canvas: HTMLCanvasElement; dstX: number; dstY: number } | null {
  const q = quadWarp(mesh as never);
  if (!q) return null;
  const { hinv: Hinv, minX, minY, maxX, maxY } = q;
  const dstW = maxX - minX, dstH = maxY - minY;
  const out = new ImageData(dstW, dstH), odata = out.data, sdata = srcImageData.data;
  for (let dy = 0; dy < dstH; dy++) for (let dx = 0; dx < dstW; dx++) {
    const docX = minX + dx + 0.5, docY = minY + dy + 0.5;
    const w = Hinv[6] * docX + Hinv[7] * docY + Hinv[8];
    if (Math.abs(w) < 1e-9) continue;
    const u = (Hinv[0] * docX + Hinv[1] * docY + Hinv[2]) / w, v = (Hinv[3] * docX + Hinv[4] * docY + Hinv[5]) / w;
    if (u < 0 || u > 1 || v < 0 || v > 1) continue;
    // edge 约定坐标（texel i 占 [i,i+1)）：nearest 的 floor 天然吻合；bilinear/bicubic 内核是
    // center 约定 → -0.5（与 gl-compositor warpSample 同步修的半 texel 相位；identity 时逐 texel 精确）。
    const sx = u * srcW, sy = v * srcH, di = (dy * dstW + dx) * 4;
    if (sampleMode === "nearest") cpuNearest(sdata, srcW, srcH, sx, sy, odata, di);
    else if (sampleMode === "bicubic") cpuBicubic(sdata, srcW, srcH, sx - 0.5, sy - 0.5, odata, di);
    else if (sampleMode === "spline") sampleSplinePremult(plane!, sx - 0.5, sy - 0.5, odata, di);
    else cpuBilinear(sdata, srcW, srcH, sx - 0.5, sy - 0.5, odata, di);
  }
  const canvas = document.createElement("canvas"); canvas.width = dstW; canvas.height = dstH;
  canvas.getContext("2d")!.putImageData(out, 0, 0);
  return { canvas, dstX: minX, dstY: minY };
}


// S7 起上传统一走池批量口；harness 本地复刻旧 uploadLayerToTiles 形（LayerPixels → 池 tiles + index）。
function uploadLayerToTiles(glctx: BrowserGl2Port, pool: GpuTilePool, layer: { pixels: LayerPixels }, docW: number, docH: number): { index: IndexTexture; tileCount: number } {
  const across = tilesAcross(docW);
  const keys: number[] = []; const items: { bytes: Uint8Array }[] = [];
  layer.pixels.forEachTile((tx, ty, data) => {
    keys.push(ty * across + tx);
    items.push({ bytes: new Uint8Array(data.buffer, data.byteOffset, data.byteLength) });
  });
  const ids = pool.uploadBatch(items);
  const byKey = new Map<number, number>();
  keys.forEach((k, i) => byKey.set(k, ids[i]));
  const index = new IndexTexture(glctx, docW, docH);
  index.rebuild(byKey, pool);
  return { index, tileCount: keys.length };
}

// 单 slice 读回（生产路径无 per-slice readback——batch 大 FBO 归 bridge；这里只为 smoke 验上传真到了 GPU）。
function readSliceRaw(glctx: BrowserGl2Port, backend: BrowserTileArena, slice: number): Uint8Array {
  const gl = glctx.gl;
  const fbo = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, backend.texture, 0, slice);
  const out = new Uint8Array(GPU_TILE_BYTES);
  gl.readPixels(0, 0, TILE_SIZE, TILE_SIZE, gl.RGBA, gl.UNSIGNED_BYTE, out);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.deleteFramebuffer(fbo);
  return out;
}


// ---- golden 快照（S7c）：16×16 平均池化缩略（RGBA u8）。抗驱动 LSB 抖动（cell 均值 tol=6），
//   抓的是「预乘→straight 这类整体视觉移位」级别的回归。基线存 test/gl-smoke/goldens.json
//   （run.mjs 注入 window.__GOLDENS__；缺基线首跑自动落盘）。----
declare global { interface Window { __GOLDENS__?: Record<string, number[]>; __SMOKE__?: unknown } }
const _newGoldens: Record<string, number[]> = {};
function downsample16(px: Uint8Array, n: number): number[] {
  const out = new Array(16 * 16 * 4).fill(0);
  const cell = n / 16;
  for (let cy = 0; cy < 16; cy++) for (let cx = 0; cx < 16; cx++) {
    let r = 0, g = 0, b = 0, a = 0, cnt = 0;
    for (let y = Math.floor(cy * cell); y < Math.floor((cy + 1) * cell); y++)
      for (let x = Math.floor(cx * cell); x < Math.floor((cx + 1) * cell); x++) {
        const i = (y * n + x) * 4;
        r += px[i]; g += px[i + 1]; b += px[i + 2]; a += px[i + 3]; cnt++;
      }
    const o = (cy * 16 + cx) * 4;
    out[o] = Math.round(r / cnt); out[o + 1] = Math.round(g / cnt); out[o + 2] = Math.round(b / cnt); out[o + 3] = Math.round(a / cnt);
  }
  return out;
}
function checkGolden(add: Add, name: string, px: Uint8Array, n: number): void {
  const got = downsample16(px, n);
  const ref = window.__GOLDENS__?.[name];
  if (!ref) { _newGoldens[name] = got; add(`golden:${name}（基线首录）`, true, "recorded"); return; }
  let md = 0, at = -1;
  for (let i = 0; i < got.length; i++) { const d = Math.abs(got[i] - ref[i]); if (d > md) { md = d; at = i; } }
  add(`golden:${name}`, md <= 6, `maxΔ=${md}${md > 6 ? ` @cell${Math.floor(at / 4)}` : ""}`);
}

interface Check { name: string; ok: boolean; detail: string; }
type Add = (name: string, ok: boolean, detail?: string) => void;
type Leaf = { kind: "leaf"; srcIndex: IndexTexture; opacity: number; mode: string; clip: boolean; visible: boolean; hasContent: boolean };

// ---- 像素工具 ----
function makeImg(n: number, fn: (x: number, y: number) => [number, number, number, number]): Uint8Array {
  const a = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const [r, g, b, al] = fn(x, y); const i = (y * n + x) * 4;
    a[i] = r; a[i + 1] = g; a[i + 2] = b; a[i + 3] = al;
  }
  return a;
}
function subTile(img: Uint8Array, imgN: number, tx: number, ty: number): Uint8Array {
  const t = new Uint8Array(GPU_TILE_BYTES);
  for (let y = 0; y < TILE_SIZE; y++) for (let x = 0; x < TILE_SIZE; x++) {
    const sx = tx * TILE_SIZE + x, sy = ty * TILE_SIZE + y;
    if (sx < imgN && sy < imgN) {
      const si = (sy * imgN + sx) * 4, di = (y * TILE_SIZE + x) * 4;
      t[di] = img[si]; t[di + 1] = img[si + 1]; t[di + 2] = img[si + 2]; t[di + 3] = img[si + 3];
    }
  }
  return t;
}
function imgToCanvas(img: Uint8Array, n: number): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = n; c.height = n;
  c.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(img), n, n), 0, 0);
  return c;
}
function canvas2dRef(n: number, bd: Uint8Array, src: Uint8Array, mode: string, opacity: number): Uint8ClampedArray {
  const c = document.createElement("canvas"); c.width = n; c.height = n;
  const ctx = c.getContext("2d")!;
  ctx.clearRect(0, 0, n, n);
  ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 1;
  ctx.drawImage(imgToCanvas(bd, n), 0, 0);
  ctx.globalCompositeOperation = mode as GlobalCompositeOperation; ctx.globalAlpha = opacity;
  ctx.drawImage(imgToCanvas(src, n), 0, 0);
  return ctx.getImageData(0, 0, n, n).data;
}
function canvas2dClipRef(n: number, base: Uint8Array, clip: Uint8Array, mode: string, opacity: number): Uint8ClampedArray {
  const c = document.createElement("canvas"); c.width = n; c.height = n;
  const ctx = c.getContext("2d")!;
  ctx.drawImage(imgToCanvas(base, n), 0, 0);
  const t = document.createElement("canvas"); t.width = n; t.height = n;
  const tctx = t.getContext("2d")!;
  tctx.drawImage(imgToCanvas(clip, n), 0, 0);
  tctx.globalCompositeOperation = "destination-in";
  tctx.drawImage(imgToCanvas(base, n), 0, 0);
  ctx.globalCompositeOperation = mode as GlobalCompositeOperation; ctx.globalAlpha = opacity;
  ctx.drawImage(t, 0, 0);
  return ctx.getImageData(0, 0, n, n).data;
}
function maxPremulDiff(ref: Uint8ClampedArray, glpx: Uint8Array, n: number): { md: number; at: string } {
  let md = 0, ai = 0;
  for (let i = 0; i < n * n * 4; i += 4) {
    const ga = glpx[i + 3], ra = ref[i + 3];
    let d = Math.abs(ga - ra);
    for (let c = 0; c < 3; c++) d = Math.max(d, Math.abs(glpx[i + c] * ga / 255 - ref[i + c] * ra / 255));
    if (d > md) { md = d; ai = i; }
  }
  const px = (ai / 4) % n, py = Math.floor((ai / 4) / n);
  return { md: Math.round(md), at: `@(${px},${py}) ref=[${ref[ai]},${ref[ai + 1]},${ref[ai + 2]},${ref[ai + 3]}] gl=[${glpx[ai]},${glpx[ai + 1]},${glpx[ai + 2]},${glpx[ai + 3]}]` };
}
function idx1(glctx: Gl2Port, slice: number): IndexTexture {
  const t = new IndexTexture(glctx, TILE_SIZE, TILE_SIZE); t.setSlice(0, 0, slice); return t;
}
// doc 尺寸直值 RGBA8 2D 纹理（live overlay 用；C8 走 Port 纹理动词）。
function makeTex2D(glctx: BrowserGl2Port, img: Uint8Array, n: number): Gl2Texture {
  const tex = glctx.createTexture();
  glctx.uploadTexture(tex, "rgba8", n, n, img);
  return tex;
}
function L(srcIndex: IndexTexture, opacity: number, mode: string, clip = false): Leaf {
  return { kind: "leaf", srcIndex, opacity, mode, clip, visible: true, hasContent: true };
}
function readComposite(glctx: Gl2Port, comp: GLCompositor, accum: PooledFBO, n: number): Uint8Array {
  const out = glctx.borrowFBO(n, n, "u8");
  comp.presentTo(accum, out, n, n);   // 累积器已直值（S7）→ 纯拷贝
  const px = glctx.readPixels(out, 0, 0, n, n);
  glctx.returnFBO(out);
  return px;
}

// ---- B) blend parity ----
function tolFor(mode: string): number { return (mode === "color-dodge" || mode === "color-burn") ? 12 : 4; }
function blendParity(glctx: BrowserGl2Port, backend: BrowserTileArena, add: Add, prec: "f16" | "f32" | "u8"): void {
  const n = TILE_SIZE; const comp = new GLCompositor(glctx, prec);
  const bd = makeImg(n, (x, y) => [8 + (x % 240), 8 + (y % 240), 8 + ((x + y) % 240), 160 + ((x * 7) % 80)]);
  const src = makeImg(n, (x, y) => [247 - (y % 240), 8 + (x % 240), 8 + ((x * y) % 240), 48 + ((y * 5) % 192)]);
  backend.uploadSlice(0, bd); backend.uploadSlice(1, src);
  const i0 = idx1(glctx, 0), i1 = idx1(glctx, 1); const opacity = 0.8;
  for (const mode of BLEND_MODES) {
    const ref = canvas2dRef(n, bd, src, mode, opacity);
    const accum = compositeTree(comp, backend, [L(i0, 1, "source-over"), L(i1, opacity, mode)], n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const { md, at } = maxPremulDiff(ref, glpx, n); const tol = tolFor(mode);
    add(`blend:${mode} [${prec}] vs Canvas2D`, md <= tol, `maxΔ=${md} ${md > tol ? at : ""}`);
  }
  i0.dispose(); i1.dispose();
}
function opaqueProbe(glctx: BrowserGl2Port, add: Add): void {
  const n = TILE_SIZE; const backend = glctx.createTileArena(TILE_SIZE, 4) as BrowserTileArena; const comp = new GLCompositor(glctx, "f32");
  const bd = makeImg(n, (x) => [x, x, x, 255]); const src = makeImg(n, (_x, y) => [y, y, y, 255]);
  backend.uploadSlice(0, bd); backend.uploadSlice(1, src);
  const i0 = idx1(glctx, 0), i1 = idx1(glctx, 1);
  for (const mode of ["color-dodge", "color-burn"] as const) {
    const ref = canvas2dRef(n, bd, src, mode, 1);
    const accum = compositeTree(comp, backend, [L(i0, 1, "source-over"), L(i1, 1, mode)], n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const { md, at } = maxPremulDiff(ref, glpx, n);
    add(`probe:${mode} opaque B()`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  i0.dispose(); i1.dispose();
}
function clipParity(glctx: BrowserGl2Port, add: Add): void {
  const n = TILE_SIZE; const backend = glctx.createTileArena(TILE_SIZE, 4) as BrowserTileArena; const comp = new GLCompositor(glctx, "f32");
  const base = makeImg(n, (x, y) => [200, 40 + (x % 200), 40 + (y % 200), (x + y < n) ? 255 : ((x + y) % 256)]);
  const clip = makeImg(n, (x, y) => [40 + (y % 200), 8 + (x % 240), 200, 255]);
  backend.uploadSlice(0, base); backend.uploadSlice(1, clip);
  const i0 = idx1(glctx, 0), i1 = idx1(glctx, 1);
  for (const mode of ["source-over", "multiply"] as const) {
    const opacity = 0.9;
    const ref = canvas2dClipRef(n, base, clip, mode, opacity);
    // clip 基底由 composite 内部 resolveClipBases 自动定位（base=底层叶）
    const accum = compositeTree(comp, backend, [L(i0, 1, "source-over"), L(i1, opacity, mode, true)], n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const { md, at } = maxPremulDiff(ref, glpx, n);
    add(`clip:${mode} vs Canvas2D`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  i0.dispose(); i1.dispose();
}

// ---- C) 多 tile ----
function multiTileParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 512; const backend = glctx.createTileArena(TILE_SIZE, 8) as BrowserTileArena; const comp = new GLCompositor(glctx, "f32");
  const bd = makeImg(N, (x, y) => [8 + (x % 240), 8 + (y % 240), 8 + ((x + y) % 240), 255]);
  const top = makeImg(N, (x, y) => ((x < 256 && y < 256) || (x >= 256 && y >= 256)) ? [240 - (x % 240), 8 + (y % 240), 100, 200] : [0, 0, 0, 0]);
  const bdIdx = new IndexTexture(glctx, N, N); let s = 0;
  for (let ty = 0; ty < 2; ty++) for (let tx = 0; tx < 2; tx++) { backend.uploadSlice(s, subTile(bd, N, tx, ty)); bdIdx.setSlice(tx, ty, s); s++; }
  const topIdx = new IndexTexture(glctx, N, N);
  backend.uploadSlice(4, subTile(top, N, 0, 0)); topIdx.setSlice(0, 0, 4);
  backend.uploadSlice(5, subTile(top, N, 1, 1)); topIdx.setSlice(1, 1, 5);
  const accum = compositeTree(comp, backend, [L(bdIdx, 1, "source-over"), L(topIdx, 1, "source-over")], N, N);
  const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
  const ref = canvas2dRef(N, bd, top, "source-over", 1);
  const { md, at } = maxPremulDiff(ref, glpx, N);
  add("multitile:2x2 + empty-tile sparsity vs Canvas2D", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  bdIdx.dispose(); topIdx.dispose();
}

// ---- D) 组：vs 真 layer-composite.ts compositeLayers（golden）----
// spec → (GL CompNode 树, 2D fake-node 树)。每 leaf 单 tile（256²）。
interface LeafSpec { t: "leaf"; img: Uint8Array; opacity?: number; mode?: string; clip?: boolean; visible?: boolean }
interface GroupSpec { t: "group"; children: Spec[]; opacity?: number; mode?: string; clip?: boolean; visible?: boolean }
type Spec = LeafSpec | GroupSpec;

function groupParity(glctx: BrowserGl2Port, add: Add): void {
  const n = TILE_SIZE;
  const A = makeImg(n, (x, y) => [200, 60 + (x % 180), 60 + (y % 180), 255]);
  const B = makeImg(n, (x, y) => [40 + (x % 200), 200, 80 + (y % 160), 220]);
  const C = makeImg(n, (x, y) => [80, 40 + (y % 200), 220, (x + y < n) ? 255 : 60]);
  const D = makeImg(n, (x, y) => [220, 220, 40 + ((x * y) % 200), 160]);

  const scenes: { name: string; spec: Spec[] }[] = [
    { name: "隔离组 multiply", spec: [{ t: "leaf", img: A }, { t: "group", mode: "multiply", children: [{ t: "leaf", img: B }, { t: "leaf", img: C }] }] },
    { name: "组 opacity0.6", spec: [{ t: "leaf", img: A }, { t: "group", mode: "source-over", opacity: 0.6, children: [{ t: "leaf", img: B }] }] },
    { name: "组内 clip", spec: [{ t: "leaf", img: A }, { t: "group", mode: "source-over", children: [{ t: "leaf", img: B }, { t: "leaf", img: C, clip: true }] }] },
    { name: "pass-through+multiply 子", spec: [{ t: "leaf", img: A }, { t: "group", mode: "pass-through", children: [{ t: "leaf", img: B, mode: "multiply" }] }] },
    { name: "嵌套组", spec: [{ t: "leaf", img: A }, { t: "group", mode: "source-over", opacity: 0.8, children: [{ t: "leaf", img: B }, { t: "group", mode: "multiply", children: [{ t: "leaf", img: C }, { t: "leaf", img: D }] }] }] },
  ];

  for (const { name, spec } of scenes) {
    const backend = glctx.createTileArena(TILE_SIZE, 16) as BrowserTileArena; const comp = new GLCompositor(glctx, "f32");
    const indices: IndexTexture[] = [];
    let slice = 0;
    const build = (s: Spec): { gl: unknown; twoD: unknown } => {
      if (s.t === "leaf") {
        const sl = slice++; backend.uploadSlice(sl, s.img);
        const idx = idx1(glctx, sl); indices.push(idx);
        return {
          gl: { kind: "leaf", srcIndex: idx, opacity: s.opacity ?? 1, mode: s.mode ?? "source-over", clip: !!s.clip, visible: s.visible ?? true, hasContent: true },
          twoD: { isGroup: false, visible: s.visible ?? true, clippingMask: !!s.clip, opacity: s.opacity ?? 1, mode: s.mode ?? "source-over", bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, canvas: imgToCanvas(s.img, n) },
        };
      }
      const kids = s.children.map(build);
      return {
        gl: { kind: "group", children: kids.map((k) => k.gl), opacity: s.opacity ?? 1, mode: s.mode ?? "pass-through", clip: !!s.clip, visible: s.visible ?? true },
        twoD: { isGroup: true, visible: s.visible ?? true, clippingMask: !!s.clip, opacity: s.opacity ?? 1, mode: s.mode ?? "pass-through", children: kids.map((k) => k.twoD) },
      };
    };
    const built = spec.map(build);
    // golden：真 compositeLayers 渲到 256² canvas（透明底，identity 变换=doc 坐标）
    const gc = document.createElement("canvas"); gc.width = n; gc.height = n;
    const gctx = gc.getContext("2d")!; gctx.clearRect(0, 0, n, n);
    compositeLayers(gctx as unknown as CanvasRenderingContext2D, built.map((b) => b.twoD) as never, {});
    const ref = gctx.getImageData(0, 0, n, n).data;
    // GL
    const accum = compositeTree(comp, backend, built.map((b) => b.gl) as never, n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const { md, at } = maxPremulDiff(ref, glpx, n);
    add(`group:${name} vs compositeLayers`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
    indices.forEach((i) => i.dispose());
  }
}

// ---- live overlay 注入 vs compositeLayers overlayFor（normal + erase）----
function overlayParity(glctx: BrowserGl2Port, add: Add): void {
  const n = TILE_SIZE; const backend = glctx.createTileArena(TILE_SIZE, 4) as BrowserTileArena; const comp = new GLCompositor(glctx, "f32");
  const bg = makeImg(n, (x, y) => [60, 120 + (x % 120), 60 + (y % 180), 255]);          // 底
  const layer = makeImg(n, (x, y) => [200, 60 + (x % 180), 80, 180 + ((x + y) % 76)]);   // 活动叶
  const ov = makeImg(n, (x, y) => ((x + y) % 64 < 40) ? [40 + (x % 200), 220, 60, 160 + (y % 80)] : [0, 0, 0, 0]);  // 描边（带空隙）
  backend.uploadSlice(0, bg); backend.uploadSlice(1, layer);
  const i0 = idx1(glctx, 0), i1 = idx1(glctx, 1);
  const ovTex = makeTex2D(glctx, ov, n);
  // normal(source-over) + erase + blendMode(multiply) —— 后者验 blendMode-overlay 接缝。
  for (const cse of [{ erase: false, bm: "source-over" }, { erase: true, bm: "source-over" }, { erase: false, bm: "multiply" }]) {
    const { erase, bm } = cse;
    const opacity = 0.85;
    // golden：compositeLayers，活动叶带 overlayFor（blendMode 透传）
    const A2D = { isGroup: false, visible: true, clippingMask: false, opacity: 1, mode: "source-over", bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, canvas: imgToCanvas(bg, n) };
    const L2D = { isGroup: false, visible: true, clippingMask: false, opacity: 1, mode: "source-over", bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, canvas: imgToCanvas(layer, n) };
    const ovCanvas = imgToCanvas(ov, n);
    const gc = document.createElement("canvas"); gc.width = n; gc.height = n;
    const gctx = gc.getContext("2d")!; gctx.clearRect(0, 0, n, n);
    compositeLayers(gctx as unknown as CanvasRenderingContext2D, [A2D, L2D] as never, {
      overlayFor: (node: unknown) => node === L2D ? { canvas: ovCanvas, bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, opacity, mode: erase ? "erase" : undefined, blendMode: bm } : null,
    } as never);
    const ref = gctx.getImageData(0, 0, n, n).data;
    // GL：活动叶带 overlay（blendMode）
    const active = { ...L(i1, 1, "source-over"), overlay: { tex: ovTex, opacity, erase, blendMode: bm, ox: 0, oy: 0, ow: n, oh: n } };
    glctx.gl.getError();  // 清掉之前残留
    const accum = compositeTree(comp, backend, [L(i0, 1, "source-over"), active] as never, n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const err = glctx.gl.getError();
    const { md, at } = maxPremulDiff(ref, glpx, n);
    add(`overlay:${erase ? "erase" : bm} vs compositeLayers`, md <= 4 && err === 0, `maxΔ=${md} err=0x${err.toString(16)} ${md > 4 ? at : ""}`);
  }
  // lockAlpha = 真 source-atop（v0.9.12 语义拍板「改色不动 alpha」，对齐 CPU 像素笔）：
  //   golden 断言**意图**（α 逐字节不动、RGB 按 ovA 插值、α=0 不动），JS float 独立构造后把
  //   overlay 折进层再 compositeLayers——不再复刻 shader 的 dst-in 配方（旧 golden 同义反复，
  //   测不出 α(2−α) 变硬）。
  {
    const opacity = 0.85;
    const A2D = { isGroup: false, visible: true, clippingMask: false, opacity: 1, mode: "source-over", bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, canvas: imgToCanvas(bg, n) };
    const merged = new Uint8Array(layer);
    for (let p = 0; p < n * n; p++) {
      const i = p * 4;
      if (layer[i + 3] === 0) continue;   // α=0 处不动（GL 侧 RGB 规范化 0，premul 对比免疫）
      const ovA = (ov[i + 3] / 255) * opacity;
      for (let k = 0; k < 3; k++) merged[i + k] = Math.round(layer[i + k] + (ov[i + k] - layer[i + k]) * ovA);
      // merged[i+3] = layer[i+3] 原样——α 不动就是语义本体
    }
    const L2Dm = { isGroup: false, visible: true, clippingMask: false, opacity: 1, mode: "source-over", bboxX: 0, bboxY: 0, bboxW: n, bboxH: n, canvas: imgToCanvas(merged, n) };
    const gc = document.createElement("canvas"); gc.width = n; gc.height = n; const gctx = gc.getContext("2d")!; gctx.clearRect(0, 0, n, n);
    compositeLayers(gctx as unknown as CanvasRenderingContext2D, [A2D, L2Dm] as never, {});
    const ref = gctx.getImageData(0, 0, n, n).data;
    const active = { ...L(i1, 1, "source-over"), overlay: { tex: ovTex, opacity, erase: false, blendMode: "source-over", lockAlpha: true, selMask: null, ox: 0, oy: 0, ow: n, oh: n } };
    glctx.gl.getError();
    const accum = compositeTree(comp, backend, [L(i0, 1, "source-over"), active] as never, n, n);
    const glpx = readComposite(glctx, comp, accum, n); glctx.returnFBO(accum);
    const err = glctx.gl.getError();
    const { md, at } = maxPremulDiff(ref, glpx, n);
    add("overlay:lockAlpha 真 atop（α 不动）vs JS float golden", md <= 4 && err === 0, `maxΔ=${md} err=0x${err.toString(16)} ${md > 4 ? at : ""}`);
  }
  i0.dispose(); i1.dispose(); glctx.deleteTexture(ovTex);
}

// ---- E) 真桥端到端：doc 节点（bbox 裁剪 Canvas2D 层）→ uploadLayerToTiles → docTreeToComp → GL
//        vs compositeLayers（同一组 fake-Layer 同时喂两边）。验 bbox 偏移切 tile + 翻译 + 全文档合成。
function makeLayerCanvas(w: number, h: number, fn: (x: number, y: number) => [number, number, number, number]): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const im = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const [r, g, b, a] = fn(x, y); const i = (y * w + x) * 4;
    im.data[i] = r; im.data[i + 1] = g; im.data[i + 2] = b; im.data[i + 3] = a;
  }
  c.getContext("2d")!.putImageData(im, 0, 0);
  return c;
}
// 从一张 bbox 裁剪 canvas 建 LayerPixels（doc 区 [bboxX,bboxY]+尺寸），= 该层稀疏 tile SoT。
// golden 仍喂 .canvas（compositeLayers 读），GL 路径喂 .pixels（uploadLayerToTiles 直读）→ 双路同源。
function pixelsFromCanvas(docW: number, docH: number, bx: number, by: number, c: HTMLCanvasElement): LayerPixels {
  const lp = new LayerPixels(docW, docH);
  const data = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
  lp.putRegion(bx, by, c.width, c.height, new Uint8ClampedArray(data));
  return lp;
}
function bridgeParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 512;
  const backend = glctx.createTileArena(TILE_SIZE, 40) as BrowserTileArena; const pool = new GpuTilePool(backend, backend.capacity); const comp = new GLCompositor(glctx, "f32");
  // fake-Layer：bbox 裁剪、含偏移层；canvas=compositeLayers golden 输入，pixels=GL 直读 SoT（同源）。
  const cA = makeLayerCanvas(N, N, (x, y) => [60, 120 + (x % 120), 60 + (y % 160), 255]);
  const cB = makeLayerCanvas(300, 260, (x, y) => [220, 80 + (x % 150), 60, 200]);
  const cC = makeLayerCanvas(260, 220, (x, y) => [60, 200, 200, (x + y < 200) ? 255 : 90]);
  const A = { isGroup: false, id: 1, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cA, pixels: pixelsFromCanvas(N, N, 0, 0, cA) };
  const B = { isGroup: false, id: 2, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 100, bboxY: 80, bboxW: 300, bboxH: 260, canvas: cB, pixels: pixelsFromCanvas(N, N, 100, 80, cB) };
  const C = { isGroup: false, id: 3, opacity: 1, mode: "source-over", clippingMask: true, visible: true, bboxX: 120, bboxY: 100, bboxW: 260, bboxH: 220, canvas: cC, pixels: pixelsFromCanvas(N, N, 120, 100, cC) };
  const grp = { isGroup: true, id: 4, opacity: 0.85, mode: "source-over", clippingMask: false, visible: true, children: [B, C] };
  const nodes = [A, grp];

  const res = new Map<number, ReturnType<typeof uploadLayerToTiles>>();
  for (const leaf of [A, B, C]) res.set(leaf.id, uploadLayerToTiles(glctx, pool, leaf, N, N));

  const gc = document.createElement("canvas"); gc.width = N; gc.height = N;
  const gctx = gc.getContext("2d")!; gctx.clearRect(0, 0, N, N);
  compositeLayers(gctx as unknown as CanvasRenderingContext2D, nodes as never, {});
  const ref = gctx.getImageData(0, 0, N, N).data;

  const tree = docTreeToComp(nodes as never, (leaf) => { const r = res.get((leaf as { id: number }).id)!; return { index: r.index, hasContent: r.tileCount > 0 }; });
  const accum = compositeTree(comp, backend, tree, N, N);
  const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
  const { md, at } = maxPremulDiff(ref, glpx, N);
  add("bridge:doc→tiles→GL full-doc vs compositeLayers", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  res.forEach((r) => r.index.dispose());
}

// ---- E2)（v0.4.3 删）TileResidency 已日落：CPU tile 池恒驻留，GPU-readback 重物化机器不复存在。



// T6：GlRoom 双 facade（生产同构装配——tree=composite，raster=一次性算像素，共享同一 room）。
function makeStage(glctx: BrowserGl2Port, maxSlices: number): { room: GlRoom; tree: RenderTree; raster: RasterService } {
  const room = new GlRoom(glctx, maxSlices);
  return { room, tree: new RenderTree(room), raster: new RasterService(room) };
}

// 0-5（2026-11-10 贴图主线）：渲染树 / 提交 / 裁剪实时 / 填充这四个用例有两种读一帧的办法——
//   画屏幕 = renderFrame 画到屏幕、读屏幕（默认画面行序自下而上 → 翻回 doc 行序）；
//   只合成 = RenderTree.compositeFrame 拿合成好的那张图直接读（第 0 行 = 画布第 0 行，不碰屏幕）。
//   独占画面那一轮两种都跑；共用画面那一轮只跑只合成的（画屏幕会被拒），和独占那一轮的只合成逐字节比。
type FrameOut = "screen" | "composite";
function frameReader(glctx: BrowserGl2Port, tree: RenderTree, N: number, out: FrameOut): (nodes: unknown[], ovs: unknown[], liveId: number | null) => Uint8Array {
  return (nodes, ovs, liveId) => {
    if (out === "composite") return glctx.readPixels(tree.compositeFrame(nodes as never, N, N, undefined, [], ovs as never, [], liveId), 0, 0, N, N);
    tree.renderFrame(nodes as never, N, N, undefined, [1, 0, 0, 1, 0, 0], N, N, 1, [0, 0, 0], [], ovs as never, [], liveId);
    const gl = glctx.gl, raw = new Uint8Array(N * N * 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.readPixels(0, 0, N, N, gl.RGBA, gl.UNSIGNED_BYTE, raw);
    const o = new Uint8Array(N * N * 4);
    for (let y = 0; y < N; y++) o.set(raw.subarray((N - 1 - y) * N * 4, (N - y) * N * 4), y * N * 4);
    return o;
  };
}
/** 只合成那一份的检查名前面加「composite·」（和画屏幕的那一份分开记）。 */
const outAdd = (add: Add, out: FrameOut): Add => (out === "screen" ? add : (n, ok, d) => add(`composite·${n}`, ok, d));

// ---- F) render-tree 执行器端到端（S7b）：RenderTree.renderFrame 真跑（含段缓存/快路径/自愈），
//        canvas backbuffer 读回 vs compositeLayers golden。identity affine + N×N canvas = 1:1 像素。----
function rendertreeParity(glctx: BrowserGl2Port, add0: Add, out: FrameOut = "screen"): void {
  const N = 512;
  const add = outAdd(add0, out);
  if (out === "screen") { glctx.canvas.width = N; glctx.canvas.height = N; }
  const { tree, raster } = makeStage(glctx, 512);

  const cA = makeLayerCanvas(N, N, (x, y) => [60, 120 + (x % 120), 60 + (y % 160), 255]);
  const cM = makeLayerCanvas(N, N, (x, y) => [200, 200 - (x % 100), 150 + (y % 40), 120]);
  const cB = makeLayerCanvas(300, 260, (x, y) => [220, 80 + (x % 150), 60, 200]);
  const cC = makeLayerCanvas(260, 220, (x, y) => [60, 200, 200, (x + y < 200) ? 255 : 90]);
  const cD = makeLayerCanvas(200, 200, (x, y) => [250, 250, 90 + (y % 80), (x % 200 < 150) ? 180 : 60]);
  const A = { isGroup: false, id: 1, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cA, pixels: pixelsFromCanvas(N, N, 0, 0, cA) };
  const M = { isGroup: false, id: 2, opacity: 0.8, mode: "multiply", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cM, pixels: pixelsFromCanvas(N, N, 0, 0, cM) };
  const B = { isGroup: false, id: 3, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 100, bboxY: 80, bboxW: 300, bboxH: 260, canvas: cB, pixels: pixelsFromCanvas(N, N, 100, 80, cB) };
  const C = { isGroup: false, id: 4, opacity: 1, mode: "source-over", clippingMask: true, visible: true, bboxX: 120, bboxY: 100, bboxW: 260, bboxH: 220, canvas: cC, pixels: pixelsFromCanvas(N, N, 120, 100, cC) };
  const grp = { isGroup: true, id: 5, opacity: 0.85, mode: "source-over", clippingMask: false, visible: true, children: [B, C] };
  const D = { isGroup: false, id: 6, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 260, bboxY: 260, bboxW: 200, bboxH: 200, canvas: cD, pixels: pixelsFromCanvas(N, N, 260, 260, cD) };
  const nodes = [A, M, grp, D];

  const golden = (): Uint8ClampedArray => {
    const gc = document.createElement("canvas"); gc.width = N; gc.height = N;
    const gctx = gc.getContext("2d")!; gctx.clearRect(0, 0, N, N);
    compositeLayers(gctx as unknown as CanvasRenderingContext2D, nodes as never, {});
    return gctx.getImageData(0, 0, N, N).data;
  };
  // renderFrame → 读 canvas backbuffer（默认 FB 行序自下而上 → 翻回 doc 行序）。
  const frame = frameReader(glctx, tree, N, out);
  const renderAndRead = (liveId: number | null): Uint8Array => frame(nodes, [], liveId);
  const cmp = (name: string, ref: Uint8ClampedArray, got: Uint8Array, tol = 4) => {
    const { md, at } = maxPremulDiff(ref, got, N);
    add(name, md <= tol, `maxΔ=${md} ${md > tol ? at : ""}`);
  };

  const ref0 = golden();
  const got0 = renderAndRead(null);
  cmp("rt:干净帧（整树 prefix 段）vs compositeLayers", ref0, got0);
  if (out === "screen") checkGolden(add, "rt-clean", got0, N);
  add("rt:干净帧建段", tree.frameStats.segBuilds >= 1, `builds=${tree.frameStats.segBuilds}`);
  cmp("rt:快路径重放（display 缓存）", ref0, renderAndRead(null));
  add("rt:快路径零建段", tree.frameStats.segBuilds === 0, `builds=${tree.frameStats.segBuilds}`);

  // live 帧（B 标 updated）：prefix/上方段 + live 叶 分区合成 ≡ 全量（内容没变 → 同 golden）。
  cmp("rt:live 分区帧（B updated，段+直画）", ref0, renderAndRead(3));
  add("rt:live 帧建了分区段", tree.frameStats.segBuilds >= 1, `builds=${tree.frameStats.segBuilds}`);
  const b1 = tree.frameStats.segBuilds;
  void b1;

  // 描边模拟：改 B 的像素（canvas + pixels 双改保持同源），不 markDirty——段命中 + live 叶 contentVersion 重传。
  const patch = new Uint8ClampedArray(80 * 80 * 4);
  for (let i = 0; i < patch.length; i += 4) { patch[i] = 255; patch[i + 3] = 255; }
  (B.pixels as LayerPixels).putRegion(150, 150, 80, 80, patch);
  const bctx = cB.getContext("2d")!; bctx.fillStyle = "rgb(255,0,0)"; bctx.fillRect(50, 70, 80, 80);
  const ref1 = golden();
  cmp("rt:live 改层帧（段命中 + 增量重传）", ref1, renderAndRead(3));
  add("rt:改层帧段全命中零重建", tree.frameStats.segBuilds === 0 && tree.frameStats.segHits >= 1, `builds=${tree.frameStats.segBuilds} hits=${tree.frameStats.segHits}`);

  // commit：markDirty → 段全失效重建，回干净帧。
  tree.markDirty();
  const got2 = renderAndRead(null);
  cmp("rt:markDirty 后重建（commit 语义）", ref1, got2);
  if (out === "screen") checkGolden(add, "rt-edited", got2, N);

  // context-loss 自愈：全部 GPU 态作废 → 下帧从 CPU SSoT 重建。
  tree.handleContextRestored();
  cmp("rt:context-loss 自愈重建", ref1, renderAndRead(null));

  // export 一次性合成（不碰缓存）。
  const once = raster.compositeOnce(nodes as never, N, N);
  const oncePx = glctx.readPixels(once, 0, 0, N, N);
  glctx.returnFBO(once);
  cmp("rt:compositeOnce（export 路径）", ref1, oncePx);

  // S8 吸管：pickColor（compositeOnce + 1px readback）vs golden 采样点（含 alpha）。
  let pickMd = 0;
  for (const [sx, sy] of [[150, 150], [300, 300], [30, 470], [470, 30]] as [number, number][]) {
    const p = raster.pickColor(nodes as never, N, N, undefined, sx, sy);
    const o = (sy * N + sx) * 4;
    for (let k = 0; k < 4; k++) pickMd = Math.max(pickMd, Math.abs(p[k] - ref1[o + k]));
  }
  add("rt:pickColor 吸管 vs golden 采样点", pickMd <= 4, `maxΔ=${pickMd}`);

  // v0.4.11（拍板#8）：调整预览中吸管取替身（WYSIWYG）。替身整幅品红换掉顶层 D → 取到品红；
  //   随后无替身再取 → 回真像素（替身不污染后续）。
  // v0.6.39 去 canvas 化：替身 = 字节平面
  const surBytes = new Uint8ClampedArray(N * N * 4);
  for (let i = 0; i < N * N; i++) { surBytes[i * 4] = 255; surBytes[i * 4 + 2] = 255; surBytes[i * 4 + 3] = 255; }
  const sur = { layerId: 6, bytes: { data: surBytes, w: N, h: N }, bx: 0, by: 0, w: N, h: N };
  const pSur = raster.pickColor(nodes as never, N, N, undefined, 300, 300, [sur] as never);
  add("rt:pickColor 带替身 = 替身色", Math.abs(pSur[0] - 255) <= 2 && pSur[1] <= 2 && Math.abs(pSur[2] - 255) <= 2, `got=${pSur}`);
  const pReal = raster.pickColor(nodes as never, N, N, undefined, 300, 300);
  let realMd = 0;
  for (let k = 0; k < 4; k++) realMd = Math.max(realMd, Math.abs(pReal[k] - ref1[(300 * N + 300) * 4 + k]));
  add("rt:替身后无替身取色回真像素", realMd <= 4, `maxΔ=${realMd}`);

  // ORA 4 工单第 4 刀（画的背景）：垫一个颜色合成 ≡ 最底下多一张填满这个颜色的不透明图层（真显卡；最底下的图层是正片叠底、半透明，混合模式照着底算）；
  //   结果不透明。不给颜色 = 保留 alpha（有不到 255 的地方）。
  const cBg = makeLayerCanvas(N, N, () => [51, 102, 204, 255]);
  const BG = { isGroup: false, id: 90, opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cBg, pixels: pixelsFromCanvas(N, N, 0, 0, cBg) };
  const withBg = raster.compositeToBytes([M, grp, D] as never, N, N, [], [], [51 / 255, 102 / 255, 204 / 255, 1]).data;
  const asLayer = raster.compositeToBytes([BG, M, grp, D] as never, N, N).data;
  const noBg = raster.compositeToBytes([M, grp, D] as never, N, N).data;
  let bgMd = 0, bgMinA = 255, noBgMinA = 255;
  for (let i = 0; i < withBg.length; i++) {
    bgMd = Math.max(bgMd, Math.abs(withBg[i] - asLayer[i]));
    if (i % 4 === 3) { bgMinA = Math.min(bgMinA, withBg[i]); noBgMinA = Math.min(noBgMinA, noBg[i]); }
  }
  add("rt:背景铺底 ≡ 最底下一张不透明图层（结果不透明）", bgMd <= 2 && bgMinA === 255, `maxΔ=${bgMd} minα=${bgMinA}`);
  add("rt:不给背景 = 保留 alpha", noBgMinA < 255, `minα=${noBgMinA}`);
}

// ---- G) S8 brush GPU commit ≡ live：bakeStamps（原 commitBrushStroke；merge 同一 overlay shader → tile-diff 落层
//        → GPU 收养）后的静态帧，必须与 commit 前带 stampOverlay 的 live 帧逐像素一致（u8 量化容差）。----
function commitParity(glctx: BrowserGl2Port, add0: Add, out: FrameOut = "screen"): void {
  const N = 512;
  const add = outAdd(add0, out);
  if (out === "screen") { glctx.canvas.width = N; glctx.canvas.height = N; }
  const { room, tree, raster } = makeStage(glctx, 512);

  const frame = frameReader(glctx, tree, N, out);
  // stamps 串（斜跨多 tile）+ collectStamps 同式 bbox。
  // 笔迹限制在左上象限（bbox ⊂ tile(0,0)∪…，tile(1,1) 恒不被覆盖 → 可验「bbox 外 tile 不动」）。
  const stamps: { x: number; y: number; size: number; alpha: number }[] = [];
  for (let i = 0; i < 8; i++) stamps.push({ x: 80 + i * 16, y: 90 + i * 14, size: 48, alpha: 0.85 });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const s of stamps) { const r = s.size / 2 + 1; x0 = Math.min(x0, s.x - r); y0 = Math.min(y0, s.y - r); x1 = Math.max(x1, s.x + r); y1 = Math.max(y1, s.y + r); }
  const bx = Math.max(0, Math.floor(x0)), by = Math.max(0, Math.floor(y0));
  const bw = Math.min(N, Math.ceil(x1)) - bx, bh = Math.min(N, Math.ceil(y1)) - by;
  // 选区：bbox 左半 255 右半 0（硬边足够验 shader 裁剪 = commit 裁剪）。
  const selData = new Uint8Array(bw * bh);
  for (let y = 0; y < bh; y++) for (let x = 0; x < Math.floor(bw / 2); x++) selData[y * bw + x] = 255;

  const cases: { name: string; buildup: boolean; erase: boolean; blendMode: string; lockAlpha: boolean; sel: boolean; opacity: number }[] = [
    { name: "wash", buildup: false, erase: false, blendMode: "source-over", lockAlpha: false, sel: false, opacity: 0.7 },
    { name: "buildup", buildup: true, erase: false, blendMode: "source-over", lockAlpha: false, sel: false, opacity: 1 },
    { name: "erase", buildup: false, erase: true, blendMode: "source-over", lockAlpha: false, sel: false, opacity: 1 },
    { name: "multiply+lockAlpha", buildup: false, erase: false, blendMode: "multiply", lockAlpha: true, sel: false, opacity: 0.9 },
    { name: "selMask", buildup: false, erase: false, blendMode: "source-over", lockAlpha: false, sel: true, opacity: 1 },
  ];
  let nextId = 100;
  for (const c of cases) {
    const id = nextId++;
    // base：含透明区（lockAlpha/erase 有的可锁可擦）+ 渐变。
    const cBase = makeLayerCanvas(N, N, (x, y) => [80 + (x % 120), 90 + (y % 100), 140, (x + y) % 3 === 0 ? 0 : 230]);
    const pixels = pixelsFromCanvas(N, N, 0, 0, cBase);
    const leaf = { isGroup: false, id, opacity: 0.9, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cBase, pixels };
    const nodes = [leaf];
    const ov = {
      stamps, shape: { hardness: 0.6, color: [0.9, 0.3, 0.2] as [number, number, number], buildup: c.buildup },
      bx, by, bw, bh, layerId: id, opacity: c.opacity, erase: c.erase, blendMode: c.blendMode,
      lockAlpha: c.lockAlpha, selMask: c.sel ? { data: selData, ox: bx, oy: by, ow: bw, oh: bh } : null,
    };
    // live 帧（overlay 在 shader 内合成显示）
    const live = frame(nodes, [ov], null);
    // 远处 tile 句柄：commit 后必须不动（tile-diff 不背未变 tile）。bbox ⊂ 左上 → tile(1,1) 在外。
    const farBefore = pixels.getTileHandle(1, 1);
    // commit → 静态帧
    const ok = raster.bakeStamps(id, pixels, ov as never, N, N, (px, x, y, w, h) => pixels.applyRegionDiff(x, y, w, h, px));
    add(`commit:${c.name} 提交成功`, ok);
    // eslint 类似场合：私有 stats 只在 smoke 里窥（断言收养生效 = 下一帧零上传）。
    const bridge = room.bridge;
    const upBefore = bridge.stats.uploads;
    const committed = frame(nodes, [], null);
    let md = 0, ai = -1;
    for (let i = 0; i < live.length; i++) { const d = Math.abs(live[i] - committed[i]); if (d > md) { md = d; ai = i; } }
    const p = ai >= 0 ? ai / 4 : 0;
    add(`commit:${c.name} ≡ live`, md <= 2, `maxΔ=${md} @(${p % N},${Math.floor(p / N)})`);
    add(`commit:${c.name} 收养生效（下一帧零上传）`, bridge.stats.uploads === upBefore, `uploads +${bridge.stats.uploads - upBefore}`);
    add(`commit:${c.name} bbox 外 tile 不动`, pixels.getTileHandle(1, 1) === farBefore);
    pixels.dispose();
  }
}


// ---- G3) v0.5.11 fill overlay（选区填色预览/commit）：1×1 填色纹理拉伸到选区 bbox，
//      live vs CPU fillOnLayer 式 golden；commit ≡ live（同 shader SSoT）；lockAlpha 变体（user 拍板：
//      填色尊重锁α）；compositeOnce/pickColor 不带 overlay 不漏预览（导出安全）。----
function fillParity(glctx: BrowserGl2Port, add0: Add, out: FrameOut = "screen"): void {
  const N = 512;
  const add = outAdd(add0, out);
  if (out === "screen") { glctx.canvas.width = N; glctx.canvas.height = N; }
  const { room, tree, raster } = makeStage(glctx, 512);
  const frame = frameReader(glctx, tree, N, out);
  // 选区 mask（bbox ⊂ 左上象限 → tile(1,1) 恒不被盖）：三段 0 / 128 / 255 竖带——半透明带验 AA 边等价。
  const bx = 64, by = 72, bw = 180, bh = 160;
  const selData = new Uint8Array(bw * bh);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
    selData[y * bw + x] = x < 60 ? 0 : x < 120 ? 128 : 255;
  }
  const maskCanvas = document.createElement("canvas"); maskCanvas.width = bw; maskCanvas.height = bh;
  {
    const md = maskCanvas.getContext("2d")!.createImageData(bw, bh);
    for (let i = 0; i < bw * bh; i++) { md.data[i * 4 + 3] = selData[i]; }
    maskCanvas.getContext("2d")!.putImageData(md, 0, 0);
  }
  const FILL: [number, number, number] = [230, 60, 40];
  for (const lockAlpha of [false, true]) {
    const id = lockAlpha ? 201 : 200;
    // base：含全透明格（lockAlpha 有的可锁）+ 渐变。
    const cBase = makeLayerCanvas(N, N, (x, y) => [80 + (x % 120), 90 + (y % 100), 140, (x + y) % 3 === 0 ? 0 : 230]);
    const pixels = pixelsFromCanvas(N, N, 0, 0, cBase);
    const leaf = { isGroup: false, id, opacity: 0.9, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cBase, pixels };
    const nodes = [leaf];
    const ov = { kind: "fill", color: FILL, bx, by, bw, bh, layerId: id, lockAlpha, selMask: { data: selData, ox: bx, oy: by, ow: bw, oh: bh } };
    // golden：非 lock = CPU fillOnLayer 同式（纯色 rect dst-in mask → source-over 进层副本）。
    // lock = **断言意图不是配方**（v0.9.12）：真 source-atop——α 平面逐字节不变、RGB 按 mask 强度
    //   base→FILL 插值、α=0 处完全不变（JS float 独立构造；旧 golden 复刻 shader 的 dst-in 配方 =
    //   同义反复，测不出 α(2−α) 变硬）。
    const filled = document.createElement("canvas"); filled.width = N; filled.height = N;
    const fctx = filled.getContext("2d")!;
    if (!lockAlpha) {
      fctx.drawImage(cBase, 0, 0);
      const tmp = document.createElement("canvas"); tmp.width = bw; tmp.height = bh;
      const tctx = tmp.getContext("2d")!;
      tctx.fillStyle = `rgb(${FILL[0]},${FILL[1]},${FILL[2]})`;
      tctx.fillRect(0, 0, bw, bh);
      tctx.globalCompositeOperation = "destination-in"; tctx.drawImage(maskCanvas, 0, 0);
      fctx.drawImage(tmp, bx, by);
    } else {
      const src = cBase.getContext("2d")!.getImageData(0, 0, N, N);
      const d = src.data;
      for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) {
        const m = selData[y * bw + x] / 255;
        if (m === 0) continue;
        const i = ((by + y) * N + (bx + x)) * 4;
        if (d[i + 3] === 0) continue;   // α=0：RGB 也不动（不写隐形色）
        for (let k = 0; k < 3; k++) d[i + k] = Math.round(d[i + k] + (FILL[k] - d[i + k]) * m);
      }
      fctx.putImageData(src, 0, 0);
    }
    const goldenLeaf = { ...leaf, canvas: filled };
    const gc = document.createElement("canvas"); gc.width = N; gc.height = N;
    const gctx2 = gc.getContext("2d")!; gctx2.clearRect(0, 0, N, N);
    compositeLayers(gctx2 as unknown as CanvasRenderingContext2D, [goldenLeaf] as never, {});
    const ref = gctx2.getImageData(0, 0, N, N).data;
    // golden 对比走 compositeOnce（透明底 FBO——屏幕 backbuffer 会被 void 清屏压掉透明度，不能当 golden 对比面）。
    //   这条路径同时就是吸管 pickColor 的合成面（一石二鸟）。
    {
      const once = raster.compositeOnce(nodes as never, N, N, undefined, [], [ov] as never);
      const px = glctx.readPixels(once, 0, 0, N, N);
      glctx.returnFBO(once);
      const { md, at } = maxPremulDiff(ref, px, N);
      add(`fill:overlay 合成${lockAlpha ? "+lockAlpha" : ""} vs CPU fillOnLayer golden`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
    }
    // live 帧（commit ≡ live 用；屏幕面）
    const live = frame(nodes, [ov], null);
    // 导出安全：compositeOnce 不带 overlay = 预览不漏进导出（等于未填的 base 合成）。
    {
      const gc0 = document.createElement("canvas"); gc0.width = N; gc0.height = N;
      const g0 = gc0.getContext("2d")!; g0.clearRect(0, 0, N, N);
      compositeLayers(g0 as unknown as CanvasRenderingContext2D, [leaf] as never, {});
      const refClean = g0.getImageData(0, 0, N, N).data;
      const once = raster.compositeOnce(nodes as never, N, N);
      const px = glctx.readPixels(once, 0, 0, N, N);
      glctx.returnFBO(once);
      const { md } = maxPremulDiff(refClean, px, N);
      add(`fill:${lockAlpha ? "lockAlpha " : ""}compositeOnce 无 overlay 不漏预览`, md <= 4, `maxΔ=${md}`);
    }
    // 吸管 WYSIWYG：带 overlay 在 mask=255 带内 = golden 所见（透明底直值，与 CPU ref 同面）。
    {
      const sx = bx + 150, sy = by + 80;   // mask=255 带
      const pOv = raster.pickColor(nodes as never, N, N, undefined, sx, sy, [], [ov] as never);
      let dOv = 0; const o = (sy * N + sx) * 4;
      for (let k = 0; k < 4; k++) dOv = Math.max(dOv, Math.abs(pOv[k] - ref[o + k]));
      add(`fill:${lockAlpha ? "lockAlpha " : ""}pickColor 带 overlay = golden 所见`, dOv <= 4, `maxΔ=${dOv}`);
    }
    // commit ≡ live（同 shader SSoT）+ bbox 外 tile 不动 + 收养生效。
    const farBefore = pixels.getTileHandle(1, 1);
    const baseRegion = lockAlpha ? pixels.getRegion(bx, by, bw, bh) : null;   // α 锚的 before 快照
    const ok = raster.bakeStamps(id, pixels, ov as never, N, N, (px, x, y, w, h) => pixels.applyRegionDiff(x, y, w, h, px));
    add(`fill:${lockAlpha ? "lockAlpha " : ""}commit 提交成功`, ok);
    if (lockAlpha && baseRegion) {
      // 真 atop 硬锚（v0.9.12）：commit 后 α 平面逐字节不变；α=0 处 RGB 也不动（不写隐形色）。
      const after = pixels.getRegion(bx, by, bw, bh);
      let aBad = 0, rgbBad = 0;
      for (let i = 0; i < bw * bh; i++) {
        if (after[i * 4 + 3] !== baseRegion[i * 4 + 3]) aBad++;
        if (baseRegion[i * 4 + 3] === 0) {
          // GL merge 外层按 ao 归一：α=0 处 RGB 规范化为 0（原值或 0 都算无隐形色）
          const keep = after[i * 4] === baseRegion[i * 4] && after[i * 4 + 1] === baseRegion[i * 4 + 1] && after[i * 4 + 2] === baseRegion[i * 4 + 2];
          const zeroed = after[i * 4] === 0 && after[i * 4 + 1] === 0 && after[i * 4 + 2] === 0;
          if (!keep && !zeroed) rgbBad++;
        }
      }
      add("fill:lockAlpha commit 后 α 平面逐字节不变（真 atop 锚）", aBad === 0, `${aBad} px α 变了`);
      add("fill:lockAlpha α=0 处无隐形色（RGB=原值或规范化 0）", rgbBad === 0, `${rgbBad} px RGB 泄漏`);
    }
    const bridge = room.bridge;
    const upBefore = bridge.stats.uploads;
    const committed = frame(nodes, [], null);
    let md2 = 0, ai = -1;
    for (let i = 0; i < live.length; i++) { const d = Math.abs(live[i] - committed[i]); if (d > md2) { md2 = d; ai = i; } }
    const p2 = ai >= 0 ? ai / 4 : 0;
    add(`fill:${lockAlpha ? "lockAlpha " : ""}commit ≡ live`, md2 <= 2, `maxΔ=${md2} @(${p2 % N},${Math.floor(p2 / N)})`);
    add(`fill:${lockAlpha ? "lockAlpha " : ""}收养生效（下一帧零上传）`, bridge.stats.uploads === upBefore, `uploads +${bridge.stats.uploads - upBefore}`);
    add(`fill:${lockAlpha ? "lockAlpha " : ""}bbox 外 tile 不动`, pixels.getTileHandle(1, 1) === farBefore);
    pixels.dispose();
  }
}

// ---- G2) v0.4.11 clip-above 实时跟随 live 描边：带 stampOverlay 的 live 帧（clip 蒙版采 merged
//        整幅纹理）必须与 commit 后的静态帧一致——旧病：live 中 clip 采已提交 tile index，不含笔迹。----
function clipLiveParity(glctx: BrowserGl2Port, add0: Add, out: FrameOut = "screen"): void {
  const N = 512;
  const add = outAdd(add0, out);
  if (out === "screen") { glctx.canvas.width = N; glctx.canvas.height = N; }
  const { tree, raster } = makeStage(glctx, 512);
  const frame = frameReader(glctx, tree, N, out);
  const stamps: { x: number; y: number; size: number; alpha: number }[] = [];
  for (let i = 0; i < 8; i++) stamps.push({ x: 90 + i * 14, y: 100 + i * 12, size: 56, alpha: 0.9 });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const st of stamps) { const r = st.size / 2 + 1; x0 = Math.min(x0, st.x - r); y0 = Math.min(y0, st.y - r); x1 = Math.max(x1, st.x + r); y1 = Math.max(y1, st.y + r); }
  const bx = Math.max(0, Math.floor(x0)), by = Math.max(0, Math.floor(y0));
  const bw = Math.min(N, Math.ceil(x1)) - bx, bh = Math.min(N, Math.ceil(y1)) - by;

  for (const erase of [false, true]) {
    // base：小块不透明区（笔迹会把 alpha 画出去/擦回来）；clip 层：全幅纯色（可见范围=基底 alpha）。
    const cBase = makeLayerCanvas(N, N, (x, y) => (x < 120 && y < 140) ? [80, 90, 200, 230] : [0, 0, 0, 0]);
    const basePx = pixelsFromCanvas(N, N, 0, 0, cBase);
    const cClip = makeLayerCanvas(N, N, () => [250, 200, 40, 255]);
    const clipPx = pixelsFromCanvas(N, N, 0, 0, cClip);
    const B = { isGroup: false, id: 300 + (erase ? 10 : 0), opacity: 1, mode: "source-over", clippingMask: false, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cBase, pixels: basePx };
    const C = { isGroup: false, id: 301 + (erase ? 10 : 0), opacity: 0.8, mode: "source-over", clippingMask: true, visible: true, bboxX: 0, bboxY: 0, bboxW: N, bboxH: N, canvas: cClip, pixels: clipPx };
    const nodes = [B, C];
    const ov = {
      stamps, shape: { hardness: 0.7, color: [0.2, 0.8, 0.3] as [number, number, number], buildup: false },
      bx, by, bw, bh, layerId: B.id, opacity: 1, erase, blendMode: "source-over", lockAlpha: false, selMask: null,
    };
    const live = frame(nodes, [ov], null);
    const ok = raster.bakeStamps(B.id, basePx, ov as never, N, N, (px, x, y, w, h) => basePx.applyRegionDiff(x, y, w, h, px));
    add(`clipLive:${erase ? "erase" : "draw"} 提交成功`, ok);
    const committed = frame(nodes, [], null);
    let md = 0, ai = -1;
    for (let i = 0; i < live.length; i++) { const d = Math.abs(live[i] - committed[i]); if (d > md) { md = d; ai = i; } }
    const p = ai >= 0 ? ai / 4 : 0;
    add(`clipLive:${erase ? "erase" : "draw"} live ≡ commit（clip 蒙版实时跟随）`, md <= 2, `maxΔ=${md} @(${p % N},${Math.floor(p / N)})`);
    basePx.dispose(); clipPx.dispose();
  }
}

// LayerPixels Canvas2D facade golden：editRegion 画 → 经 tile → materialize，对比直接 Canvas2D 参考。
function tilePixelsParity(add: Add): void {
  const N = 512;
  const draw = (ctx: CanvasRenderingContext2D) => {
    const g = ctx.createLinearGradient(0, 0, N, N);
    g.addColorStop(0, "rgba(255,40,40,1)"); g.addColorStop(1, "rgba(40,40,255,1)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, N, N);
    ctx.fillStyle = "rgba(40,220,60,1)"; ctx.fillRect(100, 120, 200, 180);   // 跨 tile 的实色块
    ctx.fillStyle = "rgba(240,220,40,0.6)"; ctx.fillRect(260, 60, 150, 300); // 半透明跨 tile
  };
  // LayerPixels 路径：editRegion 画满 → materialize（画满 → bounds=全 doc）
  const lp = new LayerPixels(N, N);
  editRegion(lp, 0, 0, N, N, (ctx) => draw(ctx));
  const mat = materialize(lp);
  if (!mat) { add("tilepixels:facade round-trip", false, "materialize null"); return; }
  const mc = document.createElement("canvas"); mc.width = N; mc.height = N;
  mc.getContext("2d")!.drawImage(mat.canvas as CanvasImageSource, mat.ox, mat.oy);
  const got = mc.getContext("2d")!.getImageData(0, 0, N, N).data;
  // 参考：直接 Canvas2D
  const ref = document.createElement("canvas"); ref.width = N; ref.height = N;
  const rctx = ref.getContext("2d")!; draw(rctx);
  const refData = rctx.getImageData(0, 0, N, N).data;
  const { md } = maxPremulDiff(refData, new Uint8Array(got.buffer), N);
  add("tilepixels:editRegion→tile→materialize vs Canvas2D", md <= 3, `maxΔ=${md}`);

  // replaceFromCanvas round-trip：整张换进去再 materialize 对比
  const lp2 = new LayerPixels(N, N);
  replaceFromCanvas(lp2, ref as CanvasImageSource, 0, 0, N, N);
  const mat2 = materialize(lp2);
  const mc2 = document.createElement("canvas"); mc2.width = N; mc2.height = N;
  if (mat2) mc2.getContext("2d")!.drawImage(mat2.canvas as CanvasImageSource, mat2.ox, mat2.oy);
  const got2 = mc2.getContext("2d")!.getImageData(0, 0, N, N).data;
  const { md: md2 } = maxPremulDiff(refData, new Uint8Array(got2.buffer), N);
  add("tilepixels:replaceFromCanvas vs Canvas2D", md2 <= 3, `maxΔ=${md2}`);
}

// ---- E2) GL stamp 栅格器 golden：GPU 栅格 stamp 列表 vs CPU 同公式参考（falloff+wash/buildup 累积）----
//   参考 = brush.ts 提取的公式（_getStamp:221 / _washMaxInto:867 / _buildupOverInto）的独立 CPU 实现。
//   两边都算**预乘 RGBA**，直接比预乘字节（我们的 GPU 输出本就是预乘）。
function shapeAlpha(dist: number, radius: number, hardness: number): number {
  const h = Math.max(0, Math.min(0.999, hardness));
  const innerR = h * radius, decayLen = radius - innerR;
  if (dist >= radius) return 0;
  if (decayLen <= 0 || dist <= innerR) return 1;
  const u = (dist - innerR) / decayLen; return 1 - u * u * (3 - 2 * u);
}
// 椭圆逆变换后的 dist（匹配 _washMaxInto:854-856；aspect=1/rot=0 → 圆）。
function ellipDist(dx: number, dy: number, aspect: number, rotation: number): number {
  const c = Math.cos(rotation), s = Math.sin(rotation), ia = 1 / Math.max(0.01, aspect);
  const dxR = c * dx + s * dy, dyR = (-s * dx + c * dy) * ia;
  return Math.sqrt(dxR * dxR + dyR * dyR);
}
// CPU 参考 → 预乘字节（top-down，row0=doc y=0）。
function cpuStampRef(n: number, stamps: Stamp[], color: [number, number, number], hardness: number, buildup: boolean, aspect = 1, rotation = 0): Uint8ClampedArray {
  const out = new Uint8ClampedArray(n * n * 4);
  for (let py = 0; py < n; py++) for (let px = 0; px < n; px++) {
    const i = (py * n + px) * 4;
    if (buildup) {
      let ar = 0, ag = 0, ab = 0, aa = 0;   // 预乘累加器（0..1）
      for (const s of stamps) {
        const sa = s.alpha * shapeAlpha(ellipDist(px + 0.5 - s.x, py + 0.5 - s.y, aspect, rotation), s.size / 2, hardness);
        if (sa <= 0) continue;
        ar = color[0] * sa + ar * (1 - sa); ag = color[1] * sa + ag * (1 - sa);
        ab = color[2] * sa + ab * (1 - sa); aa = sa + aa * (1 - sa);
      }
      out[i] = Math.round(ar * 255); out[i + 1] = Math.round(ag * 255); out[i + 2] = Math.round(ab * 255); out[i + 3] = Math.round(aa * 255);
    } else {
      let a = 0;
      for (const s of stamps) {
        a = Math.max(a, s.alpha * shapeAlpha(ellipDist(px + 0.5 - s.x, py + 0.5 - s.y, aspect, rotation), s.size / 2, hardness));
      }
      out[i] = Math.round(color[0] * a * 255); out[i + 1] = Math.round(color[1] * a * 255); out[i + 2] = Math.round(color[2] * a * 255); out[i + 3] = Math.round(a * 255);
    }
  }
  return out;
}
// 读 FBO 预乘字节。栅格器顶点把 doc y=0 映到 NDC y=-1 → readback row0 = doc y=0，与 CPU 参考同向，无需翻 Y。
function readFBO(glctx: BrowserGl2Port, f: PooledFBO, w: number, h: number = w): Uint8Array {
  return glctx.readPixels(f, 0, 0, w, h);
}
function maxByteDiff(ref: Uint8ClampedArray, gl: Uint8Array, n: number): { md: number; at: string } {
  let md = 0, ai = 0;
  for (let i = 0; i < n * n * 4; i++) { const d = Math.abs(ref[i] - gl[i]); if (d > md) { md = d; ai = i - (i % 4); } }
  const p = ai / 4; return { md, at: `@(${p % n},${Math.floor(p / n)}) ref=[${ref[ai]},${ref[ai + 1]},${ref[ai + 2]},${ref[ai + 3]}] gl=[${gl[ai]},${gl[ai + 1]},${gl[ai + 2]},${gl[ai + 3]}]` };
}
function stampParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 128;
  const ras = new GLStampRasterizer(glctx);
  const color: [number, number, number] = [0.2, 0.6, 0.9];
  const stamps: Stamp[] = [
    { x: 40, y: 40, size: 50, alpha: 0.6 },
    { x: 70, y: 55, size: 40, alpha: 0.5 },
    { x: 55, y: 80, size: 60, alpha: 0.7 },
  ];
  for (const buildup of [false, true]) {
    const hardness = 0.3;
    const fbo = ras.rasterize(stamps, { hardness, color, buildup }, 0, 0, N, N);
    const glpx = readFBO(glctx, fbo, N);
    glctx.returnFBO(fbo);
    const ref = cpuStampRef(N, stamps, color, hardness, buildup);
    const { md, at } = maxByteDiff(ref, glpx, N);
    add(`stamp:${buildup ? "buildup" : "wash"} GPU vs CPU 公式`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  // 椭圆（aspect≠1 + 旋转）：wash + buildup 各一。
  const aspect = 2.2, rotation = 0.6;
  for (const buildup of [false, true]) {
    const hardness = 0.4;
    const fbo = ras.rasterize(stamps, { hardness, color, buildup, aspect, rotation }, 0, 0, N, N);
    const glpx = readFBO(glctx, fbo, N);
    glctx.returnFBO(fbo);
    const ref = cpuStampRef(N, stamps, color, hardness, buildup, aspect, rotation);
    const { md, at } = maxByteDiff(ref, glpx, N);
    add(`stamp:${buildup ? "buildup" : "wash"} 椭圆 GPU vs CPU 公式`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  // scissor 等价（overlay 整屏 FBO 路径）：左半 scissor → 左半 == 无 scissor、右半全透明。
  //   证明 doc 尺寸 FBO + scissor 限着色 = bbox FBO 同像素，且 scissor 外被全屏清成透明（无残留）。
  for (const buildup of [false, true]) {
    const hardness = 0.3;
    const fFull = ras.rasterize(stamps, { hardness, color, buildup }, 0, 0, N, N);
    const full = readFBO(glctx, fFull, N); glctx.returnFBO(fFull);
    const fScis = ras.rasterize(stamps, { hardness, color, buildup }, 0, 0, N, N, { x: 0, y: 0, w: 64, h: N });
    const scis = readFBO(glctx, fScis, N); glctx.returnFBO(fScis);
    let mdL = 0, maxAR = 0;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = (y * N + x) * 4;
      if (x < 64) { for (let c = 0; c < 4; c++) mdL = Math.max(mdL, Math.abs(full[i + c] - scis[i + c])); }
      else { maxAR = Math.max(maxAR, scis[i + 3]); }   // 右半应全透明
    }
    add(`stamp:scissor 等价 ${buildup ? "buildup" : "wash"}（左半==无scissor / 右半透明）`, mdL <= 1 && maxAR === 0, `左maxΔ=${mdL} 右maxA=${maxAR}`);
  }
}

// ---- E4) bg 接缝 golden：GL 棋盘背景 vs 2D 棋盘 + compositeLayers ----
function drawCheckerRef(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const gray = (Math.floor(x / 16) + Math.floor(y / 16)) % 2 >= 1;
    const v = gray ? 200 : 255;
    ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(x, y, 1, 1);
  }
}
function checkerParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 192;
  const backend = glctx.createTileArena(TILE_SIZE, 16) as BrowserTileArena; const pool = new GpuTilePool(backend, backend.capacity); const comp = new GLCompositor(glctx, "f32");
  // 半透明层（部分覆盖）→ 透明处应显棋盘
  const layerCanvas = makeLayerCanvas(N, N, (x, y) => (x > 48 && x < 144 && y > 48 && y < 144) ? [200, 40, 40, 128] : [0, 0, 0, 0]);
  const lt = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, layerCanvas) }, N, N);
  const tree = [{ kind: "leaf", srcIndex: lt.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: lt.tileCount > 0, overlay: null }];
  const accum = compositeTree(comp, backend, tree as never, N, N, "checker");
  const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
  const ref = document.createElement("canvas"); ref.width = N; ref.height = N;
  const rctx = ref.getContext("2d")!;
  drawCheckerRef(rctx, N, N); rctx.drawImage(layerCanvas, 0, 0);   // 层 source-over 棋盘
  const refData = rctx.getImageData(0, 0, N, N).data;
  const { md, at } = maxPremulDiff(refData, glpx, N);
  add("checker:GL 棋盘背景 vs 2D 棋盘+层", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  lt.index.dispose();
}

// ---- E5) floatFor 接缝 golden：GPU warp pass vs 2D（合成语义 + warp 逐位对拍 CPU renderQuadPerPixel）----
// 轴对齐矩形 [x0,y0,w,h] 的逆单应性（row-major，doc→源单位方格）：身份 warp（仅平移缩放）= 把源 1:1 放到 (x0,y0)。
function rectHinv(x0: number, y0: number, w: number, h: number): number[] {
  return [1 / w, 0, -x0 / w, 0, 1 / h, -y0 / h, 0, 0, 1];
}
// rotsprite EPX 放大平面 → u8 纹理（对齐 gl-room.setFloats u8Plane 上传；C8 走 Port 动词）
function texFromU8Plane(glctx: BrowserGl2Port, p: U8Plane): Gl2Texture {
  const t = glctx.createTexture();
  glctx.uploadTexture(t, "rgba8", p.w, p.h, p.data);
  return t;
}
// spline 系数平面 → RGBA16F 纹理（对齐 gl-room.setFloats mode 3 上传）
function texFromSplinePlane(glctx: BrowserGl2Port, p: SplinePlane): Gl2Texture {
  const t = glctx.createTexture();
  glctx.uploadTexture(t, "rgba16f", p.w + 16, p.h + 16, p.data);
  return t;
}
// canvas 源：getImageData 直值字节 → rgba8 上传（typed array verbatim = 旧 UNPACK_PREMULTIPLY=false 同义）
function texFromCanvas(glctx: BrowserGl2Port, c: HTMLCanvasElement): Gl2Texture {
  const img = c.getContext("2d")!.getImageData(0, 0, c.width, c.height);
  const t = glctx.createTexture();
  glctx.uploadTexture(t, "rgba8", c.width, c.height, new Uint8Array(img.data.buffer, img.data.byteOffset, img.data.byteLength));
  return t;
}
function floatParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 192;
  const backend = glctx.createTileArena(TILE_SIZE, 16) as BrowserTileArena; const pool = new GpuTilePool(backend, backend.capacity); const comp = new GLCompositor(glctx, "f32");
  const baseCanvas = makeLayerCanvas(N, N, () => [40, 80, 160, 255]);   // 不透明底
  const lt = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, baseCanvas) }, N, N);
  const fw = 80, fh = 70, fx = 50, fy = 40;
  // 1px 棋盘 + alpha 变化：任何 2-tap/4-tap 均值（半 texel 相位错）都会把棋盘糊成中间色 → 必炸。
  // （旧图案恒定 RGB+线性 alpha 对 bilinear 均值不敏感，糊了测不出——防退化自查抓到的盲点。）
  const floatCanvas = makeLayerCanvas(fw, fh, (x, y) =>
    ((x ^ y) & 1) === 1 ? [230, 80, 40, 40 + ((x * 3 + y * 5) % 196)] : [40, 120, 230, 40 + ((x * 3 + y * 5) % 196)]);
  const ftex = texFromCanvas(glctx, floatCanvas);
  // 身份 warp 三采样模式都必须 = drawImage 放 (fx,fy)（无糊、无半像素移）。修半 texel 相位前
  // bilinear/bicubic 在此必炸（fx=0.5 → 2-tap 均值 + 0.5px 左上移，maxΔ 巨大）——回归护栏。
  const ref = document.createElement("canvas"); ref.width = N; ref.height = N;
  const rctx = ref.getContext("2d")!;
  rctx.drawImage(baseCanvas, 0, 0); rctx.drawImage(floatCanvas, fx, fy);
  const refData = rctx.getImageData(0, 0, N, N).data;
  const fplane = prefilterToSplinePlane(floatCanvas.getContext("2d")!.getImageData(0, 0, fw, fh).data, fw, fh);
  const fstex = texFromSplinePlane(glctx, fplane);
  for (const [name, mode] of [["nearest", 0], ["bilinear", 1], ["bicubic", 2], ["spline", 3]] as const) {
    const tree = [{ kind: "leaf", srcIndex: lt.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: true, overlay: null, float: { tex: mode === 3 ? fstex : ftex, srcW: fw, srcH: fh, hinv: rectHinv(fx, fy, fw, fh), mode } }];
    const accum = compositeTree(comp, backend, tree as never, N, N);
    const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
    const { md, at } = maxPremulDiff(refData, glpx, N);
    add(`float:GPU warp pass(身份 ${name}) vs 2D drawImage source-over`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  lt.index.dispose(); glctx.deleteTexture(ftex); glctx.deleteTexture(fstex);

  // clip 层空基底 + float（变换图层组时 clip 层基底被提空）→ 层不渲染但 float 仍显（修「变换组 clip 消失」）。
  const eb = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, makeLayerCanvas(N, N, () => [0, 0, 0, 0])) }, N, N);
  const fc2 = makeLayerCanvas(70, 60, () => [80, 200, 120, 200]); const ftex2 = texFromCanvas(glctx, fc2);
  const tree2 = [
    { kind: "leaf", srcIndex: eb.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: false, overlay: null, float: null },
    { kind: "leaf", srcIndex: eb.index, opacity: 1, mode: "source-over", clip: true, visible: true, hasContent: false, overlay: null, float: { tex: ftex2, srcW: 70, srcH: 60, hinv: rectHinv(40, 35, 70, 60), mode: 0 } },
  ];
  const acc2 = compositeTree(comp, backend, tree2 as never, N, N);
  const glpx2 = readComposite(glctx, comp, acc2, N); glctx.returnFBO(acc2);
  const ref2 = document.createElement("canvas"); ref2.width = N; ref2.height = N;
  const rctx2 = ref2.getContext("2d")!; rctx2.clearRect(0, 0, N, N); rctx2.drawImage(fc2, 40, 35);   // clip 层空基底=不显，仅 float
  const d2 = maxPremulDiff(rctx2.getImageData(0, 0, N, N).data, glpx2, N);
  add("float:clip 层空基底 → float 仍显（修变换组 clip 消失）", d2.md <= 4, `maxΔ=${d2.md} ${d2.md > 4 ? d2.at : ""}`);
  eb.index.dispose(); glctx.deleteTexture(ftex2);
}

// ---- E5b) GPU warp vs CPU renderQuadPerPixel 逐位 golden（扭曲 quad，bilinear + bicubic）----
//   核心证据：WARP_FRAG 的逆单应性 gather + 手写 Catmull-Rom 采样器逐位复刻 CPU。源带 alpha 变化（测 premult）。
// warpToBytes 的 canvas 包装（原 GLCompositor.warpToCanvas；C1 起 src/gl 零 canvas，包装归 harness）。
function warpToCanvasVia(comp: GLCompositor, src: Parameters<GLCompositor["warpToBytes"]>[0], srcW: number, srcH: number, hinv: number[], mode: number, bx: number, by: number, bw: number, bh: number): { canvas: HTMLCanvasElement; dstX: number; dstY: number } | null {
  const r = comp.warpToBytes(src, srcW, srcH, hinv, mode, bx, by, bw, bh);
  if (!r) return null;
  const canvas = document.createElement("canvas"); canvas.width = r.w; canvas.height = r.h;
  canvas.getContext("2d")!.putImageData(new ImageData(r.data, r.w, r.h), 0, 0);
  return { canvas, dstX: r.dstX, dstY: r.dstY };
}

function warpParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 192;
  const backend = glctx.createTileArena(TILE_SIZE, 16) as BrowserTileArena; const pool = new GpuTilePool(backend, backend.capacity); const comp = new GLCompositor(glctx, "f32");
  const baseCanvas = makeLayerCanvas(N, N, () => [30, 30, 30, 255]);   // 不透明底（warp source-over 其上）
  const lt = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, baseCanvas) }, N, N);
  const sw = 64, sh = 48;
  const srcCanvas = makeLayerCanvas(sw, sh, (x, y) => {
    const cell = (((x >> 3) + (y >> 3)) & 1) === 1;       // 8px 棋盘色
    const a = 60 + ((x * 3 + y * 5) % 196);               // alpha 变化
    return cell ? [230, 80, 40, a] : [40, 120, 230, a];
  });
  const srcImg = srcCanvas.getContext("2d")!.getImageData(0, 0, sw, sh);
  const stex = texFromCanvas(glctx, srcCanvas);
  const mesh = [[{ x: 30, y: 40 }, { x: 150, y: 25 }], [{ x: 50, y: 150 }, { x: 170, y: 130 }]];   // 透视扭曲 quad
  const q = quadWarp(mesh as never);
  const splane = prefilterToSplinePlane(srcImg.data, sw, sh);
  const sptex = texFromSplinePlane(glctx, splane);
  for (const [name, mode, sm] of [["bilinear", 1, "bilinear"], ["bicubic", 2, "bicubic"], ["spline", 3, "spline"]] as const) {
    if (!q) { add(`warp:${name} 取 quadWarp`, false, "null"); continue; }
    const tree = [{ kind: "leaf", srcIndex: lt.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: true, overlay: null, float: { tex: mode === 3 ? sptex : stex, srcW: sw, srcH: sh, hinv: q.hinv, mode } }];
    const accum = compositeTree(comp, backend, tree as never, N, N);
    const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
    const rr = renderQuadPerPixel(srcImg, sw, sh, mesh as never, sm, splane);   // CPU 参照（straight）
    const ref = document.createElement("canvas"); ref.width = N; ref.height = N;
    const rctx = ref.getContext("2d")!;
    rctx.drawImage(baseCanvas, 0, 0);
    if (rr) rctx.drawImage(rr.canvas as CanvasImageSource, rr.dstX, rr.dstY);   // warp source-over 底
    const { md, at } = maxPremulDiff(rctx.getImageData(0, 0, N, N).data, glpx, N);
    add(`warp:${name} 扭曲quad GPU vs CPU renderQuadPerPixel`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  }
  // rotsprite（像素完美）：EPX 8× 放大 + nearest。live = 大纹理 mode 0；CPU 参照 = 同一份
  //   rotspriteUpscale 输出上 nearest（shader 无独立 mode，upscale 在 CPU —— 同源零漂移）。
  if (q) {
    const up = rotspriteUpscale(srcImg.data, sw, sh);
    const uptex = texFromU8Plane(glctx, up);
    const upImg = new ImageData(up.data, up.w, up.h);
    const tree = [{ kind: "leaf", srcIndex: lt.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: true, overlay: null, float: { tex: uptex, srcW: up.w, srcH: up.h, hinv: q.hinv, mode: 0 } }];
    const accum = compositeTree(comp, backend, tree as never, N, N);
    const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
    const rr = renderQuadPerPixel(upImg, up.w, up.h, mesh as never, "nearest");
    const ref = document.createElement("canvas"); ref.width = N; ref.height = N;
    const rctx = ref.getContext("2d")!;
    rctx.drawImage(baseCanvas, 0, 0);
    if (rr) rctx.drawImage(rr.canvas as CanvasImageSource, rr.dstX, rr.dstY);
    const { md, at } = maxPremulDiff(rctx.getImageData(0, 0, N, N).data, glpx, N);
    add("warp:rotsprite(EPX8×+nearest) GPU vs CPU", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
    // bake 同路（warpToBytes 的 u8 平面上传分支；canvas 包装是 harness 本地的——C1 起 src/gl 零 canvas）
    const bake = warpToCanvasVia(comp, up, up.w, up.h, q.hinv, 0, q.minX, q.minY, q.maxX - q.minX, q.maxY - q.minY);
    const gpC = document.createElement("canvas"); gpC.width = N; gpC.height = N; const gpx2 = gpC.getContext("2d")!;
    if (bake) gpx2.drawImage(bake.canvas, bake.dstX, bake.dstY);
    const cpC = document.createElement("canvas"); cpC.width = N; cpC.height = N; const cpx2 = cpC.getContext("2d")!;
    if (rr) cpx2.drawImage(rr.canvas as CanvasImageSource, rr.dstX, rr.dstY);
    const d2 = maxPremulDiff(cpx2.getImageData(0, 0, N, N).data, new Uint8Array(gpx2.getImageData(0, 0, N, N).data.buffer), N);
    add("warpbake:commit(rotsprite) GPU warpToCanvas vs CPU", d2.md <= 4, `maxΔ=${d2.md} ${d2.md > 4 ? d2.at : ""}`);
    glctx.deleteTexture(uptex);
  }
  // commit 烤定路径：comp.warpToBytes（straight，无合成）vs CPU renderQuadPerPixel（straight），同 bbox 逐位。
  if (q) {
    for (const [bn, bmode, bsm, bsrc] of [
      ["bicubic", 2, "bicubic", { data: srcImg.data, w: sw, h: sh }],
      ["spline", 3, "spline", splane],
    ] as const) {
      const bake = warpToCanvasVia(comp, bsrc, sw, sh, q.hinv, bmode, q.minX, q.minY, q.maxX - q.minX, q.maxY - q.minY);
      const cpu = renderQuadPerPixel(srcImg, sw, sh, mesh as never, bsm, splane);
      const gpC = document.createElement("canvas"); gpC.width = N; gpC.height = N; const gpx2 = gpC.getContext("2d")!;
      if (bake) gpx2.drawImage(bake.canvas, bake.dstX, bake.dstY);
      const cpC = document.createElement("canvas"); cpC.width = N; cpC.height = N; const cpx2 = cpC.getContext("2d")!;
      if (cpu) cpx2.drawImage(cpu.canvas as CanvasImageSource, cpu.dstX, cpu.dstY);
      const gb = new Uint8Array(gpx2.getImageData(0, 0, N, N).data.buffer);
      const { md, at } = maxPremulDiff(cpx2.getImageData(0, 0, N, N).data, gb, N);
      add(`warpbake:commit(${bn}) GPU warpToCanvas vs CPU renderQuadPerPixel`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
    }
  }
  lt.index.dispose(); glctx.deleteTexture(stex); glctx.deleteTexture(sptex);
}

// ---- E5c) 组变换 clip 浮层 golden：clip 浮层裁到基底浮层 warp 后 alpha（in-shader gather）vs CPU ----
//   基底源 alpha=蒙版形状（左实右透），clip 源全不透明 → clip 应只显在基底实处。两者同 mesh warp。
// ---- E5d) merge-down E2E（v0.6.39 GL 字节合成面）：合并前后整图 composite 逐位不变 ----
//   覆盖：multiply 混合 + opacity + 剪裁 dst-in——merge-down 现在走 renderNodesToBytes（同一 GL 引擎），
//   「合并不改观感」是它的定义性质。
// v2 工件 rig（C3：PaintDoc 拆除后的 fixture；用完 disposeWp2 归还 tile）。
function mkWp2(width: number, height: number) {
  const h = new History({ maxQuotaBytes: 1 << 30, onUnrecoverable: () => {} });
  const wp2 = new PaintingWorkpiece({ undo: h.stack, tree: { width, height } });
  const view = new PaintingView(wp2);
  h.attach(wp2);
  const face = new LayersFace({ history: h, tree: wp2.layerTree, tiles: wp2.layerTiles, port: view, status: () => {} });
  return { h, wp2, view, face };
}
function disposeWp2(rig: { h: History; wp2: PaintingWorkpiece }): void {
  rig.h.stack.clear();
  rig.wp2.load({ width: 4, height: 4, nodes: [{ name: "空", visible: true, opacity: 1, mode: "source-over", clippingMask: false, lockAlpha: false, pixels: null }] });
}

function mergeDownParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 128;
  const { raster } = makeStage(glctx, 512);
  setDocCompositorBytes((nodes, w, h) => raster.compositeToBytes(nodes as never, w, h));
  const rig = mkWp2(N, N);
  const base = rig.view.layers[0];
  const fill = (L: { putImageData: (x: number, y: number, img: unknown) => void }, fn: (x: number, y: number) => number[]) => {
    const d = new Uint8ClampedArray(N * N * 4);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d.set(fn(x, y), (y * N + x) * 4);
    // 令牌外种子（C7 无令牌写硬化后走显式声明态：collector suspend 窗）
    rig.wp2.layerTiles._suspendCollect(true);
    try { L.putImageData(0, 0, { width: N, height: N, data: d }); }
    finally { rig.wp2.layerTiles._suspendCollect(false); }
  };
  fill(base as never, (x, y) => [200, 150, (x * 3) % 256, x < N / 2 ? 255 : ((y * 2) % 200)]);   // 左实右渐变 alpha
  const a = rig.face.addLayer("上");
  const top = (a as { layer: { id: number } }).layer;
  fill(top as never, (x, y) => [(y * 5) % 256, 80, 220, 60 + ((x + y) % 180)]);
  rig.face.setLayerProp(top.id, "mode", "multiply");
  rig.face.setLayerProp(top.id, "opacity", 0.7);
  rig.face.setLayerProp(top.id, "clippingMask", true);
  const before = raster.compositeToBytes(rig.view.layers as never, N, N).data;
  const r = rig.face.mergeDown(top.id) as { ok: boolean; msg?: string };
  add("mergedown:GL 字节面合并成功", r.ok, r.ok ? "" : String(r.msg));
  const after = raster.compositeToBytes(rig.view.layers as never, N, N).data;
  const { md, at } = maxPremulDiff(before, new Uint8Array(after.buffer, after.byteOffset, after.byteLength), N);
  add("mergedown:multiply+opacity+clip 合并前后 composite 不变", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  disposeWp2(rig);
}

function warpClipParity(glctx: BrowserGl2Port, add: Add): void {
  const N = 192;
  const backend = glctx.createTileArena(TILE_SIZE, 16) as BrowserTileArena; const pool = new GpuTilePool(backend, backend.capacity); const comp = new GLCompositor(glctx, "f32");
  const bgCanvas = makeLayerCanvas(N, N, () => [30, 30, 30, 255]);
  const bg = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, bgCanvas) }, N, N);
  const empty = uploadLayerToTiles(glctx, pool, { pixels: pixelsFromCanvas(N, N, 0, 0, makeLayerCanvas(N, N, () => [0, 0, 0, 0])) }, N, N);
  const sw = 64, sh = 48;
  const baseSrc = makeLayerCanvas(sw, sh, (x) => x < sw / 2 ? [40, 120, 230, 255] : [40, 120, 230, 0]);   // 蒙版：左实右透
  const clipSrc = makeLayerCanvas(sw, sh, () => [230, 80, 40, 255]);                                       // clip 内容：全不透明红
  const baseImg = baseSrc.getContext("2d")!.getImageData(0, 0, sw, sh);
  const clipImg = clipSrc.getContext("2d")!.getImageData(0, 0, sw, sh);
  const baseTex = texFromCanvas(glctx, baseSrc), clipTex = texFromCanvas(glctx, clipSrc);
  const mesh = [[{ x: 30, y: 40 }, { x: 150, y: 25 }], [{ x: 50, y: 150 }, { x: 170, y: 130 }]];
  const q = quadWarp(mesh as never);
  if (!q) { add("warpclip 取 quadWarp", false, "null"); return; }
  const baseFD = { tex: baseTex, srcW: sw, srcH: sh, hinv: q.hinv, mode: 2 };
  const clipFD = { tex: clipTex, srcW: sw, srcH: sh, hinv: q.hinv, mode: 2 };
  // 树：bg(底) + 基底叶(空 tile + base float) + clip 叶(空 tile, clip=true, clip float)
  const tree = [
    { kind: "leaf", srcIndex: bg.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: true, overlay: null, float: null },
    { kind: "leaf", srcIndex: empty.index, opacity: 1, mode: "source-over", clip: false, visible: true, hasContent: false, overlay: null, float: baseFD },
    { kind: "leaf", srcIndex: empty.index, opacity: 1, mode: "source-over", clip: true, visible: true, hasContent: false, overlay: null, float: clipFD },
  ];
  const accum = compositeTree(comp, backend, tree as never, N, N);
  const glpx = readComposite(glctx, comp, accum, N); glctx.returnFBO(accum);
  // CPU 参照：base/clip 各 warp（同 mesh → 同 dst），clip 用 base alpha destination-in，再依次 source-over 底。
  const bw = renderQuadPerPixel(baseImg, sw, sh, mesh as never, "bicubic");
  const cw = renderQuadPerPixel(clipImg, sw, sh, mesh as never, "bicubic");
  const ref = document.createElement("canvas"); ref.width = N; ref.height = N; const rctx = ref.getContext("2d")!;
  rctx.drawImage(bgCanvas, 0, 0);
  if (bw) rctx.drawImage(bw.canvas as CanvasImageSource, bw.dstX, bw.dstY);   // 基底浮层
  if (cw && bw) {
    const cl = document.createElement("canvas"); cl.width = cw.canvas.width; cl.height = cw.canvas.height;
    const cc = cl.getContext("2d")!;
    cc.drawImage(cw.canvas as CanvasImageSource, 0, 0);
    cc.globalCompositeOperation = "destination-in";
    cc.drawImage(bw.canvas as CanvasImageSource, bw.dstX - cw.dstX, bw.dstY - cw.dstY);   // base alpha 蒙版（同 mesh 一般同偏移）
    rctx.drawImage(cl, cw.dstX, cw.dstY);
  }
  const { md, at } = maxPremulDiff(rctx.getImageData(0, 0, N, N).data, glpx, N);
  add("warpclip:组变换 clip 浮层裁基底 GPU vs CPU", md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
  bg.index.dispose(); empty.index.dispose(); glctx.deleteTexture(baseTex); glctx.deleteTexture(clipTex);
}

// ---- E3) 全管线 golden：真 BrushEngine 描边 → collectStamps → GPU 栅格 vs 解析公式参照 ----
//   验证「手感数学(CPU 出 stamp 列表) + GPU 栅格」整条管线：collectStamps 的 stamp（_walkStamps 间距 +
//   _stampParams 压感/taper）经 GPU 栅格，== 同 stamp 列表的解析 falloff（wash:max / buildup:over）。
//   v351：旧 CPU overlay/buffer 路径已归档（→ ARCHIVE），参照改由解析公式重算同一 stamp 列表（doc 坐标偏移），
//   不再读 getLiveOverlay。wash + buildup 两侧现都解析 → 都是真 gate（旧 buildup 缓存重采样发散已随 CPU 路径消失）。
function brushPipeDiff(glctx: BrowserGl2Port, ras: GLStampRasterizer, mode: string): { md: number; bw: number; ai: number } | null {
  const rig = mkWp2(512, 512);
  const eng = new BrushEngine();
  const s = resolveBrush({ size: 36, color: "#cc4488", preset: { shape: { kind: "round", hardness: 0.35 }, compositeMode: mode, spacing: 0.08 } });
  eng.beginStroke(rig.view.layers[0], s, 80, 90, 1.0, "brush");
  eng.extendStroke(160, 110, 0.95); eng.extendStroke(240, 180, 0.8); eng.extendStroke(320, 150, 0.6);
  const cs = eng.collectStamps();
  if (!cs || !cs.stamps.length) { disposeWp2(rig); return null; }
  const bw = cs.bw, bh = cs.bh, buildup = cs.shape.buildup;
  const color = cs.shape.color, hardness = cs.shape.hardness;
  const aspect = cs.shape.aspect ?? 1, rotation = cs.shape.rotation ?? 0;
  // CPU 参照（预乘）：把 stamps 按解析 falloff 栅格进 bbox（同 cpuStampRef，矩形 + doc 坐标偏移 cs.bx/by）。
  const cpu = new Uint8ClampedArray(bw * bh * 4);
  for (let py = 0; py < bh; py++) for (let px = 0; px < bw; px++) {
    const i = (py * bw + px) * 4;
    const dx0 = px + 0.5 + cs.bx, dy0 = py + 0.5 + cs.by;   // doc 坐标（栅格器同映射）
    if (buildup) {
      let ar = 0, ag = 0, ab = 0, aa = 0;
      for (const st of cs.stamps) {
        const sa = st.alpha * shapeAlpha(ellipDist(dx0 - st.x, dy0 - st.y, aspect, rotation), st.size / 2, hardness);
        if (sa <= 0) continue;
        ar = color[0] * sa + ar * (1 - sa); ag = color[1] * sa + ag * (1 - sa);
        ab = color[2] * sa + ab * (1 - sa); aa = sa + aa * (1 - sa);
      }
      cpu[i] = Math.round(ar * 255); cpu[i + 1] = Math.round(ag * 255); cpu[i + 2] = Math.round(ab * 255); cpu[i + 3] = Math.round(aa * 255);
    } else {
      let a = 0;
      for (const st of cs.stamps) a = Math.max(a, st.alpha * shapeAlpha(ellipDist(dx0 - st.x, dy0 - st.y, aspect, rotation), st.size / 2, hardness));
      cpu[i] = Math.round(color[0] * a * 255); cpu[i + 1] = Math.round(color[1] * a * 255); cpu[i + 2] = Math.round(color[2] * a * 255); cpu[i + 3] = Math.round(a * 255);
    }
  }
  const fbo = ras.rasterize(cs.stamps, cs.shape, cs.bx, cs.by, bw, bh);
  const gpu = readFBO(glctx, fbo, bw, bh);
  glctx.returnFBO(fbo);
  let md = 0, ai = 0;
  for (let i = 0; i < bw * bh * 4; i++) { const d = Math.abs(cpu[i] - gpu[i]); if (d > md) { md = d; ai = i - (i % 4); } }
  disposeWp2(rig);
  return { md, bw, ai };
}
function brushPipelineParity(glctx: BrowserGl2Port, add: Add): void {
  const ras = new GLStampRasterizer(glctx);
  for (const mode of ["wash", "buildup"]) {
    const r = brushPipeDiff(glctx, ras, mode);
    if (!r) { add(`brushpipe:${mode} 取 stamps`, false, "null"); continue; }
    const p = r.ai / 4;
    add(`brushpipe:${mode} 真笔 collectStamps→GPU vs 解析公式`, r.md <= 4, `maxΔ=${r.md} @(${p % r.bw},${Math.floor(p / r.bw)})`);
  }
}

// ---- H) C8 ⑤ 三方 golden：真 GPU（SwiftShader/CI 或真机 GPU）vs SoftGl2Port（迂腐软实现）vs
//        2D/解析参照，**同一页同一份场景**对拍。SoftGl2 是纯 TS——它在 node 侧是 MCP/headless 的
//        栅格真身，这里验它与真 GPU 在真消费类（GLStampRasterizer/GLCompositor/RasterService）
//        全链上 ±ε 一致（ADR-0009：f16 舍入/光栅 tie-break 不复刻，golden ±ε 吸收）。----
function softTripartite(glctx: BrowserGl2Port, add: Add): void {
  const soft = new SoftGl2Port();

  // ① stamp 栅格（wash/buildup + 椭圆）：GL vs Soft vs 解析公式
  {
    const NS = 128;
    const rasG = new GLStampRasterizer(glctx);
    const rasS = new GLStampRasterizer(soft);
    const color: [number, number, number] = [0.2, 0.6, 0.9];
    const stamps: Stamp[] = [
      { x: 40, y: 40, size: 50, alpha: 0.6 },
      { x: 70, y: 55, size: 40, alpha: 0.5 },
      { x: 55, y: 80, size: 60, alpha: 0.7 },
    ];
    for (const [name, shape] of [
      ["wash", { hardness: 0.3, color, buildup: false }],
      ["buildup", { hardness: 0.3, color, buildup: true }],
      ["wash椭圆", { hardness: 0.4, color, buildup: false, aspect: 2.2, rotation: 0.6 }],
    ] as const) {
      const fg = rasG.rasterize(stamps, shape, 0, 0, NS, NS);
      const pg = glctx.readPixels(fg, 0, 0, NS, NS); glctx.returnFBO(fg);
      const fs = rasS.rasterize(stamps, shape, 0, 0, NS, NS);
      const ps = soft.readPixels(fs, 0, 0, NS, NS); soft.returnFBO(fs);
      const ref = cpuStampRef(NS, stamps, color, shape.hardness, shape.buildup,
        (shape as { aspect?: number }).aspect ?? 1, (shape as { rotation?: number }).rotation ?? 0);
      const sVsRef = maxByteDiff(ref, ps, NS);
      const gVsS = maxByteDiff(new Uint8ClampedArray(ps.buffer, ps.byteOffset, ps.byteLength), pg, NS);
      add(`tri:stamp ${name} Soft vs 解析`, sVsRef.md <= 1, `maxΔ=${sVsRef.md} ${sVsRef.md > 1 ? sVsRef.at : ""}`);
      add(`tri:stamp ${name} GL vs Soft`, gVsS.md <= 4, `maxΔ=${gVsS.md} ${gVsS.md > 4 ? gVsS.at : ""}`);
    }
  }

  // ② 合成 blend（u8 显示精度，单 tile）：GL vs Soft vs Canvas2D（W3C 同规范）
  {
    const n = TILE_SIZE;
    const bd = makeImg(n, (x, y) => [8 + (x % 240), 8 + (y % 240), 8 + ((x + y) % 240), 160 + ((x * 7) % 80)]);
    const src = makeImg(n, (x, y) => [247 - (y % 240), 8 + (x % 240), 8 + ((x * y) % 240), 48 + ((y * 5) % 192)]);
    const opacity = 0.8;
    const runPort = (port: Gl2Port, mode: string): Uint8Array => {
      const arena = port.createTileArena(TILE_SIZE, 4);
      arena.uploadSlice(0, bd); arena.uploadSlice(1, src);
      const comp = new GLCompositor(port, "u8");
      const i0 = idx1(port, 0), i1 = idx1(port, 1);
      const accum = compositeTree(comp, arena, [L(i0, 1, "source-over"), L(i1, opacity, mode)], n, n);
      const px = readComposite(port, comp, accum, n);
      port.returnFBO(accum); i0.dispose(); i1.dispose(); arena.dispose();
      return px;
    };
    for (const mode of ["source-over", "multiply", "screen", "color-dodge", "overlay"]) {
      const pg = runPort(glctx, mode);
      const ps = runPort(soft, mode);
      const ref = canvas2dRef(n, bd, src, mode, opacity);
      const tol = tolFor(mode);
      const sVsRef = maxPremulDiff(ref, ps, n);
      const gVsS = maxPremulDiff(new Uint8ClampedArray(ps.buffer, ps.byteOffset, ps.byteLength), pg, n);
      add(`tri:blend ${mode} Soft vs Canvas2D`, sVsRef.md <= tol, `maxΔ=${sVsRef.md} ${sVsRef.md > tol ? sVsRef.at : ""}`);
      add(`tri:blend ${mode} GL vs Soft`, gVsS.md <= tol, `maxΔ=${gVsS.md} ${gVsS.md > tol ? gVsS.at : ""}`);
    }
  }

  // ③ bakeStamps 笔迹烤定全链（RasterService/GlRoom 真消费装配，双 Port 同源 LayerPixels）：
  //    落层字节 GL vs Soft ±4（预乘多级量化）。这是 MCP/headless 栅格域与真机 GPU 的等价性主锚。
  {
    const N = 512;
    const stamps: { x: number; y: number; size: number; alpha: number }[] = [];
    for (let i = 0; i < 8; i++) stamps.push({ x: 80 + i * 16, y: 90 + i * 14, size: 48, alpha: 0.85 });
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const s of stamps) { const r = s.size / 2 + 1; x0 = Math.min(x0, s.x - r); y0 = Math.min(y0, s.y - r); x1 = Math.max(x1, s.x + r); y1 = Math.max(y1, s.y + r); }
    const bx = Math.max(0, Math.floor(x0)), by = Math.max(0, Math.floor(y0));
    const bw = Math.min(N, Math.ceil(x1)) - bx, bh = Math.min(N, Math.ceil(y1)) - by;
    const selData = new Uint8Array(bw * bh);
    for (let y = 0; y < bh; y++) for (let x = 0; x < Math.floor(bw / 2); x++) selData[y * bw + x] = 255;
    const cases = [
      { name: "wash", buildup: false, erase: false, blendMode: "source-over", lockAlpha: false, sel: false, opacity: 0.7 },
      { name: "buildup", buildup: true, erase: false, blendMode: "source-over", lockAlpha: false, sel: false, opacity: 1 },
      { name: "multiply+lockAlpha+selMask", buildup: false, erase: false, blendMode: "multiply", lockAlpha: true, sel: true, opacity: 0.9 },
    ];
    let id = 900;
    for (const c of cases) {
      id++;
      const cBase = makeLayerCanvas(N, N, (x, y) => [80 + (x % 120), 90 + (y % 100), 140, (x + y) % 3 === 0 ? 0 : 230]);
      const ov = (layerId: number) => ({
        stamps, shape: { hardness: 0.6, color: [0.9, 0.3, 0.2] as [number, number, number], buildup: c.buildup },
        bx, by, bw, bh, layerId, opacity: c.opacity, erase: c.erase, blendMode: c.blendMode,
        lockAlpha: c.lockAlpha, selMask: c.sel ? { data: selData, ox: bx, oy: by, ow: bw, oh: bh } : null,
      });
      const runBake = (port: Gl2Port): Uint8ClampedArray => {
        const room = new GlRoom(port, 512);
        const raster = new RasterService(room);
        const pixels = pixelsFromCanvas(N, N, 0, 0, cBase);
        const ok = raster.bakeStamps(id, pixels, ov(id) as never, N, N, (px, x, y, w, h) => pixels.applyRegionDiff(x, y, w, h, px));
        const bytes = ok ? pixels.getRegion(0, 0, N, N) : new Uint8ClampedArray(0);
        pixels.dispose();
        room.dispose();
        return bytes;
      };
      const bytesG = runBake(glctx);
      const bytesS = runBake(soft);
      if (!bytesG.length || !bytesS.length) { add(`tri:bake ${c.name}`, false, "bake 失败"); continue; }
      // 预乘域对比（straight 低 α 处 unpremult 病态放大 LSB）。
      const { md, at } = maxPremulDiff(bytesS, new Uint8Array(bytesG.buffer, bytesG.byteOffset, bytesG.byteLength), N);
      add(`tri:bake ${c.name} GL vs Soft（落层字节）`, md <= 4, `maxΔ=${md} ${md > 4 ? at : ""}`);
    }
  }
}

// ---- 1-4d 第 6 条：增量合成在真显卡上（实例化画行段的那条路只有真显卡走）= 整张重合，逐字节 ----
//   两块画板吃同一份层像素和同一张外来薄层（真 WebGLTexture，每步重传）：一块走增量（markChanged 报块），一块每步 markContentDirty 强制整张。
// 落层只读回报的格（CatsUp 1-4d 第 8 条；真显卡）：同一层、同一片薄层，报格 vs 读整个方框，写回的图层逐字节一样、走了只读格；
//   少报一段真变了的 → box-unreported、写回一样；假叠法（合出来的那张在 α = 0 的一格里被改了）→ 核对片查得出。
function bakeCellsParity(glctx: BrowserGl2Port, add: Add): void {
  let seed = 31; const R = (): number => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  let same = 0, cells = 0, unrep = 0, fake = 0, total = 0, firstBad = "";
  for (let s = 0; s < 6; s++) {
    const W = 120 + Math.floor(R() * 300), H = 90 + Math.floor(R() * 300), base = new Uint8ClampedArray(W * H * 4), ov = new Uint8Array(W * H * 4), dc = new DirtyCells(W, H);
    for (let k = 0; k < 5; k++) { const x0 = Math.floor(R() * W), y0 = Math.floor(R() * H), w = 1 + Math.floor(R() * W / 2), h = 1 + Math.floor(R() * H / 2), c = [R() * 255, R() * 255, R() * 255, R() < 0.5 ? 255 : 60 + R() * 180];
      for (let y = y0; y < Math.min(H, y0 + h); y++) for (let x = x0; x < Math.min(W, x0 + w); x++) { const i = (y * W + x) * 4; base[i] = c[0]; base[i + 1] = c[1]; base[i + 2] = c[2]; base[i + 3] = c[3]; } }
    let bx0 = Infinity, by0 = Infinity, bx1 = -1, by1 = -1;
    for (let k = 0; k < 5; k++) { const x0 = Math.floor(R() * (W - 2)), y0 = Math.floor(R() * (H - 2)), w = 2 + Math.floor(R() * 12), h = 2 + Math.floor(R() * 12), a = 40 + Math.floor(R() * 215), c = [R(), R(), R()];
      for (let y = y0; y < Math.min(H, y0 + h); y++) for (let x = x0; x < Math.min(W, x0 + w); x++) { const i = (y * W + x) * 4; ov[i] = Math.round(c[0] * a); ov[i + 1] = Math.round(c[1] * a); ov[i + 2] = Math.round(c[2] * a); ov[i + 3] = a; }
      dc.mark(x0, y0, w, h); bx0 = Math.min(bx0, x0); by0 = Math.min(by0, y0); bx1 = Math.max(bx1, Math.min(W, x0 + w)); by1 = Math.max(by1, Math.min(H, y0 + h)); }
    const t = glctx.createTexture(); glctx.uploadTexture(t, "rgba8", W, H, ov);
    const ext = glctx.wrapExternal({ gl: (t as unknown as { tex: WebGLTexture }).tex, w: W, h: H, prec: "u8" });
    const run = (cellsArg: DirtyCells | null, inject: { x: number; y: number; w: number; h: number } | null) => {
      const board = new GLBoard(glctx, 64), lp = new LayerPixels(W, H); lp.putRegion(0, 0, W, H, base);
      if (inject) { const comp = (board as unknown as { _room: { comp: GLCompositor } })._room.comp, orig = comp.finishAcc.bind(comp); let first = true;
        comp.finishAcc = (acc) => { const f = orig(acc); if (first) { first = false; comp.setRects([inject]); comp.fillBg(f, W, H, [0.2, 0.4, 0.6, 1]); comp.setRects(null); } return f; }; }
      const ovIn = { kind: "host" as const, tex: ext, bx: bx0, by: by0, bw: bx1 - bx0, bh: by1 - by0, layerId: 1, opacity: 1, erase: false, blendMode: "source-over", lockAlpha: false, selMask: null, ...(cellsArg ? { cells: cellsArg } : {}) };
      board.commitBrushStroke(1, lp, ovIn as never, W, H, (px, x, y, w, h) => lp.applyRegionDiff(x, y, w, h, px));
      const out = { bytes: lp.getRegion(0, 0, W, H), path: board.lastBake?.path ?? "none" };
      lp.dispose(); board.dispose();
      return out;
    };
    // 看得见的一样：前后都全透明的像素颜色不论（读整个方框那条路合成一遍会把它的颜色归 0）
    const eqB = (a: Uint8ClampedArray, b: Uint8ClampedArray) => { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i += 4) { if (a[i + 3] === 0 && b[i + 3] === 0) continue; if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || a[i + 3] !== b[i + 3]) return false; } return true; };
    const box = run(null, null), cel = run(dc, null);
    total++; if (eqB(box.bytes, cel.bytes)) same++; else firstBad ||= `场景 ${s}（${W}×${H}）：报格写回的和读方框不一样`;
    if (cel.path === "cells") cells++;
    const runs = dc.runs();
    if (runs.length > 1) {   // 少报第一段（那一段有墨 = 真变了）
      const part = new DirtyCells(W, H); for (const r of runs.slice(1)) part.mark(r.x, r.y, r.w, r.h);
      const u = run(part, null);
      if (u.path === "box-unreported" && eqB(u.bytes, box.bytes)) unrep++; else if (u.path !== "box") firstBad ||= `场景 ${s}：少报一段走了 ${u.path}`;
    }
    // 假叠法：方框左上角那一格（没墨就挑它）被改
    const ix = bx0, iy = by0, inj = { x: ix, y: iy, w: Math.min(8 - (ix % 8), bx1 - ix), h: Math.min(8 - (iy % 8), by1 - iy) };
    let inked = false; for (let y = iy - (iy % 8); y < Math.min(H, iy - (iy % 8) + 8); y++) for (let x = ix - (ix % 8); x < Math.min(W, ix - (ix % 8) + 8); x++) if (ov[(y * W + x) * 4 + 3]) inked = true;
    if (!inked) { const fb = run(null, inj), fc = run(dc, inj); if (fc.path === "box-unreported" && eqB(fb.bytes, fc.bytes)) fake++; else if (fc.path !== "box") firstBad ||= `场景 ${s}：假叠法走了 ${fc.path}`; }
    glctx.deleteTexture(t);
  }
  add("bake-cells: 报格 = 读整个方框（真显卡，逐字节）", same === total && !firstBad, firstBad || `${total} 个场景全一样`);
  add("bake-cells: 真的走了只读格", cells >= 3, `只读格 ${cells} / ${total}`);
  add("bake-cells: 少报真变了的一段 / 假叠法 → 查得出、写回一样", unrep >= 2 && fake >= 1, `少报 ${unrep} 次、假叠法 ${fake} 次`);
}

// target = 薄层挂在哪一层：2 = 组里那层（底下那层和底色烤进缓存段）；1 = 最底下那层（底色在增量里现铺 = CatsUp 的形状；2026-11-11 底色取整那个毛病只在这一种里露）
function incrementalParity(glctx: BrowserGl2Port, add: Add, target: 1 | 2 = 2): void {
  const W = 93, H = 71;
  let seed = 11; const R = (): number => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const lps: LayerPixels[] = [];
  const leaf = (id: number, mode: string): { isGroup: false; id: number; opacity: number; mode: string; clippingMask: boolean; visible: boolean; pixels: LayerPixels } => {
    const lp = new LayerPixels(W, H), b = new Uint8ClampedArray(W * H * 4);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; b[i] = (x * 7 + id * 40) & 255; b[i + 1] = (y * 5) & 255; b[i + 2] = 120; b[i + 3] = ((x + y + id) % 3) ? 255 : 140; }
    lp.putRegion(0, 0, W, H, b); lps.push(lp);
    return { isGroup: false, id, opacity: 1, mode, clippingMask: false, visible: true, pixels: lp };
  };
  const doc = { layers: [leaf(1, "source-over"), { isGroup: true as const, id: 9, opacity: 0.8, mode: "pass-through", clippingMask: false, visible: true, children: [leaf(2, "multiply"), leaf(3, "screen")] }], width: W, height: H };
  const px = new Uint8Array(W * H * 4), t = glctx.createTexture();
  glctx.uploadTexture(t, "rgba8", W, H, px);
  const glTex = (t as unknown as { tex: WebGLTexture }).tex;
  const extA = glctx.wrapExternal({ gl: glTex, w: W, h: H, prec: "u8" }), extB = glctx.wrapExternal({ gl: glTex, w: W, h: H, prec: "u8" });
  // 两块板共用一个显卡接口（同一个图块池）：交替着跑，整张那块每步重建会把增量那块的缓存段挤掉（那时增量正确地退回整张）。
  //   所以先跑增量那块一整串（记下每步的薄层像素和结果），再让整张那块按同样的薄层重放一遍比
  const box = { bx: 10, by: 8, bw: 30, bh: 25 };
  const ov = (tex: unknown, b: typeof box) => ({ kind: "host" as const, tex: tex as never, ...b, layerId: target, opacity: 1, erase: false, blendMode: "source-over", lockAlpha: false, selMask: null });
  type Bg = string | readonly [number, number, number, number];
  const steps: { px: Uint8Array; box: typeof box; bg: Bg; out: Uint8Array | null; path: string }[] = [];
  let rectsRuns = 0, bad = 0, firstBad = "";
  const inc = new GLBoard(glctx, 64);
  try {
    for (let s = 0; s < 40; s++) {
      const n = s % 9 === 0 ? 25 : 1 + Math.floor(R() * 4);
      for (let k = 0; k < n; k++) {
        const x = Math.floor(R() * (W + 8)) - 4, y = Math.floor(R() * (H + 8)) - 4, w = 1 + Math.floor(R() * 12), h = 1 + Math.floor(R() * 12), a = 40 + Math.floor(R() * 215), c = [R(), R(), R()];
        for (let yy = Math.max(0, y); yy < Math.min(H, y + h); yy++) for (let xx = Math.max(0, x); xx < Math.min(W, x + w); xx++) { const i = (yy * W + xx) * 4; px[i] = Math.round(c[0] * a); px[i + 1] = Math.round(c[1] * a); px[i + 2] = Math.round(c[2] * a); px[i + 3] = a; }
        extA.markChanged(x, y, w, h);
      }
      if (s % 7 === 3) { box.bw = Math.min(W - box.bx, box.bw + 9); box.bh = Math.min(H - box.by, box.bh + 6); }
      // 换底 = 计划签名变 = 整张；别的步同一个底 = 能增量。后一半用落在半格上的浮点底色（0.3 × 255 = 76.5：清屏和着色器取整方向不一样，CatsUp 的底色就是这种；2026-11-11）
      const bg: Bg = s % 11 === 5 ? "checker" : s < 20 ? "#ffffff" : [0.3, 0.5, 0.7, 1];
      glctx.uploadTexture(t, "rgba8", W, H, px);
      const fa = inc.composite(doc, bg, [], [ov(extA, box)]);
      const path = (inc as unknown as { _tree: { lastPath: { path: string } } })._tree.lastPath.path;
      if (path === "rects") rectsRuns++;
      steps.push({ px: px.slice(), box: { ...box }, bg, out: fa ? glctx.readPixels(fa, 0, 0, W, H) : null, path });
    }
  } finally { inc.dispose(); }
  const ref = new GLBoard(glctx, 64);
  try {
    steps.forEach((st, s) => {
      glctx.uploadTexture(t, "rgba8", W, H, st.px);
      ref.markContentDirty();
      const fb = ref.composite(doc, st.bg, [], [ov(extB, st.box)]);
      if (!st.out || !fb) { bad++; firstBad ||= `第 ${s} 步合成没出图`; return; }
      const b = glctx.readPixels(fb, 0, 0, W, H);
      for (let i = 0; i < b.length; i++) if (st.out[i] !== b[i]) { bad++; firstBad ||= `第 ${s} 步（${st.path}）(${(i >> 2) % W}, ${Math.floor((i >> 2) / W)}) ${st.out[i]} ≠ ${b[i]}`; break; }
    });
  } finally { for (const lp of lps) lp.dispose(); ref.dispose(); }
  const tag = target === 1 ? "（薄层在最底下那层：底色现铺）" : "";
  add(`incremental${tag}: 增量 = 整张（真显卡，逐字节）`, bad === 0, bad ? firstBad : `40 步全一样（${steps.map((x) => x.path[0]).join("")}）`);
  add(`incremental${tag}: 真的走了只合脏格那条路`, rectsRuns >= 15, `rects ${rectsRuns} 步`);
}

// ---- I) C8 ⑥ arena 租户记账（BrowserGl2Port 真 GL 面；SoftGl2 面在 node soft-gl2-port.test）----
function arenaAccounting(glctx: BrowserGl2Port, add: Add): void {
  const st0 = glctx.arenaStats;
  const a = glctx.createTileArena(TILE_SIZE, 4);
  const grew = glctx.arenaStats.count === st0.count + 1
    && glctx.arenaStats.bytes === st0.bytes + 4 * TILE_SIZE * TILE_SIZE * 4;
  add("arena:createTileArena 记账 +1（count+bytes）", grew, `count ${st0.count}→${glctx.arenaStats.count}`);
  a.dispose();
  let threw = false;
  try { a.uploadSlice(0, new Uint8Array(GPU_TILE_BYTES)); } catch { threw = true; }
  add("arena:dispose 退租归账 + 用死租约响亮 throw", glctx.arenaStats.count === st0.count && threw,
    `count=${glctx.arenaStats.count} threw=${threw}`);
  a.dispose();   // 幂等（不再减账）
  add("arena:二次 dispose 幂等", glctx.arenaStats.count === st0.count, `count=${glctx.arenaStats.count}`);
}

// ---- C9：<wp-reference-window> 组件冒烟（真浏览器才有 custom elements + shadow DOM，node 测不到）。
//   锚：define/挂载、位图渲染读回、用户交互发事件 vs 程序性 set 静默（家族组件约定的核心语义）、
//   吸色事件、live provider 路径、live 属性反射。----
const nextFrames = (n: number) => new Promise<void>((res) => {
  const step = (k: number) => (k <= 0 ? res() : requestAnimationFrame(() => step(k - 1)));
  step(n);
});
async function referenceComponentCheck(add: Add): Promise<void> {
  const el = document.createElement("wp-reference-window") as WpReferenceWindow;
  document.body.appendChild(el);
  try {
    add("component:define+shadow", !!customElements.get("wp-reference-window") && !!el.shadowRoot);
    el.open = true;   // 程序性开窗（宿主 apply-on-load 路径）
    await nextFrames(2);   // RO 异步 → canvas 尺寸就位
    const r0 = el.getBoundingClientRect();
    add("component:open→可见有尺寸", r0.width >= 160 && r0.height >= 160, `${r0.width}×${r0.height}`);

    let vpEvents = 0;
    el.addEventListener("viewportchange", () => vpEvents++);

    // 静态位图（0830 多参考 API）：addImage 程序性追加（静默：不发 viewportchange）→ 中心读回红
    const src = document.createElement("canvas"); src.width = 32; src.height = 32;
    const sctx = src.getContext("2d")!; sctx.fillStyle = "#ff0000"; sctx.fillRect(0, 0, 32, 32);
    el.addImage(src, null);
    const evAfterFit = vpEvents;
    await nextFrames(3);
    const cv = el.shadowRoot!.querySelector("canvas") as HTMLCanvasElement;
    const cctx = cv.getContext("2d")!;
    const mid = cctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
    add("component:bitmap 渲染中心=红", mid[0] > 200 && mid[1] < 60 && mid[2] < 60, `[${mid[0]},${mid[1]},${mid[2]}]`);

    // 用户交互（wheel zoom）→ viewportchange
    const cr = cv.getBoundingClientRect();
    const scale0 = el.viewport.scale;
    cv.dispatchEvent(new WheelEvent("wheel", { deltaY: -120, clientX: cr.left + cr.width / 2, clientY: cr.top + cr.height / 2, bubbles: true, cancelable: true }));
    add("component:wheel→zoom+发事件", el.viewport.scale > scale0 && vpEvents === evAfterFit + 1,
      `scale ${scale0.toFixed(3)}→${el.viewport.scale.toFixed(3)} ev=${vpEvents}`);

    // 程序性属性下灌不发事件（约定核心）
    const evBefore = vpEvents;
    el.viewport = { tx: cr.width / 2, ty: cr.height / 2, scale: 4, rot: 0 };
    add("component:程序性 viewport set 静默", vpEvents === evBefore && el.viewport.scale === 4);

    // 平移护栏（0830）：程序性把图丢到画布外远处（不护，信任回灌）→ 一次 wheel 用户交互 → 钳回可见
    el.viewport = { tx: 99999, ty: -99999, scale: 4, rot: 0 };
    cv.dispatchEvent(new WheelEvent("wheel", { deltaY: 10, clientX: cr.left + 5, clientY: cr.top + 5, bubbles: true, cancelable: true }));
    const vpc = el.viewport;
    add("component:平移护栏→图钳回画布可见", vpc.tx < cr.width + 200 && vpc.ty > -200, `tx=${vpc.tx.toFixed(0)} ty=${vpc.ty.toFixed(0)}`);
    // 1:1 像素：scale = 1/dpr、rot 归零、发事件
    const ev11 = vpEvents;
    el.oneToOne();
    add("component:1:1 像素", Math.abs(el.viewport.scale - 1 / (window.devicePixelRatio || 1)) < 1e-9 && el.viewport.rot === 0 && vpEvents === ev11 + 1,
      `scale=${el.viewport.scale} ev=${vpEvents}`);
    el.viewport = { tx: cr.width / 2, ty: cr.height / 2, scale: 4, rot: 0 };   // 回到吸色用例的已知态

    // 吸色：pick 属性 + pointerdown → colorpick(hex=红)
    let pickHex: string | null | undefined;
    el.addEventListener("colorpick", (e) => { pickHex = (e as CustomEvent).detail.hex; });
    el.setAttribute("pick", "");
    await nextFrames(2);
    cv.dispatchEvent(new PointerEvent("pointerdown", { pointerId: 7, clientX: cr.left + cr.width / 2, clientY: cr.top + cr.height / 2, bubbles: true, cancelable: true }));
    cv.dispatchEvent(new PointerEvent("pointerup", { pointerId: 7, clientX: cr.left + cr.width / 2, clientY: cr.top + cr.height / 2, bubbles: true, cancelable: true }));
    add("component:pick→colorpick=红", pickHex === "#ff0000", String(pickHex));
    el.removeAttribute("pick");

    // live 页（0830）：liveProvider 端口 + showLive 追加为第二页 → 渲染=绿；chip 翻页回图页=红
    const live = document.createElement("canvas"); live.width = 16; live.height = 16;
    const lctx = live.getContext("2d")!; lctx.fillStyle = "#00ff00"; lctx.fillRect(0, 0, 16, 16);
    el.liveProvider = () => live;
    el.showLive();
    await nextFrames(3);
    const mid2 = cctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
    add("component:live 页渲染=绿", mid2[1] > 200 && mid2[0] < 60, `[${mid2[0]},${mid2[1]},${mid2[2]}]`);
    add("component:live 页语义+双页", el.live && el.itemCount === 2, `live=${el.live} n=${el.itemCount}`);
    // chips 翻页（用户路径 → itemschange）：点 › 回到图页
    let itemsEv = 0;
    el.addEventListener("itemschange", () => itemsEv++);
    const chipNext = el.shadowRoot!.querySelector('[data-page="1"]') as HTMLElement;
    add("component:N>1 露出翻页 chips", !!chipNext && !el.shadowRoot!.querySelector(".chips")!.classList.contains("hidden"));
    chipNext.click();
    await nextFrames(3);
    const mid3 = cctx.getImageData(cv.width >> 1, cv.height >> 1, 1, 1).data;
    add("component:chip 翻页→回图页+发 itemschange", !el.live && itemsEv === 1 && mid3[0] > 200, `live=${el.live} ev=${itemsEv} [${mid3[0]},${mid3[1]},${mid3[2]}]`);

    // 拖动把手（0830 user：左上角点阵拖动区；＋退回纯菜单）：拖 .move → 窗动、菜单不开；点 ＋ → 菜单开
    //   菜单 2026-09-02 起不在 shadow 里（宿主经 menuPort 注入 popup-menu）——smoke 页没宿主，注入一个假端口数开合
    //   （2026-09-18 修：旧 check 查 shadow 里的 .menu → null.classList，v0.12.20 起基线红，总账 #70）。
    {
      let menuOpens = 0, menuIsOpen = false;
      el.menuPort = () => {
        if (menuIsOpen) { menuIsOpen = false; return null; }   // toggle 语义：同锚已开 → 关并返回 null
        menuOpens++; menuIsOpen = true;
        return { close() { menuIsOpen = false; }, refresh() {}, get isOpen() { return menuIsOpen; } };
      };
      const move = el.shadowRoot!.querySelector(".move") as HTMLElement;
      const mr = move.getBoundingClientRect();
      const r0 = el.getBoundingClientRect();
      const mx0 = mr.left + mr.width / 2, my0 = mr.top + mr.height / 2;
      const mk = (type: string, x: number, y: number) => new PointerEvent(type, { pointerId: 11, pointerType: "mouse", clientX: x, clientY: y, bubbles: true, cancelable: true, isPrimary: true });
      move.dispatchEvent(mk("pointerdown", mx0, my0));
      move.dispatchEvent(mk("pointermove", mx0 + 40, my0 + 30));
      move.dispatchEvent(mk("pointermove", mx0 + 60, my0 + 50));
      move.dispatchEvent(mk("pointerup", mx0 + 60, my0 + 50));
      await nextFrames(2);
      const r1 = el.getBoundingClientRect();
      const menuHidden = menuOpens === 0 && !menuIsOpen;
      add("component:点阵把手拖=拖窗且不开菜单", Math.abs((r1.left - r0.left) - 60) < 2 && Math.abs((r1.top - r0.top) - 50) < 2 && menuHidden,
        `Δ=${(r1.left - r0.left).toFixed(0)},${(r1.top - r0.top).toFixed(0)} menuHidden=${menuHidden}`);
      const plus = el.shadowRoot!.querySelector(".plus") as HTMLElement;
      plus.click();
      const menuOpen = menuOpens === 1 && menuIsOpen;
      add("component:＋点击=开菜单（经 menuPort）", menuOpen, `opens=${menuOpens}`);
      plus.click();   // 再点收起，回到已知态
      // 图标 SSoT：组件不再自绘——smoke 页没有宿主 sprite → 必须是虚线占位（data-icon-missing），不是自绘几何
      const missing = el.shadowRoot!.querySelectorAll("[data-icon-missing]").length;
      const drawn = el.shadowRoot!.querySelectorAll("[data-icon]").length;
      add("component:图标零自绘（无 sprite 时全占位）", missing > 0 && drawn === 0, `missing=${missing} drawn=${drawn}`);
    }

    // 视口护栏（0830 反馈）：越界持久化位置回灌 → 钳回屏内（右/下边也兜）
    el.rect = { left: 99999, top: 99999, width: 200, height: 200 };
    await nextFrames(2);
    const rc = el.getBoundingClientRect();
    add("component:越界位置钳回屏内",
      rc.left >= 0 && rc.top >= 0 && rc.left + rc.width <= window.innerWidth + 1 && rc.top + rc.height <= window.innerHeight + 1,
      `${Math.round(rc.left)},${Math.round(rc.top)} ${Math.round(rc.width)}×${Math.round(rc.height)} vp=${window.innerWidth}×${window.innerHeight}`);
  } finally {
    el.remove();
  }
}

// ---- 区域程序（2026-09-18）：真 GL vs SoftGl2Port 同一驱动同一输入 ±2/255（GLSL ↔ CPU 孪生防漂移锚；ADR-0009 决定 5 三方 golden 之一）----
//   手指：4 个 golden 用例（srgb / dull 中段 / spectral paint / 选区）；wash：模糊 -60 与锐化 +50 各一笔（W₀ 快照路径）。
async function regionParity(glctx: BrowserGl2Port, add: Add): Promise<void> {
  // 2026-09-19 首笔卡顿案：非阻塞预编译走一遍真 GL（warmProgram → 空闲轮询收尾）；之后手指用例的 program() 只是当场收尾/命中。
  {
    const progs = (glctx as unknown as { _programs: Map<string, unknown> })._programs;
    const before = progs.size;
    const t0 = performance.now();
    warmAllRegionPrograms(glctx);
    const tStart = performance.now() - t0;
    await new Promise((r) => setTimeout(r, 120));   // 轮询节拍 40ms → 三拍
    await nextFrames(2);
    const finalized = [...REGION_PROGRAM_IDS].filter((id) => progs.has(id)).length;
    const ext = !!glctx.gl.getExtension("KHR_parallel_shader_compile");
    add(`region:warm 预编译起手不阻塞（${tStart.toFixed(1)}ms 起 ${REGION_PROGRAM_IDS.length} 个）`, tStart < 200, `start=${tStart.toFixed(1)}ms before=${before}`);
    add(`region:warm 空闲收尾（KHR_parallel=${ext}）`, finalized >= 1, `finalized=${finalized}/${REGION_PROGRAM_IDS.length}`);
  }
  const soft = new SoftGl2Port();
  type GL = ReturnType<typeof gpuLayer>;
  const pick = ["smear-srgb", "dull-mid-0.5", "paint-spectral", "smear-selection"];
  for (const name of pick) {
    const c = CASES.find((x: { name: string }) => x.name === name)!;
    const Lg: GL = gpuLayer(DOC_W, DOC_H, { port: glctx, slices: 8 }); Lg.buf.set(buildImage()); runCase(new SmudgeEngine(), Lg, c);
    const Ls: GL = gpuLayer(DOC_W, DOC_H, { port: soft, slices: 8 }); Ls.buf.set(buildImage()); runCase(new SmudgeEngine(), Ls, c);
    const r = compareBytes(Lg.buf, Ls.buf, 2);
    add(`region:smudge ${name} 真GL vs SoftGl ±2`, r.count === 0, `max|Δ|=${r.maxDiff} over=${r.count}`);
    Lg.dispose(); Ls.dispose();
  }
  const washCase = (amount: number, label: string) => {
    const mk = (port: Gl2Port): GL => {
      const L: GL = gpuLayer(140, 60, { port, slices: 8, snapshot: true });
      for (let y = 0; y < 60; y++) for (let x = 0; x < 140; x++) { const i = (y * 140 + x) * 4; L.buf[i] = (x * 7) & 255; L.buf[i + 1] = (y * 13) & 255; L.buf[i + 2] = ((x ^ y) * 5) & 255; L.buf[i + 3] = x < 120 ? 255 : 0; }
      const rs = L.open();
      const st = SharpenBlurFilter.beginBrushStroke([rs], { amount }, { size: 24, hardness: 0.5, flow: 0.8, spacing: 0.1 }, null, 30, 30, 1);
      for (let k = 1; k <= 80; k++) { SharpenBlurFilter.extendBrushStamp(st, 30 + k, 30 + Math.sin(k / 5) * 6, 1); if (k % 9 === 0) SharpenBlurFilter.flushDirty(st); }
      SharpenBlurFilter.endBrushStroke(st);
      L.close(rs);
      return L;
    };
    const Lg = mk(glctx), Ls = mk(soft);
    const r = compareBytes(Lg.buf, Ls.buf, 2);
    add(`region:wash ${label} 真GL vs SoftGl ±2`, r.count === 0, `max|Δ|=${r.maxDiff} over=${r.count}`);
    Lg.dispose(); Ls.dispose();
  };
  washCase(-60, "模糊 -60");
  washCase(50, "锐化 +50");
  // 第三批 液化（2026-09-19）：真 GL vs SoftGl 孪生；组液化 = 同一 room 多叶（场纹理挂第一叶）。核四种 + 选区 bleed + 组各挑一个。
  const lqPick = ["push-bilinear", "push-bicubic", "push-spline", "twirl", "sel-clip", "group-AB-sel-bicubic"];
  const lqRun = (port: Gl2Port, c: (typeof LQ_CASES)[number]): Uint8ClampedArray[] => {
    const room = new GlRoom(port, 16);
    const Ls = lqLeafSpecs(c).map((spec, i) => { const L: GL = gpuLayer(LQ_W, LQ_H, { room, leafId: i + 1, snapshot: true }); lqLayerFill(L.buf, LQ_W, spec.rect, spec.seed, spec.tint); return L; });
    const sel = c.sel ? lqSelection() : null;
    const rss = Ls.map((L) => L.open(sel));
    runLqCase(new LiquifyEngine(), rss, c);
    Ls.forEach((L, i) => L.close(rss[i]));
    const out = Ls.map((L) => Uint8ClampedArray.from(L.buf));
    Ls.forEach((L) => L.dispose()); room.dispose();
    return out;
  };
  // 比对在 premult 字节空间（同 warpParity 的 maxPremulDiff）：spline 系数平面真 GL 是 rgba16f、SoftGl 按 f32 算，振铃尾巴处 Σ±大系数
  //   相消成 α≈0 的像素，unpremult 后 rgb 是 α≈0 下的不可见噪声（straight 逐位可差到 255），premult 空间它归零。
  //   另附 straight 统计并断言「straight 超差的像素两边 α 都 ≤ 2」——差只许出现在不可见处。
  const toPremult = (b: Uint8ClampedArray): Uint8ClampedArray => { const o = new Uint8ClampedArray(b.length); for (let i = 0; i < b.length; i += 4) { const a = b[i + 3]; o[i] = Math.round(b[i] * a / 255); o[i + 1] = Math.round(b[i + 1] * a / 255); o[i + 2] = Math.round(b[i + 2] * a / 255); o[i + 3] = a; } return o; };
  for (const name of lqPick) {
    const c = LQ_CASES.find((x: { name: string }) => x.name === name)!;
    const g = lqRun(glctx, c), sft = lqRun(soft, c);
    let worst = { maxDiff: 0, count: 0 }, straightOver = 0, visibleOver = 0;
    for (let i = 0; i < g.length; i++) {
      const r = compareBytes(toPremult(g[i]), toPremult(sft[i]), 2);
      if (r.maxDiff > worst.maxDiff || r.count > worst.count) worst = r;
      const a = g[i], b = sft[i];
      for (let k = 0; k < a.length; k += 4) {
        let over = false;
        for (let ch = 0; ch < 4; ch++) if (Math.abs(a[k + ch] - b[k + ch]) > 2) over = true;
        if (over) { straightOver++; if (a[k + 3] > 2 || b[k + 3] > 2) visibleOver++; }
      }
    }
    add(`region:liquify ${name} 真GL vs SoftGl premult ±2（${g.length} 叶）`, worst.count === 0 && visibleOver === 0, `max|Δ|=${worst.maxDiff} over=${worst.count} straightOver=${straightOver}(visible=${visibleOver})`);
  }
}

// 共用画面（BrowserGl2Port.fromContext，CatsUp 贴图主线 0-4，2026-11-10 Claude Opus 5.5）：宿主（three）会留下的 GL 状态，外加几样更狠的。
// 共用那一轮每个用例开跑前都做一遍——内核必须自己设对，不能靠默认值（src/shell/browser-gl2-port.ts _ensureBase）。
function dirtyHostState(gl: WebGL2RenderingContext): void {
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.NEVER); gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT_AND_BACK); gl.frontFace(gl.CW);
  gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.NEVER, 0, 0xff); gl.enable(gl.POLYGON_OFFSET_FILL); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.enable(gl.SAMPLE_COVERAGE); gl.sampleCoverage(0, false);
  gl.colorMask(false, false, false, false); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, 1, 1); gl.viewport(0, 0, 3, 3);
  gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT); gl.blendFuncSeparate(gl.ZERO, gl.ZERO, gl.ZERO, gl.ZERO);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 8);
  gl.pixelStorei(gl.UNPACK_ROW_LENGTH, 7); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, 3); gl.pixelStorei(gl.PACK_ALIGNMENT, 8);
  const pbo = gl.createBuffer(); gl.bindBuffer(gl.PIXEL_UNPACK_BUFFER, pbo); gl.bufferData(gl.PIXEL_UNPACK_BUFFER, 16, gl.STATIC_DRAW);
  const smp = gl.createSampler()!; gl.samplerParameteri(smp, gl.TEXTURE_WRAP_S, gl.REPEAT); for (let u = 0; u < 8; u++) gl.bindSampler(u, smp);
  gl.activeTexture(gl.TEXTURE5);
}
/** 记下这张画面上每一次 readPixels 读出来的字节（FNV 指纹，按顺序）：两轮逐次比 = 读回的像素逐字节一样。 */
function tapReads(gl: WebGL2RenderingContext): string[] {
  const log: string[] = [], orig = gl.readPixels.bind(gl) as (...a: unknown[]) => void;
  (gl as unknown as { readPixels: (...a: unknown[]) => void }).readPixels = (...a: unknown[]) => {
    orig(...a);
    const dst = a[6] as ArrayBufferView | undefined;
    if (dst && "buffer" in dst) { const u = new Uint8Array(dst.buffer, dst.byteOffset, dst.byteLength); let h = 2166136261; for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619); } log.push(`${u.length}:${(h >>> 0).toString(16)}`); }
  };
  return log;
}

/** 用到 BrowserGl2Port 的那些用例（原样搬来）：独占画面跑一轮、共用画面再跑一轮。 */
function glCases(glctx: BrowserGl2Port): [string, (add: Add) => void | Promise<void>][] {
  let backend: BrowserTileArena;
  return [
    ["program", (add) => {
      try {
        glctx.program("smoke",
          `#version 300 es
           layout(location=0) in vec2 a; void main(){ gl_Position=vec4(a*2.0-1.0,0,1); }`,
          `#version 300 es
           precision highp float; out vec4 o; void main(){ o=vec4(1,0,0,1); }`);
        add("program.compile+link", true);
      } catch (e) { add("program.compile+link", false, String(e)); }
    }],
    ["fbo", (add) => {
      for (const p of ["u8", "f16", "f32"] as const) {
        if (p !== "u8" && !glctx.caps.floatColorBuffer) continue;
        try { const f = glctx.borrowFBO(64, 64, p); add(`fbo.${p}.complete`, f.w === 64 && f.h === 64); glctx.returnFBO(f); }
        catch (e) { add(`fbo.${p}.complete`, false, String(e)); }
      }
    }],
    ["backend", (add) => {
      backend = glctx.createTileArena(TILE_SIZE, 8) as BrowserTileArena;
      try {
        const px = new Uint8Array(GPU_TILE_BYTES);
        px[0] = 12; px[1] = 34; px[2] = 56; px[3] = 78; px[GPU_TILE_BYTES - 4] = 9; px[GPU_TILE_BYTES - 1] = 255;
        backend.uploadSlice(2, px);
        const out = readSliceRaw(glctx, backend, 2);
        const head = out[0] === 12 && out[1] === 34 && out[2] === 56 && out[3] === 78;
        const tail = out[GPU_TILE_BYTES - 4] === 9 && out[GPU_TILE_BYTES - 1] === 255;
        add("backend.upload→read round-trip", head && tail, `head=[${out[0]},${out[1]},${out[2]},${out[3]}]`);
      } catch (e) { add("backend.upload→read round-trip", false, String(e)); }
    }],
    ["reupload", (add) => {
      try {
        // 覆盖上传：同 slice 重传后读到新内容（新池不做 clearSlice——index 不指向即不可达）。
        backend.uploadSlice(3, new Uint8Array(GPU_TILE_BYTES).fill(200));
        const p2 = new Uint8Array(GPU_TILE_BYTES); p2[0] = 5; p2[3] = 255;
        backend.uploadSlice(3, p2);
        const out = readSliceRaw(glctx, backend, 3);
        add("backend.reupload→overwrite", out[0] === 5 && out[3] === 255, `got=[${out[0]},${out[3]}]`);
      } catch (e) { add("backend.reupload→overwrite", false, String(e)); }
    }],
    ["residency", (add) => {
      try {
        // context-loss 后端重建：recreate() → 全新空 array texture（旧内容没了）+ 重建后上传/读回正常。
        const rb = glctx.createTileArena(TILE_SIZE, 4) as BrowserTileArena;
        rb.uploadSlice(1, new Uint8Array(GPU_TILE_BYTES).fill(77));
        rb.recreate(8);   // grow 语义：先删→flush→新建更大（spec:175）
        const after = readSliceRaw(glctx, rb, 1); const isEmpty = after[0] === 0 && after[GPU_TILE_BYTES - 1] === 0;
        const p = new Uint8Array(GPU_TILE_BYTES); p[0] = 55; p[3] = 255; rb.uploadSlice(2, p);
        const back = readSliceRaw(glctx, rb, 2); const rt = back[0] === 55 && back[3] === 255;
        add("residency:backend.recreate → 空纹理 + 重建后上传读回正常", isEmpty && rt, `empty=${isEmpty} rt=${rt}`);
      } catch (e) { add("residency:backend.recreate", false, String(e)); }
    }],
    ["pool", (add) => {
      try {
        // 池批量分配 + 真 GPU 上传读回；evict 后 slice 复用（旧 LayerTileMap 往返测试的池化版）。
        const pool = new GpuTilePool(backend, backend.capacity);
        const p = new Uint8Array(GPU_TILE_BYTES); p[0] = 99; p[3] = 255;
        const [id] = pool.uploadBatch([{ bytes: p }]);
        const sl = pool.slotOf(id);
        const back = readSliceRaw(glctx, backend, sl); const rt = back[0] === 99 && back[3] === 255;
        pool.evict(id);
        const [id2] = pool.uploadBatch([{ bytes: p }]);
        add("pool over real GPU（批量+evict 复用）", rt && pool.slotOf(id2) === sl && id2 !== id, `rt=${rt}`);
      } catch (e) { add("pool over real GPU（批量+evict 复用）", false, String(e)); }
    }],
    ["blend/clip", (add) => {
      try {
        const cb = glctx.createTileArena(TILE_SIZE, 4) as BrowserTileArena;
        blendParity(glctx, cb, add, "f32"); blendParity(glctx, cb, add, "f16"); blendParity(glctx, cb, add, "u8");   // u8=S7 显示路径默认精度
        opaqueProbe(glctx, add); clipParity(glctx, add);
      } catch (e) { add("blend/clip parity", false, String(e)); }
    }],
    ["multitile", (add) => { try { multiTileParity(glctx, add); } catch (e) { add("multitile parity", false, String(e)); } }],
    ["group", (add) => { try { groupParity(glctx, add); } catch (e) { add("group parity", false, String(e)); } }],
    ["overlay", (add) => { try { overlayParity(glctx, add); } catch (e) { add("overlay parity", false, String(e)); } }],
    ["bridge", (add) => { try { bridgeParity(glctx, add); } catch (e) { add("bridge parity", false, String(e)); } }],
    ["stamp", (add) => { try { stampParity(glctx, add); } catch (e) { add("stamp parity", false, String(e)); } }],
    ["brushpipe", (add) => { try { brushPipelineParity(glctx, add); } catch (e) { add("brushpipe parity", false, String(e)); } }],
    ["checker", (add) => { try { checkerParity(glctx, add); } catch (e) { add("checker parity", false, String(e)); } }],
    ["float", (add) => { try { floatParity(glctx, add); } catch (e) { add("float parity", false, String(e)); } }],
    ["rendertree", (add) => { try { rendertreeParity(glctx, add); } catch (e) { add("rendertree parity", false, String(e)); } }],
    ["commit", (add) => { try { commitParity(glctx, add); } catch (e) { add("commit parity", false, String(e)); } }],
    ["clip-live", (add) => { try { clipLiveParity(glctx, add); } catch (e) { add("clip-live parity", false, String(e)); } }],
    ["fill", (add) => { try { fillParity(glctx, add); } catch (e) { add("fill parity", false, String(e)); } }],
    // 0-5：上面四个的只合成版（不碰屏幕）：共用画面那一轮也跑，和独占那一轮逐字节比
    ["rendertree·composite", (add) => { try { rendertreeParity(glctx, add, "composite"); } catch (e) { add("composite·rendertree parity", false, String(e)); } }],
    ["commit·composite", (add) => { try { commitParity(glctx, add, "composite"); } catch (e) { add("composite·commit parity", false, String(e)); } }],
    ["clip-live·composite", (add) => { try { clipLiveParity(glctx, add, "composite"); } catch (e) { add("composite·clip-live parity", false, String(e)); } }],
    ["fill·composite", (add) => { try { fillParity(glctx, add, "composite"); } catch (e) { add("composite·fill parity", false, String(e)); } }],
    ["warp", (add) => { try { warpParity(glctx, add); } catch (e) { add("warp parity", false, String(e)); } }],
    ["warpclip", (add) => { try { warpClipParity(glctx, add); } catch (e) { add("warpclip parity", false, String(e)); } }],
    ["mergedown", (add) => { try { mergeDownParity(glctx, add); } catch (e) { add("mergedown parity", false, String(e)); } }],
    ["soft tripartite", (add) => { try { softTripartite(glctx, add); } catch (e) { add("soft tripartite", false, String(e)); } }],
    ["region", async (add) => { try { await regionParity(glctx, add); } catch (e) { add("region parity", false, String(e)); } }],
    ["arena accounting", (add) => { try { arenaAccounting(glctx, add); } catch (e) { add("arena accounting", false, String(e)); } }],
    ["bake-cells", (add) => { try { bakeCellsParity(glctx, add); } catch (e) { add("bake-cells parity", false, String(e)); } }],
    ["incremental", (add) => { for (const t of [2, 1] as const) { try { incrementalParity(glctx, add, t); } catch (e) { add(`incremental parity (layer ${t})`, false, String(e)); } } }],
  ];
}

async function run(): Promise<{ ok: boolean; checks: Check[]; error: string | null }> {
  const checks: Check[] = [];
  const add: Add = (name, ok, detail = "") => checks.push({ name, ok, detail });

  const canvas = document.createElement("canvas"); canvas.width = 64; canvas.height = 64;
  const glctx = new BrowserGl2Port(canvas); const gl = glctx.gl;
  const ownReads = tapReads(gl);

  add("caps.maxTextureSize≥4096", glctx.caps.maxTextureSize >= 4096, `${glctx.caps.maxTextureSize}`);
  add("caps.maxArrayLayers≥256", glctx.caps.maxArrayLayers >= 256, `${glctx.caps.maxArrayLayers}`);
  add("caps.maxTextureUnits≥8", glctx.caps.maxTextureUnits >= 8, `${glctx.caps.maxTextureUnits}`);
  add("caps.floatColorBuffer", glctx.caps.floatColorBuffer, `${glctx.caps.floatColorBuffer}`);

  // 每个用例记下自己那一段检查结果和那一段读回（共用那一轮按用例对齐比）
  type Seg = { name: string; checks: Check[]; reads: string[] };
  const ownSegs: Seg[] = [];
  for (const [name, fn] of glCases(glctx)) { const c0 = checks.length, r0 = ownReads.length; await fn(add); ownSegs.push({ name, checks: checks.slice(c0), reads: ownReads.slice(r0) }); }
  try { tilePixelsParity(add); } catch (e) { add("tilepixels parity", false, String(e)); }
  try { await referenceComponentCheck(add); } catch (e) { add("reference component", false, String((e as Error)?.stack ?? e).slice(0, 600)); }

  const finalErr = gl.getError();   // 只读一次（getError 读后即清，二次读会误报 0）
  add("no GL error", finalErr === gl.NO_ERROR, `0x${finalErr.toString(16)}`);

  // ---- 共用画面那一轮（0-4）：裸画面（属性照 three 的默认：antialias / depth / stencil）→ 弄脏 → fromContext → 同一串用例；每个用例前再弄脏一次 ----
  // 这几个用例本身就画到屏幕（RenderTree 的显示那一步 = 把合成结果贴到画板上）：共用画面时默认画面归宿主、画到屏幕 = 抛（0-4 第 1 条），所以这一轮不比它们，
  // 只在最后验它们确实被拒绝（名单不实 = 红）。三维那边从来不让内核画屏幕（合成进借来的 FBO、把贴图交给 three）。
  // 这四个的只合成版（rendertree·composite 等，0-5 加的：RenderTree.compositeFrame 拿合成好的图直接读）照常在这一轮跑、和独占那一轮逐字节比——这四件事共用画面下就是这么做的。
  const SCREEN_CASES = new Set(["rendertree", "commit", "clip-live", "fill"]);
  // 细节本来就会变的检查（只比过没过，不比细节字）：预编译的用时 / 已编好几个 / 后台收尾了几个（跟机器快慢和前面跑过哪些用例有关）、
  // 活着的图块仓个数（共用那一轮少跑了上面几个用例）。像素另有读回指纹逐次比。
  const DETAIL_VARIES = [/^region:warm /, /^arena:/];
  const t0 = performance.now();
  const sc = document.createElement("canvas"); sc.width = 64; sc.height = 64;
  const sgl = sc.getContext("webgl2", { antialias: true, depth: true, stencil: true, premultipliedAlpha: true, preserveDrawingBuffer: false }) as WebGL2RenderingContext;
  const sharedReads = tapReads(sgl);
  dirtyHostState(sgl);
  const shared = BrowserGl2Port.fromContext(sgl);
  const cases = glCases(shared), diffs: string[] = [];
  let compared = 0, readsCompared = 0;
  for (const [name, fn] of cases) {
    if (SCREEN_CASES.has(name)) continue;
    const got: Check[] = [], r0 = sharedReads.length;
    dirtyHostState(sgl);
    await fn((n, ok, d = "") => { got.push({ name: n, ok, detail: d }); add(`shared:${n}`, ok, d); });
    const own = ownSegs.find((x) => x.name === name)!, reads = sharedReads.slice(r0);
    compared++; readsCompared += reads.length;
    const same = (c: Check, g: Check): boolean => { const v = DETAIL_VARIES.find((re) => re.test(c.name)); return v ? v.test(g.name) && c.ok === g.ok : c.name === g.name && c.ok === g.ok && c.detail === g.detail; };   // 名字里也可能带用时
    const bad = own.checks.length !== got.length ? [`${own.checks.length} vs ${got.length} checks`] : own.checks.flatMap((c, i) => (same(c, got[i]) ? [] : [`${c.name}: ${c.detail} → ${got[i].name} ${got[i].detail}`]));
    if (bad.length) diffs.push(`${name}: ${bad.join(" | ")}`);
    if (own.reads.length !== reads.length || own.reads.some((h, i) => h !== reads[i])) diffs.push(`${name}: readback bytes differ (${own.reads.length} vs ${reads.length} reads)`);
  }
  add("shared:同一串用例（不画屏幕的）结果、细节、读回的像素都和独占那一轮逐字节一样", compared > 0 && diffs.length === 0, diffs.length ? diffs.join(" ;; ") : `${compared} cases · ${readsCompared} reads`);
  const refused: string[] = [];
  for (const [name, fn] of cases) {
    if (!SCREEN_CASES.has(name)) continue;
    const got: Check[] = [];
    dirtyHostState(sgl);
    await fn((n, ok, d = "") => { got.push({ name: n, ok, detail: d }); });
    if (got.some((c) => /SHARED_CONTEXT_SCREEN_DRAW/.test(c.detail))) refused.push(name);
  }
  add("shared:画到屏幕的那几个用例在共用画面下确实被拒绝（名单没有多列）", refused.length === SCREEN_CASES.size, `${refused.join(", ")}`);
  let sharedThrewOnScreen = false;
  try { shared.draw({ program: "smoke", target: "screen", viewport: [0, 0, 64, 64] }); } catch (e) { sharedThrewOnScreen = /SHARED_CONTEXT_SCREEN_DRAW/.test(String(e)); }
  add("shared:画到屏幕 = 抛", sharedThrewOnScreen);
  const sErr = sgl.getError();
  add("shared:no GL error", sErr === sgl.NO_ERROR, `0x${sErr.toString(16)} · ${(performance.now() - t0).toFixed(0)} ms`);
  return { ok: checks.every((c) => c.ok), checks, error: null, newGoldens: _newGoldens };
}

// run 变 async（C9 组件 check 要等 rAF）：runner 等 window.__SMOKE__ 出现，async IIFE 语义不变。
(async () => {
  try { (window as Window).__SMOKE__ = await run(); }
  catch (e) { (window as Window).__SMOKE__ = { ok: false, checks: [], error: String(e) }; }
})();
