// not-read-data —— 这幅画的文件里，这一版带着、没有读的东西：有哪些、多大、人清掉了哪些（ORA 4 工单第 7 刀，created 2026-12-15 by Claude Opus 5.5）。
//   两种：
//     图层栈里读不了的节点（ViewUnreadable）——住在画里（workpiece），清掉 = 删节点，一步撤销（LayersFace.removeUnreadable）。这里只把它们列出来。
//     zip 里没人认领的 entry —— 不在画里、不进撤销，跟着打开的这一份文件走。**这个模块是它们的主人**：打开时装进来，存的时候从 carriedEntriesToSave() 拿。
//   清掉一个 entry = 记一个记号，字节留在内存里；从这一刻起存出去的文件里没有它。关掉这幅画之前都放得回去（再存一次它就回到文件里），
//     不以「存过一次」为界：自动保存停笔 30 秒就落盘，以存为界等于放不回去。
//   不在单子上的：节点袋子里的属性和子元素（清不了，工单定的）；desk / 录像 / 参考清单整个比这一版新的那三样（各有各的提示，字节各自带着）。
// 零 DOM、零 store：test/not-read-data.test.mjs 直接测。界面 = src/not-read-page.ts。
import type { ExtraEntries } from "./backend/ora.ts";
import { isViewUnreadable, type StackViewNode } from "./backend/workpiece/painting-view.ts";

let _entries: ExtraEntries = new Map();
const _cleared = new Set<string>();

/** 换了一幅画（打开 / 新建）：装进这份文件带着的；没有 = 空表。上一幅画的记号一起作废。 */
export function setCarriedEntries(entries: ExtraEntries | null | undefined): void { _entries = new Map(entries ?? []); _cleared.clear(); }
/** 存的时候要写回去的 = 带着的减去人清掉的。 */
export function carriedEntriesToSave(): ExtraEntries { return new Map([..._entries].filter(([path]) => !_cleared.has(path))); }
/** 清掉 ↔ 放回去。返回现在是不是清掉了；这份文件没带着它 = null、什么都没变。调用方负责先问修改锁、之后标脏。 */
export function toggleCarriedEntry(path: string): boolean | null {
  if (!_entries.has(path)) return null;
  if (_cleared.delete(path)) return false;
  _cleared.add(path);
  return true;
}

export type NotReadRow =
  | { readonly kind: "node"; readonly id: number; readonly why: "layer-source-not-png" | "unknown-element"; readonly tag: string; readonly name: string; readonly paths: readonly string[]; readonly bytes: number }
  /** mentionedBy = 图层栈里哪个不认识的元素的原文里写着这个路径（它多半在用这个文件）；没有 = null。 */
  | { readonly kind: "entry"; readonly path: string; readonly bytes: number; readonly cleared: boolean; readonly mentionedBy: string | null };

/** 单子上的行：先图层栈里的（从上到下，和图层面板一个方向），再文件（照 zip 里的先后）。 */
export function notReadRows(stackNodes: readonly StackViewNode[]): NotReadRow[] {
  const rows: NotReadRow[] = [];
  const elements: { tag: string; xml: string }[] = [];
  const walk = (nodes: readonly StackViewNode[]): void => {
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (isViewUnreadable(n)) {
        const u = n.unreadable;
        if (u.why === "unknown-element") elements.push({ tag: u.tag, xml: u.xml });
        rows.push({ kind: "node", id: n.id, why: u.why, tag: u.tag, name: u.name, paths: u.files.map((f) => f.path),
          bytes: u.files.reduce((s, f) => s + f.bytes.length, new TextEncoder().encode(u.xml).length) });
      } else if (n.isGroup) walk(n.stackChildren);
    }
  };
  walk(stackNodes);
  for (const [path, data] of _entries) {
    rows.push({ kind: "entry", path, bytes: data.length, cleared: _cleared.has(path), mentionedBy: elements.find((e) => e.xml.includes(path))?.tag ?? null });
  }
  return rows;
}
