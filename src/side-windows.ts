// 职责（单一）：浮动辅助窗——参考小窗（<wp-reference-window> 组件的**宿主适配层**）+ 调色板小窗。
// C9（家族组件试点）后参考窗分两半：
//   组件（@internal/reference-window 包，2026-09-29 从 src/frontend/reference-window.ts 抽出）= chrome/手势/渲染/多页模型，宿主 store 零知识；
//   这里 = 全部宿主接线：desk.refPanel(s) 持久化、wp: 事件通道、live 合成（backend 知识）、
//   i18n labels、吸色 → 主 setColor + pin、导入漏斗（decode/转码 = backend/政策模块）。
// referenceWindow 导出 = 组件元素本身；app.ts 晚绑 Object.assign(ctx, {...}) 与 session-state 直接读。
//
// ══ 0830 整改批（spec=ai-docs/20260830-reference-window-rework-spec.md）══
//   导入唯一漏斗 = addReferenceImage（文件/剪贴板/云盘/未来 genai 全走它；1024² 拍平 jpeg 政策）。
// ══ 2026-09-29 持久化立宪（format 3）══
//   参考的持久化契约归 @internal/reference-window：整个 `.weebpaint/references/` 目录（manifest.json + 字节）由库
//   encodeDeck / decodeDeck 进出，本文件只搬字节、不解释清单（desk 不再持有 refPanels）。
//   清单比库新（DeckManifestTooNewError）→ 目录原样带着、保存时原样写回、状态行如实说；不吞、不猜。

import { t } from "./i18n/index.ts";
import { editWriteGate, isEditLocked, flashEditLock } from "./edit-lock.ts";   // 2026-11-08：参考图也是跟着画存的东西，加之前问同一个地方（锁着就不让加）
import { WpReferenceWindow } from "@internal/reference-window";
import type { RefLiveSource, RefPanelRect } from "@internal/reference-window";
import { encodeDeck, decodeDeck, mimeForName, DeckManifestTooNewError, sniffKind } from "@internal/reference-window/deck";
import { noteNewerMinor, noteTooNewPart } from "./format-notice.ts";   // 参考窗 0.5.0 清单拍子：newer-minor / too-new 各告诉用户一次
import { PaletteWindow } from "./palette.ts";
import { els } from "./els.ts";
import { decodeImageFile, imageSourceToBytes } from "./shell/image-io.ts";
import { withBusy } from "./fullscreen-busy.ts";
import { areaResampleBytes } from "./backend/algorithms/resample-bytes.ts";
import { encodeJpegFromBytes } from "./backend/jpeg-codec.ts";
import type { ReferenceFiles } from "./backend/ora.ts";
import { planRefImport, flattenWhiteInPlace, REF_JPEG_QUALITY } from "./reference-transcode.ts";
import { readImageFromClipboard } from "./session.ts";
import { humanSize } from "@internal/gallery";
import { setColor } from "./color-panel.ts";
import { setMenuOpen, setMenuItem } from "./settings-menu.ts";
import { registerFloatingWindow, floatingTopFloor, type FloatingWindowHandle } from "./ui/floating-window.ts";   // 2026-09-02 C2 浮窗深模块
import { togglePopupMenu } from "@internal/workbench-elements";   // 参考窗 ＋ 菜单端口（挂 body；组件在包里，菜单由宿主注入）
import { desk } from "./workbench-state.ts";
import { renderNodesToCanvas } from "./backend/doc-render.ts";
import { shownBackgroundColor } from "./common/painting-background.ts";
import { pickCloudImage } from "./cloud-picker-host.ts";
import { reportError } from "./error-badge.ts";
import type { AppContext } from "./app-context.ts";
const errMsg = (e: unknown): string => String((e as { message?: unknown })?.message || e);

// initSideWindows(ctx) 填入；construct 期 null，仅事件回调（lazy）读取。
let setStatus: AppContext["setStatus"], editMode: AppContext["editMode"], state: AppContext["state"], doc: AppContext["doc"];

