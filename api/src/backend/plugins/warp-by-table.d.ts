import type { PaintingWorkpiece } from "../workpiece/painting-workpiece.ts";
/** 取样方式（名字照 glTF 的 filter mode）。 */
export type WarpFilter = "nearest" | "linear";
/** 整数的数组（区号、texel 序号用）。 */
export type WarpIntArray = Int32Array | Uint32Array | Uint16Array | Uint8Array;
/** 读的分区：一行只读区号和它一样的 texel。 */
export interface WarpRegions {
    /** 画布上每个 texel 的区号，照行排（序号 = y × 画布宽 + x），长度 = 画布宽 × 画布高。 */
    readonly ofTexel: WarpIntArray;
    /** 表里每一行的区号，长度 = 行数。 */
    readonly ofRow: WarpIntArray;
}
/** 「目的 texel → 源坐标」的表。行数 = dst.length。 */
export interface WarpTable {
    /** 每一行的目的 texel：画布上的序号 y × 画布宽 + x。不许重复、不许在画布外面（抛）。 */
    readonly dst: Int32Array | Uint32Array;
    /** 每一行的源坐标，两个数一行 (x, y)，长度 = 行数 × 2。连续坐标（texel 中心 = 整数 + 0.5）；x 或 y 是 NaN = 清成空白。 */
    readonly src: Float32Array | Float64Array;
    /** 读的分区。没给 = 画布里面的 texel 都可读。 */
    readonly regions?: WarpRegions;
}
export interface WarpResult {
    /** 像素真的变了的图层有几个（一个都没变 = 这一步什么也没记）。 */
    readonly changedLayers: number;
}
/** 照表搬 texel。调之前先开令牌；树模式的画才行（内建图层树）。表、filter 的样子不对 = 抛，这时一个字节都还没写。 */
export declare function warpByTable(wp: PaintingWorkpiece, table: WarpTable, filter: WarpFilter): WarpResult;
