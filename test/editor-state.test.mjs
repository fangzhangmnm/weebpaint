// EditorState struct：默认 / 门面只有四方法 / Serialize 往返 / Unserialize 容错 / reset。
import { test, eq, assert } from "./runner.mjs";
import { desk } from "../src/workbench-state.ts";

const J = (v) => JSON.stringify(v);

test("[editor-state] 默认值 = freshGroups SSoT", () => {
  desk.reset();
  eq(desk.export.format, "png", "export.format 默认 png");
  eq(desk.export.layerMode, "merged", "export.layerMode 默认 merged");
  eq(desk.colorPanel.enabled, false, "colorPanel.enabled 默认 false");
  eq(desk.colorPanel.position, null, "colorPanel.position 默认 null");
  eq(J(desk.refPanel.viewport), J({ tx: 0, ty: 0, scale: 1, rot: 0 }), "refPanel.viewport 默认");
  eq(desk.blenderPanel.show, false, "blenderPanel.show 默认 false");
  eq(desk.brushTool.size, 12, "brushTool.size 默认 12");
  eq(desk.brushTool.color, "#1b1b1b", "brushTool.color 默认");
  eq(desk.colorPicker.layerMode, "composite", "colorPicker.layerMode 默认 composite");
  eq(desk.viewport, null, "viewport 默认 null");
  eq("checkboard" in desk, false, "checkboard（「透明显示」）2026-12-15 退役：没有访问器");
  eq("bg" in desk.export, false, "export.bg（导出底色）2026-12-15 退役：没有访问器");
});

// v409 回归锁：desk **没有** dirty 标记（撤销 v407 的 workspaceDirty 设计）。
//   desk 改动不标脏、不驱动落盘 —— 只在内容脏/显式 save 顺路 encode 时被 _buildOraMeta 捞走。
//   若有人再把 dirty 加回来，这条会红。别加，除非先推翻「退出只有 contentDirty 才推」或「按 save 无条件推」。
test("[editor-state] 门面只有四方法：无 dirty 机制（v409 撤销 workspaceDirty）", () => {
  desk.reset();
  for (const gone of ["isWorkspaceDirty", "clearWorkspaceDirty", "_setOnDirty"]) {
    eq(typeof desk[gone], "undefined", `${gone} 应已删（desk 无 dirty 标记）`);
  }
  for (const kept of ["Serialize", "Unserialize", "reset", "syncRuntimeForSave"]) {
    eq(typeof desk[kept], "function", `${kept} 应保留`);
  }
  // setter 仍正常写值（只是不标脏）
  desk.colorPanel.position = { left: 10, top: 20 };
  eq(J(desk.colorPanel.position), J({ left: 10, top: 20 }), "position 往返");
  desk.pixelGrid = false;
  eq(desk.pixelGrid, false, "顶层 leaf pixelGrid 往返");
  desk.reset();
  eq(desk.pixelGrid, true, "reset 回默认");
});

// syncRuntimeForSave：存盘时把运行时 SSoT（board 视口）单向镜像进 desk。
test("[editor-state] syncRuntimeForSave 存时捞运行时 SSoT", () => {
  desk.reset();
  desk.syncRuntimeForSave({ tx: 9, ty: 8, scale: 1.5, rot: 45 });
  eq(J(desk.viewport), J({ tx: 9, ty: 8, scale: 1.5, rot: 45 }), "viewport 被捞进");
  eq("checkboard" in desk.Serialize(), false, "checkboard 停写");
  eq(J(desk.Serialize().viewport), J({ tx: 9, ty: 8, scale: 1.5, rot: 45 }), "捞进的值进 Serialize 输出");
});

