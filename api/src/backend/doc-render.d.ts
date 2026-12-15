type Bitmap = HTMLCanvasElement | OffscreenCanvas;
export type DocCompositorFn = (nodes: readonly unknown[], docW: number, docH: number, background?: string | null) => Bitmap | null;
/** background（ORA 4 工单第 4 刀）：给了 "#rrggbb" = 最底下垫这个颜色，结果不透明；不给 / null = 保留 alpha。
 *  给不给由调用方定：交出去的是「整幅画」（合成图、缩略图、导出图、镜像）= 给 shownBackgroundColor(doc.background)；
 *  要的是「这几个图层合起来的像素」（向下合并、组烤成一张图层、盖印）= 不给——背景不是图层的像素。 */
export type DocCompositorBytesFn = (nodes: readonly unknown[], docW: number, docH: number, background?: string | null) => {
    data: Uint8ClampedArray;
    w: number;
    h: number;
} | null;
export declare function setDocCompositor(fn: DocCompositorFn): void;
export declare function setDocCompositorBytes(fn: DocCompositorBytesFn | null): void;
/** 现值读口（测试 save/restore 全局接缝用）。 */
export declare function getDocCompositorBytes(): DocCompositorBytesFn | null;
/** nodes → 合成 canvas。background 的意思见 DocCompositorBytesFn（不给 = 透明底）。null = GL 不可用。 */
export declare function renderNodesToCanvas(nodes: readonly unknown[], docW: number, docH: number, background?: string | null): Bitmap | null;
/** nodes → 合成 straight 字节（v0.6.39：merge-down 等「字节进出」op 用——同一 GL 引擎，零 canvas）。 */
/** background 的意思见 DocCompositorBytesFn（不给 = 保留 alpha，和以前逐字节一样）。 */
export declare function renderNodesToBytes(nodes: readonly unknown[], docW: number, docH: number, background?: string | null): {
    data: Uint8ClampedArray;
    w: number;
    h: number;
} | null;
export {};
