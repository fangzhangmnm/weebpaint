import type { AppContext } from "./app-context.ts";
export declare const LAYER_MODE_LABEL: Record<string, string>;
export declare const GROUP_MODE_LABEL: Record<string, string>;
export declare function toggleLayersPanel(force?: boolean): void;
export declare function renderLayersPanel(): void;
/** 删掉一个读不了的节点（人点的；一步撤销）。图层面板那一行的垃圾桶和 ☰ 里的单子（not-read-page.ts）共用。 */
export declare function deleteUnreadableNode(id: number): void;
export declare function initLayersPanel(ctx: AppContext): void;
