// WeebPaint 的密码**政策**模块（ADR-0012 / encryption-model：WeebPaint = unified password）。
// store 对密码非交互（seam 只要 getPassword）；本模块持有内存密码 + 弹窗 + 记忆政策。
//   getPassword(identifier)  → store seam 唯一接口：这一幅自己的口令，没有就图库口令
//   promptPassword(opts)     → in-app 输入 sheet（弹窗实现由 composition root 注入，无 DOM 依赖）
//   onCurrentPasswordChange  → 图库口令变了（含锁定 = null）：只给 remember-password.ts 用（2026-10-17「在这台设备上记住」，≤ 30 天）
// 三种口令分开放（2026-12-29，user「包容不同口令的画」）：图库的一把 / 单幅的（按身份）/ 打开着、不住图库的那一幅的。
//   **身份 = 库的全名（X.ora），只有这一种写法**：以前验口令按裸名记、库按全名取，两边对不上，输对了也打不开。
//   一把验过的口令归哪一种 = password-policy.ts 的 filePassword 说了算；存盘前核对口令 = seal-guard.ts。
// 「弹框 + 验证 + 重试」的循环在 password-policy.unlockDrawing（**必须在 withBusy 之外**——busy 遮罩盖
//   密码框会死锁，sheets 护栏也会 throw）。**本模块自己永不持久化**：只活内存，关 tab / 锁定即忘。
//   「在这台设备上记住」（user 2026-10-17 批，最多一个月）住 remember-password.ts：它经 setPassword 把验过的密码送进来、经 onCurrentPasswordChange 跟着锁定 / 改密码走。edited by Claude Opus 5.5 2026-10-17

/** 密码输入弹窗的注入形状（由 composition root 提供，无 DOM 依赖）。 */
export interface PromptOpts { title?: string; message?: string;
  /** 问的是某一幅画自己的口令（身份 / 文件名）：密码管理器按它单独记一条，不去更新图库那条；缺省 = 图库口令。 */ forDrawing?: string;
  /** 给了 = 面板上多一个「也设成这个图库的密码」的勾（图库没设过口令时）；每次提交交回勾态。 */ onAlsoGallery?: (v: boolean) => void;
  /** 验得了的统一密码面板 = true：给「在这台设备上记住」的勾（导入件 / 换密码的旧密码不给）。 */ offerRemember?: boolean; /** 2026-10-21 真表单：设 / 换口令的面板 = "new"（autocomplete=new-password）；缺省 = 输入已有口令（current-password）。 */ purpose?: "current" | "new"; }
type PasswordPrompt = (opts: PromptOpts) => Promise<string | null>;
type LockChangeSub = (unlocked: boolean) => void;

let _password: string | null = null;                 // 统一图库密码
const _perFile = new Map<string, string>();          // 有自己口令的画：身份（全名 X.ora）→ 口令；锁定时一并清
let _localDoc: string | null = null;                 // 打开着、不住图库的那一幅（硬盘上的文件 / 没有家的画）自己的口令
let _prompt: PasswordPrompt | null = null;           // async ({title, message}) => string | null（取消）
const _subs = new Set<LockChangeSub>();

const _pwSubs = new Set<(pw: string | null) => void>();
function _notify() {
  for (const cb of _subs) { try { cb(_password != null); } catch (_) {} }
  for (const cb of _pwSubs) { try { cb(_password); } catch (_) {} }
}

export function setPasswordPrompt(fn: PasswordPrompt) { _prompt = fn; }
export function isUnlocked() { return _password != null; }
export function setPassword(pw: string | null) { _password = pw || null; _notify(); }
/** 锁定 = 忘掉一切密码（内存清除）。加密文件回到锁样式；保存路径会明确报 LOCKED 而非静默。 */
export function lock() { _password = null; _perFile.clear(); _localDoc = null; _notify(); }
/** 锁态变化订阅（图库刷新用）。返回退订函数。 */
export function onLockChange(cb: LockChangeSub) { _subs.add(cb); return () => _subs.delete(cb); }
/** 统一密码变了（设 / 换 / 锁定 = null）。只给 remember-password.ts 用。 */
export function onCurrentPasswordChange(cb: (pw: string | null) => void) { _pwSubs.add(cb); return () => _pwSubs.delete(cb); }

/** 弹一次密码输入（不入库、不验证）。app 没注入 prompt → throw（组装错误，早炸）。 */
export async function promptPassword(opts: PromptOpts = {}) {
  if (!_prompt) throw new Error("password prompt not wired (setPasswordPrompt)");
  const pw = await _prompt(opts);
  return pw == null || pw === "" ? null : pw;
}

// ---- store crypt seam（app-store 装配只注入 getPassword）----

/** identifier = 身份全名（X.ora）；null = 只要图库口令。 */
export function getPassword(identifier: string | null): string | null {
  return (identifier != null ? _perFile.get(identifier) : undefined) ?? _password;
}

/** 这一幅自己的口令（不回落到图库口令）；没有 = null。 */
export function getFilePassword(identifier: string): string | null { return _perFile.get(identifier) ?? null; }
/** 登记「这一幅用 pw」/ 忘掉登记（换图库口令的流程也用：全局马上要换成新钥，旧钥先钉在每件上，所以**不**做「等于图库的就不记」的短路）。 */
export function setFilePassword(identifier: string, pw: string) { _perFile.set(identifier, pw); }
export function forgetFilePassword(identifier: string) { _perFile.delete(identifier); }

/** 打开着、不住图库的那一幅的口令：不当成图库口令，也没有身份可记（只有 session-state 用）。 */
export function getLocalDocPassword(): string | null { return _localDoc; }
export function setLocalDocPassword(pw: string | null) { _localDoc = pw || null; }
