// 总账 #3（便条 ai-docs/inbox/20260907-defringe-audit-mergedimage-and-blender-push.md）：defringe 路径对账——**先验证现状，再谈默认值（#5 归 user）**。
// 断言：① .ora 的 mergedimage.png 和缩略图由 encodeDocToOra 写之前 defringe，图层不填（2026-12-15 起，三维绘制第 39 刀，总账 #110；
//   这之前 = 不 defringe，2026-10-21 Claude Fable 5.1 钉的现状）；
//   ② Blender push 走 session.renderDocToImageBlob 的库级兜底 defringe=false（blender-sync 不传那个形参）。
// 这两条是「代码现在是什么」的锚：谁改了默认值，这里红，顺便逼着去看 #5 的拍板。导出菜单那条路（默认 defringe 开）在 test/defringe.test.mjs。
import { describe, it, assert, eq } from "./runner.mjs";
import { readFileSync } from "node:fs";
import { ensureZipLoaded } from "./zip-node.mjs";
import { installDomParserShim } from "./xml-shim.mjs";

ensureZipLoaded();
installDomParserShim();
const { encodeDocToOra } = await import("../src/backend/ora.ts");
const { zipReadEntry } = await import("../src/backend/zip.ts");
const { decodePngToBytes } = await import("../src/backend/png-codec.ts");

const mkDoc = (w, h) => ({
  width: w, height: h, activeId: 1, referenceLayerId: null,
  layers: [{
    isGroup: false, id: 1, name: "L", visible: true, opacity: 1, mode: "source-over",
    clippingMask: false, lockAlpha: false, bboxX: 0, bboxY: 0, bboxW: 0, bboxH: 0,
    getImageData: () => { throw new Error("empty leaf must not be sampled"); },
  }],
});

describe("ORA 编码器没拿到合成图时报出来（三维绘制第 38 刀，2026-12-15）", () => {
  it("没交 mergedBytes、也没明写 whenNoMergedImage = 抛，不写全透明的预览图", async () => {
    let err = null; try { await encodeDocToOra(mkDoc(4, 1), { wroteWith: "v-test" }); } catch (e) { err = e; }
    assert(err && /no merged image/.test(String(err.message)), "throws, names the missing merged image");
    err = null; try { await encodeDocToOra(mkDoc(4, 1), { wroteWith: "v-test", mergedBytes: null }); } catch (e) { err = e; }
    assert(err, "mergedBytes: null (compositor unavailable) throws as well");
  });
  it("明写 whenNoMergedImage = 写全透明的占位；交了 mergedBytes 时照交的写", async () => {
    const w = 4, h = 1;
    const placeholder = await decodePngToBytes(await zipReadEntry(
      await encodeDocToOra(mkDoc(w, h), { wroteWith: "v-test", whenNoMergedImage: "write-transparent-placeholder" }), "mergedimage.png"));
    eq(placeholder.w, w); eq(placeholder.h, h);
    assert(placeholder.data.every((v) => v === 0), "placeholder is fully transparent");
    const merged = new Uint8ClampedArray(w * h * 4); merged.set([200, 30, 10, 255], 0);
    const real = await decodePngToBytes(await zipReadEntry(
      await encodeDocToOra(mkDoc(w, h), { wroteWith: "v-test", mergedBytes: { data: merged, w, h }, whenNoMergedImage: "write-transparent-placeholder" }), "mergedimage.png"));
    eq([...real.data.slice(0, 4)].join(","), "200,30,10,255");
  });
});

