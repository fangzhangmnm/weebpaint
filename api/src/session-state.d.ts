import { type DecodedPainting } from "./backend/ora.ts";
import type { EncryptedBlob } from "./app-store.ts";
import { type LocalFileHandle } from "./local-file-session.ts";
import { type RingEntryMeta } from "./checkpoint-policy.ts";
import type { AppContext } from "./app-context.ts";
type LoadedDoc = DecodedPainting;
declare function beginTransientBlank(): void;
/** 没有图库时装入一张外面来的画（打开 .ora / 崩溃快照恢复；有图库走 adoptAsNew）：装入字节但**不安家**
 *  ——没有图库就没有地方可以自动存，登记成图库家 = 自动保存去找不存在的库（总账 #117）。用户经 settle 存成文件。
 *  es 不绑（残影墙同 openLocalFile：_esMuted 立墙防跨写）。 */
declare function adoptAsTransient(loaded: LoadedDoc, name: string, o: {
    dirty: boolean;
    sealedWith: string | null;
}): void;
/** 打开本地 .ora：明文 + 有 WeebPaint 痕迹 → 原位打开（返回 null）；
 *  加密容器 / 外来 ora → 不原位，把 File 还给调用方走导入路径（返回 File）。 */
declare function openLocalFile(handle: LocalFileHandle): Promise<File | null>;
/** 离开 file/transient 家（回图库/开别的画/新建/导入前必过的门；P2 起 = 三键挽留：保存/丢弃/取消）。
 *  脏 → 问；取消 → false（调用方中止）。file 家保存=写回；transient 保存=settle 安家仪式
 *  （settle 落 download=责任移交未安家 → 同样不放行离开，用户要么 FSA 真安家要么显式丢弃）。
 *  ⚠ 只清家，**不清 _esMuted**——残影墙要等 es 重新绑定身份（_esRebound）才解除。 */
declare function leaveLocalDoc(): Promise<boolean>;
/** 格式版本纪律：ora 的 major 比本版新 = 图层结构可能读错 → **拒开**。每个打开入口解完码、动任何状态之前调。
 *  true = 拒了（通知条已告诉用户；画布、身份、磁盘、云端什么都没碰）。 */
declare function refuseIfTooNew(loaded: LoadedDoc): boolean;
/** 外部导入：装入一个解好的 doc，作为**新身份**。首存 mode:"new"（撞名抛，不静默覆盖）。
 *  ⚠ 只给明文来的画：首存写的是明文。来的是加密容器走 importSealed。 */
declare function adoptAsNew(loaded: LoadedDoc, name: string): void;
/** 外面来的加密画进图库（打开 .ora.zip / 加密的崩溃快照；user 2026-12-29 批）：**原来那份容器的字节原样进库**，口令还是它自己那把，明文一个字节都不落。
 *  loaded = 用 pw 从 container 解出来、已经解好码的画（= pw 真打得开它）。先写、读回来逐字节对过，再换画布；哪一步不成就抛，画布上还是原来那幅。
 *  装上之后照 es.adopted 的老规矩算有改动：紧接着的兜底保存会把这幅画重新编码、用**同一把**口令再封一次（seal-guard 先核对过），所以库里那份不会一直和原文件逐字节一样。
 *  返回进库的名字（撞了加后缀）。 */
declare function importSealed(loaded: LoadedDoc, name: string, container: Blob, pw: string): Promise<string>;
/** A1（user 2026-08-28 拍板 a）：挂库成功后，开着的 transient 画自动安家进新图库——
 *  「有库时新画自动创建身份」既有拍板的延伸：连接图库的手势就是安家意图，不再问。
 *  file 家不动（已有家）；无开画/gallery 家 = no-op。返回新身份名（null = 无事可做）。 */
declare function adoptTransientIntoGallery(): Promise<{
    kind: "adopted";
    name: string;
} | {
    kind: "none";
} | {
    kind: "untouched-blank";
}>;
/** revert 回滚：装入一个解好的 doc，身份**不变**（首存 mode:"existing"，就是要写回原文件）。
 *  **不封存 checkpoint** —— 否则刚回滚掉的状态立刻把快照覆盖了，只能 revert 一次。 */
declare function adoptAsExisting(loaded: LoadedDoc, name: string): void;
/** 当前 doc 的 revert 列表（新→旧）。gallery 家按户口、file 家按行李牌；
 *  ring 空且 gallery 家 → legacy v1 单槽兜底（升级窗口期已开着的画还能「回到打开时」）。 */
