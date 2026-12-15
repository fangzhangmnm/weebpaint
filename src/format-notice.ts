// 「这份是更新版本写的」提示——每次打开一张画、每一类最多说一次（家族格式版本纪律：minor 比本版新 = 能开能改能存，不认识的部分原样带回，
//   **告诉用户一次**，不弹窗不拦；家族根 ai-docs/20261021-format-version-discipline.md §2）。created 2026-10-21 by Claude Opus 5.5
//   一张画里几个子结构各自有拍子（stack.xml 布局 / desk / 录像 / 参考清单），谁先报谁触发，后面同类的只记黑匣子。
//   两类：newer-minor（整体能用，只是有的看不到）/ part-too-new（某一部分 major 比本版新：那部分按默认显示、原字节带着存回）。
//   （第三类 newer-app = 写这画的 app 版本比本版新 → 落盘前确认，2026-12-15 退役：ORA 4 起 stack.xml 带着，不需要这一层。ORA 4 工单第 5 刀。）
//   整张画的 major 比本版新不在这里——那是拒开（session-state refuseIfTooNew，警告级通知）。
//   session-state 开画时 begin()；各子结构的读取点报。sink 由 session-state init 注入。
//   用通知条（workbench-elements notice，info 级、可关、10 s 自己收），不用状态行：开画之后紧跟着「已打开…」会把状态行顶掉，等于没说。
// edited by Claude Opus 5.5 2026-10-21（F-69：加 part-too-new 一类）
import { note as diagNote } from "./diag-log.ts";

export type FormatNoticeKind = "newer-minor" | "part-too-new" | "unknown-blend" | "unreadable-layers" | "duplicate-guids" | "unread-background";
let _sink: ((kind: FormatNoticeKind, msg: string, part: string) => void) | null = null;
let _message: (kind: FormatNoticeKind, part: string) => string = () => "";
const _said = new Set<string>();   // `${kind}:${part}`——part-too-new 按部位分句（desk 说设置、references 说参考），各说一次

export function configureFormatNotice(sink: (kind: FormatNoticeKind, msg: string, part: string) => void, message: (kind: FormatNoticeKind, part: string) => string): void { _sink = sink; _message = message; }
/** 开一张画（任何来源：图库 / 本地文件 / 导入 / 崩溃恢复）之前调：这张画还没说过。 */
export function beginFormatNotice(): void { _said.clear(); }

function say(kind: FormatNoticeKind, part = ""): void {
  const key = kind === "part-too-new" ? `${kind}:${part}` : kind;
  if (_said.has(key)) return;
  _said.add(key);
  _sink?.(kind, _message(kind, part), part);
}
/** 某个子结构读到 minor 比本版新：这张画第一次 = 通知条说一句；之后只记黑匣子。 */
export function noteNewerMinor(part: string, fileStamp: string, appStamp: string): void {
  diagNote("format", `${part} ${fileStamp} newer-minor than this app (${appStamp}): unknown parts kept as-is`);
  say("newer-minor");
}
/** 这张画里有图层用了这一版不认识的混合模式（stack.xml 的 composite-op）：那些图层显示成正常，原文带着存回。这张画第一次 = 说一句。 */
export function noteUnknownBlendModes(ops: readonly string[]): void {
  diagNote("format", `layers use blend modes this app does not know (${ops.join(", ")}): composited as normal, original composite-op carried back on save`);
  say("unknown-blend");
}
/** 这张画的图层栈里有这一版读不了的节点（ORA 4 工单第 2 刀）：不显示、不参与合成，整个元素和它指着的文件原样带着存回。这张画第一次 = 说一句（part = 个数）。 */
export function noteUnreadableLayers(nodes: readonly { why: string; tag: string; name: string }[]): void {
  diagNote("format", `${nodes.length} node(s) in the layer stack this app cannot read (${nodes.map((n) => `${n.tag}${n.name ? ` "${n.name}"` : ""}: ${n.why}`).join("; ")}): not composited, carried back as-is on save`);
  say("unreadable-layers", String(nodes.length));
}
/** 这张画的文件里有节点的 GUID 和前面的节点重复（ORA 4 工单第 3 刀）：后面的那些换了新的 GUID。这张画第一次 = 说一句（part = 个数）。
 *  文件里没有 GUID 的节点（老画、别的程序存的画）发新的不在这里说：那是每一幅老画都有的事。 */
export function noteDuplicateGuids(n: number): void {
  diagNote("format", `${n} node(s) in the layer stack had a GUID that an earlier node already has: they were given fresh GUIDs`);
  say("duplicate-guids", String(n));
}
/** 这张画的背景（stack.xml 的 <image> 上）有这一版读不了的值（ORA 4 工单第 4 刀读进来、第 6 刀接上这一句）：颜色读不了 = 当没有颜色，
 *  眼睛读不了 = 当不显示；原文带着存回，人在图层面板里改了那一样就存成改的。这张画第一次 = 说一句。 */
export function noteUnreadBackground(unread: { color?: string; visibility?: string }): void {
  diagNote("format", `background attributes this app cannot read (${[unread.color !== undefined ? `color="${unread.color}"` : "", unread.visibility !== undefined ? `visibility="${unread.visibility}"` : ""].filter(Boolean).join(", ")}): treated as not shown / no color, original values carried back on save`);
  say("unread-background");
}
/** 某个子结构的 major 比本版新（desk / 录像 / 参考清单）：那部分按默认显示、原字节带着存回。这张画第一次 = 说一句。 */
export function noteTooNewPart(part: string, fileStamp: string, appStamp: string): void {
  diagNote("format", `${part} ${fileStamp} too new for this app (${appStamp}): shown at defaults, original bytes carried back on save`);
  say("part-too-new", part);
}
