import type { ExtraEntries } from "./backend/ora.ts";
import { type StackViewNode } from "./backend/workpiece/painting-view.ts";
/** 换了一幅画（打开 / 新建）：装进这份文件带着的；没有 = 空表。上一幅画的记号一起作废。 */
export declare function setCarriedEntries(entries: ExtraEntries | null | undefined): void;
/** 存的时候要写回去的 = 带着的减去人清掉的。 */
export declare function carriedEntriesToSave(): ExtraEntries;
/** 清掉 ↔ 放回去。返回现在是不是清掉了；这份文件没带着它 = null、什么都没变。调用方负责先问修改锁、之后标脏。 */
export declare function toggleCarriedEntry(path: string): boolean | null;
export type NotReadRow = {
    readonly kind: "node";
    readonly id: number;
    readonly why: "layer-source-not-png" | "unknown-element";
    readonly tag: string;
    readonly name: string;
    readonly paths: readonly string[];
    readonly bytes: number;
}
/** mentionedBy = 图层栈里哪个不认识的元素的原文里写着这个路径（它多半在用这个文件）；没有 = null。 */
 | {
    readonly kind: "entry";
    readonly path: string;
    readonly bytes: number;
    readonly cleared: boolean;
    readonly mentionedBy: string | null;
};
/** 单子上的行：先图层栈里的（从上到下，和图层面板一个方向），再文件（照 zip 里的先后）。 */
export declare function notReadRows(stackNodes: readonly StackViewNode[]): NotReadRow[];