// ---- 参考小窗 ----
// 元素在 index.html（slot 文案吃宿主 i18n）；import 上面的组件模块已 define → 此处已升级。
export const referenceWindow = document.getElementById("referencePanel") as WpReferenceWindow;
// 浮窗生命周期端口（2026-09-02 C2）：z 栈 + 点窗置顶 + 视口变时把「出血区地板」推给组件。组件按 C2 目录格律自钳，
//   但地板只准一个出处（floating-window 运行时量顶栏下缘）；open/close 走组件自己的 open 属性，不经 handle。
const _refWin: FloatingWindowHandle = registerFloatingWindow(referenceWindow, {
  id: "reference",
  onViewport: (floor) => { referenceWindow.topFloor = floor; },
});
referenceWindow.topFloor = floatingTopFloor();

// 开/关的**用户路径**（menu/快捷键/窗上 ×）写 desk（per-doc 标脏）；程序性回灌不经这里。
function refSetOpen(open: boolean) {
  referenceWindow.open = open;
  if (open) _refWin.raise();   // v232：开窗即置顶（window band）
  desk.refPanel.enabled = open;
  _syncRefMenuState();
}
// 主菜单「参考小窗」= toggle 项（2026-09-11 user「主菜单里面的参考窗选项只能开不能关」）：开/关态与窗同步（用户路径 / 窗上 × / 载入回灌都经这里）
function _syncRefMenuState() { if (els.menuReference) setMenuItem(els.menuReference, referenceWindow.open); }

// live 镜像合成（S9：走 GL doc-render，respect clip/mode/组）。白纸显示常量（doc 无纸色，
// 同 board docBg）。组件只吃这个 provider；返回 null = GL 不可用 → 组件保留上帧。
let _liveCanvas: HTMLCanvasElement | null = null;
function composeLiveFrame(): RefLiveSource | null {
  const merged = renderNodesToCanvas(doc.layers, doc.width, doc.height, shownBackgroundColor(doc.background));   // 镜像 = 画布上看到的：背景显示着就垫背景色
  if (!merged) return null;
  const W = doc.width, H = doc.height;
  if (!_liveCanvas) _liveCanvas = document.createElement("canvas");
  if (_liveCanvas.width !== W || _liveCanvas.height !== H) { _liveCanvas.width = W; _liveCanvas.height = H; }
  const cx = _liveCanvas.getContext("2d")!;
  cx.clearRect(0, 0, W, H);
  cx.fillStyle = "#ffffff";
  cx.fillRect(0, 0, W, H);
  cx.drawImage(merged, 0, 0);
  return _liveCanvas;
}

// ---- 参考目录进出（format 3；契约归 @internal/reference-window）----
const REF_APP = "weebpaint";                          // 目录 = .weebpaint/references/（库按 app 名算）
const REF_KINDS = ["image", "live", "text", "video"] as const;   // 这个宿主画得出来的种类（0.3.1 起文字卡：设定 / 台词贴进参考窗；0.5.0 起视频卡：照着动画逐帧画）；其余的库原样带着（音频卡本仓不收）
/** 清单比库新时整个目录原样带着（读时装下、存时原样写回），直到用户在新版里打开。null = 正常态。 */
let _carriedRefFiles: ReferenceFiles | null = null;

/** 新建 / 换画时清掉（session-state resetEditorState 调）：上一张画原样带着的参考目录绝不能写进下一张画。
 *  （2026-10-21 F-69 补：此前只有开画时 applyLoadedReferences 复位，新建画布不经过它 → 新画会继承上一张画带着的目录。） */
export function clearCarriedReferences(): void { _carriedRefFiles = null; }
/** 带着目录时任何「往参考里加东西」都拒（2026-10-21 审计第 4 条同类：保存写回的是带着的那份，新加的卡会被静默丢掉）。拒 = 状态行说清 + 不动。 */
function _refuseWhileCarried(): boolean {
  if (!_carriedRefFiles) return false;
  setStatus(t("ref.carriedNoImport"), true);
  return true;
}

/** 保存收集（session-state _buildOraMeta 调）：库编好的目录文件表，原样进 ora。 */
export function collectReferenceFilesForSave(): Map<string, Uint8Array | Blob> {
  if (_carriedRefFiles) return _carriedRefFiles;
  if (!referenceWindow.deck) return new Map();   // 无 CE 环境（boot smoke dom-shim）：组件未升级
  return encodeDeck(referenceWindow.deck.snapshot(), { app: REF_APP });
}

