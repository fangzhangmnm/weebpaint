/** 一幅画的背景。 */
export interface PaintingBackground {
    /** sRGB 的 "#rrggbb"（十六进制的大小写照写的人，不改）。可以没有：没有 = 没有颜色可垫，等于不显示。 */
    readonly color?: string;
    /** 眼睛。显示而且有颜色 = 交出去的合成图最底下垫这个颜色，结果不透明；否则合成图保留 alpha。 */
    readonly visible: boolean;
    /** 文件里 weebpaint:background-color 的值不是 "#rrggbb" 时的原文：原样写回；这时 color 没有。人改了颜色之后这个键就没了。 */
    readonly unreadColor?: string;
    /** 文件里 weebpaint:background-visibility 的值既不是 "visible" 也不是 "hidden" 时的原文：原样写回；这时 visible 是假。人动了眼睛之后这个键就没了。 */
    readonly unreadVisibility?: string;
}
/** 文件里没有背景（老画、别的程序存过的画）的那一份：不显示、没有颜色。 */
export declare const NO_BACKGROUND: PaintingBackground;
/** 是不是这一版读得了的背景色的写法（"#rrggbb"）。 */
export declare function isBackgroundColor(s: unknown): s is string;
/** 合成时垫在最底下的颜色："#rrggbb"；背景不显示、或者没有颜色 = null（合成图保留 alpha）。 */
export declare function shownBackgroundColor(bg: PaintingBackground | null | undefined): string | null;
/** "#rrggbb" → 合成器铺底用的 [r, g, b, 1]（0..1；每个分量是 k / 255）。不是这个写法 = 抛。 */
export declare function backgroundRgba(hex: string): [number, number, number, number];
/** 两份背景是不是一样（四个键逐个比）。 */
export declare function sameBackground(a: PaintingBackground, b: PaintingBackground): boolean;
/** 抄成一份干净的（只留有值的键、冻住）。 */
export declare function cleanBackground(bg: PaintingBackground): PaintingBackground;
