/** 密码输入弹窗的注入形状（由 composition root 提供，无 DOM 依赖）。 */
export interface PromptOpts {
    title?: string;
    message?: string;
    /** 问的是某一幅画自己的口令（身份 / 文件名）：密码管理器按它单独记一条，不去更新图库那条；缺省 = 图库口令。 */ forDrawing?: string;
    /** 给了 = 面板上多一个「也设成这个图库的密码」的勾（图库没设过口令时）；每次提交交回勾态。 */ onAlsoGallery?: (v: boolean) => void;
    /** 验得了的统一密码面板 = true：给「在这台设备上记住」的勾（导入件 / 换密码的旧密码不给）。 */ offerRemember?: boolean; /** 2026-10-21 真表单：设 / 换口令的面板 = "new"（autocomplete=new-password）；缺省 = 输入已有口令（current-password）。 */
    purpose?: "current" | "new";
}
type PasswordPrompt = (opts: PromptOpts) => Promise<string | null>;
type LockChangeSub = (unlocked: boolean) => void;
export declare function setPasswordPrompt(fn: PasswordPrompt): void;
export declare function isUnlocked(): boolean;
export declare function setPassword(pw: string | null): void;
/** 锁定 = 忘掉一切密码（内存清除）。加密文件回到锁样式；保存路径会明确报 LOCKED 而非静默。 */
export declare function lock(): void;
/** 锁态变化订阅（图库刷新用）。返回退订函数。 */
export declare function onLockChange(cb: LockChangeSub): () => boolean;
/** 统一密码变了（设 / 换 / 锁定 = null）。只给 remember-password.ts 用。 */
export declare function onCurrentPasswordChange(cb: (pw: string | null) => void): () => boolean;
/** 弹一次密码输入（不入库、不验证）。app 没注入 prompt → throw（组装错误，早炸）。 */
export declare function promptPassword(opts?: PromptOpts): Promise<string | null>;
/** identifier = 身份全名（X.ora）；null = 只要图库口令。 */
export declare function getPassword(identifier: string | null): string | null;
/** 这一幅自己的口令（不回落到图库口令）；没有 = null。 */
export declare function getFilePassword(identifier: string): string | null;
/** 登记「这一幅用 pw」/ 忘掉登记（换图库口令的流程也用：全局马上要换成新钥，旧钥先钉在每件上，所以**不**做「等于图库的就不记」的短路）。 */
export declare function setFilePassword(identifier: string, pw: string): void;
export declare function forgetFilePassword(identifier: string): void;
/** 打开着、不住图库的那一幅的口令：不当成图库口令，也没有身份可记（只有 session-state 用）。 */
export declare function getLocalDocPassword(): string | null;
export declare function setLocalDocPassword(pw: string | null): void;
export {};