test("[editor-state] Serialize 往返 + 深拷贝解耦", () => {
  desk.reset();
  desk.brushTool.size = 42;
  desk.brushTool.color = "#abcdef";
  desk.export.format = "jpg";
  desk.refPanel.viewport = { tx: 5, ty: 6, scale: 2, rot: 90 };
  desk.viewport = { tx: 1, ty: 2, scale: 3, rot: 0 };
  desk.pixelGrid = false;
  const snap = desk.Serialize();
  // 深拷贝解耦：改 snap 不影响 live
  const decoupleProbe = desk.Serialize();
  decoupleProbe.brushTool.size = 999;
  eq(desk.brushTool.size, 42, "Serialize 返深拷贝，改副本不动 live");
  // 往返（用未被篡改的 snap）
  desk.reset();
  eq(desk.brushTool.size, 12, "reset 回默认");
  desk.Unserialize(snap);
  eq(desk.brushTool.size, 42, "Unserialize 复原 size");
  eq(desk.brushTool.color, "#abcdef", "复原 color");
  eq(desk.export.format, "jpg", "复原 export.format");
  eq(J(desk.refPanel.viewport), J({ tx: 5, ty: 6, scale: 2, rot: 90 }), "复原 refPanel.viewport");
  eq(J(desk.viewport), J({ tx: 1, ty: 2, scale: 3, rot: 0 }), "复原 viewport");
  eq(desk.pixelGrid, false, "复原 pixelGrid");
});

// 【sunset 2026-08-28】「禁用笔压」per-doc 开关随 toggle 一起撤（总账 §3 #12【分两支笔，笔压toggle sunset】）。
//   守两件：① Serialize 不再吐这个键（不留兼容垫层）；② 老 ora 里残留的键被 Unserialize 静默忽略、不崩、
//   也不复活成 desk 字段（mergeInto 只认 default 里存在的键）。「不要压感」= 笔架选「固定xx」那支。
test("[editor-state] 笔压 toggle sunset：Serialize 不吐 pressureDisabled，老 ora 残留键被忽略", () => {
  desk.reset();
  assert(!("pressureDisabled" in desk.Serialize()), "Serialize 输出不该再有 pressureDisabled");
  assert(!("pressureDisabled" in desk), "desk 门面不该再有 pressureDisabled 访问器");
  desk.Unserialize({ pressureDisabled: true, brushTool: { size: 33 } });   // 老档形状
  assert(!("pressureDisabled" in desk.Serialize()), "老档的 pressureDisabled 不许被 merge 回来");
  eq(desk.brushTool.size, 33, "同一份老档里的其余字段照常复原（忽略是逐键的，不是整份丢弃）");
});

test("[editor-state] Unserialize 容错（缺字段留 default、多字段忽略）", () => {
  desk.reset();
  desk.Unserialize({ colorPanel: { enabled: true }, brushTool: { size: 7 }, bogusKey: 123 });
  eq(desk.colorPanel.enabled, true, "present 键覆盖");
  eq(desk.colorPanel.position, null, "缺字段留 default");
  eq(desk.brushTool.size, 7, "brushTool.size 覆盖");
  eq(desk.brushTool.color, "#1b1b1b", "brushTool.color 留 default");
  eq(desk.export.format, "png", "整组缺 → 全 default");
  // 坏输入不崩
  desk.Unserialize(null); desk.Unserialize("x"); desk.Unserialize(42);
  eq(desk.brushTool.size, 12, "坏输入 → 回 default（freshGroups）");
});

test("[editor-state] v0.5.11 迁移：stale bucket 键忽略、magicWand.threshold 默认+覆盖", () => {
  desk.reset();
  eq(desk.magicWand.threshold, 20, "threshold 默认 20（原 bucket 配置退役归魔棒）");
  // 旧 doc 的 editor-state.json 带已退役的 bucket 组 → mergeInto 按 dst 键迭代，静默忽略不崩
  desk.Unserialize({ bucket: { threshold: 55, expand: true, expandPx: 3 }, magicWand: { threshold: 40, expand: true } });
  eq(desk.magicWand.threshold, 40, "magicWand.threshold 覆盖");
  eq(desk.magicWand.expand, true, "magicWand.expand 覆盖");
  eq(desk.magicWand.expandPx, 1, "缺字段留 default");
  eq("bucket" in desk, false, "bucket facade 已删");
});

