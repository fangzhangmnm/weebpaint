import type { BackendInject, BackendBrush } from "./weebpaint-backend.ts";
/** 画画的二维笔：每一笔新建一个引擎；笔的快照没写的字段用出厂的笔设置。不带状态，几份画可以共用。 */
export declare const TWO_D_BRUSH: BackendBrush;
/** 软件的显卡接口 + 画画的二维笔，加上叫的人自己要递的（同名的以叫的人的为准）。每叫一次一个新的显卡接口；要几份画共用一个，自己建好写在 gl 里。 */
export declare function headlessInject(inject?: BackendInject): BackendInject;
