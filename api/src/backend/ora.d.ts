export declare function setOraLogReporter(fn: (msg: string) => void): void;
import type { Stamp } from "./format/migrate.ts";
import type { CarriedXml, StackXmlCarried, UnreadableStackNode } from "./ora-stack-xml.ts";
import type { PaintingData } from "./workpiece/painting-workpiece.ts";
import type { PaintingBackground } from "../common/painting-background.ts";
/** 节点上带着的（stack.xml 里这一版不读的属性和子元素、不认识的 composite-op 的原文）：编码器原样写回。 */
interface EncodeCarried {
    carried?: CarriedXml;
    unknownCompositeOp?: string;
}
/** id = 内存里的句柄（只用来对上 activeId / referenceLayerId，不进文件）；guid = 文件里的身份（写成 weebpaint:guid，像素文件照它起名）。
 *  guid 没有 / 写法不对 / 和前面的重复 = 那个节点不写 weebpaint:guid、像素文件叫 data/layer-<第几个>.png，经 warn 报一句（编码器不自己发 GUID）。 */
export interface EncodeLeaf extends EncodeCarried {
    isGroup: false;
    id: number;
    guid?: string;
    name: string;
    visible: boolean;
    opacity: number;
    mode: string;
    clippingMask: boolean;
    lockAlpha: boolean;
    bboxX: number;
    bboxY: number;
    bboxW: number;
    bboxH: number;
    getImageData(x: number, y: number, w: number, h: number): ImageData;
}
export interface EncodeGroup extends EncodeCarried {
    isGroup: true;
    id: number;
    guid?: string;
    name: string;
    visible: boolean;
    opacity: number;
    mode: string;
    clippingMask: boolean;
    children: EncodeNode[];
}
/** 读不了的节点（第 2 刀）：整个元素原样写回它在图层栈里的位置，它指着的文件原样写进 zip。 */
export interface EncodeUnreadable {
    id?: number;
    guid?: string;
    unreadable: UnreadableStackNode;
}
export type EncodeNode = EncodeLeaf | EncodeGroup | EncodeUnreadable;
type EncodeDoc = {
    width: number;
    height: number;
    layers: readonly EncodeNode[];
    activeId: number | null;
    referenceLayerId: number | null;
    xres?: string;
    yres?: string;
    stackXmlCarried?: StackXmlCarried;
    /** 这幅画的背景（一个颜色、一个眼睛）：写在 stack.xml 的 <image> 上。没有这个键 = 不写那两个属性。合成图带不带背景色是调用方渲 mergedBytes 时的事，编码器不垫。 */
    background?: PaintingBackground;
};
/** exportData 冻结快照 → encode 消费面（保存路径的 freezeDocForEncode 后继；bytes 已当场拷出，
 *  getImageData = 纯切片，无 canvas、无追写风险）。 */
