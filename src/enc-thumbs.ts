// 加密的 app 胶水（WeebPaint 对 peek 字节的**解释** = 缩略图 PNG；统一密码政策）。
// store 对密码非交互——「弹密码框 + 验证 + 重试」的循环住这里，且**必须在 withBusy 之外调用**
// （busy 遮罩 z 高于 sheet，盖住密码框 = 无限转圈死锁；sheets 护栏也会 throw）。

import { t } from "./i18n/index.ts";
import { appEncryption } from "./encryption.ts";
import { requireStore } from "./app-store.ts";
import { sessionFileName } from "./config.ts";   // 边界：裸 item.name → 库全名（薄库身份=X.ora）
import { SUFFIX_BYTES, THUMB_PATH } from "./gallery/cloud-thumbs.ts";
import { getPassword, promptPassword, setPassword } from "./crypto-state.ts";
import { unlockDrawing } from "./password-policy.ts";
import { hasVerifier, checkVerifier, createVerifier, clearVerifier } from "./password-verifier.ts";

// 边界：app 传裸 session 名，库身份是全名 → sessionFileName 统一转（与 session-state/gallery 一致）。
const encFile = (name: string) => requireStore().zip(sessionFileName(name), { mode: "existing" });   // store 0.16：zip() = 有 getPeek / decryptPeek 的容器面

/** 本地加密作品的缩略图（内存密码解得开→PNG Blob；锁定/没有→null）。非交互——批量渲染不弹窗。 */
export async function localPeekThumb(name: string): Promise<Blob | null> {
  const zf = encFile(name);
  const peek = await zf.getPeek({ bytesLength: SUFFIX_BYTES, zipEntry: THUMB_PATH, source: "local" });   // 加密件 → 密文 peek blob（ENC_PEEK_MIME）。source=local：这函数语义就是「看本地态」
  return peek ? await zf.decryptPeek(peek) : null;                                      // 内存密码非交互解；锁定→null。明文缩略图不落任何缓存（结果仅 object URL）
}

/** 云端 byte-range 拉回的密文 peek blob（ENC_PEEK_MIME，缓存原样存）→ 明文 PNG Blob | null。非交互，不再重取（直接解传入密文）。 */
export async function decryptCloudPeekThumb(name: string, encBlob: Blob): Promise<Blob | null> {
  return await encFile(name).decryptPeek(encBlob);   // 密文 peek → 明文；已明文(非 ENC_PEEK_MIME)原样返
}

/** 确保 name（裸名）的密码在内存、而且真解得开这幅画。**必须在 withBusy 之外调用**（要弹密码框）。返回 false = 用户取消。
 *  怎么试、怎么问、验过的归图库还是归这一幅 = password-policy.unlockDrawing；这里只把名字换成身份、把验证接到 store（解 peek，便宜、不开 UI、不进 busy）。 */
export function ensureUnlocked(name: string): Promise<boolean> {
  return unlockDrawing(sessionFileName(name), (pw) => encFile(name).verifyPassword(pw));
}

/**
 * 解锁一段**外来的加密容器字节**（导入的文件还没进 store，没 name 可查 peek，只能全量解）。
 * 返回 { pw, plain }：验过的密码 + **解出来的明文**；取消 → null。**busy 外调用。**
 *
 * ⚠ 一次尝试 = 一次解密（v415）。旧版是 verifyContainer(全量解一遍验) + 调用方再 unsealWith(全量解第二遍)，
 *   导入一个加密作品要把整幅画用 7z-wasm 解**两遍**（密码试错时更多）。现在合一，成功那次的明文直接给调用方。
 * 明文只在返回的 Blob 里（内存）；密码不污染全局：进图库的由 session.importSealed 按身份记，不进图库的跟着那幅画走。
 */
