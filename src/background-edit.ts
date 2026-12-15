// background-edit —— 图层面板最下面「背景」那一行背后的两个动作（ORA 4 工单第 6 刀，created 2026-12-15 by Claude Opus 5.5）。
//   一幅画 = 一个不是像素的背景 + 图层；背景 = 一个颜色、一个眼睛，文件一级的（数据和两个写口在内核：LayersFace.setBackgroundColor /
//   setBackgroundVisible，标签 backgroundColor = 内容、backgroundVisible = 看法；第 4 刀）。这个文件只管壳里怎么点：
//
//   ① 眼睛：开关一下 = 一步撤销。锁着也能点（src/edit-lock-table.ts 的 backgroundVisible）。
//      第一次打开、文件里还没有颜色（老画）：颜色补成白，和打开并成一步（标签 = backgroundColor+backgroundVisible = 内容，锁着不让）。
//   ② 色块：点了 = 现成的取色面板改的是背景色（color-panel 的 target 栈），再点一次 / 关掉取色面板 / 在画布上落笔 / 换画 / 锁上 = 不改了。
//      拖动时只在画面上预览（board.setBackgroundPreview，不进画、不占撤销），停手 350 ms 或者不改了的那一刻记一步。
//      背景不显示时挑了颜色 = 改颜色并打开眼睛，并成一步（预览就是显示着的样子，记下来的要和看到的一样）。
//   锁着时色块点不动（data-op="content"，门闪一下）。

import type { AppContext } from "./app-context.ts";
import { registerColorTarget, refreshColorDisplay, toggleColorPanel, onColorPanelOpenChange } from "./color-panel.ts";
import { isBackgroundColor } from "./common/painting-background.ts";
import { onEditLockChange } from "./edit-lock.ts";
import { bumpDoc } from "./signals.ts";
import { els } from "./els.ts";

/** 第一次打开眼睛、文件里还没有颜色时补的颜色（和新建的画的背景色一样：白）。 */
const FIRST_SHOW_COLOR = "#ffffff";
const COMMIT_IDLE_MS = 350;

let _ctx: Pick<AppContext, "doc" | "board" | "history" | "layers" | "wp2"> | null = null;
let _editing = false;
let _preview: string | null = null;              // 还没记进画的预览色
let _timer: ReturnType<typeof setTimeout> | undefined;
let _unregister: (() => void) | null = null;
let _committing = false;

/** 色块现在是不是在改背景色（面板那一行据此亮一圈）。 */
export function isEditingBackgroundColor(): boolean { return _editing; }

function _refresh(): void {
  if (!_ctx) return;
  _ctx.board.invalidateAll();
  _ctx.board.requestRender();
  bumpDoc();
}

/** 眼睛：开关一下。 */
export function toggleBackgroundVisible(): void {
  if (!_ctx) return;
  _commitPreview();
  const { doc, layers, history } = _ctx;
  const bg = doc.background;
  if (!bg.visible && !isBackgroundColor(bg.color)) {
    // 老画、别的程序存的画：文件里没有颜色。补白、打开，一步。
    history.withPoint("backgroundColor", {}, () => {
      layers.setBackgroundColor(FIRST_SHOW_COLOR, undefined, { checkpoint: false });
      layers.setBackgroundVisible(true, undefined, { checkpoint: false });
    });
  } else {
    layers.setBackgroundVisible(!bg.visible);
  }
  _refresh();
}

/** 把还没记的预览色记成一步（没有 = 什么都不做）。 */
function _commitPreview(): void {
  clearTimeout(_timer);
  const hex = _preview;
  if (!_ctx || hex === null) return;
  _preview = null;
  const { doc, layers, history, board } = _ctx;
  const bg = doc.background;
  _committing = true;
  try {
    if (bg.visible) layers.setBackgroundColor(hex);
    else {
      history.withPoint("backgroundColor", {}, () => {
        layers.setBackgroundColor(hex, undefined, { checkpoint: false });
        layers.setBackgroundVisible(true, undefined, { checkpoint: false });
      });
    }
  } finally {
    _committing = false;
    board.setBackgroundPreview(null);   // 记进去了（或者被拒了）：画面回到画里的那一份
  }
  _refresh();
}

/** 色块：开始 / 结束改背景色。 */
export function toggleBackgroundColorEdit(): void {
  if (_editing) { endBackgroundColorEdit(); return; }
  if (!_ctx) return;
  _editing = true;
  _unregister = registerColorTarget(() => {
    if (!_editing || !_ctx) return null;
    return {
      get: () => _preview ?? (isBackgroundColor(_ctx!.doc.background.color) ? _ctx!.doc.background.color! : FIRST_SHOW_COLOR),
      set: (hex) => {
        if (!_ctx || !isBackgroundColor(hex)) return;
        _preview = hex;
        _ctx.board.setBackgroundPreview(hex);
        clearTimeout(_timer);
        _timer = setTimeout(_commitPreview, COMMIT_IDLE_MS);
      },
    };
  });
  toggleColorPanel(true);
  refreshColorDisplay();
  bumpDoc();
}

/** 不改了：还没记的那一笔先记，再把取色面板还给笔刷色。 */
export function endBackgroundColorEdit(): void {
  if (!_editing) return;
  _commitPreview();
  _editing = false;
  _unregister?.(); _unregister = null;
  refreshColorDisplay();
  bumpDoc();
}

/** 换画 / 新建 / 还原（session-state 的 resetEditorState 在装入之后、回灌界面之前调）：预览和没记的那一笔都作废（那是上一幅画的），不改了。
 *  要在回灌界面之前：回灌时取色面板可能被关上，关上 = 「不改了」= 记一笔——那一笔不许记到新装入的画上。 */
export function dropBackgroundEditForNewDoc(): void {
  clearTimeout(_timer);
  _preview = null;
  _ctx?.board.setBackgroundPreview(null);
  if (_editing) { _editing = false; _unregister?.(); _unregister = null; refreshColorDisplay(); }
  bumpDoc();
}

export function initBackgroundEdit(ctx: AppContext): void {
  _ctx = ctx;
  onColorPanelOpenChange((open) => { if (!open) endBackgroundColorEdit(); });
  onEditLockChange((locked) => { if (locked) endBackgroundColorEdit(); });
  // 在画布上落笔 = 不改背景色了（取色面板回去改笔刷色）。捕获阶段，先于画笔。
  els.board.addEventListener("pointerdown", () => endBackgroundColorEdit(), true);
  // 撤销 / 重做翻了背景：没记的预览作废（不然停手后会把撤掉的又写回去），面板和画面跟着刷。
  ctx.wp2.onChange((e) => {
    if (e.kind !== "background") return;
    if (!_committing) { clearTimeout(_timer); _preview = null; ctx.board.setBackgroundPreview(null); }
    refreshColorDisplay();
    _refresh();
  });
}
