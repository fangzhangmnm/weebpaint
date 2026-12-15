// created 2026-12-15 by Claude Opus 5.5（ORA 4 工单第 7 刀）：「带着没读的东西」的单子——列出什么、清掉和放回去之后存的是什么。
//   用真样本 real/v4.0.0/carried.ora（一个 src 是 SVG 的图层、一个不认识的元素、一个没人认领的 extra/unknown.bin）。
import { readFileSync } from "node:fs";
import { describe, it, assert, eq } from "./runner.mjs";
import { ensureZipLoaded } from "./zip-node.mjs";
import { setCarriedEntries, carriedEntriesToSave, toggleCarriedEntry, notReadRows } from "../src/not-read-data.ts";

ensureZipLoaded();
const bytes = (...n) => new Uint8Array(n);
const unreadable = (id, why, tag, xml, files = []) => ({ isUnreadable: true, id, guid: "g" + id, unreadable: { xml, why, tag, name: "", files } });
const leaf = (id) => ({ id, isGroup: false });

describe("带着没读的东西的单子", () => {
  it("没人认领的 entry：清掉 = 存的时候不写；放回去 = 写回，字节和先后不变", () => {
    setCarriedEntries(new Map([["extra/a.bin", bytes(1, 2)], ["extra/b.bin", bytes(3)]]));
    eq(notReadRows([]).map((r) => `${r.path}:${r.bytes}:${r.cleared}`).join(), "extra/a.bin:2:false,extra/b.bin:1:false");
    eq(toggleCarriedEntry("extra/a.bin"), true);
    eq([...carriedEntriesToSave().keys()].join(), "extra/b.bin");
    eq(notReadRows([])[0].cleared, true, "the cleared row stays on the list");
    carriedEntriesToSave();   // 存过一次也放得回去（自动保存停笔 30 秒就落盘）
    eq(toggleCarriedEntry("extra/a.bin"), false);
    eq([...carriedEntriesToSave().keys()].join(), "extra/a.bin,extra/b.bin");
    eq([...carriedEntriesToSave().get("extra/a.bin")].join(), "1,2");
  });
  it("这份文件没带着的路径 = null、什么都没变", () => {
    setCarriedEntries(new Map([["extra/a.bin", bytes(1)]]));
    eq(toggleCarriedEntry("nope"), null);
    eq(carriedEntriesToSave().size, 1);
  });
  it("换画：上一幅画带着的和清掉的记号都不跟过来", () => {
    setCarriedEntries(new Map([["extra/a.bin", bytes(1)]])); toggleCarriedEntry("extra/a.bin");
    setCarriedEntries(new Map([["extra/a.bin", bytes(9)]]));
    eq(notReadRows([])[0].cleared, false); eq(carriedEntriesToSave().size, 1);
    setCarriedEntries(null);
    eq(notReadRows([]).length, 0); eq(carriedEntriesToSave().size, 0);
  });
  it("图层栈里的：从上到下、进组里找；大小 = 元素的字 + 它指着的文件；读得了的不列", () => {
    setCarriedEntries(new Map([["extra/a.bin", bytes(1)], ["extra/c.bin", bytes(1)]]));
    const svg = unreadable(2, "layer-source-not-png", "layer", "<layer/>", [{ path: "data/x.svg", bytes: bytes(1, 2, 3) }]);
    const el = unreadable(3, "unknown-element", "weebpaint:future", '<weebpaint:future src="extra/a.bin"/>');
    const rows = notReadRows([leaf(1), svg, { id: 9, isGroup: true, children: [], stackChildren: [el, leaf(4)] }]);
    eq(rows.map((r) => (r.kind === "node" ? r.id : r.path)).join(), "3,2,extra/a.bin,extra/c.bin");
    eq(rows[1].bytes, "<layer/>".length + 3); eq(rows[1].paths.join(), "data/x.svg");
    eq(rows[2].mentionedBy, "weebpaint:future"); eq(rows[3].mentionedBy, null);
  });
  it("真样本：解码 → 清掉 entry → 编码 → 再解码，那个 entry 没了，读不了的节点都在", async () => {
    const { decodeOraToPainting, encodeDocToOra, paintingDataToEncodeDoc } = await import("../src/backend/ora.ts");
    const dec = await decodeOraToPainting(new Blob([readFileSync(new URL("./fixtures/format/real/v4.0.0/carried.ora", import.meta.url))]));
    setCarriedEntries(dec._extraEntries);
    const before = notReadRows([]).map((r) => r.path);
    assert(before.includes("extra/unknown.bin"), before.join());
    toggleCarriedEntry("extra/unknown.bin");
    const out = await encodeDocToOra(paintingDataToEncodeDoc(dec.data), { wroteWith: "test", whenNoMergedImage: "write-transparent-placeholder", mergedBytes: null, extraEntries: carriedEntriesToSave() });
    const again = await decodeOraToPainting(out);
    eq([...again._extraEntries.keys()].join(), before.filter((p) => p !== "extra/unknown.bin").join());
    eq(again._unreadableNodes.length, dec._unreadableNodes.length);
    setCarriedEntries(null);
  });
});