export async function unlockImportedContainer(blob: Blob, fileName = ""): Promise<{ pw: string; plain: Blob } | null> {
  const cur = getPassword(null);
  if (cur) {
    const plain = await appEncryption.tryDecryptEncryptedBlob(blob, cur);
    if (plain) return { pw: cur, plain };
  }
  for (let attempt = 0; ; attempt++) {
    const pw = await promptPassword({
      title: t("enc.unlockImportTitle"),
      message: attempt > 0 ? t("enc.wrongRetry") : t("enc.importPrompt"),
      forDrawing: fileName || "import",
    });
    if (pw == null) return null;
    const plain = await appEncryption.tryDecryptEncryptedBlob(blob, pw);
    if (plain) return { pw, plain };
  }
}

/**
 * 加密用的图库密码：内存里那把过得了 verifier → 直接用（不重复问）；verifier 在、内存里没有或者过不了 → 输入并校验（绝不进创建流程）；
 * 没有 verifier（图库没设过密码）→ 设新密码（输两遍，不强制强度），**创建即落 verifier**（v0.4.11，跟账号走）。取消 → null。
 * 不写内存密码：调用方在 flow.encrypt **之前** setPassword（store 的 crypt.getPassword seam 在 encrypt 里非交互取）；
 * 「只有加密成功新密码才算数」靠调用方配对 isFreshPasswordSetup() / rollbackFreshPassword()（③，2026-09-09 加密合规审计：
 * 以前注释写「成功后才 setPassword」与代码相反，且失败时空头新密码 + 空头 verifier 留下来，别的加密件全变「错密码」）。
 */
export async function ensureNewPassword() {
  // 2026-12-29：内存里那把也要过 verifier 才算图库密码（换过图库、别的设备改过密码时，手里那把可能不是这个图库的）。
  const cur = getPassword(null);
  if (cur && (await checkVerifier(cur)) === "ok") return cur;
  // v0.4.11（真机 2.3 softlock 根治）：verifier 在（本机或别的设备设过密码）→ 走「输入并校验」，
  //   **绝不再进创建流程**——旧病：重装后每次都「设置图库密码」，输错一个新密码 = 两套密码并存。
  if (hasVerifier()) {
    for (let attempt = 0; attempt < 3; attempt++) {
      const pw = await promptPassword({
        title: t("enc.enterPwTitle"),
        message: attempt > 0 ? t("enc.wrongRetry") : t("enc.enterPwMsg"),
        offerRemember: true,   // 2026-10-17：验 verifier 的统一密码面板
      });
      if (pw == null) return null;
      if ((await checkVerifier(pw)) === "ok") return pw;
    }
    return null;   // 连错三轮 → 退出（重置入口在图库锁按钮的解锁流程里）
  }
  for (let round = 0; round < 3; round++) {
    const p1 = await promptPassword({
      title: t("enc.setPwTitle"),
      message: round > 0
        ? t("enc.setPwMismatch")
        : t("enc.setPwMsg"),
      purpose: "new",
    });
    if (p1 == null) return null;
    const p2 = await promptPassword({ title: t("enc.confirmTitle"), message: t("enc.confirmMsg"), offerRemember: true, purpose: "new" });   // 勾放在流程的最后一个面板（2026-10-17）
    if (p2 == null) return null;
    if (p1 === p2) { await createVerifier(p1); return p1; }   // v0.4.11：创建即落 verifier（跟账号走）
  }
  return null;   // 连错三轮 → 退出，别困住用户
}

/** 这次 ensureNewPassword 会不会走「创建」：图库没有 verifier。在 ensureNewPassword **之前**取值（它创建后 hasVerifier 就真了）。 */
export function isFreshPasswordSetup(): boolean { return !hasVerifier(); }
/** 首次创建的密码没能加密成任何一件 → verifier + 内存密码一起撤销，图库回到「未设密码」；
 *  别让一把没封过任何东西的钥匙把别的加密件（导入件 / 重置前的旧件）全显示成错密码。只在 isFreshPasswordSetup() 为真时调。 */
export function rollbackFreshPassword(): void { clearVerifier(); setPassword(null); }

