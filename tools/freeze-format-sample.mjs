// 冻结样本工具（家族格式版本纪律，`../ai-docs/20261021-format-version-discipline.md` §3；WXHW tools/freeze-format-sample.mjs 同用途）。
//   created 2026-10-21 by Claude Opus 5.5
// 用**当前**写入器（src/backend/ora.ts encodeDocToOra + desk.Serialize + @internal/reference-window encodeDeck + TimelapseDocState.toJson）写两份小画，
//   冻进 test/fixtures/format/real/<目录>/。规矩：只增不改——目录已存在就拒绝（要新样本 = 新目录）。
// 什么时候跑：任何一个子结构（stack.xml 布局 / desk / timelapse / 参考清单）的拍子变了、或换了写法，发版前跑一次，再在 README 登记一行。
// 用法：node tools/freeze-format-sample.mjs <目录名>      例：node tools/freeze-format-sample.mjs v3.0.0（2026-10-21 起目录名 = ora 的三级拍子）
// edited by Claude Opus 5.5 2026-10-21（F-69）：录像 json 改由 TimelapseDocState 真写出来（带 minor / patch），不再手拼。
// edited by Claude Fable 5.2 2026-12-15（ORA 4 工单第 5 刀）：图层带 GUID（写死的，样本每次冻出来字节一样）、带背景；多一份 carried.ora =
//   带着的东西（图层上不认识的属性、一个 src 不是 PNG 的图层、一个不认识的元素、一个没人认领的 entry）读进来再由当前写入器写出去的样子。
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { ensureZipLoaded } from "../test/zip-node.mjs";
import { installDomParserShim } from "../test/xml-shim.mjs";
import "../test/kernel-shim.mjs";   // ImageData（carried 那一份走 paintingDataToEncodeDoc）

const dirName = process.argv[2];
if (!dirName || !/^[A-Za-z0-9._-]+$/.test(dirName)) { console.error("usage: node tools/freeze-format-sample.mjs <dir-name>   (e.g. v3)"); process.exit(2); }
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "test/fixtures/format/real", dirName);
if (existsSync(outDir)) { console.error(`refusing: ${path.relative(root, outDir)} already exists (frozen samples are append-only — pick a new dir name)`); process.exit(1); }

ensureZipLoaded();
installDomParserShim();
const { encodeDocToOra, decodeOraToPainting, paintingDataToEncodeDoc } = await import("../src/backend/ora.ts");
const { zipPack, zipUnpack } = await import("../src/backend/zip.ts");
const { desk } = await import("../src/workbench-state.ts");
const { WEEBPAINT_VERSION } = await import("../src/version.ts");
const { createDeck, encodeDeck } = await import("@internal/reference-window/deck");
const { TimelapseDocState } = await import("../src/backend/timelapse/timelapse-state.ts");

// 4×4 的小画：左上 2×2 红、其余透明；第二层 1×1 蓝在 (3,3)。和 real/v2 同一张，往返测试能拿同一套断言比。
const px = (w, h, paint) => { const d = new Uint8ClampedArray(w * h * 4); paint(d, w); return d; };
const red = px(4, 4, (d, w) => { for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) d.set([255, 0, 0, 255], (y * w + x) * 4); });
const blue = px(1, 1, (d) => d.set([0, 0, 255, 255], 0));
const GUIDS = { 1: "00000000-0000-4000-8000-000000000001", 2: "00000000-0000-4000-8000-000000000002" };
const leaf = (id, name, x, y, w, h, data) => ({
  isGroup: false, id, guid: GUIDS[id], name, visible: true, opacity: 1, mode: "source-over", clippingMask: false, lockAlpha: false,
  bboxX: x, bboxY: y, bboxW: w, bboxH: h, getImageData: () => ({ data, width: w, height: h }),
});
const doc = (background) => ({ width: 4, height: 4, activeId: 2, referenceLayerId: null, background, layers: [leaf(1, "底", 0, 0, 4, 4, red), leaf(2, "点", 3, 3, 1, 1, blue)] });
const bytes = (arr) => new Uint8Array(arr);
const JPEG_STUB = bytes([0xff, 0xd8, 0xff, 0xdb, 1, 2, 3, 0xff, 0xd9]);   // 假字节：样本只验「原样带回」，不解码
const PNG_STUB = bytes([0x89, 0x50, 0x4e, 0x47, 9, 9, 9]);
const MP4_STUB = bytes([0, 0, 0, 0x18, 0x66, 0x74, 0x79, 0x70, 7, 7]);

async function write(name, blob) {
  mkdirSync(outDir, { recursive: true });
  const buf = new Uint8Array(await blob.arrayBuffer());
  writeFileSync(path.join(outDir, name), buf);
  console.log(`  frozen: ${path.relative(root, path.join(outDir, name))} (${buf.length} bytes)`);
}