declare function _listCheckpoints(): Promise<RingEntryMeta[]>;
/** 按 id 读回一档。加密的先解壳（内存密码；锁定/错密码 → null 由调用方提示要密码）。 */
declare function _readCheckpointEntry(id: string): Promise<{
    blob: Blob;
    at: number;
} | null>;
/** undo revert（拍板：revert 前自动拍当前态一档）。gallery 家：先 flush 再取 at-rest（加密=密文，红线安全）；
 *  file 家：live encode 直接进 ring（明文件；**不写用户磁盘**——写回是显式动作，pre-revert 不是）。 */
declare function capturePreRevert(): Promise<void>;
/** 作品被删/改名 → 丢掉它的快照（legacy 单槽 + 整份 ring；按 docKey 精确清）。 */
declare function _dropCheckpoint(name: string): Promise<void>;
declare function _gateFillOnSwitch(): Promise<boolean>;
/** 返回 false = 该存的没存进去（已说为什么），内存里的改动还在：要换画布的调用方必须停下。 */
declare function saveNow(opts?: {
    implicit?: boolean;
    commitPending?: boolean;
}): Promise<boolean>;
/** 回来时（规则书第 15 条 (b)）：开着的这份人按过存、当时没传成、之后没再改 → 续传，不问。从没传过的（(a)）不在这里：它要问。 */
declare function resumeOwedPush(neverUploaded: ReadonlySet<string>): Promise<void>;
declare function saveAndPush(): Promise<void>;
declare function encryptCurrent(): Promise<void>;
declare function decryptCurrent(): Promise<void>;
declare function renameCurrentSession({ suggested, reason }?: {
    suggested?: string;
    reason?: string;
}): Promise<string | null>;
declare function exitCanvasToGallery(): Promise<void>;
declare function newDoc({ name, w, h, layer0Name, layer0Pixels }: {
    name: string;
    w: number;
    h: number;
    layer0Name?: string;
    layer0Pixels?: Uint8ClampedArray;
}): Promise<boolean>;
/** 无库「新建」（#22 打扫屋子 2026-08-28）：transient 家新画布（选定尺寸；不上户口不落盘——
 *  doodle consent transient 拍板；T-crash 盲快照 + 三键挽留照常护；es 在无库本就 inert 不换绑）。
 *  from = 从图片 / 剪贴板新建（像素同 newDoc 的 layer0Pixels）：内容还没有一份存着的 .ora → 一来就算有改动要存。 */
declare function newTransientDoc({ w, h, from }: {
    w: number;
    h: number;
    from?: {
        name: string;
        layerName: string;
        pixels: Uint8ClampedArray;
    };
}): Promise<boolean>;
declare function openItem(item: {
    name: string;
}): Promise<void>;
declare function unloadItem(item: {
    name: string;
}): Promise<void>;
declare function restoreSession(name: string): Promise<boolean>;
declare function beginLazyBlank(): void;
declare function saveAs(newName: string): Promise<void>;
export type RefreshStatus = "skipped" | "dirty" | "in-sync" | "fast-forwarded" | "escaped" | "other";
export interface RefreshGuard {
    abandoned: () => boolean;
    onLongWait: () => void;
}
declare function refreshOpenDoc(g?: RefreshGuard): Promise<RefreshStatus>;
/** 闸门问云端这一步（设计稿 §3）：干净 → 快进；有没传的改动 → 库的 open 路（回执丢失自愈，真分叉才弹面）。CatsUp 同形。 */
declare function checkCloudOnce(g: RefreshGuard): Promise<void>;
/** 点「有新版本」前（家族 F-147 B；pwa-shell onBeforeReload）。返回 false = 人取消了，这次不刷新。
 *  WeebPaint 的推送 = 人按「存」，所以这里问人，不替人推；但也不许静默重载丢推送：
 *  · 干净的什么都不做（别无条件写：干净的也重新编码 = 标脏，刷新后弹「没同步好」，CatsUp 栽过）。
 *  · file / transient 家：现有的三键挽留。
 *  · 图库家改过没传：问「存好再刷新 / 先不传，刷新」。存 = 先落本地（不设时限：这步丢了就是丢改动）→ 推，最多等 RELOAD_PUSH_WAIT_MS，推不完就走、脏留给库。
 *  · 够不着云（离线 / 没登录）：问了也推不了，只落本地，不问。 */
