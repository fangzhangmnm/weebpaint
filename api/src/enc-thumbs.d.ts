/** 本地加密作品的缩略图（内存密码解得开→PNG Blob；锁定/没有→null）。非交互——批量渲染不弹窗。 */
export declare function localPeekThumb(name: string): Promise<Blob | null>;
/** 云端 byte-range 拉回的密文 peek blob（ENC_PEEK_MIME，缓存原样存）→ 明文 PNG Blob | null。非交互，不再重取（直接解传入密文）。 */
export declare function decryptCloudPeekThumb(name: string, encBlob: Blob): Promise<Blob | null>;
/** 确保 name（裸名）的密码在内存、而且真解得开这幅画。**必须在 withBusy 之外调用**（要弹密码框）。返回 false = 用户取消。
 *  怎么试、怎么问、验过的归图库还是归这一幅 = password-policy.unlockDrawing；这里只把名字换成身份、把验证接到 store（解 peek，便宜、不开 UI、不进 busy）。 */
export declare function ensureUnlocked(name: string): Promise<boolean>;
/**
 * 解锁一段**外来的加密容器字节**（导入的文件还没进 store，没 name 可查 peek，只能全量解）。
 * 返回 { pw, plain }：验过的密码 + **解出来的明文**；取消 → null。**busy 外调用。**
 *
 * ⚠ 一次尝试 = 一次解密（v415）。旧版是 verifyContainer(全量解一遍验) + 调用方再 unsealWith(全量解第二遍)，
 *   导入一个加密作品要把整幅画用 7z-wasm 解**两遍**（密码试错时更多）。现在合一，成功那次的明文直接给调用方。
 * 明文只在返回的 Blob 里（内存）；密码不污染全局：进图库的由 session.importSealed 按身份记，不进图库的跟着那幅画走。
 */
export declare function unlockImportedContainer(blob: Blob, fileName?: string): Promise<{
    pw: string;
    plain: Blob;
} | null>;
/**
 * 加密用的图库密码：内存里那把过得了 verifier → 直接用（不重复问）；verifier 在、内存里没有或者过不了 → 输入并校验（绝不进创建流程）；
 * 没有 verifier（图库没设过密码）→ 设新密码（输两遍，不强制强度），**创建即落 verifier**（v0.4.11，跟账号走）。取消 → null。
 * 不写内存密码：调用方在 flow.encrypt **之前** setPassword（store 的 crypt.getPassword seam 在 encrypt 里非交互取）；
 * 「只有加密成功新密码才算数」靠调用方配对 isFreshPasswordSetup() / rollbackFreshPassword()（③，2026-09-09 加密合规审计：
 * 以前注释写「成功后才 setPassword」与代码相反，且失败时空头新密码 + 空头 verifier 留下来，别的加密件全变「错密码」）。
 */
export declare function ensureNewPassword(): Promise<string | null>;
/** 这次 ensureNewPassword 会不会走「创建」：图库没有 verifier。在 ensureNewPassword **之前**取值（它创建后 hasVerifier 就真了）。 */
export declare function isFreshPasswordSetup(): boolean;
/** 首次创建的密码没能加密成任何一件 → verifier + 内存密码一起撤销，图库回到「未设密码」；
 *  别让一把没封过任何东西的钥匙把别的加密件（导入件 / 重置前的旧件）全显示成错密码。只在 isFreshPasswordSetup() 为真时调。 */
export declare function rollbackFreshPassword(): void;
