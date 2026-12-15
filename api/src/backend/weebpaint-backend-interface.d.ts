export interface BackendLayerNode {
    /** id = 内存里的句柄（别的口都用它）；guid = 文件里的身份（存了再开不变；id 可以变）。 */
    id: number;
    guid: string;
    name: string;
    visible: boolean;
    opacity: number;
    mode: string;
    clippingMask: boolean;
    lockAlpha?: boolean;
    children?: BackendLayerNode[];
}
/** 读不了的节点（ORA 4 工单第 2 刀）：图层栈里占着一个位置、这一版读不了的东西。不在 layerTree() 里、不参与合成、不能画、不能改；能删（unreadableRemove）。
 *  parentId / index = 它在整个图层栈里的位置（index 从下往上数，连别的读不了的节点在内；layerTree() 的先后里没有它们）。 */
export interface BackendUnreadableNode {
    id: number;
    guid: string;
    parentId: number | null;
    index: number;
    why: "layer-source-not-png" | "unknown-element";
    tag: string;
    name: string;
    /** 它指着的文件一共多少字节（不认识的元素 = 0：这一版不知道它指着什么）。 */
    fileBytes: number;
}
export interface BackendDocInfo {
    width: number;
    height: number;
    activeId: number | null;
    referenceLayerId: number | null;
    layerCount: number;
}
export interface BackendChangeEvent {
    canUndo: boolean;
    canRedo: boolean;
    isDirty: boolean;
}
export type BackendOpResult = {
    ok: true;
} | {
    ok: false;
    msg?: string;
};
export type BackendAddResult = {
    ok: true;
    id: number;
} | {
    ok: false;
    msg?: string;
};
export type StrokeId = number;
export type FilterSessionId = number;
/** ResolvedBrush 快照（begin 冻结一笔；画一半动笔=下一笔生效）。C8 钉细：**扁平 ResolvedBrush
 *  字段**（common/resolved-brush.ts，全标量）+ 可选 `mode: "brush" | "erase"`（缺省 brush）；
 *  缺字段一律 DEFAULT_CONFIG 兜底（common/current-brush-config.ts——MCP 只传 {size,color} 也出
 *  完整可画的笔）。平滑推导在 backend 内（streamline/stabilization × SMOOTH_DEFAULTS 常数，
 *  deadzone 单位 doc px）——同一快照+同一 (x,y,p,t) 序列 → 同一输出（ADR-0009 决定论）。 */
export type ResolvedBrushSnapshot = Record<string, unknown>;
export interface WeebPaintBackendInterface {
    dispose(): void;
    readonly disposed: boolean;
    encodeOra(opts?: {
        /** 壳 sidecar（不透明携带，backend 不解释）：desk struct → .weebpaint/editor-state.json；字节 = 原样写回。 */
        editorSidecar?: object | Uint8Array;
        /** 参考目录（format 3）：`.weebpaint/references/` 下的文件原样写入（manifest.json + 字节；契约归
         *  @internal/reference-window，backend 不解释）。 */
        referenceFiles?: {
            path: string;
            bytes: Uint8Array;
        }[];
        /** 录像两件（.weebpaint/timelapse.json + .mp4）原样写入。 */
        timelapse?: {
            json: string;
            mp4: Uint8Array;
        } | null;
        /** zip 里没人认领的 entry（open 的 sidecar.extraEntries；不管在哪个目录），原路径原样写回。 */
        extraEntries?: {
            path: string;
            bytes: Uint8Array;
        }[];
    }): Promise<Uint8Array>;
    exportImage(fmt: "png" | "jpg"): Promise<Uint8Array>;
    docInfo(): BackendDocInfo;
    layerTree(): BackendLayerNode[];
    unreadableNodes(): BackendUnreadableNode[];
    /** 按 GUID 找节点（图层、图层组、读不了的节点都算），交回它的 id；这幅画里没有 = null。 */
    nodeIdByGuid(guid: string): number | null;
    /** 这幅画的背景：一个颜色（"#rrggbb"，可以没有）、一个眼睛。显示而且有颜色 = encodeOra 的合成图和缩略图、exportImage 最底下垫这个颜色，结果不透明。
     *  unreadColor / unreadVisibility = 文件里这一版读不了的值的原文（原样写回；合成时当没有颜色 / 不显示）。 */
    background(): {
        color?: string;
        visible: boolean;
        unreadColor?: string;
        unreadVisibility?: string;
    };
    isDirty(): boolean;
    markSaved(): void;
    layerAdd(name?: string): BackendAddResult;
    layerDuplicate(id: number): BackendAddResult;
    layerRemove(id: number): BackendOpResult;
    unreadableRemove(id: number): BackendOpResult;
    layerMove(id: number, delta: number): BackendOpResult;
    layerMergeDown(id: number): BackendOpResult;
    layerSetProp(id: number, prop: "name" | "visible" | "opacity" | "mode" | "clippingMask" | "lockAlpha", value: string | number | boolean): BackendOpResult;
    layerSetActive(id: number): boolean;
    layerClear(id: number): BackendOpResult;
    setReferenceLayer(id: number | null): BackendOpResult;
    backgroundSetColor(color: string): BackendOpResult;
    backgroundSetVisible(visible: boolean): BackendOpResult;
    crop(x: number, y: number, w: number, h: number): BackendOpResult;
    undo(): boolean;
    redo(): boolean;
    canUndo(): boolean;
    canRedo(): boolean;
    strokeBegin(leafId: number, brush: ResolvedBrushSnapshot): StrokeId;
    strokeAppend(id: StrokeId, points: Float32Array): void;
    strokeEnd(id: StrokeId): boolean;
    strokeCancel(id: StrokeId): void;
    filterBegin(leafId: number, filterId: string): FilterSessionId;
    filterSetParams(id: FilterSessionId, params: Record<string, unknown>): void;
    filterCommit(id: FilterSessionId): boolean;
    filterCancel(id: FilterSessionId): void;
    onChange(cb: (ev: BackendChangeEvent) => void): () => void;
}