declare function flushBeforeReload(): Promise<boolean>;
declare function setName(name: string | null, opts?: {
    persist?: boolean;
}): void;
export declare const session: {
    enc: {
        encrypted: boolean;
    };
    /** 开着的这幅是加密的、而它的口令不在内存里（锁着）。 */
    readonly passwordMissing: boolean;
    encryptCurrent: typeof encryptCurrent;
    decryptCurrent: typeof decryptCurrent;
    /** doc 的家（P1 2026-08-26，唯一身份读面）：null=无 doc（图库态）。消费点 switch home.kind
     *  （exhaustive + assertNever）——旧 `session.name`/`session.localFile` 已私有化，别加回来：
     *  两个平行可选字段就是当年「无地双墙」一类事故的温床，联合类型让错分支在编译期死。 */
    readonly home: Readonly<import("./doc-home.ts").DocHome> | null;
    readonly loadingDoc: boolean;
    readonly dirty: boolean;
    /** 回来问一次的「现在传」跑完了：打开着的这份没在失败名单里 = 传上去了，别再显示没上云。 */
    noteAllPushed(failed: readonly string[]): void;
    readonly pushPending: boolean;
    /** 开着的这份在库里的全名（图库家才有；回来时判「开着这份只是自动保存」用，F-200）。 */
    readonly openIdentifier: string | null;
    readonly pushOwed: boolean;
    readonly saving: boolean;
    openLocalFile: typeof openLocalFile;
    leaveLocalDoc: typeof leaveLocalDoc;
    markEdited(): void;
    setName: typeof setName;
    restore: typeof restoreSession;
    saveAs: typeof saveAs;
    beginLazyBlank: typeof beginLazyBlank;
    beginTransientBlank: typeof beginTransientBlank;
    newTransientDoc: typeof newTransientDoc;
    refreshOpenDoc: typeof refreshOpenDoc;
    checkCloudOnce: typeof checkCloudOnce;
    flushBeforeReload: typeof flushBeforeReload;
    gateFillOnSwitch: typeof _gateFillOnSwitch;
    save: typeof saveNow;
    saveAndPush: typeof saveAndPush;
    resumeOwedPush: typeof resumeOwedPush;
    adoptAsNew: typeof adoptAsNew;
    adoptAsExisting: typeof adoptAsExisting;
    importSealed: typeof importSealed;
    /** 格式版本纪律：解完码、装入之前调（导入 / 崩溃恢复 / 回滚快照等 session 外的打开入口）。true = 拒开，调用方别再往下走。 */
    refuseIfTooNew: typeof refuseIfTooNew;
    adoptAsTransient: typeof adoptAsTransient;
    adoptTransientIntoGallery: typeof adoptTransientIntoGallery;
    rename: typeof renameCurrentSession;
    exit: typeof exitCanvasToGallery;
    newDoc: typeof newDoc;
    open: typeof openItem;
    unload: typeof unloadItem;
    /** 当前作品的 at-rest **密文**字节（原样，不解壳、不要密码）。非加密件 → null。
     *  先 saveNow()：at-rest 字节是「上次保存」的内容，不先落盘就会导出成旧版本。 */
    readEncryptedBytes(): Promise<EncryptedBlob | Blob | null>;
    /** 当前 doc 的完整 .ora 字节（**明文**；2026-08-21「导出与另存」hub 的「存为本地 .ora」用）。
     *  与显式保存同一落盘形（_encodeCurrentOraWithPeek：meta+timelapse+mergedimage）；加密作品也出
     *  明文——内存本就是解密态，入口 sheet 文案已说清。纯导出副本：不落库、不碰 es/_fileHome() 身份。 */
    encodeCurrentOra(): Promise<Blob>;
    listCheckpoints: typeof _listCheckpoints;
    readCheckpointEntry: typeof _readCheckpointEntry;
    capturePreRevert: typeof capturePreRevert;
    dropCheckpoint: typeof _dropCheckpoint;
    /** file 家 revert：内容换成快照、**家不变**（handle/牌照旧）、标脏（revert=相对磁盘的内容变化）。 */
    adoptIntoCurrentFileHome(loaded: LoadedDoc): void;
    awaitCloudPushIdle: () => Promise<void>;
};
export declare function initSession(ctx: AppContext): void;
export declare function setSessionGallery(g: AppContext["gallery"]): void;
export {};
