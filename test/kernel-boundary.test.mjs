// kernel-boundary.test.mjs —— 画画内核的边界 + 「内核自己的测试」名单不过时（created 2026-11-10 by Claude Opus 5.5；CatsUp 贴图主线 0-1）。
// CatsUp 把内核（src/backend、src/common、src/shell/browser-gl2-port.ts、src/shell/gl-board.ts，先不含 timelapse）原样拷过去用（scripts/pull-paint-kernel.sh 按 test/kernel-tests.json 拉）。
// 守五件事：
//   ① 内核文件只 import 内核自己（不含 excludeDirs）和名单里的 vendor 文件；不许裸包名（node: 除外）。
//   ② src/backend、src/common 不许用界面的全局（document. / window. / HTMLElement / localStorage / indexedDB / navigator.），
//      也不许新添浏览器专用的 createImageBitmap / OffscreenCanvas / new ImageData；现有的几处列成白名单，只许变短（多了红、少了也红 = 把白名单改短）。
//   ③ 名单：列着的测试只碰内核 + vendor 名单 + helpers 名单、不读仓里的文件；反过来，符合这个判据的测试都得列上（加了新的内核测试就进名单）。
//   ④ 插件：名单 "plugins" 里的内核模块，src/ 下面别的文件不许 import（见下面那一段）。
//   ⑤ 装配根不带着软件的显卡接口和二维笔（2026-12-17，见那一段）。
// 注释不算（先剥掉再查）。说明 = ai-docs/20261110-kernel-own-tests.md。
import { describe, it, assert } from "./runner.mjs";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const rd = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const list = JSON.parse(rd("test/kernel-tests.json"));
const walk = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.posix.join(d, e.name)) : [path.posix.join(d, e.name)]));
const CODE = /\.(m?[jt]s)$/;
const excluded = (f) => list.excludeDirs.some((d) => f === d || f.startsWith(d + "/"));
const kernelDirFiles = list.kernelDirs.flatMap(walk).filter((f) => CODE.test(f));
const kernelFiles = [...kernelDirFiles.filter((f) => !excluded(f)), ...list.kernelFiles];
const kernelSet = new Set(kernelFiles), vendorSet = new Set(list.vendor), helperSet = new Set(list.helpers);
const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`\\])\/\/[^\n]*/g, "$1");
const importsOf = (rel) => { const s = strip(rd(rel)), out = [], re = /(?:import|export)\s[^'"]*?from\s*["']([^"']+)["']|import\s*["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g; let m; while ((m = re.exec(s))) out.push(m[1] ?? m[2] ?? m[3]); return out; };
const resolveRel = (from, spec) => path.posix.normalize(path.posix.join(path.posix.dirname(from), spec));

/** 白名单：src/backend、src/common 里现有的浏览器专用 API（文件 → 词 → 处数）。只许变短。 */
const BROWSER_ONLY_ALLOWED = {
  "src/backend/doc-render.ts": { OffscreenCanvas: 1 },
  "src/backend/ora.ts": { "new ImageData": 1 },
  "src/backend/selection.ts": { "new ImageData": 1 },
  "src/backend/stroke-session.ts": { "new ImageData": 2 },
  "src/backend/workpiece/layer-tiles.ts": { "new ImageData": 1 },
  "src/backend/workpiece/painting-view.ts": { "new ImageData": 2 },
};
const UI_GLOBALS = [/\bdocument\./g, /\bwindow\./g, /\bHTMLElement\b/g, /\blocalStorage\b/g, /\bindexedDB\b/g, /\bnavigator\./g];
const BROWSER_ONLY = { createImageBitmap: /\bcreateImageBitmap\b/g, OffscreenCanvas: /\bOffscreenCanvas\b/g, "new ImageData": /\bnew ImageData\b/g };

describe("kernel boundary (CatsUp copies this kernel)", () => {
  it("kernel files import only the kernel itself and the listed vendor files", () => {
    const bad = [];
    for (const f of kernelFiles) for (const sp of importsOf(f)) {
      if (!sp.startsWith(".")) { if (!sp.startsWith("node:")) bad.push(`${f} -> ${sp} (bare package)`); continue; }
      const r = resolveRel(f, sp);
      if (kernelSet.has(r) || vendorSet.has(r)) continue;
      if (r.startsWith("vendor/")) bad.push(`${f} -> ${r} (vendor file not in test/kernel-tests.json "vendor")`);
      else if (excluded(r)) bad.push(`${f} -> ${r} (excluded dir: CatsUp does not copy it)`);
      else bad.push(`${f} -> ${r} (outside the kernel)`);
    }
    assert(bad.length === 0, `kernel import boundary broken:\n  ${bad.join("\n  ")}`);
  });

  it("src/backend and src/common use no UI globals", () => {
    const bad = [];
    for (const f of kernelDirFiles) { const s = strip(rd(f)); for (const re of UI_GLOBALS) { const n = (s.match(re) ?? []).length; if (n) bad.push(`${f}: ${re.source} ×${n}`); } }
    assert(bad.length === 0, `UI globals in the kernel (keep them in the shell / inject them):\n  ${bad.join("\n  ")}`);
  });

  it("browser-only APIs in src/backend and src/common: exactly the whitelist (it may only shrink)", () => {
    const seen = {};
    for (const f of kernelDirFiles) { const s = strip(rd(f)); for (const [k, re] of Object.entries(BROWSER_ONLY)) { const n = (s.match(re) ?? []).length; if (n) (seen[f] ??= {})[k] = n; } }
    const diff = [];
    for (const f of new Set([...Object.keys(seen), ...Object.keys(BROWSER_ONLY_ALLOWED)])) for (const k of Object.keys(BROWSER_ONLY)) {
      const have = seen[f]?.[k] ?? 0, allow = BROWSER_ONLY_ALLOWED[f]?.[k] ?? 0;
      if (have > allow) diff.push(`${f}: ${k} ×${have} (allowed ×${allow}) — new browser-only use in the kernel`);
      else if (have < allow) diff.push(`${f}: ${k} ×${have} (whitelist says ×${allow}) — shrink BROWSER_ONLY_ALLOWED`);
    }
    assert(diff.length === 0, diff.join("\n  "));
  });
});

// 插件（test/kernel-tests.json "plugins"；added 2026-12-12 by Claude Fable 5.2，家族根 CLAUDE.md「画画内核是画画和三维共用的」第 3 条）：
//   画画自己还没用的内核功能 = 自己一个模块（一个文件或者一个文件夹），src/ 下面别的文件都不 import 它（插件自己的文件之间可以）。
//   画画自己开始用某一个了 = 把它从名单里拿掉。测试不在 src/ 下面，不受这一条管。
describe("kernel plugins (modules WeebPaint itself does not use yet)", () => {
  const plugins = list.plugins ?? [];
  const pluginOf = (f) => plugins.find((p) => f === p || f.startsWith(p + "/")) ?? null;
  it("every plugin is inside the kernel and exists", () => {
    const bad = plugins.filter((p) => !fs.existsSync(path.join(ROOT, p)) || !kernelFiles.some((f) => pluginOf(f) === p));
    assert(bad.length === 0, `plugins listed but missing or outside the kernel: ${bad.join(", ")}`);
  });
  it("no file under src/ imports a plugin (except the plugin's own files)", () => {
    const bad = [];
    for (const f of walk("src").filter((x) => CODE.test(x))) for (const sp of importsOf(f)) {
      if (!sp.startsWith(".")) continue;
      const p = pluginOf(resolveRel(f, sp));
      if (p && pluginOf(f) !== p) bad.push(`${f} -> ${resolveRel(f, sp)}`);
    }
    assert(bad.length === 0, `a kernel plugin is imported from outside itself (if WeebPaint now uses it, remove it from "plugins" in test/kernel-tests.json):\n  ${bad.join("\n  ")}`);
  });
});

// 装配根不带着无头那一份（added 2026-12-17 by Claude Opus 5.5；三维绘制返工工单第 23 刀，user 12-17「装配根不再自己引用软件显卡，显卡一律由外面递」，二维笔同治）：
//   从装配根出发，照真的会打进包的 import 走一遍（只当类型的不算），碰不到软件的显卡接口、二维笔引擎、无头的注入；src/ 里也没有别的文件引用无头的注入。
describe("the assembly root does not pull in the software GL port or the 2D brush", () => {
  const ROOT_FILE = "src/backend/weebpaint-backend.ts", HEADLESS = "src/backend/headless-inject.ts";
  const FORBIDDEN = ["src/backend/soft-gl2-port.ts", "src/backend/soft-shaders.ts", "src/backend/brush.ts", HEADLESS];
  /** 打包时留下来的 import：去掉 import type / export type 和花括号里全是 type 的。 */
  const valueImportsOf = (rel) => {
    const s = strip(rd(rel)), out = [];
    for (const m of s.matchAll(/(?:import|export)\s+([^'";]*?)\s*from\s*["']([^"']+)["']/g)) {
      const braces = /^\{([^}]*)\}$/.exec(m[1].trim());
      const typeOnly = /^type\b/.test(m[1]) || (braces && braces[1].split(",").map((x) => x.trim()).filter(Boolean).every((x) => x.startsWith("type ")));
      if (!typeOnly) out.push(m[2]);
    }
    for (const m of s.matchAll(/import\s*\(?\s*["']([^"']+)["']/g)) out.push(m[1]);
    return out.filter((x) => x.startsWith(".")).map((x) => resolveRel(rel, x));
  };
  it("walking the value imports from the root reaches none of them", () => {
    const from = new Map([[ROOT_FILE, null]]), todo = [ROOT_FILE];
    while (todo.length) { const f = todo.pop(); for (const r of valueImportsOf(f)) if (!from.has(r) && CODE.test(r) && !r.startsWith("vendor/")) { from.set(r, f); todo.push(r); } }
    assert(from.size > 20, `the walk looks broken: only ${from.size} files reached`);
    const bad = FORBIDDEN.filter((f) => from.has(f)).map((f) => { const p = [f]; while (from.get(p[0])) p.unshift(from.get(p[0])); return p.join(" -> "); });
    assert(bad.length === 0, `every embedder would carry these (inject them instead):\n  ${bad.join("\n  ")}`);
  });
  it("no file under src/ imports the headless inject (entries outside src/ and tests do)", () => {
    const bad = walk("src").filter((f) => CODE.test(f) && importsOf(f).some((sp) => sp.startsWith(".") && resolveRel(f, sp) === HEADLESS));
    assert(bad.length === 0, bad.join(", "));
  });
});

/** 一个测试（连同它走到的 helper）只碰内核 + 名单里的 vendor / helper，且不读仓里的文件。 */
function kernelTestVerdict(t, helpersMustBeListed = true) {
  let touchesKernel = false;
  const seen = new Set(), why = [];
  const visit = (f) => {
    if (seen.has(f)) return; seen.add(f);
    if (f !== "test/run-kernel.mjs" && f !== "test/kernel-shim.mjs" && /readFileSync|readdirSync|existsSync|statSync/.test(strip(rd(f)))) why.push(`${f} reads files`);
    for (const sp of importsOf(f)) {
      if (!sp.startsWith(".")) { if (!sp.startsWith("node:")) why.push(`${f} -> ${sp}`); continue; }
      const r = resolveRel(f, sp);
      if (kernelSet.has(r)) { touchesKernel = true; continue; }
      if (vendorSet.has(r)) continue;
      if (r.startsWith("test/") && fs.existsSync(path.join(ROOT, r))) { if (helpersMustBeListed && !helperSet.has(r) && r !== t) why.push(`${f} -> ${r} (helper not listed)`); visit(r); continue; }
      why.push(`${f} -> ${r}`);
    }
  };
  visit(t);
  return { ok: why.length === 0, touchesKernel, why };
}

describe("kernel tests list (test/kernel-tests.json)", () => {
  it("every listed file exists", () => {
    const missing = [...list.tests, ...list.helpers, ...list.vendor, ...list.kernelFiles, list.runner].filter((f) => !fs.existsSync(path.join(ROOT, f)));
    assert(missing.length === 0, `listed but missing: ${missing.join(", ")}`);
  });
  it("listed tests stay inside the kernel, the listed vendor files and helpers, and read no repo files", () => {
    const bad = [];
    for (const t of list.tests) { const v = kernelTestVerdict(t); if (!v.ok) bad.push(`${t}: ${v.why.join("; ")}`); else if (!v.touchesKernel) bad.push(`${t}: imports no kernel file`); }
    assert(bad.length === 0, `not a kernel test any more:\n  ${bad.join("\n  ")}`);
  });
  it("every test that qualifies as a kernel test is listed", () => {
    const listed = new Set(list.tests), missing = [];
    for (const f of fs.readdirSync(path.join(ROOT, "test"))) {
      if (!/\.test\.(m?[jt]s)$/.test(f)) continue;
      const t = `test/${f}`;
      if (listed.has(t)) continue;
      const v = kernelTestVerdict(t, false);   // 没列的 helper 不算出局：新内核测试连同它的 helper 一起报出来
      if (v.ok && v.touchesKernel) missing.push(t);
    }
    assert(missing.length === 0, `kernel tests missing from test/kernel-tests.json "tests" (list their helpers too): ${missing.join(", ")}`);
  });
});