/** 载入恢复（session-state adopt 时调）：ora 交来的参考目录 → 库解清单（含它自己的版本迁移）→ 牌组整副换掉。
 *  库解不了（清单比库新）→ 目录原样带着、状态行如实说。 */
export async function applyLoadedReferences(files: ReferenceFiles): Promise<void> {
  _carriedRefFiles = null;
  const deck = referenceWindow.deck;
  if (!deck) return;
  try {
    const decoded = await decodeDeck({
      app: REF_APP, knownKinds: REF_KINDS,
      getFile: (path) => { const b = files.get(path); return b ? new Blob([b as unknown as BlobPart], { type: mimeForName(path) }) : null; },
    });
    deck.restore(decoded);
    // 0.5.0 清单拍子（家族格式版本纪律）：minor 比本库新 = 能开能存、不认识的键库原样带回 → 告诉用户一次（format-notice 按这张画去重）
    if (decoded.verdict === "newer-minor") noteNewerMinor("references", `${decoded.stamp.major}.${decoded.stamp.minor}.${decoded.stamp.patch}`, "reference-window 0.5.0");
  } catch (e) {
    if (e instanceof DeckManifestTooNewError) {
      _carriedRefFiles = files;
      deck.clear();
      noteTooNewPart("references", String(e.fileVersion), String(e.libVersion));   // 通知条（状态行会被「已打开」顶掉）
      reportError(new Error(`[side-windows] ${e.message}; carrying the references directory untouched`), "warning");
      return;
    }
    throw e;
  }
}

// ---- 调色板小窗（v87）----
export const paletteWindow = new PaletteWindow({
  root: document.getElementById("paletteWindow")!,
  onColorSampled: (hex: string) => setColor(hex),
  getCurrentColor: () => state.color,
});
// 调色板小窗（v87 → v94 撤掉 menu 入口）：UI 已删，code 留 P2（backlog）

