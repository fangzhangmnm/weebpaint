// not-read-page —— ☰ 里「不认识或者读不了的数据…」那一项和它翻开的一页（ORA 4 工单第 7 刀，created 2026-12-15 by Claude Opus 5.5）。
//   有才出现（每次开菜单对一次）。每行 = 是什么、多大；点一行 = 清掉：
//     图层栈里读不了的节点 → 和图层面板那颗垃圾桶同一个动作（一步撤销），行随之消失；
//     没人认领的 entry → 记号，再点一下放回去（src/not-read-data.ts）。走 wp:sidecarchange 标脏（跟 ora 走 ∧ 不进 undo，和参考图同一条）。
//   锁着：单子能看，行标着 data-op="content"，点不动、门闪一下（edit-lock-door.ts）。
import type { AppContext } from "./app-context.ts";
import { openMenuPage, type MenuPageHandle } from "@internal/workbench-elements";
import { humanSize } from "@internal/gallery";
import { els } from "./els.ts";
import { t } from "./i18n/index.ts";
import { editWriteGate } from "./edit-lock.ts";
import { deleteUnreadableNode } from "./layers-panel.ts";
import { notReadRows, toggleCarriedEntry, type NotReadRow } from "./not-read-data.ts";

let _ctx: Pick<AppContext, "doc" | "setStatus"> | null = null;
let _page: MenuPageHandle | null = null;

const _rows = (): NotReadRow[] => (_ctx ? notReadRows(_ctx.doc.stackNodes) : []);

function _syncMenuItem(): void {
  const n = _rows().length;
  els.menuNotRead.classList.toggle("hidden", n === 0);
  els.menuNotReadCount.textContent = String(n);
}

function _clear(r: NotReadRow): void {
  if (!_ctx) return;
  if (r.kind === "node") { deleteUnreadableNode(r.id); return; }   // 状态行和撤销它自己管；wp:histchange → 下面重画
  if (editWriteGate("carriedEntry")) return;   // 界面那一层已经拦过；不经写令牌的改动自己再问一次
  const cleared = toggleCarriedEntry(r.path);
  if (cleared === null) return;
  _ctx.setStatus(t(cleared ? "nr.st.cleared" : "nr.st.restored", { path: r.path }));
  window.dispatchEvent(new CustomEvent("wp:sidecarchange", { detail: { kind: "carried-entry" } }));
}

function _what(r: NotReadRow): string {
  const size = humanSize(r.bytes);
  if (r.kind === "entry") return r.mentionedBy ? t("nr.entryMentioned", { size, tag: r.mentionedBy }) : t("nr.entry", { size });
  return r.why === "unknown-element" ? t("nr.element", { size, tag: r.tag }) : t("nr.layer", { size, path: r.paths.join(", ") });
}

function _render(box: HTMLElement): void {
  const rows = _rows();
  const hint = document.createElement("p");
  hint.className = "not-read-hint";
  hint.textContent = t(rows.length ? "nr.hint" : "nr.empty");
  box.appendChild(hint);
  for (const r of rows) {
    const cleared = r.kind === "entry" && r.cleared;
    const b = document.createElement("button");
    b.type = "button";
    b.className = `menu-item not-read-row${cleared ? " is-cleared" : ""}`;
    b.dataset.op = "content";
    const text = document.createElement("span");
    text.className = "not-read-text";
    const name = document.createElement("span");
    name.className = "not-read-name";
    name.textContent = r.kind === "entry" ? r.path : r.name || r.tag;
    const what = document.createElement("span");
    what.className = "not-read-what";
    what.textContent = cleared ? t("nr.cleared", { size: humanSize(r.bytes) }) : _what(r);
    text.append(name, what);
    b.appendChild(text);
    b.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${cleared ? "arrow-undo" : "trash-can"}"/></svg>`);
    b.title = t(r.kind === "node" ? "lp.delUnreadable" : cleared ? "nr.putBack" : "nr.clear");
    b.addEventListener("click", (e) => { e.stopPropagation(); _clear(r); });
    box.appendChild(b);
  }
}

export function initNotReadPage(ctx: AppContext): void {
  _ctx = ctx;
  els.menuBtn.addEventListener("click", _syncMenuItem, true);   // 开菜单那一下对一次（先于菜单自己的开）
  els.menuNotRead.addEventListener("click", (e: Event) => {
    e.stopPropagation();
    _page = openMenuPage(els.menuPanel, { title: t("menu.notRead").replace(/…$/, ""), render: _render });
  });
  // 这一页开着时画变了（点了一行、Ctrl+Z）→ 重画；菜单项的个数一起对。
  const refresh = (): void => { if (!_page?.isOpen) return; _syncMenuItem(); _page.refresh(); };
  window.addEventListener("wp:histchange", refresh);
  window.addEventListener("wp:sidecarchange", refresh);
}