export declare function paintingDataToEncodeDoc(data: PaintingData): EncodeDoc;
/** 参考目录的文件表：路径 → 字节（路径全在 REFERENCES_DIR 下）。 */
export type ReferenceFiles = Map<string, Uint8Array>;
export declare const WEEBPAINT_DIR = ".weebpaint/";
export declare const KNOWN_WEEBPAINT_ENTRIES: readonly string[];
export type ExtraEntries = Map<string, Uint8Array>;
interface EncodeOpts {
    wroteWith: string;
    /** 报一句的口（有节点没有能写的 GUID：不写 weebpaint:guid、读回来发新的）。不给 = 不报。 */
    warn?: (msg: string) => void;
    /** 合成图（调用方渲好的 straight RGBA 字节）：`mergedimage.png` 和缩略图从它出（编码器写之前自己 defringe，交没填过的；交来的字节不会被改）。没交（缺 / null）= 抛，除非明写了 `whenNoMergedImage`。 */
    mergedBytes?: {
        data: Uint8ClampedArray;
        w: number;
        h: number;
    } | null;
    /** 明写「这一次可能交不出合成图，交不出时写一张全透明的占位图」（2026-12-15，三维绘制第 38 刀）。
     *  不写这一项又没交 `mergedBytes` = 抛 —— 编码器不替调用方静默写空的预览图。交了 `mergedBytes` 时这一项不起作用。 */
    whenNoMergedImage?: "write-transparent-placeholder";
    /** 参考目录（format 3）：路径 → 字节，原样写入；路径必须在 .weebpaint/references/ 下（不透明，codec 不解释）。 */
    referenceFiles?: Map<string, Uint8Array | Blob>;
    /** desk.Serialize() → .weebpaint/editor-state.json（desk per-doc；不向后兼容旧轨 webpaint/state.json）。
     *  字节 = 原样带回（desk 的 major 比本版新：读不了也不许改，session-state 把文件里的原字节递回来）。 */
    desk?: object | Uint8Array;
    /** zip 里没人认领的 entry（decode 的 _extraEntries），原路径原样写回。路径不许是写端自己写的那些（写了 = 抛）。 */
    extraEntries?: ExtraEntries;
    timelapse?: {
        json: string;
        mp4: Uint8Array;
    } | null;
}
export interface DecodedPainting {
    data: PaintingData;
    /** 参考目录原样（布局归一化之后的路径）；没有参考 → 空表。壳层交给 @internal/reference-window 解。 */
    _referenceFiles: ReferenceFiles;
    /** 读端做了哪些布局搬动（人话；空 = 文件本来就是当前布局）。壳层记日志用。 */
    _layoutMigrated: string[];
    _weebpaintState?: unknown;
    _editorState?: unknown;
    _editorStateBytes?: Uint8Array;
    /** zip 里没人认领的 entry（不管在哪个目录；见 isCarriableEntryPath 上面的说明），保存时原样写回。没有 → 空表。 */
    _extraEntries: ExtraEntries;
    /** 这份画里读不了的节点（按图层栈从下到上）：壳拿它在打开时说一句。没有 → 空。 */
    _unreadableNodes: {
        why: UnreadableStackNode["why"];
        tag: string;
        name: string;
    }[];
    _timelapseJson?: string;
    _timelapseMp4?: Uint8Array;
    _wroteWith: string | null;
    _formatVersion: number;
    _formatStamp: Stamp;
    /** 这一次读发了几个新的 GUID（ORA 4 工单第 3 刀）：missing = 文件里没有或者写法不对（老画、别的程序存的画，每个节点一个）；
     *  duplicate = 文件里和前面的节点重复、换掉了的。壳在 duplicate 不是 0 时说一句。 */
    _guidsIssued: {
        missing: number;
        duplicate: number;
    };
    /** 这份画里这一版不认识的 composite-op（原文，不重复，按读到的先后）：那些图层合成时当正常、原文带着。壳拿它在打开时说一句。没有 → 空。 */
    _unknownCompositeOps: string[];
    /** 背景的两个属性里这一版读不了的值的原文（ORA 4 工单第 4 刀）：原样带着，合成时当没有颜色 / 不显示。都读得了 → 空对象。 */
    _unreadBackground: {
        color?: string;
        visibility?: string;
    };
}
/** doc → Blob (.ora)
 *
 * ══ zip 布局契约（format 4，2026-12-15 ORA 4 工单；format 3 = 2026-09-29 持久化立宪；format 2 = 2026-08-30 user 拍板；动布局必须上报+附目录表 = CLAUDE.md 纪律）══
 * 终态目录表（写端唯一形状）：
 *   mimetype                              ← ORA spec 强制第一
 *   stack.xml                             ← 结构 + wrote-with / weebpaint:format；<image> 上有背景（weebpaint:background-color / -visibility，ORA 4 工单第 4 刀）
 *   mergedimage.png                       ← spec；背景显示时带背景色、不透明；不显示时保留 alpha，alpha 为 0 的 texel 的 RGB 是 defringe 填的（2026-12-15）
 *   data/<guid>.png × N                   ← spec；人画的像素原样，不填；照图层的 GUID 起名（ORA 4 工单第 3 刀；之前是 data/layer<id>.png）
 *   <读不了的图层指着的文件>              ← 原路径原样（第 2 刀）
 *   .weebpaint/timelapse/timelapse.mp4 / .json ← 录像（format 4 起住自己的文件夹；format 2、3 时直接在 .weebpaint/ 下）
 *   .weebpaint/references/manifest.json   ← 参考窗清单（format 3；契约归 @internal/reference-window）
 *   .weebpaint/references/r<i>.<ext>      ← 参考窗的每张卡（同上，本 codec 不解释）
 *   .weebpaint/workbench/editor-state.json ← desk（format 4 起住 workbench/；format 3 起不再含 refPanels）
 *   <没人认领的 entry>                    ← 原路径原样，不管在哪个目录（第 2 刀）
 *   Thumbnails/thumbnail.png              ← spec 强制，恒最后（byte-range 尾窗契约）；同样 defringe 过
 * 心智模型：根目录 = ORA spec 领土；`.weebpaint/` = 不是画的东西，一家一个文件夹（workbench / timelapse / references）；画自己的私有数据写在 stack.xml 里、带 weebpaint: 前缀。
 * **非点 `weebpaint/` 已停写**（format 2）；读端兜底链见 decode 尾部路由表——只读不写、保存即自愈。
 * （旧轨 webpaint/state.json v0.8.21 停写——ADR-0008 §9；decode 读兼容保留存量。）
 */
export declare function encodeDocToOra(doc: EncodeDoc, opts: EncodeOpts): Promise<any>;
/** Blob (.ora 明文) → DecodedPainting（json 形 + 内联 tile 字节 + sidecar）。 */
/** opts.newGuid：发新 GUID 的来源（不给 = common/guid.ts 的 newGuid）；文件里没有 GUID 的节点、和前面重复的节点从它拿。 */
export declare function decodeOraToPainting(blob: Blob, opts?: {
    newGuid?: () => string;
}): Promise<DecodedPainting>;
export {};
