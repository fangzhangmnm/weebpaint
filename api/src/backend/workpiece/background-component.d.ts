import type { RecordData } from "./undo-stack.ts";
import type { Workpiece, CollectorComponent } from "./workpiece.ts";
import { type PaintingBackground } from "../../common/painting-background.ts";
export declare class BackgroundComponent implements CollectorComponent {
    readonly kind = "background";
    private _wp;
    private _cur;
    private _origin;
    constructor(wp: Workpiece);
    /** 现在的背景（冻住的值；每次写换一份新的）。 */
    view(): PaintingBackground;
    private _write;
    /** 改颜色（"#rrggbb"；不是这个写法 = 抛）。文件里读不了的颜色原文从此没了。返回变了没有。 */
    setColor(color: string): boolean;
    /** 开关眼睛。文件里读不了的 visibility 原文从此没了。返回变了没有。 */
    setVisible(visible: boolean): boolean;
    /** 整份换掉（装入一幅画时用；没给 = 文件里没有背景 = 不显示、没有颜色）。 */
    replace(bg: PaintingBackground | null | undefined): boolean;
    sealRecord(): RecordData | null;
    swapRecord(data: RecordData): RecordData;
    recordBytes(): number;
    disposeRecord(): void;
    /** 子步合并（undo-stack.ts 的 mergeRecords）：留最早的那一份。 */
    mergeRecords(older: RecordData | null, newer: RecordData): RecordData;
}
