#!/usr/bin/env node
// test/probes/probe-drawing-passwords.mjs —— 图库里可以有不同口令的画（总账 #118，ai-docs/20261229-drawing-passwords-review.md）。
// created 2026-12-29 by Claude Code
//   真 bundle、真容器、真的同步库，无头；文件夹图库用浏览器私有文件夹顶替，不载 MSAL、不连 OneDrive。
//   用法：bash scripts/build.sh 之后 `node test/probes/probe-drawing-passwords.mjs`（≈ 100 s，其中 33 s 在等崩溃快照）。
//   要保证的：**一幅加密的画，存完之后，原来能打开它的口令还能打开它。** 口令：图库 = A，外来的画 = B。
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
const here = path.dirname(fileURLToPath(import.meta.url)), repo = path.join(here, "../..");
const { chromium } = createRequire(path.join(repo, "package.json"))("playwright");
const ORIGIN = "http://127.0.0.1:8769";
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".json": "application/json", ".wasm": "application/wasm", ".webmanifest": "application/manifest+json" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fails = []; const ok = (c, what) => { console.log(c ? "  ✓" : "  ✗", what); if (!c) fails.push(what); };
const tmp = mkdtempSync(path.join(tmpdir(), "wp-drawing-pw-"));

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
const stroke = async (page, dy = 0) => { const box = await page.locator("#board").boundingBox(); const cx = box.x + box.width / 2, cy = box.y + box.height / 2 + dy; await page.mouse.move(cx - 60, cy - 30); await page.mouse.down(); await page.mouse.move(cx + 60, cy + 30, { steps: 8 }); await page.mouse.up(); await sleep(250); };
const click = (page, id) => P(page, (i) => document.getElementById(i).click(), id);
const noErrors = (page, what) => ok(page.errs.length === 0, `${what}：没有报错 ${JSON.stringify(page.errs)}`);
const openOra = async (page, file) => { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addOpenLocalFile")]); await fc.setFiles(file); await sleep(900); };

const A = "20010101", B = "20200229", ID = "夜.ora";
const dirty = (page) => P(page, () => globalThis.__wpProbe.session.dirty);
const status = (page) => P(page, () => document.getElementById("statusLabel")?.textContent ?? "");
const pwField = (page) => page.locator('input[type="password"]');
const answer = async (page, pw) => { const f = pwField(page); await f.waitFor(); await sleep(100); await f.fill(pw); await f.press("Enter"); await sleep(500); };
const cancel = async (page) => { await pwField(page).waitFor(); await page.keyboard.press("Escape"); await sleep(400); };
const asked = (page) => pwField(page).waitFor({ timeout: 1500 }).then(() => true, () => false);
/** 图库里存着的那一份，pw 对得上吗（解预览那一小块；整份解 = 各处「锁上再开」）。 */
const opens = (page, pw, id = ID) => P(page, async ([id, pw]) => globalThis.__wpProbe.requireStore().file(id, { mode: "existing" }).verifyPassword(pw), [id, pw]);
const atRest = (page, id = ID) => P(page, async (id) => { const b = await globalThis.__wpProbe.requireStore().file(id, { mode: "existing" }).getEncryptedBlob(); if (!b) return null; let t = ""; for (const x of new Uint8Array(await b.arrayBuffer())) t += String.fromCharCode(x); return btoa(t); }, id);
/** 画布上现在是什么：整幅导出成 PNG 的指纹。口令对了但画坏了也算没过。 */
const look = (page) => P(page, async () => { const d = await crypto.subtle.digest("SHA-256", await globalThis.__wpProbe.exportImageBytes("png")); return [...new Uint8Array(d)].map((x) => x.toString(16)).join("-"); });
const lockAll = (page) => P(page, () => globalThis.__wpProbe.lockPasswords());
const galleryPw = (page) => P(page, () => globalThis.__wpProbe.getPassword(null));
const bg = (page, call, a) => P(page, ([call, a]) => { window.__p = Promise.resolve((0, eval)(call)(a)).then((r) => "ok " + r, (e) => "threw " + e); }, [call, a]);
const done = (page) => P(page, () => Promise.race([window.__p, new Promise((r) => setTimeout(() => r("pending"), 15000))]));
const openInGallery = (page, name) => bg(page, "(n) => globalThis.__wpProbe.session.open({ name: n })", name);
const save = (page) => bg(page, "() => globalThis.__wpProbe.session.save()");
const exit = async (page) => { await bg(page, "() => globalThis.__wpProbe.session.exit()"); const r = await done(page); await sleep(300); return r; };
const connect = async (page) => {
  await click(page, "menuButton"); await sleep(200); await click(page, "menuConnectGallery");
  await page.getByText("连接本地文件夹…").last().click(); await sleep(500);
  const seed = page.getByRole("button", { name: "继承当前笔刷与设置" }); if (await seed.isVisible().catch(() => false)) await seed.click();
  await page.waitForFunction(() => globalThis.__wpProbe.galleryAttachment.state().kind === "attached"); await sleep(500);
};
const pickSealed = async (page) => { const [fc] = await Promise.all([page.waitForEvent("filechooser"), click(page, "addOpenLocalFile")]); await fc.setFiles(box); };
/** 给图库设口令 = 新画一幅、加密（面板两遍）。 */
const saltGallery = async (page, pw) => {
  await P(page, async () => { await globalThis.__wpProbe.session.newDoc({ name: "日", w: 64, h: 48 }); }); await sleep(300); await stroke(page);
  await save(page); await done(page);
  await bg(page, "() => globalThis.__wpProbe.session.encryptCurrent()"); await answer(page, pw); await answer(page, pw); await done(page); await sleep(300);
};
const box = path.join(tmp, "夜.ora.zip");

try {
  console.log("⓪ 造一份口令是 B 的加密容器");
  let page = await open("fake");
  await stroke(page); await click(page, "topSaveBtn"); await page.waitForFunction(() => window.__out?.writes === 1);
  await P(page, () => { void globalThis.__wpProbe.session.encryptCurrent(); });
  await answer(page, B); await answer(page, B); await page.waitForFunction(() => window.__out?.writes === 1 && globalThis.__wpProbe.session.enc.encrypted);
  writeFileSync(box, Buffer.from(await P(page, () => { let t = ""; for (const b of window.__out.bytes) t += String.fromCharCode(b); return btoa(t); }), "base64"));
  const original = await look(page);
  await page.close();

  console.log("① 图库设过口令 A，打开口令是 B 的画：原样进图库、仍加密、图库口令没被换掉");
  page = await open("fake-no-open"); await connect(page); await saltGallery(page, A);
  ok(await opens(page, A, "日.ora") && (await galleryPw(page)) === A, "图库口令是 A，自己的画用 A 加密");
  await pickSealed(page); await answer(page, B); await sleep(900);
  ok((await P(page, () => globalThis.__wpProbe.session.home))?.path === "夜" && await P(page, () => globalThis.__wpProbe.session.enc.encrypted), "进了图库，画布上仍算加密的画");
  ok((await look(page)) === original, "画面和原来那幅一样"); ok((await atRest(page)) !== null, "图库里存的是加密容器");
  ok(await opens(page, B) && !(await opens(page, A)), "B 打得开，A 打不开"); ok((await galleryPw(page)) === A, "图库口令仍是 A"); noErrors(page, "进图库");

  console.log("② 改一笔、存、退出：仍是 B");
  const imported = await atRest(page); await stroke(page, 20); ok(await dirty(page), "有改动"); await save(page); ok((await done(page)) === "ok true", "存成了"); const edited = await look(page);
  ok((await atRest(page)) !== imported && edited !== original && await opens(page, B) && !(await opens(page, A)), "存过之后还是 B 打得开");
  await exit(page); ok((await P(page, () => globalThis.__wpProbe.session.home)) === null, "退出到图库");

  console.log("③ 锁上再开，图库锁着：输 B 能开，图库仍锁着；重开时输 A 不行、再输 B 能开");
  await lockAll(page); await openInGallery(page, "夜"); await answer(page, B); await done(page);
  ok((await P(page, () => globalThis.__wpProbe.session.home))?.path === "夜", "输 B 打开了"); ok((await look(page)) === edited, "画面 = 退出前那样"); ok((await galleryPw(page)) === null, "图库口令没有被写成 B"); noErrors(page, "打开");
  await exit(page); await lockAll(page);
  await P(page, (a) => globalThis.__wpProbe.setPassword(a), A); await openInGallery(page, "夜");
  await answer(page, "99999999"); ok(await asked(page), "输错了：再问一次"); await answer(page, B); await done(page);
  ok((await P(page, () => globalThis.__wpProbe.session.home))?.path === "夜" && (await galleryPw(page)) === A, "图库用 A 解锁着，输 B 也打开了，图库口令仍是 A"); noErrors(page, "打开");
  await exit(page); await openInGallery(page, "夜"); ok(!(await asked(page)), "这一次会话里记着，不再问"); await done(page);

  console.log("④ 开着的时候锁定、换成 A 解锁：后台存不写，人按存先问");
  await P(page, (a) => { globalThis.__wpProbe.lockPasswords(); globalThis.__wpProbe.setPassword(a); }, A);
  const before = await atRest(page);
  await stroke(page, 40); ok(await dirty(page), "有改动");
  ok((await P(page, () => globalThis.__wpProbe.session.save({ implicit: true }))) === false && (await atRest(page)) === before && await dirty(page), "后台存：没有写，改动还在");
  ok(/没有保存/.test(await status(page)), `说了没有保存（${await status(page)}）`);
  await save(page); await cancel(page); ok((await done(page)) === "ok false" && (await atRest(page)) === before && await dirty(page), "人按存、取消：没有写，改动还在");
  await openInGallery(page, "日"); await cancel(page); await done(page); ok((await P(page, () => globalThis.__wpProbe.session.home))?.path === "夜" && await dirty(page), "这时去开另一幅、取消：不换画布");
  await save(page); await answer(page, B); ok((await done(page)) === "ok true", "人按存、输 B：存成了");
  ok((await atRest(page)) !== before && await opens(page, B) && !(await opens(page, A)), "存过之后还是 B 打得开，A 打不开");
  const kept4 = await look(page); await exit(page); await lockAll(page); await openInGallery(page, "夜"); await answer(page, B); await done(page); ok((await look(page)) === kept4 && kept4 !== edited, "锁上、重开：没存成的那几笔都在");
  await P(page, (a) => { globalThis.__wpProbe.lockPasswords(); globalThis.__wpProbe.setPassword(a); }, A); await stroke(page, 60); const kept5 = await look(page);
  await bg(page, "() => globalThis.__wpProbe.session.exit()"); await answer(page, B); await done(page); await sleep(300);
  ok((await P(page, () => globalThis.__wpProbe.session.home)) === null && await opens(page, B), "口令对不上时退出：先问，输 B 存成才退");
  await lockAll(page); await openInGallery(page, "夜"); await answer(page, B); await done(page); ok((await look(page)) === kept5 && kept5 !== kept4, "重开：退出前那一笔在");
  page.errs.length = 0;   // 上面几次是故意让它存不成

  console.log("⑤ 另存为一份：新的那份仍是 B；改图库口令：有自己口令的画不动");
  await P(page, () => globalThis.__wpProbe.session.saveAs("夜 副本")); ok(await opens(page, B, "夜 副本.ora") && !(await opens(page, A, "夜 副本.ora")), "另存出来的是 B");
  await exit(page);
  const kept = await atRest(page), C = "20030303";
  await click(page, "galleryMenuChangePw"); await answer(page, A); await answer(page, C); await answer(page, C); await page.locator("#genericSheetConfirm").click(); await sleep(2500);
  ok(await opens(page, C, "日.ora") && !(await opens(page, A, "日.ora")), `图库自己的画换成了新口令（${await status(page)}）`);
  ok((await atRest(page)) === kept && await opens(page, B), "口令是 B 的画一个字节都没动"); noErrors(page, "换图库口令");
  await page.close({ runBeforeUnload: false });

  console.log("⑥ 图库没设过口令：B 只管那一幅；面板上勾了才设成图库的");
  page = await open("fake-no-open"); await connect(page); await pickSealed(page); await answer(page, B); await sleep(900);
  ok(await opens(page, B) && (await look(page)) === original && (await galleryPw(page)) === null, "进图库仍是 B、画面一样，图库仍没有口令"); await exit(page); await lockAll(page);
  await openInGallery(page, "夜"); await pwField(page).waitFor(); const also = page.locator('input[type="checkbox"]:visible'); ok((await also.count()) === 1 && !(await also.isChecked()), "面板上有「也设成这个图库的密码」，默认不勾");
  await answer(page, B); await done(page); ok((await galleryPw(page)) === null, "不勾：图库仍没有口令"); await exit(page); await lockAll(page);
  await openInGallery(page, "夜"); await pwField(page).waitFor(); await also.check(); await answer(page, B); await done(page);
  ok((await galleryPw(page)) === B && await opens(page, B), "勾了：B 成了图库口令"); noErrors(page, "没设过口令的图库");
  await page.close({ runBeforeUnload: false });

  console.log("⑦ 没连图库时打开、画一笔，再连上图库：进图库仍是 B，刷新重开也是");
  page = await open("fake-no-open"); await pickSealed(page); await answer(page, B); await sleep(900); await stroke(page, 20); await connect(page);
  await page.waitForFunction(() => globalThis.__wpProbe.session.home?.kind === "gallery"); await sleep(600);
  ok(await opens(page, B), "B 打得开图库里那份"); ok((await galleryPw(page)) === null, "没有顺手设成图库口令");
  await stroke(page, 40); await save(page); ok((await done(page)) === "ok true" && await opens(page, B), "再改、再存，仍是 B"); noErrors(page, "先开后连");
  await page.close({ runBeforeUnload: false });

  console.log("⑧ 硬盘上的加密画没存就断了：崩溃快照恢复进图库，仍是 B、改的那几笔在（等停笔 30 秒拍快照）");
  page = await open("fake"); await connect(page);
  await P(page, (b64) => { window.__in = { name: "夜.ora.zip", bytes: Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)), at: 1, writes: 0 }; }, readFileSync(box).toString("base64"));
  await click(page, "addOpenLocalFile"); await answer(page, B); await sleep(900);
  ok((await P(page, () => globalThis.__wpProbe.session.home))?.kind === "file", "开的是硬盘上那个文件"); await page.getByRole("button", { name: "接着改" }).click(); await stroke(page, 20); ok(await dirty(page), "有没存的改动"); const crashed = await look(page); await sleep(33000);
  // 真让页面进程崩掉：正常关页会照规矩把快照删了，不算崩
  const ctx = page.context(); { const cdp = await ctx.newCDPSession(page); const gone = page.waitForEvent("crash"); void cdp.send("Page.crash").catch(() => {}); await gone; }
  const again = await ctx.newPage(); again.setDefaultTimeout(20000); again.errs = []; again.on("pageerror", (e) => again.errs.push(e.message));
  await again.goto(`${ORIGIN}/`, { waitUntil: "load" }); await again.waitForFunction(() => globalThis.__wpProbe?.galleryAttachment.state().kind === "attached"); await sleep(800);
  await again.getByRole("button", { name: "恢复", exact: true }).click(); await answer(again, B); await again.waitForFunction(() => globalThis.__wpProbe.session.home?.kind === "gallery"); await sleep(900);
  const where = await P(again, () => globalThis.__wpProbe.session.home.path);
  ok(where === "夜（恢复）", `恢复进图库（叫「${where}」）`); ok((await look(again)) === crashed && crashed !== original, "断掉之前那一笔在");
  ok((await atRest(again, where + ".ora")) !== null && await opens(again, B, where + ".ora") && (await galleryPw(again)) === null, "图库里存的是加密容器，仍是 B，没有变成图库口令"); noErrors(again, "恢复");
  await again.close({ runBeforeUnload: false });
} catch (e) { fails.push(String(e)); console.error(e); } finally { await browser.close(); rmSync(tmp, { recursive: true, force: true }); }
console.log(fails.length ? `\n✗ ${fails.length} 条没过：\n  ${fails.join("\n  ")}` : "\n✓ 全过"); process.exit(fails.length ? 1 : 0);
