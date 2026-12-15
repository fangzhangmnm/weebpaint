// OpenRaster stack.xml 序列化 —— **纯** 图层树 ↔ XML（无 canvas / 无 zip / 无 PNG）。
// C7：版本戳（wrote-with）改参数传入——backend 不 import src/version.ts（壳知识；bump.sh sed 目标不动）。
//
// 从 ora.js 抽出（batch 2）：buildStackXml / parseStackXml 只处理结构（嵌套组 + id + 属性），
// 不碰像素。好处：① 可纯 node 测（无 OffscreenCanvas 依赖，不毒 OSC-stub 测试生态）；
// ② 把「树→XML」这件单一职责的事打包成深模块，与 PNG/zip 的 codec（ora.js）解耦。
//
// 节点形状（与 doc.js 的 Layer / LayerGroup 对齐，但本模块不 import doc.js —— 只读字段）：
//   叶 Layer：{ isGroup:false, id, name, visible, opacity, mode, clippingMask, lockAlpha, bboxX, bboxY }
//   组 LayerGroup：{ isGroup:true, id, name, visible, opacity, mode, clippingMask, children:[] }
// 写入端额外读 doc.activeId / doc.referenceLayerId 决定 active / reference 标记。
//
// 带着（ORA 4 工单第 1 刀，2026-12-15）：<image>、根 <stack>、<stack>、<layer> 上这一版不读的属性，<image> 下面和 <layer> 里面
//   这一版不读的子元素，读的时候原样收进那个节点的袋子（CarriedXml），写的时候写回原来的元素上 / 原来的父元素里。
//   认识的属性永远由程序自己写，袋子里不许有认识的名字（写的时候查，有 = 抛）。
// 读不了的节点（ORA 4 工单第 2 刀，2026-12-15）：<stack>（包括根 <stack>）里面既不是 <layer> 也不是 <stack> 的元素，和 src 指的文件这一版读不了的 <layer>，
//   占着图层栈里的一个位置：整个元素原样收着（UnreadableStackNode.xml），写的时候写回同一个位置。「src 读不读得了」由调用方答（parseStackXml 的 layerSourceReadable；
//   这个模块不碰 zip、不碰 PNG）。
//   需要的 DOM 接口：getAttribute、children、attributes（name / value）、childNodes（nodeType / nodeValue）、tagName。

import { FORMAT, readOraStamp, type Stamp } from "./format/migrate.ts";   // 格式版本纪律：ora 的拍子 SSoT
import type { CarriedXml, StackXmlCarried, UnreadableStackNode } from "./workpiece/layer-tree.ts";
export type { CarriedXml, StackXmlCarried, UnreadableStackNode };

// 写入端读到的节点 / doc 的最小结构（doc.js 本体仍未类型化）。
export interface OraNode {
  id: number;
  name: string;
  visible: boolean;
  opacity?: number;
  mode?: string;
  clippingMask?: boolean;
  isGroup: boolean;
  children?: OraStackNode[];
  bboxX?: number;
  bboxY?: number;
  lockAlpha?: boolean;
  /** 这个节点上这一版不读的属性和子元素，原样写回。 */
  carried?: CarriedXml;
  /** 这一版不认识的 composite-op 的原文：有 = 写它（合成时这一层当正常）。 */
  unknownCompositeOp?: string;
}
/** 写入端的读不了的节点：整个元素原样写回这个位置。 */
export interface OraUnreadableNode { id?: number; unreadable: UnreadableStackNode }
export type OraStackNode = OraNode | OraUnreadableNode;
const isOraUnreadable = (n: OraStackNode): n is OraUnreadableNode => "unreadable" in n;
export interface OraDoc {
  layers: readonly OraStackNode[];
  width: number;
  height: number;
  activeId?: number | null;
  referenceLayerId?: number | null;
  /** <image> 的 xres / yres 原文；没有 = 不写。 */
  xres?: string;
  yres?: string;
  /** <image> 和根 <stack> 上带着的；没有 = <image> 上什么都不多写，根 <stack> 写 name="root"。 */
  stackXmlCarried?: StackXmlCarried;
}

