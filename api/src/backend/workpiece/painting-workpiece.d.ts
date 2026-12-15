import { Workpiece, type WorkpieceOpts } from "./workpiece.ts";
import { LayerTiles, type TilesHost, type Rect } from "./layer-tiles.ts";
import { LayerTree, type CarriedXml, type StackXmlCarried, type UnreadableStackNode } from "./layer-tree.ts";
import { SelectionComponent } from "./selection-component.ts";
import { FloatLayerComponent } from "./float-component.ts";
import { PendingFill } from "./pending-fill.ts";
import { PerspComponent, type PerspHost } from "./persp-component.ts";
import { BackgroundComponent } from "./background-component.ts";
import { type PaintingBackground } from "../../common/painting-background.ts";
/** 节点上带着的（ORA 4 工单第 1 刀；意思见 layer-tree.ts 的 NodeCarried）。都可以没有。 */
interface PaintingDataCarried {
    carried?: CarriedXml;
    unknownCompositeOp?: string;
}
/**
 * 节点的身份（ORA 4 工单第 3 刀）：guid = 文件里的身份；id = 内存里的句柄，不进文件。
 * 两个都可以不给：load 的时候没给 id 的照先后发；没给 guid、给的不是 GUID 的写法、和前面的节点重复的，发新的（exportData 交出来的每个节点都有）。
 */
interface PaintingDataIdentity {
    id?: number;
    guid?: string;
}
export interface PaintingDataLeaf extends PaintingDataCarried, PaintingDataIdentity {
    id?: number;
    name: string;
    visible: boolean;
    opacity: number;
    mode: string;
    clippingMask: boolean;
    lockAlpha: boolean;
    pixels: {
        rect: Rect;
        bytes: Uint8ClampedArray;
    } | null;
}
export interface PaintingDataGroup extends PaintingDataCarried, PaintingDataIdentity {
    id?: number;
    name: string;
    visible: boolean;
    opacity: number;
    mode: string;
    clippingMask: boolean;
    children: PaintingDataNode[];
}
/** 读不了的节点（ORA 4 工单第 2 刀；意思见 layer-tree.ts 的 TreeUnreadable）。判别："unreadable" in n，先于 "children" in n。 */
export interface PaintingDataUnreadable extends PaintingDataIdentity {
    unreadable: UnreadableStackNode;
}
export type PaintingDataNode = PaintingDataLeaf | PaintingDataGroup | PaintingDataUnreadable;
export interface PaintingData {
    width: number;
    height: number;
    activeId?: number | null;
    referenceLayerId?: number | null;
    nodes: PaintingDataNode[];
    /** <image> 的 xres / yres 原文；没有 = 不写进文件。 */
    xres?: string;
    yres?: string;
    /** <image> 和根 <stack> 上带着的。 */
    stackXmlCarried?: StackXmlCarried;
    /** 背景（ORA 4 工单第 4 刀）：一个颜色、一个眼睛。没有这个键 = 文件里没有背景 = 不显示、没有颜色（load 不猜、不补白）。exportData 交出来的一定有。 */
    background?: PaintingBackground;
}
export declare class PaintingWorkpiece extends Workpiece {
    readonly layerTiles: LayerTiles;
    readonly layerTree: LayerTree | null;
    readonly selection: SelectionComponent;
    readonly floatLayer: FloatLayerComponent;
    readonly pendingFill: PendingFill;
    readonly persp: PerspComponent;
    readonly background: BackgroundComponent;
    constructor(opts: WorkpieceOpts & {
        host?: TilesHost;
        tree?: {
            width: number;
            height: number;
            maxLeaves?: () => number;
        };
        /** desk persp 配置的读写口（app 接 workbench-state；不传 = 内存 host，纯测试用）。 */
        persp?: PerspHost;
    });
    /** 装载（杀 docRaw/adoptState 的后继）：令牌灌入 → 清栈 → markSaved。 */
    load(data: PaintingData): void;
    /** 编码器读口：冻结快照（bytes 当场拷出；空叶 pixels=null）。 */
    exportData(): PaintingData;
    private _requireTree;
    private _buildNodes;
}
export {};
