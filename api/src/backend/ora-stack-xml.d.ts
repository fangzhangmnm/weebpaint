import { type Stamp } from "./format/migrate.ts";
import type { CarriedXml, StackXmlCarried, UnreadableStackNode } from "./workpiece/layer-tree.ts";
import { type PaintingBackground } from "../common/painting-background.ts";
export type { CarriedXml, StackXmlCarried, UnreadableStackNode };
export interface OraNode {
    /** 内存里的句柄：只用来对上 doc.activeId / doc.referenceLayerId，不写进文件。 */
    id: number;
    /** 文件里的身份：写成 weebpaint:guid，像素文件照它起名。没有 / 写法不对 / 和前面的节点重复 = 不写这个属性（读的时候发新的），经 warn 报一句。 */
    guid?: string;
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
export interface OraUnreadableNode {
    id?: number;
    guid?: string;
    unreadable: UnreadableStackNode;
}
export type OraStackNode = OraNode | OraUnreadableNode;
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
    /** 这幅画的背景：给了 = <image> 上明写 weebpaint:background-visibility（有颜色再加 weebpaint:background-color）；没有这个键 = 两个都不写。 */
    background?: PaintingBackground;
}
interface ParsedCommon {
    guid: string;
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
/** 读不了的节点（判别："unreadable" in n，先于 isGroup）。guid 的来历见文件头。src = <layer> 的 src 原文（不认识的元素 = null）。 */
export interface ParsedUnreadable {
    unreadable: true;
    guid: string;
    xml: string;
    why: UnreadableStackNode["why"];
    tag: string;
    name: string;
    src: string | null;
}
export type ParsedNode = (ParsedCommon & {
    isGroup: true;
    children: ParsedNode[];
}) | (ParsedCommon & {
    isGroup: false;
    src: string;
    x: number;
    y: number;
    lockAlpha: boolean;
    isReference: boolean;
}) | ParsedUnreadable;
export declare function oraCompositeOp(canvasMode: string): string;
export declare function canvasModeFromOra(op: string): string;
/** 这一版认不认识这个 composite-op。 */
export declare function knownOraCompositeOp(op: string): boolean;
export declare const ORA_FORMAT_VERSION: number;
/** 能拿来对上「当前图层」「参考图层」的 id：安全范围里的非负整数。 */
export declare const usableLayerId: (id: unknown) => id is number;
/**
 * 写的时候的一张表（buildStackXml 和 encodeDocToOra 都问它：stack.xml 的 src 和 zip 里的条目必须是同一个）。走法 = doc.layers 深度优先、组先于它的子节点、子节点按先后。
 *   guids  = 哪些节点的 GUID 能写：是 GUID 的写法，而且这份文档里前面没出现过（读不了的节点的 GUID 先占）。不能写的：不写 weebpaint:guid、经 warn 报一句（why 里是原因），读的时候发新的。
 *   paths  = 每片叶的像素文件路径：GUID 能写 = data/<guid>.png；不能写、或者那个路径被占着 = data/layer-<第几个>.png。
 *            被占着的路径 = 这份画里读不了的节点指着的文件 + 调用方给的（zip 里没人认领的 entry）：它们原路径原样带着，图层的像素文件不许写到上面。
 *   usable = 哪些节点的 id 能拿来对上 doc.activeId / doc.referenceLayerId：安全范围的非负整数，而且前面没出现过（两个节点同一个 id 时只有前一个能当选中的）。id 不进文件。
 * 编码器不自己发 GUID：同一份内容两次编码字节一样。
 */
export declare function layerWritePlan(doc: {
    readonly layers: readonly OraStackNode[];
}, reservedPaths?: ReadonlySet<string>): {
    readonly usable: ReadonlySet<OraNode>;
    readonly guids: ReadonlyMap<OraNode, string>;
    readonly paths: ReadonlyMap<OraNode, string>;
    readonly why: ReadonlyMap<OraNode, string>;
};
export declare function buildStackXml(doc: OraDoc, wroteWithVersion?: string, warn?: (msg: string) => void, reservedPaths?: ReadonlySet<string>): string;
type LayerSourceReadable = (src: string) => boolean;
/** opts.layerSourceReadable：<layer> 的 src 指的文件这一版读不读得了（调用方看 zip 里那个文件的开头）；答「读不了」的 <layer> 成为读不了的节点。不给 = 都当读得了。
 *  opts.newGuid：发新 GUID 的来源（不给 = common/guid.ts 的 newGuid）。 */
export declare function parseStackXml(xmlText: string, opts?: {
    layerSourceReadable?: LayerSourceReadable;
    newGuid?: () => string;
}): {
    w: number;
    h: number;
    nodes: ParsedNode[];
    wroteWith: string | null;
    formatVersion: number;
    formatStamp: Stamp;
    /** 这一次读发了几个新的 GUID：missing = 文件里没有（老画、别的程序存的画）或者写法不对；duplicate = 和前面的节点重复、换掉了。 */
    guidsIssued: {
        missing: number;
        duplicate: number;
    };
    /** <image> 的 xres / yres 原文；文件里没有 = null。 */
    xres: string | null;
    yres: string | null;
    /** <image> 和根 <stack> 上带着的（根 <stack> 的属性整个在里面，所以只要有根 <stack> 就不是空的）。 */
    stackXmlCarried: StackXmlCarried;
    /** 这幅画的背景。文件里两个属性都没有 = 不显示、没有颜色（NO_BACKGROUND）。 */
    background: PaintingBackground;
};