export function initSideWindows(ctx: AppContext) {
  setStatus = ctx.setStatus;
  editMode = ctx.editMode;
  state = ctx.state;
  doc = ctx.doc;
  const ref = referenceWindow;

  // live 合成端口：一次性 set（组件在当前页 kind=live 时消费；合成知识在宿主）。
  ref.liveProvider = composeLiveFrame;
  // ＋ 菜单端口（2026-09-02）：菜单挂 body 走 popup-menu 深模块（overflow:hidden 裁不到、z 在 menu band）；组件只描述项。
  ref.menuPort = (o) => togglePopupMenu(o);
  // reference-window 0.6.0：在窗里挪卡 / 删卡 / 加一张画布镜像之前问同一个地方；被拒 → 门闪一下。翻页、跳转、缩放不问（那是看）。
  ref.canEdit = () => !isEditLocked();
  ref.addEventListener("editrefused", () => flashEditLock());

  // ---- 组件事件 → desk 持久化（宿主 store 解耦：组件不认识 desk）----
  // 视口变化住在牌组里，保存时随手带走（不标脏）。
  ref.addEventListener("itemschange", () => {
    // 参考集合变（翻页/删除/加 live 页/挪动）= sidecar 变（S5·ADR-0007：跟 ora 走 ∧ 不进 undo）
    window.dispatchEvent(new CustomEvent("wp:sidecarchange", { detail: { kind: "reference" } }));
    // 带着目录时组件自己加的卡（＋ 菜单「画布镜像」不经本模块的漏斗）存不进去——状态行说清，别让人以为加上了（2026-10-21 审计）。
    if (_carriedRefFiles && (referenceWindow.deck?.size ?? 0) > 0) setStatus(t("ref.carriedNoImport"), true);
  });
  ref.addEventListener("rectchange", (e) => {
    // 值没变就不写：RO 在程序性回灌/开窗后也 fire，回声不许误标脏（旧 _savePos 同款守卫）
    const d = (e as CustomEvent).detail as RefPanelRect;
    const cur = desk.refPanel.position;
    if (cur && cur.left === d.left && cur.top === d.top && cur.width === d.width && cur.height === d.height) return;
    desk.refPanel.position = { ...d };
  });
  ref.addEventListener("openchange", (e) => {
    desk.refPanel.enabled = !!((e as CustomEvent).detail as { open: boolean }).open;
    _syncRefMenuState();
  });

  // ---- ＋ 菜单意图（组件只发意图；文件对话框/剪贴板/picker 都是宿主知识）----
  ref.addEventListener("requestload", () => {
    els.referenceFileInput.value = "";
    els.referenceFileInput.click();
  });
  ref.addEventListener("requestpaste", async () => {
    let blob: Blob | null | undefined;
    try { blob = await readImageFromClipboard(); }
    catch (e) { setStatus(t("mi.referenceLoadFailed", { err: errMsg(e) })); return; }
    if (!blob) { setStatus(t("se.clipboardNoImage"), true); return; }
    try { await addReferenceImage(blob); }
    catch (e) { setStatus(t("mi.referenceLoadFailed", { err: errMsg(e) })); }
  });
  ref.addEventListener("requestcloudload", async () => {
    try {
      const file = await pickCloudImage();
      if (file) await addReferenceImage(file);
    } catch (err) {
      setStatus(t("mi.referenceLoadFailed", { err: errMsg(err) }));
    }
  });

  // ---- 吸色桥：组件读自家像素发事件，宿主接主吸色（setColor + wp:pickerShow pin）----
  ref.addEventListener("colorpickstart", () => setStatus(t("ref.picking")));
  ref.addEventListener("colorpick", (e) => {
    const { hex, screenX, screenY } = (e as CustomEvent).detail as { hex: string | null; screenX: number; screenY: number };
    if (!hex) { window.dispatchEvent(new CustomEvent("wp:pickerHide")); return; }   // 透明 → 没东西吸
    setColor(hex);
    window.dispatchEvent(new CustomEvent("wp:pickerShow", { detail: { sx: screenX, sy: screenY, hex } }));
  });
  ref.addEventListener("colorpickend", () => window.dispatchEvent(new CustomEvent("wp:pickerHide")));

  // ---- 宿主全局通道 → 组件（组件不监听 window；wp: 事件是宿主约定）----
  // doc 像素或图层结构变 → live 脏标（真合成组件内按脏标+节流做）
  // ?.：元素在无 customElements 的环境（boot smoke dom-shim）不升级、方法不存在——这两条在 boot
  // 期就会被派发，不 ?. 会把 dispatchEvent 炸穿（2026-08-10 挂死链的教训）
  window.addEventListener("wp:docpixeldirty", () => ref.markLiveDirty?.());
  window.addEventListener("wp:histchange", () => ref.markLiveDirty?.());
  // desk apply-on-load：程序性属性下灌**不发事件** → 不回写 desk、载入不标脏。
  //   （多参考的 items/vp 由 applyLoadedReferences 灌——那条有 bitmap 异步，走 session-state。）
  window.addEventListener("wp:applyEditorState", () => {
    ref.rect = desk.refPanel.position;
    ref.open = desk.refPanel.enabled;
    if (desk.refPanel.enabled) _refWin.raise();
    _syncRefMenuState();
  });
  window.addEventListener("wp:toggleReference", () => refSetOpen(!ref.open));

  // 吸管工具态桥：editMode.current()（wp:modechange 通知）→ 组件 pick 属性（光标 + 点吸行为）。
  const syncPick = () => ref.toggleAttribute("pick", editMode.current() === "picker");
  window.addEventListener("wp:modechange", syncPick);
  syncPick();

  // i18n：shadow 内菜单/chip 文案走 labels property（slot 够不到）。语言切换 = 整页 reload，boot 一次即可。
  ref.labels = {
    load: t("ref.load"), paste: t("ref.paste"), cloud: t("ref.cloud"), live: t("ref.live"),
    oneToOne: t("ref.oneToOne"),
    del: t("ref.delete"), delConfirm: t("ref.deleteConfirm"), closeWin: t("ref.closeWin"),
    minimize: t("ref.minimize"), restore: t("ref.restore"), ram: t("ref.ram"), ramMissing: t("ref.ramMissing"),   // 参考窗 0.4.x（2026-10-18）
    prev: t("ref.prevRef"), next: t("ref.nextRef"), menu: t("ref.menu"), move: t("ref.move"),
    resize: t("ref.resize"), resizeAria: t("ref.resizeAria"),
    moveEarlier: t("ref.moveEarlier"), moveLater: t("ref.moveLater"), jump: t("ref.jump"),
    kindNames: { image: t("ref.kindImage"), live: t("ref.live"), text: t("ref.kindText"), video: t("ref.kindVideo") },
    linkMissing: t("ref.linkMissing"),
    // 参考窗 0.5.0 视频卡（照着动画逐帧画）：播放 / 暂停、＋ 菜单的循环 / 速度、上一帧 / 下一帧（图标 = 库里的 skip-prev / skip-next，user「逐帧按钮先不用」= 不另画）
    play: t("ref.play"), pause: t("ref.pause"), loop: t("ref.loop"), rate: t("ref.rate"),
    prevFrame: t("ref.prevFrame"), nextFrame: t("ref.nextFrame"),
  };
  // 粘贴归焦点（库 0.3.1，user 2026-09-30「这个看 focus 吧」「ctrl v 文字 图片 或者 txt md 图片…是最高频的核心使用场景」）：
  //   参考窗有焦点（点窗身 / 从菜单打开时自动给）→ Ctrl+V 的文字 / 图片 / txt·md 文件进参考窗；焦点在别处 → selection-ops 照旧贴成图层。
  window.addEventListener("paste", (e) => {
    if (!ref.hasFocus) return;
    const cd = e.clipboardData; if (!cd) return;
    e.preventDefault(); e.stopPropagation();
    const files = [...cd.files];
    if (files.length) { void importReferenceFiles(files); return; }
    const text = cd.getData("text/plain");
    if (text.trim()) { ref.addText(text, { name: "" }); refSetOpen(true); return; }
    setStatus(t("se.clipboardNoImage"), true);
  }, true);
  ref.addEventListener("dragover", (e) => { if (e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files")) { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; } });
  ref.addEventListener("drop", (e) => { const files = [...(e.dataTransfer?.files ?? [])]; if (!files.length) return; e.preventDefault(); e.stopPropagation(); void importReferenceFiles(files); });

  els.menuReference.addEventListener("click", () => {
    setMenuOpen(false);
    refSetOpen(!ref.open);   // toggle（2026-09-11；此前只能开不能关）
    if (ref.open) ref.focus({ preventScroll: true });   // 用户主动开窗 = 顺手给焦点：「开窗 → Ctrl+V」一步到位（粘贴归焦点）
  });
  _syncRefMenuState();
  // 图层面板头 PiP shortcut（user 0830「同意图层加一个 pip」；心理学讨论落地：肌肉记忆落点接住）
  document.getElementById("layersPanelRefBtn")?.addEventListener("click", () => { refSetOpen(!ref.open); if (ref.open) ref.focus({ preventScroll: true }); });
  els.referenceFileInput.addEventListener("change", (e: Event) => {
    const files = [...((e.target as HTMLInputElement).files ?? [])];
    if (files.length) void importReferenceFiles(files);
  });
}

/** 文件进参考窗的分流（file input / 粘贴 / 拖放同一条）：txt·md / text/* → 文字卡；视频 → 库的导入漏斗（0.5.0 视频卡，默认只放内存）；其余走 addReferenceImage 漏斗（图片政策不变）。 */
async function importReferenceFiles(files: File[]): Promise<void> {
  for (const f of files) {
    try {
      if (_refuseWhileCarried()) return;
      if (f.type.startsWith("text/") || /\.(txt|md)$/i.test(f.name)) { referenceWindow.addText(await f.text(), { name: f.name }); refSetOpen(true); }
      else if (sniffKind(f) === "video") await addReferenceVideo(f);
      else await addReferenceImage(f);
    } catch (err) { setStatus(t("mi.referenceLoadFailed", { err: errMsg(err) })); }
  }
}

/** 视频参考（参考窗 0.5.0）：走库的导入漏斗，只收视频；默认存法照库（视频 = 只放内存，不存进画里——user 10-21「音视频应该是当此有效」），
 *  不传 defaultRam 覆盖；＋ 菜单「只放内存」能改。逐帧在卡上（上一帧 / 下一帧）。不转码（浏览器能放就能用）。 */
async function addReferenceVideo(file: File): Promise<void> {
  if (editWriteGate("reference.add")) return;   // 这幅画锁着：不加（门闪一下）。user 11-08「参考图，我觉得也应该收进吧」
  if (_refuseWhileCarried()) return;
  const r = await referenceWindow.importFiles([file], { kinds: ["video"] });
  if (r.added.length || r.filled.length) { refSetOpen(true); setStatus(t("ref.videoAdded", { name: file.name || t("ref.kindVideo") })); return; }   // filled = 补回了「只放内存」的空位
  if (r.skipped.every((s) => s.why === "cancelled")) return;
  const why = r.skipped.map((s) => s.message || s.why).join("; ") || "unsupported";
  setStatus(t("mi.referenceLoadFailed", { err: why }), true);
}

/** 导入唯一漏斗（spec §5；genai era 同入口）：转码政策（1024² / 小图原样豁免 / 拍平白底 jpeg /
 *  压大保原）→ 追加为新页并翻到 → desk manifest 同步 + sidecar 标脏 + 状态行（压缩了就报 X→Y）。
 *  file input / 剪贴板 / 云盘 picker / import-image drop 路径全走这里。 */
export async function addReferenceImage(file: File | Blob): Promise<void> {
  if (editWriteGate("reference.add")) return;   // 这幅画锁着：不加（门闪一下）。user 11-08「参考图，我觉得也应该收进吧」
  if (_refuseWhileCarried()) return;
  // busy 普查（v0.10.3）：decode + 缩小 + jpeg 编码是秒级重活，且全程无交互段——整包 busy。
  const r = await withBusy(
    t("mi.importingBusy", { name: (file as File).name || t("mi.defaultImportName") }),
    async () => {
      const decoded = await decodeImageFile(file);          // C：鲁棒解码（修 Windows createImageBitmap 失效）
      const sw = decoded.width || (decoded as HTMLImageElement).naturalWidth;
      const sh = decoded.height || (decoded as HTMLImageElement).naturalHeight;
      const plan = planRefImport(sw, sh, file.size, file.type || "");
      if (!plan) return { bitmap: decoded, blob: file, note: "" };          // 政策 1：面积+字节双达标豁免（非 GIF）
      const px = imageSourceToBytes(decoded);
      const needResample = plan.fw !== sw || plan.fh !== sh;
      const small = needResample ? areaResampleBytes(px.data, sw, sh, plan.fw, plan.fh) : px.data;
      flattenWhiteInPlace(small);                                           // 政策 2：拍平白底
      const jpeg = encodeJpegFromBytes(small, plan.fw, plan.fh, REF_JPEG_QUALITY);
      if (plan.allowKeepIfBigger && jpeg.length >= file.size) return { bitmap: decoded, blob: file, note: "" };   // 政策 3：压大保原（GIF 无此路）
      const blob = new Blob([jpeg as unknown as BlobPart], { type: "image/jpeg" });
      const bitmap = await createImageBitmap(blob);         // 显示位图 = 存的字节（所见即所存）
      (decoded as ImageBitmap).close?.();
      // 变大（只可能是 GIF 强转）不写「已压缩」——不谎报
      const note = jpeg.length < file.size ? t("mi.referenceCompressed", { from: humanSize(file.size), to: humanSize(jpeg.length) }) : "";
      return { bitmap, blob, note };
    },
  );
  refSetOpen(true);
  referenceWindow.addImage?.(r.bitmap as ImageBitmap, r.blob, { name: (file as File).name || "" });   // #74：文件名进卡（跳转列表用）
  // v0.8.5（S5·ADR-0007）：参考图 = sidecar（跟 ora 走 ∧ 不进 undo）——走正名的 wp:sidecarchange 通道。
  window.dispatchEvent(new CustomEvent("wp:sidecarchange", { detail: { kind: "reference" } }));
  setStatus(t("mi.referenceLoaded", { name: (file as File).name || "", scaled: r.note }));
}
