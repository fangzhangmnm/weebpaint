import { HostedSteps, type StepHost } from "../workpiece/hosted-steps.ts";
import type { UndoStep } from "../workpiece/undo-stack.ts";
export interface HostedSubstepsOpts {
    /** 封好一步、还没记进这一步时问：交回一句原因 = 不收，翻回去、丢掉、从 commit 那里抛出来（画和没写一样）。 */
    refuse?: (step: UndoStep) => string | null;
    /** 以前的步全部作废了（装载了别的内容，或者状态不可信）。 */
    onReset?: () => void;
    /** 翻步的时候组件抛了：这幅画的状态不可信。宿主在这里作废它（steps.clear() 或者自己的做法）；之后照样把那个错抛出去。 */
    onUnrecoverable: (err: unknown) => void;
}
/** 变了的组件的名字；"all" = 账断了，照全变了算；null = 没变。 */
export type SubstepChanges = ReadonlySet<string> | "all" | null;
export declare class HostedSubsteps {
    /** 内核封好一步 / 作废以前的步时告诉这里。两种装法，步的账都只有一份：
     *    · 自己建 Workpiece：把 steps 递给它的 undo，attach(wp)。账是这里建的。
     *    · 用装配根 WeebPaintBackend：把 host 递给它的 stepHost，attach(backend.wp2, backend.hostedSteps)。账是装配根建的（2026-12-17，三维绘制返工工单第 19 刀）。 */
    readonly host: StepHost;
    private _steps;
    private _opts;
    private _wp;
    private _open;
    private _marks;
    private _stepUnknown;
    private _legs;
    private _legsUnknown;
    constructor(opts: HostedSubstepsOpts);
    /** 步的账。第一次要的时候还没认过别人的 = 在这里建。 */
    get steps(): HostedSteps;
    /** 建好 Workpiece、装载完之后叫一次：认这幅画（问它令牌开着没有），账从这一刻重新算起（装载封的那一步不算）。
     *  steps = 别人用 host 建的那一份账（装配根的）；这里已经有另一份 = 抛。 */
    attach(wp: {
        readonly tokenOpen: boolean;
    }, steps?: HostedSteps): void;
    /** 现在能不能立子步。能 = null；令牌开着 = 一句原因。 */
    refusal(): string | null;
    /** 宿主这一步里有没有立过子步或者封过步。 */
    get inStep(): boolean;
    /** 立一个子步。 */
    mark(): void;
    /** 回到第 k 个子步刚立好时的样子（0 = 这一步的开头）：后面的步倒着翻回去、丢掉，比 k 晚的子步作废，第 k 个留着。 */
    rewindTo(k: number): void;
    /** 落定：这一步里封过的步并成一步交出来（宿主收进自己的历史，之后拿它 swap / bytes / dispose），子步全部作废。一步都没封过 = null。 */
    seal(): UndoStep | null;
    /** 宿主的撤销 / 重做走到这一条：方向自己认。顺序不对 = StepOrderError，什么都没碰。 */
    swap(step: UndoStep): void;
    bytes(step: UndoStep): number;
    dispose(step: UndoStep): void;
    /** "step" = 这一步的开头到现在；"substep" = 最近一个子步到现在（没立过 = 这一步的开头）；"asked" = 上次问 "asked" 到现在（问完清账）。令牌开着 = "all"。 */
    changes(since: "step" | "substep" | "asked"): SubstepChanges;
    private _closed;
    private _onStep;
    private _onReset;
    /** 翻一步。组件抛了（不是顺序不对）= 状态不可信，先告诉宿主、再抛。 */
    private _apply;
    private _flip;
    private _walk;
}