test("[editor-state] 形状笔（ADR-0005；2026-09-18 回滚复活）：默认 / 往返 / 老 doc 缺组或带 stale ruler 组不崩", () => {
  desk.reset();
  eq(desk.shapeBrush.sub, "line", "子工具默认直线");
  eq(desk.shapeBrush.constrainLine, false, "约束分槽默认全不锁"); eq(desk.shapeBrush.constrainRect, false); eq(desk.shapeBrush.constrainCircle, false);
  eq(desk.shapeBrush.gridNu, 2, "格线默认 2×6（头身比）"); eq(desk.shapeBrush.gridNv, 6); eq(desk.shapeBrush.gridBorder, false, "外框默认关");
  eq(desk.subTool.shape, "shape", "形状位单子工具（common/verbs.ts）");
  desk.shapeBrush.sub = "circle"; desk.shapeBrush.constrainCircle = true; desk.shapeBrush.gridNv = 8; desk.shapeBrush.gridBorder = true;
  const ser = desk.Serialize();
  desk.reset();
  desk.Unserialize(ser);
  eq(desk.shapeBrush.sub, "circle", "sub 往返"); eq(desk.shapeBrush.constrainCircle, true, "constrainCircle 往返");
  eq(desk.shapeBrush.constrainLine, false, "别槽不受影响"); eq(desk.shapeBrush.gridNv, 8); eq(desk.shapeBrush.gridBorder, true);
  desk.reset();
  desk.Unserialize({ magicWand: { threshold: 30 }, ruler: { on: true, kind: "rect", use: "drag", geo: { kind: "rect" } } });   // v0.14.7–14 的 dev doc（ADR-0013 尺子组）
  eq(desk.shapeBrush.sub, "line", "缺组 → 默认；stale ruler 组静默忽略");
  eq("ruler" in desk, false, "ruler facade 已删（ADR-0013 回滚）");
});

test("[editor-state] 透视 frame（ADR-0006）：默认 / 往返 / 老 doc 缺组补默认", () => {
  desk.reset();
  eq(desk.persp.p1.vp1, null, "p1 槽位默认 null");
  eq(desk.persp.lockHorizon, true, "锁地平线默认开");
  eq(desk.persp.mode, "off", "透视模式默认关（UI v2：关在 mode 不在 plane）");
  eq(desk.persp.plane, "ground", "平面默认地板");
  desk.persp.p3.vp1 = { x: 100.5, y: 50.5 };
  desk.persp.p3.box = { A: { x: 10.5, y: 20.5 }, t: [0.3, 0.25, 0.2] };
  desk.persp.p3.vp3 = { x: 30.5, y: 900.5 };
  desk.persp.mode = "p3";
  desk.persp.plane = "wallL";
  const ser = desk.Serialize();
  desk.reset();
  desk.Unserialize(ser);
  eq(JSON.stringify(desk.persp.p3.vp1), JSON.stringify({ x: 100.5, y: 50.5 }), "p3.vp1 往返");
  eq(JSON.stringify(desk.persp.p3.vp3), JSON.stringify({ x: 30.5, y: 900.5 }), "p3.vp3 往返");
  eq(desk.persp.mode, "p3", "mode 往返");
  eq(JSON.stringify(desk.persp.p3.box), JSON.stringify({ A: { x: 10.5, y: 20.5 }, t: [0.3, 0.25, 0.2] }), "参考 box 随槽位往返（user：和消失点一起持久化）");
  eq(desk.persp.plane, "wallL", "plane 往返");
  desk.reset();
  desk.Unserialize({ magicWand: { threshold: 30 } });   // 老 doc 无 persp 组
  eq(desk.persp.p1.vp1, null, "缺组 → 默认");
  eq(desk.persp.mode, "off");
});

test("[editor-state] v0.7.40 蚂蚁线 per-tool：双默认开、stale fill 组忽略、老偏好回默认", () => {
  desk.reset();
  eq(desk.lassoTool.showAnts, true, "selection 侧默认开（user journal 2026-07-30:177）");
  eq(desk.fillTool.showAnts, true, "fill 侧默认开（撤回 v0.7.17 默认关）");
  // 旧 doc 存过 fill:{showAnts:false}（v0.6.19-v0.7.39 时代）→ 组已退役，mergeInto 静默忽略
  desk.Unserialize({ fill: { showAnts: false }, fillTool: { sub: "magic" } });
  eq(desk.fillTool.showAnts, true, "老 fill.showAnts 偏好丢弃 → 回默认开（user 知情 2026-08-01）");
  eq("fill" in desk, false, "fill facade 已删");
  // 新字段往返
  desk.lassoTool.showAnts = false;
  const s = desk.Serialize();
  desk.reset();
  desk.Unserialize(s);
  eq(desk.lassoTool.showAnts, false, "lassoTool.showAnts 往返");
  eq(desk.fillTool.showAnts, true, "fillTool.showAnts 不受影响");
  desk.reset();
});