// plain：没有参考、没有录像；desk 改两个非默认值（导出格式 / 底色）
desk.reset();
desk.export.format = "jpg"; desk.export.upscale = 4;   // desk 1.1.0 起：导出放大倍数（顶层键 exportUpscale）；导出底色 export.bg 1.2.0 退役（ORA 4 工单第 6 刀）
await write("plain.ora", await encodeDocToOra(doc({ color: "#ffffff", visible: true }), { whenNoMergedImage: "write-transparent-placeholder", wroteWith: WEEBPAINT_VERSION, desk: desk.Serialize() }));

// references-live-timelapse：参考窗开着 + 三张卡（图片 / 画布小窗 / 图片，当前第三张）+ 录像 json（合法的 v1 形状）+ mp4 桩字节
desk.reset();
desk.refPanel.enabled = true;
desk.refPanel.position = { left: 120, top: 110, width: 240, height: 200 };
const deck = createDeck();
deck.add({ kind: "image", bytes: new Blob([JPEG_STUB], { type: "image/jpeg" }), vp: { tx: 1, ty: 2, scale: 3, rot: 0 } });
deck.add({ kind: "live", vp: { tx: 0, ty: 0, scale: 1, rot: 0 } });
deck.add({ kind: "image", bytes: new Blob([PNG_STUB], { type: "image/png" }), vp: { tx: 4, ty: 5, scale: 6, rot: 0.25 } });
deck.select(2);
const tl = new TimelapseDocState();
tl.startRecording({ aspectW: 16, aspectH: 9, longEdge: 1080 });
const timelapse = { json: tl.toJson(0), mp4: MP4_STUB };   // 真写入器的 json（拍子 v / minor / patch）；mp4 桩字节只验原样带回
await write("references-live-timelapse.ora", await encodeDocToOra(doc({ color: "#336699", visible: false }), { whenNoMergedImage: "write-transparent-placeholder", wroteWith: WEEBPAINT_VERSION, desk: desk.Serialize(), referenceFiles: encodeDeck(deck.snapshot(), { app: "weebpaint" }), timelapse }));

// carried：这一版读不了、带着的东西。先用当前写入器写一份，往里放别的程序（或者以后的版本）会写的东西，读进来，再由当前写入器写出去——冻的是写出去的那一份。
desk.reset();
{
  const files = await zipUnpack(await encodeDocToOra(doc({ color: "#ffffff", visible: true }), { whenNoMergedImage: "write-transparent-placeholder", wroteWith: WEEBPAINT_VERSION, desk: desk.Serialize() }));
  const enc = new TextEncoder(), dec = new TextDecoder();
  const SVG_GUID = "00000000-0000-4000-8000-000000000003";
  let xml = dec.decode(files["stack.xml"]);
  const marker = 'weebpaint:active="true"';
  if (!xml.includes(marker)) throw new Error("freeze: active marker not found in stack.xml");
  xml = xml.replace(marker, `${marker} weebpaint:future-layer-flag="glow"`);
  const firstLayer = xml.indexOf("<layer ");
  xml = xml.slice(0, firstLayer)
    + `<weebpaint:future-layer name="以后的图层" kind="glow"><weebpaint:inner n="1">t</weebpaint:inner></weebpaint:future-layer>\n    `
    + `<layer name="文字" src="data/text.svg" x="1" y="1" opacity="0.5000" visibility="visible" composite-op="svg:src-over" weebpaint:guid="${SVG_GUID}"/>\n    `
    + xml.slice(firstLayer);
  const entries = Object.entries(files).filter(([p]) => p !== "Thumbnails/thumbnail.png").map(([p, d]) => ({ path: p, data: p === "stack.xml" ? enc.encode(xml) : d }));
  entries.push({ path: "data/text.svg", data: enc.encode(`<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"><text>hi</text></svg>`) });
  entries.push({ path: "extra/unknown.bin", data: bytes([1, 2, 3, 250, 251, 252]) });
  entries.push({ path: "Thumbnails/thumbnail.png", data: files["Thumbnails/thumbnail.png"] });
  const read = await decodeOraToPainting(await zipPack(entries));
  if (read._unreadableNodes.length !== 2 || read._extraEntries.size !== 1) throw new Error(`freeze: expected 2 unreadable nodes + 1 unclaimed entry, got ${read._unreadableNodes.length} + ${read._extraEntries.size}`);
  await write("carried.ora", await encodeDocToOra(paintingDataToEncodeDoc(read.data), { whenNoMergedImage: "write-transparent-placeholder", wroteWith: WEEBPAINT_VERSION, desk: read._editorState, extraEntries: read._extraEntries }));
}
console.log(`writer = ${WEEBPAINT_VERSION}; now add a row to test/fixtures/format/README.md`);
