import type { AppContext } from "./app-context.ts";
/** 色块现在是不是在改背景色（面板那一行据此亮一圈）。 */
export declare function isEditingBackgroundColor(): boolean;
/** 眼睛：开关一下。 */
export declare function toggleBackgroundVisible(): void;
/** 色块：开始 / 结束改背景色。 */
export declare function toggleBackgroundColorEdit(): void;
/** 不改了：还没记的那一笔先记，再把取色面板还给笔刷色。 */
export declare function endBackgroundColorEdit(): void;
/** 换画 / 新建 / 还原（session-state 的 resetEditorState 在装入之后、回灌界面之前调）：预览和没记的那一笔都作废（那是上一幅画的），不改了。
 *  要在回灌界面之前：回灌时取色面板可能被关上，关上 = 「不改了」= 记一笔——那一笔不许记到新装入的画上。 */
export declare function dropBackgroundEditForNewDoc(): void;
export declare function initBackgroundEdit(ctx: AppContext): void;