describe("defringe 路径对账（#3）", () => {
  it(".ora 的 mergedimage.png 和缩略图：alpha 为 0 的 texel 的 RGB 填成最近的不透明颜色，alpha 不动；交来的字节不改（三维绘制第 39 刀）", async () => {
    const w = 4, h = 1;
    const merged = new Uint8ClampedArray(w * h * 4);
    merged.set([200, 30, 10, 255], 0);   // 最左一颗红，右边三颗全透明且 RGB=0（GL merge 按 α 归一后的典型形状）
    const before = merged.slice();
    const blob = await encodeDocToOra(mkDoc(w, h), { wroteWith: "v-test", mergedBytes: { data: merged, w, h } });
    eq([...merged].join(","), [...before].join(","), "caller's merged bytes are untouched");
    for (const entry of ["mergedimage.png", "Thumbnails/thumbnail.png"]) {
      const png = await zipReadEntry(blob, entry);
      assert(png, `${entry} entry exists`);
      const dec = await decodePngToBytes(png);
      eq(dec.w, w); eq(dec.h, h);
      eq([dec.data[0], dec.data[1], dec.data[2], dec.data[3]].join(","), "200,30,10,255", `${entry}: 源像素原样`);
      for (let x = 1; x < w; x++) {
        eq(dec.data[x * 4 + 3], 0, `${entry} x=${x} α=0`);
        eq([dec.data[x * 4], dec.data[x * 4 + 1], dec.data[x * 4 + 2]].join(","), "200,30,10", `${entry} x=${x} RGB 是填进去的边缘色`);
      }
    }
  });
  it("缩小过的缩略图也填：缩完之后 alpha 为 0 的 texel 的 RGB = 最近的不透明颜色", async () => {
    const w = 512, h = 2;
    const merged = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) for (let x = 0; x < w / 2; x++) merged.set([200, 30, 10, 255], (y * w + x) * 4);
    const blob = await encodeDocToOra(mkDoc(w, h), { wroteWith: "v-test", mergedBytes: { data: merged, w, h } });
    const dec = await decodePngToBytes(await zipReadEntry(blob, "Thumbnails/thumbnail.png"));
    eq(dec.w, 256); eq(dec.h, 1);
    let zeros = 0;
    for (let x = 0; x < dec.w; x++) {
      if (dec.data[x * 4 + 3] === 0) zeros++;
      eq([dec.data[x * 4], dec.data[x * 4 + 1], dec.data[x * 4 + 2]].join(","), "200,30,10", `thumb x=${x}`);
    }
    assert(zeros > 100, "the transparent half is still alpha 0");
  });
  it("图层的像素不填：data/ 下那张图 alpha 为 0 的 texel 的 RGB 原样", async () => {
    const w = 4, h = 1;
    const layerPx = new Uint8ClampedArray(w * h * 4); layerPx.set([200, 30, 10, 255], 0);
    const doc = mkDoc(w, h);
    Object.assign(doc.layers[0], { bboxW: w, bboxH: h, getImageData: () => ({ data: layerPx.slice(), width: w, height: h }) });
    const blob = await encodeDocToOra(doc, { wroteWith: "v-test", mergedBytes: { data: layerPx.slice(), w, h } });
    const stack = new TextDecoder().decode(await zipReadEntry(blob, "stack.xml"));
    const src = /src="(data\/[^"]+)"/.exec(stack)[1];
    const dec = await decodePngToBytes(await zipReadEntry(blob, src));
    eq([...dec.data].join(","), [...layerPx].join(","), "layer pixels byte-for-byte as painted");
  });
  it("现状：Blender push 不传 defringe（走 session.renderDocToImageBlob 的兜底 false）", () => {
    const src = readFileSync(new URL("../src/blender-sync.ts", import.meta.url), "utf8");
    const calls = [...src.matchAll(/renderDocToImageBlob\(([^)]*)\)/g)].map((m) => m[1].replace(/\s+/g, " ").trim());
    eq(calls.length, 1, "blender-sync 只有一处渲 PNG");
    eq(calls[0], 'ctx.doc, "image/png", undefined, scope', "四个实参、没有 defringe（第 6 参）——改了就来对 #5 的拍板");
    const sess = readFileSync(new URL("../src/session.ts", import.meta.url), "utf8");
    assert(/export async function renderDocToImageBlob\([^)]*defringe = false/.test(sess), "session.renderDocToImageBlob 的库级兜底仍是 defringe = false");
  });
});