// #8（user 2026-08-23「png导出默认defringe」，2026-08-28 落地 by Claude Opus 5）：
//   默认翻 true + 键 defringe→defringePng，好让存量 .ora 里那句老默认 false 被 mergeInto 甩掉。
//   不改名的话 user 自己已有的画导出仍不 defringe = 等于没做，所以这条是需求的一部分不是顺手重命名。
test("[editor-state] #8 defringePng 默认开 + 老键 defringe 被甩掉（升级到默认开）", () => {
  desk.reset();
  eq(desk.export.defringePng, true, "PNG 导出默认 defringe（user 2026-08-23）");
  eq("defringe" in desk.export, false, "老键门面已删");
  desk.Unserialize({ export: { format: "png", defringe: false } });   // 存量 doc 的老形状
  eq(desk.export.defringePng, true, "老 defringe:false 被静默忽略 → 升级到默认开");
  // 新键照常往返（用户显式关掉仍跟着画走）
  desk.export.defringePng = false;
  const s = desk.Serialize();
  desk.reset();
  desk.Unserialize(s);
  eq(desk.export.defringePng, false, "显式关掉的偏好往返");
  desk.reset();
});

// P5 Slice C（2026-08-27）：per-doc 三项（pixel-grid/long-press-pick/menu-tab 迁 desk，user 拍板）。
test("desk P5 三项：工厂默认 pixelGrid=开 / longPressPick=开 / menuTab=file", () => {
  desk.reset();
  eq(desk.pixelGrid, true); eq(desk.longPressPick, true); eq(desk.menuTab, "file");
});
test("desk P5 三项：Serialize/Unserialize 往返（跟 .ora 走）", () => {
  desk.reset();
  desk.pixelGrid = false; desk.longPressPick = false; desk.menuTab = "settings";
  const json = desk.Serialize();
  desk.reset();
  desk.Unserialize(json);
  eq(desk.pixelGrid, false); eq(desk.longPressPick, false); eq(desk.menuTab, "settings");
  desk.reset();
});
test("desk P5 三项：老 .ora（缺字段）→ 工厂默认起（拍板：不迁移旧偏好、不做种子机制）", () => {
  desk.reset();
  desk.Unserialize({ export: { format: "png" } });   // 老文件形状：无三字段
  eq(desk.pixelGrid, true); eq(desk.longPressPick, true); eq(desk.menuTab, "file");
  desk.reset();
});

test("desk.subTool（2026-09-06 ADR-0012，user 批准 per-doc）：工厂默认 + Serialize 往返 + reset 回默认", () => {
  desk.reset();
  eq(desk.subTool.brush, "freehand"); eq(desk.subTool.eraser, "pixel"); eq(desk.subTool.smudge, "smear"); eq(desk.subTool.lasso, "select");
  desk.subTool.brush = "shape"; desk.subTool.smudge = "blur"; desk.subTool.lasso = "fill";
  const json = desk.Serialize();
  desk.reset();
  eq(desk.subTool.brush, "freehand", "reset 回默认");
  desk.Unserialize(json);
  eq(desk.subTool.brush, "shape"); eq(desk.subTool.smudge, "blur"); eq(desk.subTool.lasso, "fill");
  desk.reset();
});


// 2026-12-15（ORA 4 工单第 6 刀）：「透明显示」和导出底色退役——背景的眼睛取代前者，导出跟着画的背景。
//   退役键 = 认识、停写：老文件里的读进来不报错、不进直通袋（不被永远带着走），写出去没有。
test("[editor-state] checkboard / export.bg 退役：老文件里的读进来被忽略，不进直通袋、不写", () => {
  desk.reset();
  const old = { ...desk.Serialize(), version: 1, minor: 1, patch: 0, checkboard: true, export: { ...desk.Serialize().export, bg: "#000000" } };
  desk.Unserialize(old);
  const out = desk.Serialize();
  eq("checkboard" in out, false, "checkboard 不写");
  eq("bg" in out.export, false, "export.bg 不写");
  eq(out.minor, 2, "desk 1.2.0");
  desk.reset();
});
