#!/usr/bin/env node
// test/probes/probe-no-gallery-open.mjs —— 没连图库时，从外面打开 / 新建的画能存（总账 #117，ai-docs/20261229-ora-reopen.md）。
// created 2026-12-29 by Claude Code
//   真 bundle、无头；全新上下文、不连图库、不载 MSAL。
//   用法：bash scripts/build.sh 之后 `node test/probes/probe-no-gallery-open.mjs`（≈ 60 s，其中 30 s 在等停笔之后的崩溃快照）。
//   验（没有系统选文件框的浏览器 = Safari / Firefox / itch 内嵌）：打开 .ora、从图片新建之后，等过自动保存的节律没有报错；点保存 = 下载一份，内容是改过的；
//     只打开没改 = 不算有改动、关页不拦；从图片新建 = 有改动要存；导出的文件名跟着打开的文件。
//     加密的 .ora.zip 打开之后，点保存下载的、导出的、崩溃快照里存的都仍是加密容器。
//   验（有系统选文件框的浏览器）：别的软件写的 .ora（不原位写回）打开之后，存 = 弹存文件框，写进选的那个文件，之后就是那个文件的画；
//     打开之后再连上文件夹图库（浏览器私有文件夹顶替）= 这幅画进图库，名字还是打开时那个，加密的仍加密。
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { deflateSync, crc32 } from "node:zlib";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.join(here, "../..");
const { chromium } = createRequire(path.join(repo, "package.json"))("playwright");
const ORIGIN = "http://127.0.0.1:8768";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm", ".webmanifest": "application/manifest+json" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = []; const ok = (c, what) => { console.log(c ? "  ✓" : "  ✗", what); if (!c) fails.push(what); };
const tmp = mkdtempSync(path.join(tmpdir(), "wp-nogallery-"));

// 一张 40×30 的纯色 PNG（从图片新建用）
const png = (() => {
  const chunk = (type, data) => { const body = Buffer.concat([Buffer.from(type), data]); const len = Buffer.alloc(4), crc = Buffer.alloc(4); len.writeUInt32BE(data.length); crc.writeUInt32BE(crc32(body)); return Buffer.concat([len, body, crc]); };
  const w = 40, h = 30, ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const row = Buffer.concat([Buffer.from([0]), Buffer.concat(Array.from({ length: w }, () => Buffer.from([200, 40, 40, 255])))]);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk("IHDR", ihdr), chunk("IDAT", deflateSync(Buffer.concat(Array.from({ length: h }, () => row)))), chunk("IEND", Buffer.alloc(0))]);
})();

