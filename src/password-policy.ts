// src/password-policy.ts —— 一把验过的口令归谁：图库的，还是这一幅画自己的。零 DOM、零 store（验证函数由调用方递进来）。
// created 2026-12-29 by Claude Code（user 2026-12-29：「我们是要包容不同口令的画，图库失效了可以再输独立的，当然得先看是不是图库自己没有过盐」）
//
// 判据只有一个：图库自己的加盐校验值（password-verifier）。不看「内存里还空着没有」——那是以前的写法，先开了一幅外来的画，
//   它的口令就成了图库口令，之后新加密的画跟着用错。
//   · 过得了校验值 = 图库口令。
//   · 过不了 = 只归这一幅（内存里按身份记，关页 / 锁定就忘；不记在设备上）。
//   · 图库没有校验值（没设过口令）= 也只归这一幅；人勾了「也设成这个图库的密码」才设成图库的。
import { t } from "./i18n/index.ts";
import { getPassword, setPassword, setFilePassword, forgetFilePassword, promptPassword } from "./crypto-state.ts";
import { hasVerifier, checkVerifier, createVerifier } from "./password-verifier.ts";
import { rememberAvailable, setRememberChoice } from "./remember-password.ts";

/** pw 已经验过能打开 identifier → 记到它该在的地方。 */
export async function filePassword(identifier: string, pw: string, alsoGallery = false): Promise<"gallery" | "drawing"> {
  const v = await checkVerifier(pw);
  if (v === "ok" || (v === "none" && alsoGallery)) {
    if (v === "none") await createVerifier(pw);
    forgetFilePassword(identifier);
    if (getPassword(null) !== pw) setPassword(pw);
    return "gallery";
  }
  setRememberChoice(false);   // 「在这台设备上记住」只记图库口令：单幅的不许把悬着的勾留给下一把
  setFilePassword(identifier, pw);
  return "drawing";
}

/** 问的时候怎么说：图库没设过口令 / 图库口令在手里但解不开这一幅 / 图库锁着，两种都可能。 */
export async function unlockKind(): Promise<"unsalted" | "own" | "either"> {
  if (!hasVerifier()) return "unsalted";
  const g = getPassword(null);
  return g != null && (await checkVerifier(g)) === "ok" ? "own" : "either";
}

/** 确保 identifier 的口令在内存里、而且真解得开它。**必须在 withBusy 之外调**（要弹面板）。返回 false = 人取消了。
 *  先试记着的（这一幅自己的，没有就图库的），再试图库的（这一幅后来换成了图库口令），都不行才问。 */
export async function unlockDrawing(identifier: string, verify: (pw: string) => Promise<boolean>): Promise<boolean> {
  const cur = getPassword(identifier), gallery = getPassword(null);
  if (cur && await verify(cur)) return true;
  if (gallery && gallery !== cur && await verify(gallery)) { forgetFilePassword(identifier); return true; }
  const kind = await unlockKind();
  const why = kind === "unsalted" ? t("enc.unlockUnsalted") : kind === "own" ? t("enc.unlockOwn")
    : t("enc.unlockEither") + (rememberAvailable() ? t("enc.rememberGalleryOnly") : "");
  let alsoGallery = false;
  for (let attempt = 0; ; attempt++) {
    const pw = await promptPassword({
      title: t("enc.unlockTitle"),
      message: attempt > 0 ? t("enc.wrongRetry") : why,
      offerRemember: kind === "either",
      forDrawing: kind === "either" ? undefined : identifier,
      onAlsoGallery: kind === "unsalted" ? (v) => { alsoGallery = v; } : undefined,
    });
    if (pw == null) return false;
    if (await verify(pw)) { await filePassword(identifier, pw, alsoGallery); return true; }
  }
}
