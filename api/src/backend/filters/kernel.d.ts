export type FilterParams = Record<string, unknown>;
export interface FilterKernel {
    id: string;
    defaults(): FilterParams;
    /** 输出一个像素最多读输入 ±N 邻域（non-local 用）；per-pixel filter 返 0。 */
    bleedRadius(params: FilterParams | null): number;
    /** true = 一个像素的新值只看它自己的旧值（不看邻居，也不看自己在哪）：切成几块分开算，和整块一起算逐字节一样。
     *  写了的，filter 档口一个图块一个图块地算，而且不碰 alpha 是 0 的像素。格子照整块左上角排的（马赛克、网点）、要读邻居的不许写。 */
    perPixel?: true;
    bake(src: Uint8ClampedArray, dst: Uint8ClampedArray, params: FilterParams, mask: Uint8Array | null, w: number, h: number): void;
}
export declare function clamp8(v: number): number;