// 读取端产出的 spec 节点（id 可能为 null：旧 .ora 无 weebpaint:id，decode 时再发新 id）。
interface ParsedCommon {
  id: number | null;
  name: string;
  opacity: number;
  visible: boolean;
  mode: string;
  clippingMask: boolean;
  isActive: boolean;
  /** 这一版不读的属性和子元素；都没有 = 不带这个键。 */
  carried?: CarriedXml;
  /** 这一版不认识的 composite-op 的原文（这时 mode 是 "source-over"）；认识 = 不带这个键。 */
  unknownCompositeOp?: string;
}
/** 读不了的节点（判别："unreadable" in n，先于 isGroup）。id = <layer> 上的 weebpaint:id（不认识的元素没有 = null）。src = <layer> 的 src 原文（不认识的元素 = null）。 */
export interface ParsedUnreadable { unreadable: true; id: number | null; xml: string; why: UnreadableStackNode["why"]; tag: string; name: string; src: string | null }
export type ParsedNode =
  | (ParsedCommon & { isGroup: true; children: ParsedNode[] })
  | (ParsedCommon & { isGroup: false; src: string; x: number; y: number; lockAlpha: boolean; isReference: boolean })
  | ParsedUnreadable;

const XML_ENT: Record<string, string> = {
  "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;",
};
function escapeXml(s: string): string {
  return String(s).replace(/[<>&"']/g, (c) => XML_ENT[c]);
}
// 带着的属性值 / 文字：除了五个符号，Tab、换行、回车写成字符引用（照原字写的话，下一次读的时候 XML 的属性值规范化会把它们变成空格）。
const charRef = (c: string): string => `&#${c.charCodeAt(0)};`;
function escapeCarriedAttr(s: string): string {
  return escapeXml(s).replace(/[\t\n\r]/g, charRef);
}
function escapeCarriedText(s: string): string {
  return String(s).replace(/[<>&]/g, (c) => XML_ENT[c]).replace(/\r/g, charRef);
}

// ---- 带着：这一版认识的属性名（别的都进袋子）----
// 私有属性两个前缀都算认识：weebpaint:*（现在写的）和 webpaint:*（2026-08-20 改名前的，读的时候兜底、写的时候写成 weebpaint:*）。
const wpNames = (names: readonly string[]): string[] => names.flatMap((n) => [`weebpaint:${n}`, `webpaint:${n}`]);
const KNOWN_IMAGE_ATTRS: ReadonlySet<string> = new Set(["version", "w", "h", "xres", "yres", "xmlns:weebpaint", ...wpNames(["format", "format-minor", "format-patch", "wrote-with"])]);
const KNOWN_GROUP_ATTRS: ReadonlySet<string> = new Set(["name", "opacity", "visibility", "composite-op", "isolation", "x", "y", ...wpNames(["id", "clipping", "active"])]);
const KNOWN_LAYER_ATTRS: ReadonlySet<string> = new Set(["name", "src", "x", "y", "opacity", "visibility", "composite-op", ...wpNames(["id", "clipping", "active", "lock-alpha", "reference"])]);

type AttrPair = readonly [string, string];
function attrPairs(el: Element): AttrPair[] {
  const out: AttrPair[] = [];
  const as = el.attributes;
  for (let i = 0; i < as.length; i++) out.push([as[i].name, as[i].value]);
  return out;
}
const prefixOf = (qname: string): string | null => { const i = qname.indexOf(":"); return i > 0 ? qname.slice(0, i) : null; };
/** 一个元素（连同它里面的）→ XML 文字。scope = 走到这里已经声明过的前缀；用到了没声明的前缀就记进 used。
 *  top = 只对最外面这个元素：override 换掉同名属性的值（没有这个属性就加在最后），extra 加在最后。 */
function serializeElement(el: Element, declared: ReadonlySet<string>, used: Set<string>, top?: { override?: ReadonlyMap<string, string>; extra?: readonly AttrPair[] }): string {
  let attrs = attrPairs(el);
  if (top?.override?.size) {
    const ov = top.override;
    attrs = attrs.map(([k, v]): AttrPair => (ov.has(k) ? [k, ov.get(k)!] : [k, v]));
    for (const [k, v] of ov) if (!attrs.some(([n]) => n === k)) attrs.push([k, v]);
  }
  if (top?.extra?.length) attrs = [...attrs, ...top.extra];
  const here = new Set(declared);
  for (const [k] of attrs) if (k.startsWith("xmlns:")) here.add(k.slice(6));
  const note = (qname: string): void => { const p = prefixOf(qname); if (p !== null && p !== "xmlns" && p !== "xml" && !here.has(p)) used.add(p); };
  const tag = el.tagName;
  note(tag);
  let s = `<${tag}`;
  for (const [k, v] of attrs) { note(k); s += ` ${k}="${escapeCarriedAttr(v)}"`; }
  let inner = "";
  const kids = el.childNodes;
  for (let i = 0; i < kids.length; i++) {
    const k = kids[i];
    if (k.nodeType === 1) inner += serializeElement(k as Element, here, used);
    else if (k.nodeType === 3) inner += escapeCarriedText(k.nodeValue ?? "");
    else if (k.nodeType === 4) inner += `<![CDATA[${k.nodeValue ?? ""}]]>`;
    else if (k.nodeType === 8) inner += `<!--${k.nodeValue ?? ""}-->`;
  }
  return inner === "" ? `${s}/>` : `${s}>${inner}</${tag}>`;
}
/**
 * 收一个元素的袋子：known 以外的属性 + childFilter 放行的子元素。
 * groupNs = 外面的图层组（不算根 <stack>、不算 <image>）上声明的前缀 → 网址：袋子里用到了、自己又没声明的，把声明补进袋子的属性里——
 *   节点挪出那个组之后袋子里的前缀还有声明（没有声明的前缀 = 整份 stack.xml 解析失败）。<image> 和根 <stack> 上的声明跟着它们自己的袋子，不动。
 */
function collectCarried(el: Element, known: ReadonlySet<string>, carryChild: ((c: Element) => boolean) | null, groupNs: ReadonlyMap<string, string>): CarriedXml | undefined {
  const attrs: AttrPair[] = attrPairs(el).filter(([k]) => !known.has(k));
  const own = new Set<string>();
  for (const [k] of attrs) if (k.startsWith("xmlns:")) own.add(k.slice(6));
  const used = new Set<string>();
  for (const [k] of attrs) { const p = prefixOf(k); if (p !== null && p !== "xmlns" && p !== "xml" && !own.has(p)) used.add(p); }
  const children: string[] = [];
  if (carryChild) for (const c of [...el.children]) if (carryChild(c)) children.push(serializeElement(c, own, used));
  for (const p of used) { const uri = groupNs.get(p); if (uri !== undefined) attrs.push([`xmlns:${p}`, uri]); }
  return attrs.length || children.length ? { attrs, children } : undefined;
}
/** 袋子里的属性 → ` k="v"` 一串；里面有这一版认识的名字 = 抛（写出去就是同一个属性两次，整份文件读不回）。 */
function carriedAttrsXml(c: CarriedXml | undefined, known: ReadonlySet<string>, where: string): string[] {
  if (!c) return [];
  return c.attrs.map(([k, v]) => {
    if (known.has(k)) throw new Error(`buildStackXml: carried attribute "${k}" on ${where} is one this version writes itself; refusing to write the same attribute twice`);
    return `${k}="${escapeCarriedAttr(v)}"`;
  });
}

// ---- canvas composite mode ↔ ORA composite-op ----

const MODE_TO_ORA: Record<string, string> = {
  "source-over": "svg:src-over",
  "multiply":    "svg:multiply",
  "screen":      "svg:screen",
  "overlay":     "svg:overlay",
  "darken":      "svg:darken",
  "lighten":     "svg:lighten",
  "color-dodge": "svg:color-dodge",
  "color-burn":  "svg:color-burn",
  "hard-light":  "svg:hard-light",
  "soft-light":  "svg:soft-light",
  "difference":  "svg:difference",
  "exclusion":   "svg:exclusion",
};
export function oraCompositeOp(canvasMode: string): string {
  return MODE_TO_ORA[canvasMode] || "svg:src-over";
}
const ORA_TO_MODE: Record<string, string> = Object.fromEntries(
  Object.entries(MODE_TO_ORA).map(([k, v]) => [v, k]),
);
export function canvasModeFromOra(op: string): string {
  return ORA_TO_MODE[op] || "source-over";
}
/** 这一版认不认识这个 composite-op。 */
export function knownOraCompositeOp(op: string): boolean { return Object.prototype.hasOwnProperty.call(ORA_TO_MODE, op); }

// 私有扩展 schema 版本（0.10.0 起写入 weebpaint:format；与 app 版本解耦，只在**格式**变更时 bump）：
//   1 = 首个显式版本（= 改名前隐式格式：id/clipping/active/lock-alpha/reference/wrote-with + sidecar 三件）。
//   2 = reference 整改批（2026-08-30 spec，user 拍板）：多参考 `.weebpaint/references/` + refPanels
//       manifest；timelapse.mp4 迁 `.weebpaint/`；非点 `weebpaint/` 停写。读端零迁移（兜底链见 ora.ts）。
//   3 = 持久化立宪（2026-09-29，user「weebpaint升级同意」）：参考清单从 editor-state.json 的 refPanels 独立成
//       `.weebpaint/references/manifest.json`（契约归 @internal/reference-window）；desk 带 version 戳；
//       读端布局归一化（backend/format/layout.ts）取代散落的兜底链。
//   旧文件无此属性 → 读端按 0 处理（完全可读）。
// 2026-10-21 起三级拍子（家族格式版本纪律，F-69）：weebpaint:format 照旧是 major（老读者只认它），另加 weebpaint:format-minor /
//   weebpaint:format-patch（缺 = 0）。SSoT = backend/format/migrate.ts FORMAT.ora；判决（major 新 → 整张只读、minor 新 → 提示一次）在 session-state。
//   2026-12-15（ORA 4 工单第 1 刀）：嵌在 stack.xml 里的未知属性 / 子元素带着了（见文件头；test/format-stack-xml-unknown.test.mjs）。
//   号还是 3，「同 major 内不准往这里加新东西」和 session-state「较新 app 写的画 → 覆盖前确认」要到第 5 刀翻到 4.0.0 时才改。
export const ORA_FORMAT_VERSION = FORMAT.ora.major;

// ---- 写：doc 树 → stack.xml 字符串 ----

// 单节点 → XML（递归）。indent = 缩进层级（root stack 的直接子 = 2）。
//   Layer → 自闭合 <layer ... />；LayerGroup → <stack ...>children</stack>。
//   组与叶共享 name/opacity/visibility/composite-op/weebpaint:id/clipping/active；
//   叶独有 src/x/y/lock-alpha/reference。
/** 能写进 weebpaint:id、能拿来起像素文件名的 id：安全范围里的非负整数（读的时候也只认这种：parseNode）。 */
export const usableLayerId = (id: unknown): id is number => typeof id === "number" && Number.isSafeInteger(id) && id >= 0;
/**
 * 写的时候每个节点的 id 能不能用、每片叶的像素文件路径（stack.xml 的 src 和 zip 里的条目必须是同一个；buildStackXml 和 encodeDocToOra 都问它，2026-11-12 CatsUp 统筹批）。
 * 「可用」= 安全范围的非负整数，**而且这份文档里按同一种走法（doc.layers 深度优先、组先于它的子节点、子节点按先后）前面没出现过**——组的 id 也算「出现过」。
 * 不可用的（没有 / NaN / 负数 / 小数 / 和前面的重复）：不写 weebpaint:id、不按 id 认选中和参考、经 warn 报一句；是叶的话像素路径 = data/layer-<第几个>.png
 * （第几个 = 同一种走法里第几片不可用的叶；「-」开头的永远不和 layer<数字> 撞）。可用的照旧 data/layer<id>.png——正常文档（id 都不重复）写出来和以前逐字节一样。
 * 以前没有 id 的叶写成 data/layerundefined.png、两片同 id 的叶写成同一个 data/layer<id>.png：一层盖掉另一层。
 */
export function layerIdPlan(doc: { readonly layers: readonly OraStackNode[] }, reservedPaths?: ReadonlySet<string>): { readonly usable: ReadonlySet<OraNode>; readonly paths: ReadonlyMap<OraNode, string>; readonly why: ReadonlyMap<OraNode, string> } {
  const usable = new Set<OraNode>(), paths = new Map<OraNode, string>(), why = new Map<OraNode, string>(), seen = new Set<number>();
  // 被占着的路径（第 2 刀）：这份画里读不了的节点指着的文件 + 调用方给的（zip 里没人认领的 entry）。它们原路径原样带着，
  //   图层的像素文件不许写到同一个路径上——撞上了就改用 data/layer-<第几个>.png 那一种名字（id 照写，只是文件名不照 id）。
  const reserved = new Set<string>(reservedPaths ?? []);
  const collectReserved = (ns: readonly OraStackNode[]): void => {
    for (const n of ns) {
      if (isOraUnreadable(n)) for (const f of n.unreadable.files) reserved.add(f.path);
      else if (n.isGroup) collectReserved(n.children || []);
    }
  };
  collectReserved(doc.layers);
  let k = 0;
  const walk = (ns: readonly OraStackNode[]): void => {
    for (const n of ns) {
      if (isOraUnreadable(n)) continue;   // 整个元素原样写回，不归这张表管
      const ok = usableLayerId(n.id) && !seen.has(n.id);
      if (ok) { usable.add(n); seen.add(n.id as number); }
      else why.set(n, usableLayerId(n.id) ? `duplicate id ${n.id} (an earlier layer already has it)` : `no usable id (${String(n.id)})`);
      if (n.isGroup) { walk(n.children || []); continue; }
      let p: string | null = ok ? `data/layer${n.id}.png` : null;
      while (p === null || reserved.has(p)) p = `data/layer-${k++}.png`;
      paths.set(n, p);
    }
  };
  walk(doc.layers);
  return { usable, paths, why };
}
/** 叶的像素文件路径；路径表里查不到（两边的走法对不上了）= 抛、说是哪一层（不然写出 src="undefined"、这一层读不回）。 */
function leafPathOrThrow(ctx: XmlCtx, node: OraNode): string {
  const p = ctx.plan.paths.get(node);
  if (p === undefined) throw new Error(`buildStackXml: layer "${node.name}" (id ${String(node.id)}) has no pixel path in the layer plan; refusing to write a layer whose pixels could not be read back`);
  return p;
}
/** 写 stack.xml 时的上下文：哪些节点的 id 可用、每个叶的像素文件路径 + 报一句的口。 */
interface XmlCtx { readonly plan: ReturnType<typeof layerIdPlan>; readonly warn?: (msg: string) => void }
function nodeToXml(node: OraStackNode, doc: OraDoc, indent: number, ctx: XmlCtx): string {
  const pad = "  ".repeat(indent);
  if (isOraUnreadable(node)) return `${pad}${node.unreadable.xml}`;   // 读不了的节点：整个元素原样写回这个位置
  // 没有可用的 id（调用的人没给 / 给了 NaN）：不写 weebpaint:id（绝不写出 "undefined" / "NaN"：读回来是 NaN、画板的当前图层跟着坏，CatsUp v0.19.60 及以前就这样写出过）、
  //   读的时候自动编号；经 warn 报一句是哪一层。不抛：这是存盘的路，抛 = 这次存不上；不写这个属性 = 一份合法的 ora，读回来自己好（统筹 11-12）。
  //   「选中」「参考」两个标记只认可用的 id（以前 activeId === node.id 两边都是 undefined 也算选中）。重复的 id 也算不可用（layerIdPlan）。
  const idOk = ctx.plan.usable.has(node);
  if (!idOk) ctx.warn?.(`ora: layer "${node.name}" has ${ctx.plan.why.get(node) ?? "no usable id"}; written without weebpaint:id (it gets a fresh id when read)`);
  // 名字是空的（文件里没有 name）= 不写这个属性；界面上显示的兜底名不进文件。
  const nameAttr = node.name ? [`name="${escapeXml(node.name)}"`] : [];
  const common = [
    `opacity="${(node.opacity ?? 1).toFixed(4)}"`,
    `visibility="${node.visible ? "visible" : "hidden"}"`,
    // 这一版不认识的混合模式：原文写回（合成时当正常；人在界面上换过混合模式之后这个键就没了，写新的）。
    `composite-op="${node.unknownCompositeOp ? escapeXml(node.unknownCompositeOp) : oraCompositeOp(node.mode || "source-over")}"`,
    ...(idOk ? [`weebpaint:id="${node.id}"`] : []),
    ...(node.clippingMask ? [`weebpaint:clipping="true"`] : []),
    ...(idOk && doc.activeId === node.id ? [`weebpaint:active="true"`] : []),
  ];
  if (node.isGroup) {
    // ORA baseline 组隔离模型（与我们 layer-composite.groupNeedsIsolation 一致，故用**标准** isolation 属性，
    //   不用私有扩展 → 全合规 + 和 Krita/GIMP/MyPaint 互通）：
    //   隔离 ⟺ isolation="isolate" ‖ opacity<1 ‖ composite-op≠svg:src-over；非隔离时 composite-op 被忽略。
    //   映射：穿透 → src-over + isolation="auto"；正常(隔离) → src-over + isolation="isolate"；其它混合模式 → svg:<mode>。
    const groupAttrs = [
      ...nameAttr,
      ...common,
      `isolation="${node.mode === "pass-through" ? "auto" : "isolate"}"`,
      ...carriedAttrsXml(node.carried, KNOWN_GROUP_ATTRS, `group "${node.name}"`),
    ];
    // children top-first（与 spec 一致）：同级倒序输出。
    const ch = node.children || [];
    const kids: string[] = [];
    for (let i = ch.length - 1; i >= 0; i--) {
      kids.push(nodeToXml(ch[i], doc, indent + 1, ctx));
    }
    const inner = kids.length ? `\n${kids.join("\n")}\n${pad}` : "";
    return `${pad}<stack ${groupAttrs.join(" ")}>${inner}</stack>`;
  }
  const attrs = [
    ...nameAttr,
    `src="${leafPathOrThrow(ctx, node)}"`,
    `x="${node.bboxX}"`,
    `y="${node.bboxY}"`,
    ...common,                                   // opacity/visibility/composite-op/id/clipping/active
    ...(node.lockAlpha ? [`weebpaint:lock-alpha="true"`] : []),
    ...(idOk && doc.referenceLayerId === node.id ? [`weebpaint:reference="true"`] : []),
    ...carriedAttrsXml(node.carried, KNOWN_LAYER_ATTRS, `layer "${node.name}"`),
  ];
  // 带着的子元素写回这个 <layer> 里面，一个一行；没有 = 照旧自闭合。
  const kids = node.carried?.children ?? [];
  if (kids.length === 0) return `${pad}<layer ${attrs.join(" ")} />`;
  return `${pad}<layer ${attrs.join(" ")}>\n${kids.map((k) => `${pad}  ${k}`).join("\n")}\n${pad}</layer>`;
}

export function buildStackXml(doc: OraDoc, wroteWithVersion = "", warn?: (msg: string) => void, reservedPaths?: ReadonlySet<string>): string {
  const ctx: XmlCtx = { plan: layerIdPlan(doc, reservedPaths), ...(warn ? { warn } : {}) };
  // OpenRaster spec：layer 顺序 = top first（top of stack 在 XML 前）。
  // doc.layers[0] 是 bottom，所以同级倒序输出（递归在 nodeToXml 内）。
  const nodes: string[] = [];
  for (let i = doc.layers.length - 1; i >= 0; i--) {
    nodes.push(nodeToXml(doc.layers[i], doc, 2, ctx));
  }
  // wrote-with：记录写入这份 .ora 时的 WeebPaint 版本号（调用方传入；encodeDocToOra 必填透传）。
  // 用途：读取端若发现比自己版本高 → 警告（避免旧版客户端静默吃掉新版图层属性）
  // 论证见 conversation v71→v72。
  const wroteWith = wroteWithVersion;
  // xres / yres：文件里是什么就写什么，没有就不写（新建的画由建它的地方给 72）。
  const res = `${doc.xres !== undefined ? ` xres="${escapeCarriedAttr(doc.xres)}"` : ""}${doc.yres !== undefined ? ` yres="${escapeCarriedAttr(doc.yres)}"` : ""}`;
  const sc = doc.stackXmlCarried;
  const imageCarried = carriedAttrsXml(sc?.image, KNOWN_IMAGE_ATTRS, "<image>").map((a) => ` ${a}`).join("");
  // 根 <stack> 的属性整个带着（这一版一个都不读）；没有带着的（新建的画）= name="root"。
  const rootAttrs = sc ? sc.rootStackAttrs.map(([k, v]) => ` ${k}="${escapeCarriedAttr(v)}"`).join("") : ` name="root"`;
  const before = (sc?.imageChildrenBeforeRootStack ?? []).map((k) => `  ${k}\n`).join("");
  const after = (sc?.image?.children ?? []).map((k) => `  ${k}\n`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<image version="0.0.3" w="${doc.width}" h="${doc.height}"${res} xmlns:weebpaint="https://github.com/fangzhangmnm/weebpaint/ns" weebpaint:format="${FORMAT.ora.major}" weebpaint:format-minor="${FORMAT.ora.minor}" weebpaint:format-patch="${FORMAT.ora.patch}" weebpaint:wrote-with="${escapeXml(wroteWith)}"${imageCarried}>
${before}  <stack${rootAttrs}>
${nodes.join("\n")}
  </stack>
${after}</image>
`;
  return xml;
}

// ---- 读：stack.xml 字符串 → spec 树（bottom-first）----

// 元素标签（去命名空间前缀、小写）。
function elemTag(el: Element): string {
  return (el.tagName || el.nodeName || "").toLowerCase().replace(/^.*:/, "");
}
// 私有属性双读（2026-08-20 WebPaint→WeebPaint 改名，user 拍板「新写旧读」）：
//   写端只写 weebpaint:*；读端 weebpaint:* 优先、旧 webpaint:* 兜底——存量 .ora 的
//   id/clipping/active/lock-alpha/reference/wrote-with 全部保读，打开保存即自动升级。
function wpAttr(el: Element, name: string): string | null {
  return el.getAttribute(`weebpaint:${name}`) ?? el.getAttribute(`webpaint:${name}`);
}
// 单 DOM 元素 → spec（递归）。<layer> → 叶 spec；<stack> → 组 spec（含 children）。
//   id 解析自 weebpaint:id（旧 .ora 无此属性 → null，decode 时发新 id）。
//   off = 外面的图层组的 x / y 加起来（组的 x / y 读的时候加到组里每个图层的位置上，组自己不存位移、写的时候不写）。
//   groupNs = 外面的图层组上声明的前缀（见 collectCarried）。
const intAttr = (el: Element, name: string): number => { const n = parseInt(el.getAttribute(name) || "0", 10); return Number.isFinite(n) ? n : 0; };
/** 只认安全范围里的非负整数（纯数字）；别的 = 当没有（见 parseNode 里 id 的注释）。 */
const parseIdAttr = (idAttr: string | null): number | null => idAttr != null && /^\d+$/.test(idAttr) && Number.isSafeInteger(Number(idAttr)) ? Number(idAttr) : null;
/**
 * 一个读不了的元素 → 整个元素的 XML 文字 + 给界面显示的两个词。
 *   外面的图层组上声明的前缀，元素里用到了、自己又没声明的：把声明补到这个元素上（和袋子同一个理由：组被解开、被烤成一张图层之后它不在那个组里了）。
 *   外面的图层组的 x / y（off）：是 <layer> 就加到它自己的 x / y 上（和读得了的图层同一个做法：组不存位移、写的时候组不写 x / y）；
 *   不认识的元素不动——这一版不知道它的 x / y 是什么意思（它在一个带位移的组里时，那个位移这一版带不到它身上）。
 */
function parseUnreadable(el: Element, why: UnreadableStackNode["why"], off: { x: number; y: number }, groupNs: ReadonlyMap<string, string>): ParsedUnreadable {
  const isLayer = why === "layer-source-not-png";
  const override = new Map<string, string>();
  if (isLayer && (off.x !== 0 || off.y !== 0)) {
    override.set("x", String(intAttr(el, "x") + off.x));
    override.set("y", String(intAttr(el, "y") + off.y));
  }
  const used = new Set<string>();
  serializeElement(el, new Set(), used);
  const extra: AttrPair[] = [];
  for (const p of used) { const uri = groupNs.get(p); if (uri !== undefined) extra.push([`xmlns:${p}`, uri]); }
  return {
    unreadable: true,
    id: isLayer ? parseIdAttr(wpAttr(el, "id")) : null,
    xml: serializeElement(el, new Set(), new Set(), { override, extra }),
    why, tag: el.tagName, name: el.getAttribute("name") ?? "",
    src: isLayer ? (el.getAttribute("src") || "") : null,
  };
}
type LayerSourceReadable = (src: string) => boolean;
function parseNode(el: Element, off: { x: number; y: number }, groupNs: ReadonlyMap<string, string>, readable: LayerSourceReadable): ParsedNode {
  const idAttr = wpAttr(el, "id");
  const tag = elemTag(el);
  if (tag !== "stack" && tag !== "layer") return parseUnreadable(el, "unknown-element", off, groupNs);
  if (tag === "layer" && !readable(el.getAttribute("src") || "")) return parseUnreadable(el, "layer-source-not-png", off, groupNs);
  const isStack = tag === "stack";
  const rawOp = el.getAttribute("composite-op") || "svg:src-over";
  // <layer> 里面的子元素这一版一个都不读，全带着；<stack> 里面不是图层、不是组的元素是读不了的节点（上面已经分出去了）。
  const carried = collectCarried(el, isStack ? KNOWN_GROUP_ATTRS : KNOWN_LAYER_ATTRS, isStack ? null : () => true, groupNs);
  const common: ParsedCommon = {
    // 只认安全范围里的非负整数（纯数字）；别的（"undefined"、"NaN"、"-1"、"1.5"、"12abc"、空）= 当没有，decode 时自动编号（2026-11-12 CatsUp 统筹批：
    //   CatsUp v0.19.60 及以前写出过 weebpaint:id="undefined"，以前 parseInt 读成 NaN，NaN ?? 自动编号接不住，画板的当前图层跟着是 NaN、一笔都画不上）
    id: parseIdAttr(idAttr),
    name: el.getAttribute("name") ?? "",   // 没有 name = 空（界面上显示兜底名，不写进文件）
    opacity: parseFloat(el.getAttribute("opacity") || "1"),
    visible: (el.getAttribute("visibility") || "visible") === "visible",
    mode: canvasModeFromOra(rawOp),
    clippingMask: wpAttr(el, "clipping") === "true",
    isActive: wpAttr(el, "active") === "true",
    ...(carried ? { carried } : {}),
    ...(knownOraCompositeOp(rawOp) ? {} : { unknownCompositeOp: rawOp }),
  };
  if (isStack) {
    // 组 mode 按 ORA baseline 隔离规则反推（standard isolation 属性）：
    //   composite-op≠src-over → 该混合模式（本就隔离）；src-over 时 isolation=isolate→正常(隔离)、auto/缺→穿透。
    const compositeOp = el.getAttribute("composite-op") || "svg:src-over";
    const isolation = el.getAttribute("isolation") || "auto";
    const mode = compositeOp !== "svg:src-over"
      ? canvasModeFromOra(compositeOp)
      : (isolation === "isolate" ? "source-over" : "pass-through");
    const ns = new Map(groupNs);
    for (const [k, v] of attrPairs(el)) if (k.startsWith("xmlns:")) ns.set(k.slice(6), v);
    return { ...common, mode, isGroup: true, children: parseChildren(el, { x: off.x + intAttr(el, "x"), y: off.y + intAttr(el, "y") }, ns, readable) };
  }
  return {
    ...common,
    isGroup: false,
    src: el.getAttribute("src") || "",
    x: parseInt(el.getAttribute("x") || "0", 10) + off.x,
    y: parseInt(el.getAttribute("y") || "0", 10) + off.y,
    lockAlpha: wpAttr(el, "lock-alpha") === "true",
    isReference: wpAttr(el, "reference") === "true",
  };
}
// 一个 stack 的直接子节点 → bottom-first spec 数组。
//   XML 是 top-first（spec 顺序），doc 内部 [0]=bottom，所以 reverse。
//   每个子元素都占一个位置：<layer>、<stack>，和这一版不认识的元素（读不了的节点）。
function parseChildren(stackEl: Element, off: { x: number; y: number }, groupNs: ReadonlyMap<string, string>, readable: LayerSourceReadable): ParsedNode[] {
  const kids = [...stackEl.children];
  kids.reverse();
  return kids.map((k) => parseNode(k, off, groupNs, readable));
}

/** opts.layerSourceReadable：<layer> 的 src 指的文件这一版读不读得了（调用方看 zip 里那个文件的开头）；答「读不了」的 <layer> 成为读不了的节点。不给 = 都当读得了。 */
export function parseStackXml(xmlText: string, opts: { layerSourceReadable?: LayerSourceReadable } = {}): {
  w: number; h: number; nodes: ParsedNode[]; wroteWith: string | null; formatVersion: number; formatStamp: Stamp;
  /** <image> 的 xres / yres 原文；文件里没有 = null。 */
  xres: string | null; yres: string | null;
  /** <image> 和根 <stack> 上带着的（根 <stack> 的属性整个在里面，所以只要有根 <stack> 就不是空的）。 */
  stackXmlCarried: StackXmlCarried;
} {
  const dom = new DOMParser().parseFromString(xmlText, "application/xml");
  const err = dom.querySelector("parsererror");
  if (err) throw new Error("stack.xml parse failed: " + err.textContent);
  const image = dom.querySelector("image");
  if (!image) throw new Error("stack.xml missing <image>");
  const w = parseInt(image.getAttribute("w") || "0", 10);
  const h = parseInt(image.getAttribute("h") || "0", 10);
  if (!w || !h) throw new Error("stack.xml <image> w/h invalid");
  // root <stack>（image 的直接子 stack）。递归建树。
  // 根 <stack> 的 x / y 这一版不读、整个带着（和它别的属性一起），不加到图层上。
  const imageKids = [...image.children];
  const rootStack = imageKids.find((c) => elemTag(c) === "stack");
  const nodes = rootStack ? parseChildren(rootStack, { x: 0, y: 0 }, new Map(), opts.layerSourceReadable ?? (() => true)) : [];
  // <image> 下面除了根 <stack> 的子元素都带着，分成根 <stack> 之前的和之后的（没有根 <stack> = 都算之后的）。
  const rootAt = rootStack ? imageKids.indexOf(rootStack) : -1;
  const noNs: ReadonlyMap<string, string> = new Map();
  const beforeUsed = new Set<string>();
  const imageChildrenBeforeRootStack = imageKids.slice(0, Math.max(rootAt, 0)).map((c) => serializeElement(c, new Set(), beforeUsed));
  const imageBag = collectCarried(image, KNOWN_IMAGE_ATTRS, (c) => c !== rootStack && imageKids.indexOf(c) > rootAt, noNs);
  const stackXmlCarried: StackXmlCarried = {
    ...(imageBag ? { image: imageBag } : {}),
    imageChildrenBeforeRootStack,
    rootStackAttrs: rootStack ? attrPairs(rootStack) : [],
  };
  const wroteWith = wpAttr(image, "wrote-with") || null;
  const formatStamp = readOraStamp({ format: wpAttr(image, "format"), minor: wpAttr(image, "format-minor"), patch: wpAttr(image, "format-patch") });   // 无戳（改名前存量）= 0.0.0
  return { w, h, nodes, wroteWith, formatVersion: formatStamp.major, formatStamp, xres: image.getAttribute("xres"), yres: image.getAttribute("yres"), stackXmlCarried };
}