// 别的软件写的 .ora：OpenRaster 规范里最少的那几样，没有 WeebPaint 的痕迹（不压缩的 zip）
const zipStored = (files) => {
  const local = [], central = []; let at = 0;
  for (const [name, data] of files) {
    const n = Buffer.from(name), head = Buffer.alloc(30), c = Buffer.alloc(46), sum = crc32(data);
    head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt32LE(sum, 14); head.writeUInt32LE(data.length, 18); head.writeUInt32LE(data.length, 22); head.writeUInt16LE(n.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt32LE(sum, 16); c.writeUInt32LE(data.length, 20); c.writeUInt32LE(data.length, 24); c.writeUInt16LE(n.length, 28); c.writeUInt32LE(at, 42);
    local.push(head, n, data); central.push(c, n); at += 30 + n.length + data.length;
  }
  const dir = Buffer.concat(central), end = Buffer.alloc(22); end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(at, 16);
  return Buffer.concat([...local, dir, end]);
};
writeFileSync(path.join(tmp, "foreign.ora"), zipStored([
  ["mimetype", Buffer.from("image/openraster")],
  ["stack.xml", Buffer.from('<?xml version="1.0" encoding="UTF-8"?>\n<image version="0.0.3" w="40" h="30"><stack><layer name="paint" src="data/layer0.png" x="0" y="0" opacity="1.0" visibility="visible" composite-op="svg:src-over"/></stack></image>')],
  ["data/layer0.png", png], ["mergedimage.png", png], ["Thumbnails/thumbnail.png", png],
]));

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });   // 无头
async function open(pickers) {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 720 }, serviceWorkers: "block", locale: "zh-CN", acceptDownloads: true });
  await ctx.route(`${ORIGIN}/**`, async (route) => { let p = decodeURIComponent(new URL(route.request().url()).pathname); if (p === "/") p = "/index.html"; const f = path.join(repo, p); if (!existsSync(f)) return route.fulfill({ status: 404, body: "" }); await route.fulfill({ status: 200, contentType: MIME[path.extname(f)] ?? "application/octet-stream", body: readFileSync(f) }); });
  await ctx.route(/msal-browser\.min\.js/, (r) => r.fulfill({ contentType: "text/javascript", body: "" }));
  if (pickers === "fake-no-open") await ctx.addInitScript(() => { for (const k of ["showOpenFilePicker", "showSaveFilePicker"]) delete window[k]; window.showDirectoryPicker = async () => (await navigator.storage.getDirectory()).getDirectoryHandle("gallery", { create: true }); });
  else if (pickers === "none") await ctx.addInitScript(() => { for (const k of ["showOpenFilePicker", "showSaveFilePicker", "showDirectoryPicker"]) delete window[k]; });
  else await ctx.addInitScript(() => {   // 假的系统文件框：打开 = 测试塞进来的字节（window.__in），存 = 收进 window.__out
    const handle = (name, box) => ({ kind: "file", name, getFile: async () => new File([box.bytes], name, { lastModified: box.at }), queryPermission: async () => "granted", requestPermission: async () => "granted",
      createWritable: async () => { const parts = []; return { write: async (b) => { parts.push(b); }, close: async () => { box.bytes = new Uint8Array(await new Blob(parts).arrayBuffer()); box.at++; box.writes++; }, abort: async () => {} }; } });
    window.showOpenFilePicker = async () => [handle(window.__in.name, window.__in)];
    window.showDirectoryPicker = async () => (await navigator.storage.getDirectory()).getDirectoryHandle("gallery", { create: true });
    window.showSaveFilePicker = async (o) => { window.__suggested = o?.suggestedName; window.__out = { bytes: new Uint8Array(), at: 1, writes: 0 }; return handle("picked.ora", window.__out); };
  });
  const page = await ctx.newPage(); page.setDefaultTimeout(20000);
  page.errs = []; page.on("pageerror", (e) => page.errs.push(e.message)); page.on("console", (m) => { if (/requireStore|save failed|open failed|\[import\]/i.test(m.text())) page.errs.push(m.text()); });
  await page.goto(`${ORIGIN}/`, { waitUntil: "load" }); await page.waitForFunction(() => globalThis.__wpProbe?.session.home); await sleep(600);
  return page;
}
const P = (page, fn, a) => page.evaluate(fn, a);
const home = (page) => P(page, () => globalThis.__wpProbe.session.home?.kind ?? null);
const dirty = (page) => P(page, () => globalThis.__wpProbe.session.dirty);
const size = (page) => P(page, () => document.getElementById("canvasSizeLabel")?.textContent ?? "");
const stroke = async (page, dy = 0) => { const box = await page.locator("#board").boundingBox(); const cx = box.x + box.width / 2, cy = box.y + box.height / 2 + dy; await page.mouse.move(cx - 60, cy - 30); await page.mouse.down(); await page.mouse.move(cx + 60, cy + 30, { steps: 8 }); await page.mouse.up(); await sleep(250); };
const click = (page, id) => P(page, (i) => document.getElementById(i).click(), id);
/** 等过自动保存：节律是停笔 30 秒，这里直接叫它那两条路（隐式存 + 显式存之前的存盘），再看有没有报错。 */
const implicitSave = async (page) => { await P(page, () => globalThis.__wpProbe.session.save({ implicit: true })); await sleep(300); };
const download = async (page, act) => { const [d] = await Promise.all([page.waitForEvent("download"), act()]); const f = path.join(tmp, `${Date.now()}-${d.suggestedFilename()}`); await d.saveAs(f); return { name: d.suggestedFilename(), file: f }; };
const noErrors = (page, what) => ok(page.errs.length === 0, `${what}：没有报错 ${JSON.stringify(page.errs)}`);
/** 用这一版自己的读端解 .ora：重新打开一遍，数图层。 */
const layers = (page) => P(page, () => document.querySelectorAll("#layersList .layer-row:not(.layer-background-row)").length);
const openOra = async (page, file) => { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addOpenLocalFile")]); await fc.setFiles(file); await sleep(900); };

try {
  console.log("① 空白画布画一笔、加一层，存 = 下载一份 .ora");
  let page = await open("none");
  ok((await home(page)) === "transient", "没连图库，画还没有家");
  await stroke(page); await click(page, "layerAddNewBtn"); await sleep(200);
  const first = await download(page, () => click(page, "topSaveBtn"));
  const src = path.join(tmp, "夏音.ora"); copyFileSync(first.file, src);
  await page.close();

  console.log("② 重新打开那份 .ora：不报错，没改就不算有改动");
  page = await open("none");
  await openOra(page, src);
  ok((await layers(page)) === 2, `两层都在（${await layers(page)}）`);
  ok((await home(page)) === "transient", `没有图库 = 没有登记成图库里的画（${await home(page)}）`);
  ok(!(await dirty(page)), "只打开没改 = 没有改动要存");
  await implicitSave(page); noErrors(page, "打开之后");

  console.log("③ 改一笔、存：下载一份，文件名跟着打开的那份，改的在里面");
  await stroke(page, 60); await click(page, "layerAddNewBtn"); await sleep(200);
  ok(await dirty(page), "改了 = 有改动要存");
  await implicitSave(page); noErrors(page, "自动保存那条路");
  const second = await download(page, () => click(page, "topSaveBtn"));
  ok(second.name === "夏音.ora", `文件名（${second.name}）`); noErrors(page, "点保存");
  await page.close();
  page = await open("none"); await openOra(page, second.file);
  ok((await layers(page)) === 3, `下载的那份有三层（${await layers(page)}）`);
  await page.close();

  console.log("④ 从图片新建：同一个菜单，同样能存");
  page = await open("none");
  { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addImportPhoto")]); await fc.setFiles({ name: "照片.png", mimeType: "image/png", buffer: png }); await sleep(900); }
  ok(/^40×30$/.test(await size(page)), `画布是图片的大小（${await size(page)}）`);
  ok((await home(page)) === "transient" && await dirty(page), "没有家、有改动要存（图片变成了画，这幅画还没有文件）");
  await implicitSave(page); noErrors(page, "从图片新建");
  const third = await download(page, () => click(page, "topSaveBtn"));
  ok(third.name === "照片.ora", `文件名（${third.name}）`); noErrors(page, "点保存");
  await page.close();

  console.log("⑤ 有系统选文件框的浏览器，打开别的软件写的 .ora：存 = 选一个文件写进去");
  page = await open("fake");
  await P(page, async ([b64, name]) => { const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); window.__in = { name, bytes: bin, at: 1, writes: 0 }; }, [readFileSync(path.join(tmp, "foreign.ora")).toString("base64"), "krita.ora"]);
  await click(page, "addOpenLocalFile"); await sleep(900);
  ok((await home(page)) === "transient", `没有原位写回别人的文件（${await home(page)}）`);
  await stroke(page); await implicitSave(page); noErrors(page, "打开、画一笔");
  await click(page, "topSaveBtn"); await page.waitForFunction(() => window.__out?.writes === 1);
  ok((await P(page, () => window.__suggested)) === "krita.ora", "存文件框里建议的名字跟着打开的那份");
  ok((await P(page, () => window.__in.writes)) === 0, "原来那个文件没被写");
  await sleep(200); ok((await home(page)) === "file" && !(await dirty(page)), "存完就是选的那个文件的画，没有改动要存"); noErrors(page, "存文件");
  await page.close();

  console.log("⑥ 加密的画：先做一份加密容器，在没有图库、没有选文件框的浏览器里打开");
  const PW = "20200229";
  const answerPw = async (page) => { const f = page.locator('input[type="password"]'); await f.waitFor(); await sleep(100); await f.fill(PW); await f.press("Enter"); await sleep(500); };
  const sealed = (page, file) => P(page, (b64) => globalThis.__wpProbe.isEncryptedBlob(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))])), readFileSync(file).toString("base64"));
  page = await open("fake");
  await stroke(page); await click(page, "topSaveBtn"); await page.waitForFunction(() => window.__out?.writes === 1);
  await P(page, () => { void globalThis.__wpProbe.session.encryptCurrent(); });
  await answerPw(page); await answerPw(page); await page.waitForFunction(() => window.__out?.writes === 1 && globalThis.__wpProbe.session.enc.encrypted);
  const box = path.join(tmp, "夜.ora.zip"); writeFileSync(box, Buffer.from(await P(page, () => { let t = ""; for (const b of window.__out.bytes) t += String.fromCharCode(b); return btoa(t); }), "base64"));
  ok(await sealed(page, box), "造出来的是加密容器");
  await page.close();
  page = await open("none");
  { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addOpenLocalFile")]); await fc.setFiles(box); }
  await answerPw(page); await sleep(900);
  ok((await home(page)) === "transient" && await P(page, () => globalThis.__wpProbe.session.enc.encrypted), "打开了，仍算加密的画");
  await stroke(page, 60);
  const enc1 = await download(page, () => click(page, "topSaveBtn"));
  ok(enc1.name === "夜.ora.zip" && await sealed(page, enc1.file), `点保存下载的是加密容器（${enc1.name}）`);
  ok(await P(page, async () => { const b = await globalThis.__wpProbe.session.readEncryptedBytes(); return !!b && globalThis.__wpProbe.isEncryptedBlob(b); }), "「存为本地加密文件」也是加密容器");
  await stroke(page, 90); await sleep(33000);   // 停笔 30 秒拍崩溃快照
  const snaps = await P(page, async () => { const d = await new Promise((res, rej) => { const q = indexedDB.open("weebpaint-bd6cece69075d759.crash"); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
    const store = d.objectStoreNames[0]; const all = await new Promise((res) => { const g = d.transaction(store).objectStore(store).getAll(); g.onsuccess = () => res(g.result); }); d.close();
    const out = []; for (const r of all) for (const v of Object.values(r)) if (v instanceof Blob) out.push(await globalThis.__wpProbe.isEncryptedBlob(v)); return out; });
  ok(snaps.length === 1 && snaps[0], `崩溃快照存的是加密容器（${JSON.stringify(snaps)}）`); noErrors(page, "加密的画");
  await page.close({ runBeforeUnload: false });

  console.log("⑦ 打开之后再连上图库：进图库，名字不变；加密的仍加密");
  for (const [name, bytes, enc] of [["krita.ora", readFileSync(path.join(tmp, "foreign.ora")), false], ["夜.ora.zip", readFileSync(box), true]]) {
    page = await open(enc ? "fake-no-open" : "fake");
    if (enc) { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addOpenLocalFile")]); await fc.setFiles({ name, mimeType: "application/zip", buffer: bytes }); await answerPw(page); }
    else { await P(page, ([b64, n]) => { window.__in = { name: n, bytes: Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), at: 1, writes: 0 }; }, [bytes.toString("base64"), name]); await click(page, "addOpenLocalFile"); }
    await sleep(900); await stroke(page);
    await click(page, "menuButton"); await sleep(200); await click(page, "menuConnectGallery");
    await page.getByText("连接本地文件夹…").last().click();
    await page.getByRole("button", { name: "继承当前笔刷与设置" }).click();
    await page.waitForFunction(() => globalThis.__wpProbe.session.home?.kind === "gallery"); await sleep(600);
    const at = await P(page, () => globalThis.__wpProbe.session.home); const want = name.replace(/\.ora(\.zip)?$/, "");
    ok(at?.kind === "gallery" && at.path === want, `进了图库，叫「${want}」（${JSON.stringify(at)}）`);
    ok((await P(page, (n) => globalThis.__wpProbe.requireStore().file(n, { mode: "existing" }).isEncrypted(), want + ".ora").catch(String)) === enc, enc ? "图库里存的是加密容器" : "图库里存好了");
    ok(await P(page, () => globalThis.__wpProbe.session.enc.encrypted) === enc, "画布上的加密标记对得上"); noErrors(page, "连图库");
    await page.close({ runBeforeUnload: false });
  }
} catch (e) { fails.push(String(e)); console.error(e); } finally { await browser.close(); rmSync(tmp, { recursive: true, force: true }); }
console.log(fails.length ? `\n✗ ${fails.length} 条没过：\n  ${fails.join("\n  ")}` : "\n✓ 全过"); process.exit(fails.length ? 1 : 0);
