// app.js —— Composition Root（组合根）。**只装配，不实现业务**。
//
// 职责：构造核心单例（doc / board / input / editMode / history / wp2 / rack / currentBrush）→
//   组一个显式 ctx → 调各深模块的 initX(ctx) 接线 → 挂 boot 加载 / auth / PWA 外壳。
//   god-file 已肢解：UI 与业务分散到单一职责模块（session-state / editor-state / gallery-shell /
//   topbar-menu / cloud-freshness / import-image / export-import-menu / side-windows / selection-ops /
//   transient-panels / save-status / smooth-dev-panel / platform-guards / dev-console /
//   anchored-popup / fullscreen-busy …）。每个模块 export 函数 + initX(ctx) 绑 app 单例。
//
// 状态归属（SSoT）：
//   PaintDoc        ← 画布像素（layers）              Board ← 视口 + 渲染
//   EditMode        ← 工具 / transient 相位            editor-state ← 反应式 RAM dial（color/size/压感）
//   session-state   ← 活动文档生命周期（存/换/退）     Store(app-store) ← 本地+云同步机制
//   currentBrush    ← 不可变 ResolvedBrush（从 dial+预设纯派生，引擎唯一吃）

import "./gallery-pkg-init.ts";   // 2026-09-10 收货：@internal/gallery 的 device-kv / 文案注入，必须最先
import "./workbench-init.ts";     // 2026-10-21 收货：@internal/workbench-elements 的地板注入（顶栏下缘 / 浮窗顶地板），任何 popup 开之前
import { WEEBPAINT_VERSION } from "./version.ts";
import { initI18n, t, reconcileLangFromPrefs, tLatin } from "./i18n/index.ts";   // 本地化：<html lang> + 静态 HTML data-i18n 填充
import { Board } from "./board.ts";
import { InputController } from "./input.ts";
import { makeCurrentBrush } from "./resolved-brush.ts";   // 当前笔派生 computed + 引擎桥（手感数学在 resolveBrush，同文件）
import { registerPanel, openExclusive, closeExclusive, getCurrentExclusive } from "./panel-state.ts";
import { WeebPaintBackend } from "./backend/weebpaint-backend.ts";
import { type PaintingView, setDeviceMemoryGB } from "./backend/workpiece/painting-view.ts";
import { installPngDecodeFallback } from "./shell/image-io.ts";
import { setOraLogReporter } from "./backend/ora.ts";
import { EditMode } from "./edit-mode.ts";
import { referenceWindow, paletteWindow, initSideWindows } from "./side-windows.ts";   // 参考/调色板浮窗（construct+wiring）
import { initDevConsole } from "./dev-console.ts";   // window.WeebPaint 调试接口
import { mountGallery } from "./gallery/gallery.ts";          // candidate 1 · 图库深模块
import { BrushRackController } from "./brush-rack-controller.ts";
import { PwaShell } from "./pwa-shell.ts";
import { openInputSheet, openInputSheetEx, openConfirmSheet, openChoiceSheet, lockSyncGate } from "./sheets.ts";   // settleSyncGate→cloud-freshness
import { setPasswordPrompt, setPassword, getPassword, lock as lockPasswords } from "./crypto-state.ts";   // 加密：密码弹窗注入（ADR-0012）
import { passwordKeeper } from "./encryption.ts";
import { hasVerifier, checkVerifier } from "./password-verifier.ts";
import { wireRememberPassword, restoreRemembered, rememberChoice, setRememberChoice, rememberAvailable, rememberSharedBucket } from "./remember-password.ts";   // 2026-10-17 在这台设备上记住密码（≤ 30 天）
import { rememberDayText } from "./remember-day.ts";
import { currentPolicy } from "./deployment-policy.ts";   // 家族规则书 §2：记住口令 / 共桶披露按部署方式
import { sayHintOnce, sayStorageBlockedOnce } from "./site-hint.ts";   // itch / 备用版开局一行「去官网」；浏览器不给存那句
import { migrateLegacyAppDbWhenIdle } from "./legacy-app-db.ts";   // 2026-11-03 老库搬家（空闲片里跑一次）
import { sessionFileName, stripSessionExt } from "./config.ts";
import { planReturn, neverUploadedIds, isOpenDocAutosaveOnly, stillLocalIds } from "./cloud-return.ts";
import { appEncryption } from "./encryption.ts";
import { snapshotFolderOnce, walkLibrary } from "@internal/gallery";   // 边界：裸 session 名 → 库全名（薄库身份=X.ora）
import { ensureUnlocked } from "./enc-thumbs.ts";   // 交互解锁（busy 外）——图库 host.unlock 用
import { els } from "./els.ts";
import type { AppContext } from "./app-context.ts";
import { makeDialControls } from "./dial-controls.ts";   // dial 写入（setSize/setOpacity）+ 当前 dial + 键盘 [ ] 调粗
import { initTheme, reconcileThemeFromPrefs } from "./theme.ts";
import { initLayersPanel, renderLayersPanel, LAYER_MODE_LABEL } from "./layers-panel.ts";
import { initDocOps } from "./doc-ops.ts";
import { initCloudAuthUI, updateCloudAuthUI } from "./gallery/cloud-auth-ui.ts";
import { initGalleryManageUI, resumePendingOneDriveConnect } from "./gallery/gallery-manage-ui.ts";
import { initSettingsMenu, renderSettingsFromPrefs, autoOffSingleFingerDrawOnPen } from "./settings-menu.ts";   // setMenuOpen→各菜单模块
import { initReadmePanel } from "./readme-panel.ts";       // 2026-09-02 内置说明书（菜单「帮助」+ #help/<id> 深链）
import { initPressureToast } from "./pressure-toast.ts";   // 2026-09-02 压感自诊 toast（input.ts 探针 → wp:pressure-doubt）
import { initFiltersAdjust } from "./filters-adjust.ts";
import { initToolbar, RACK_PANEL_BY_TOOL, pickOnce, pickHoldBegin, pickHoldEnd, isPicking } from "./toolbar.ts";
import { closePopupMenu } from "@internal/workbench-elements";
import { configureRackFormatNotice } from "./rack-format-guard.ts";   // 格式版本纪律：笔架条目拍子的用户提示
import { showNotice, closeNotice } from "@internal/workbench-elements";   // 2026-09-02 C7 通知栈   // 2026-09-02 C1：下笔一把关所有 popup（组槽/变体/stepper/主菜单/⋯）
import { setColor, initColorPanel } from "./color-panel.ts";
import { getExporter } from "./exporters.ts";   // 只给 __wpProbe.exportImageBytes 用
import { initNotReadPage } from "./not-read-page.ts";   // ORA 4 工单第 7 刀：☰ 里「不认识或者读不了的数据…」
import { initBackgroundEdit } from "./background-edit.ts";   // ORA 4 工单第 6 刀：图层面板最下面「背景」那一行的眼睛和色块
import { session, initSession, setSessionGallery } from "./session-state.ts";   // candidate 3 · 活动文档生命周期 SSoT
import { setDocCompositor, setDocCompositorBytes } from "./backend/doc-render.ts";
import { useDials, desk, snapshotShapePersp, restoreShapePersp, remapShapePersp } from "./workbench-state.ts";   // candidate 3 · 编辑器 RAM 反应式 SSoT（dial/color/压感）
import { showFullscreenBusy, hideFullscreenBusy, withBusy } from "./fullscreen-busy.ts";
import { initSmoothDevPanel } from "./smooth-dev-panel.ts";
import { selectionToNewLayer, initSelectionOps } from "./selection-ops.ts";
import { initFillMode } from "./fill-mode.ts";
import { initPerspEdit } from "./persp-edit.ts";
import { initShapeToolbar } from "./shape-toolbar.ts";   // 形状条（ADR-0005；2026-09-18 回滚复活：独立顶栏动词位 + 工厂上下文条；ADR-0013 几何 extension 已删）
import { updateSaveStatus } from "./save-status.ts";
import { initErrorBadge, reportError } from "./error-badge.ts";
import { editWriteGate, refreshEditLock, isEditLocked, unlockLocalFile, canLockNow, lockLocalFile, onEditLockChange } from "./edit-lock.ts";
import { setMenuOpen } from "./settings-menu.ts";
import { initEditLockDoor } from "./edit-lock-door.ts";
import { initDiagLog, note as diagNote, toText as diagText } from "./diag-log.ts";   // 黑匣子（2026-08-31）
import { initDiagLogSheet } from "./diag-log-sheet.ts";           // dev 页「诊断日志」窗口
import { createCloudGateHost } from "./cloud-gate-host.ts";
import { allows } from "./ui/interaction-lock.ts";
import { cloudOnline, isUserOffline } from "./user-offline.ts";
import { holdUntilSettled } from "./common/settle-hold.ts";         // 2026-09-05：更新通知/reload 等 auth boot 落地
import { initTransientPanels, _suppressTransientPanels, _restoreTransientPanels, _bringPanelTop, _commitTransform, _cancelTransform } from "./transient-panels.ts";
import { initImportImage, importImageAsLayer } from "./import-image.ts";   // importImageAsNewDoc/setAddImportAsNewDoc 仅 gallery-shell/export-menu 用
import { initExportImportMenu, exportBaseName } from "./export-import-menu.ts";
import { initGalleryShell, setGalleryOpen, checkQuotaAndWarn, uniqueNameFor } from "./gallery/gallery-shell.ts";
import { initCloudPickerHost } from "./cloud-picker-host.ts";   // 云盘图片 picker 宿主层（spec 20260820）
import { initTopbarMenu, beginSignInNav } from "./topbar-menu.ts";
import { initBlenderSync, reconcileBlenderUrlFromPrefs } from "./blender-sync.ts";   // 推/拉贴图到 Blender（BlenderTextureProtocol，插件式隔离子功能）
import { initPlatformGuards } from "./platform-guards.ts";
import { initTimelapse } from "./timelapse-session.ts";
import { initTimelapseUi } from "./timelapse-ui.ts";
import { mountLeftDial } from "./ui/left-dial.ts";   // candidate 1 Step 2 · 左栏 dial（size/opacity/笔指示/popup）
import { watch } from "../vendor/vue/vue.esm-browser.prod.js";   // 加密常驻指示 watch（currentBrush computed + 引擎桥已下沉 resolved-brush.ts）
import { initRackBoot, bootRestoreSession } from "./boot.ts";   // 启动编排：笔架异步 boot + 三态恢复（P1.5）
import { initCrashBanner } from "./crash-banner.ts";            // T-crash 恢复横幅（P2）
// Selection 切到 selection-ops.ts；smooth-config（SMOOTH/saveSmooth/resetSmooth）切到 smooth-dev-panel.ts
// v132 (user：「所有 color adjustment 做成第一方默认安装的插件」)
//   filters.js 只剩 Filter 契约 + registry + helper；
//   每个调色器在 src/plugins/ 自成一文件，import 时自注册
import "./plugins/index.ts";    // 触发 HSB / ColorBalance / Curves / SharpenBlur 自注册
// candidate 2：导出格式 = 注册表插件（含第一方 ora/psd/png/jpg 自注册）
import { cloudReachable, isAuthConfigured, initAuth, isSignedIn, retrySilentSignIn, getActiveAccount, brushRackCollection, requireStore, galleryBackend, storeAbsent, storeAbsentReason } from "./app-store.ts";   // cut-over：cloud/auth/graph 全走 lib
import { galleryOnline } from "./gallery-capability.ts";   // 库在线 SSoT（0828 folder 无云 bug 修）
import { galleryRegistry, activeGalleryId } from "@internal/gallery";     // P3 名册器官（播种接线在 boot 收尾段）；activeGalleryId = 口令真表单的账号字段
import { setAttachmentGate, galleryAttachment } from "./gallery-attachment-host.ts";   // P3 挂载器官（收口开画 gate + 笔架重挂接线在 rack 构造后）
import { bootAttachFromRegistry, canPickFolderGallery } from "./gallery-connect.ts";      // P3 boot 静默重挂（prefsReady 链头）；能不能挂文件夹图库（开局一行选句）
import { docHome } from "./doc-home.ts";
import { initPreferences, refreshPreferences, flushPreferences } from "./app-prefs.ts";   // boot 门 + 前台/online 拉云对齐 user-preference（lang/手势）+ 导航前屏障
import { hydrateSmoothFromPrefs } from "./smooth-config.ts";   // boot 门后合并 synced 平滑调参进 SMOOTH
import { initAppState, appState, flushAppState } from "./app-state.ts";  // boot 门 + 前台/online 拉云对齐 app-state（current-dir/file/blenderUrl）+ 导航前屏障
import { initTileJobs } from "./tile-jobs.ts";
import { docVersion } from "./signals.ts";   // board 订阅图层面板失效信号（v0.5.12，见下方 watch）   // v0.4.3：tile 池压缩后台化（deflate codec + 空闲切片 + 切后台 compactAll）

// 前台（focus/visible）/ online 时把 4 个 settings/state collection 拉云对齐（per-key LWW；离线/local-only 内部 no-op）。
const pullSettingsAndState = (): void => { void refreshPreferences(); void appState.pullFromPersistent(); };




// cut-over 完成（2026-08-27 ambient 退役：store 引用一律 requireStore()/galleryBackend() 调用时取）。

// ============ 设置/状态就绪 promise（v409：**不再是 TLA 门**）============
// 设置/状态 SSoT = 4 个 IDB collection。IDB 是 async，而组合根是同步的 → 两种办法：
//   v406-v408：TLA 门（`await Promise.all(...)` 挂起整个模块）—— 存在的**唯一**理由是 lang 在 eval 期
//     就被 t() 读、`_lang` 一读即锁死。代价：整个 boot 等 IDB；且 theme 的首帧闪白它**根本修不了**
//     （FOUC 发生在 bundle 求值之前）。
//   v409：lang/theme 改走 **localStorage boot 快照**（src/boot-snapshot.ts）→ eval 期/pre-paint 同步可读
//     → 门没必要了，拆掉。app-store 已在 imports 期 eval → 4 个 collection 建好并 wire；此处只**发起** init。
// 其余 6 个消费方（currentFile/currentDirectory/4 个开关/stylus/blenderUrl）没有快照，hydrate 前只能读到
//   DEFAULTS → 它们**各自 await prefsReady**，统一在下面的「fixup 相」灌真值。别在 fixup 之外读这些 pref。
// P3 boot 链：先按 registry 重挂当前库（legacy 领养预建实例 / folder 换店；失败回落无库模式），
//   再跑 init 门（换店路径里 swap 已重跑过，memo 直接返回）。fixup 相 / bootRestoreSession 都排在链后 →
//   开画/灌设置时店已定、active-gallery id 已就位（回执条/锁名读对库）。
const prefsReady: Promise<unknown> = bootAttachFromRegistry()
  .catch((e) => reportError(new Error("[boot] gallery attach failed (soft, legacy path): " + String(e)), "log"))
  .then(() => Promise.all([initPreferences(), initAppState()]));

// ---- 启动 ----
// 加密（ADR-0012）：密码弹窗接线 —— crypto-state 无 DOM，composition root 把 in-app
// 输入 sheet 注入进去（守「无系统对话框」红线）。必须在任何 decode 之前（boot load 可能是加密作品）。
setPasswordPrompt(async ({ title, message, offerRemember, purpose, forDrawing, onAlsoGallery }) => {
  // 2026-10-21 真表单（user「口令面板改成真表单让 Edge 密码管理器记住 做，全家做」）：账号字段 = 当前图库 id（密码管理器按它记 / 填），设 / 换口令走 new-password
  const r = await openInputSheetEx(title || t("mi.enterPassword"), "", { placeholder: t(forDrawing ? "enc.drawingPassword" : "mi.galleryPassword"), password: purpose === "new" ? "new" : "current", account: forDrawing ? `${activeGalleryId()}/${forDrawing}` : activeGalleryId(), message: message || "",
    checkbox: offerRemember && rememberAvailable() ? { label: t(rememberSharedBucket() ? "enc.rememberDeviceSharedBucket" : "enc.rememberDevice"), checked: rememberChoice() }
      : onAlsoGallery ? { label: t("enc.alsoGallery"), checked: false } : undefined });   // 2026-10-17：验得了的统一密码面板给勾，默认不勾；2026-11-03 备用版勾旁多一句共桶披露
  setRememberChoice(offerRemember && rememberAvailable() ? !!r?.checked : false);   // 不给勾的面板一律清掉勾态（流程里只有最后一个面板给勾）
  if (r) onAlsoGallery?.(!!r.checked);
  return r ? r.value : null;
});
// 「在这台设备上记住密码」（src/remember-password.ts；user 2026-10-17，≤ 30 天）。keeper 只在这里递进去。
wireRememberPassword({
  enabled: currentPolicy().rememberPassword,                    // 官网 ✓ / 备用版 ✓ / itch ✗（家族规则书 §2；2026-11-03 起备用版改成开，user 11-03 知情同意）
  sharedBucket: currentPolicy().rememberPasswordSharedBucket,   // 备用版：勾旁说「这台电脑上双击打开的别的网页也拿得到这把钥匙」
  keeper: passwordKeeper, hasVerifier, checkVerifier, setPassword: (pw) => setPassword(pw),
  onError: (e) => reportError(e instanceof Error ? e : new Error(String(e)), "warning"),
  onRemembered: (until) => setStatus(t("enc.rememberedToast", { date: rememberDayText(until) })),
});
// CSP（index.html 的 meta，2026-10-17）拦下的东西进 funnel（log 级）：真机上某个功能突然不灵时，先看这里是不是策略挡了它。
document.addEventListener("securitypolicyviolation", (e) => reportError(new Error(`[csp] blocked ${e.effectiveDirective} ${String(e.blockedURI).slice(0, 120)} (${e.sourceFile ? e.sourceFile.split("/").pop() : "?"}:${e.lineNumber})`), "log"));

// C7 backend 纯化的三个壳注入（backend 零 DOM/navigator；同 setTilePoolLeakReporter 模式）。
// 必须在任何 decode 之前（boot load 可能撞 iCCP PNG 回退路）。
installPngDecodeFallback();                              // png-codec canvas 回退（安全网移壳，行为同旧）
setOraLogReporter((m) => reportError(m, "log"));         // ora 良性告警 → error-badge funnel
setDeviceMemoryGB((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4);   // 层数预算

// 触屏检测（iPad / iPhone / surface touchscreen）→ hand 工具隐藏（双指 pan 已足）
if (navigator.maxTouchPoints > 0) {
  document.body.dataset.inputTouchscreen = "1";
}
initI18n();   // 本地化 boot：设 <html lang> + 填静态 HTML data-i18n（早于任何 JS 设标签/首帧）
// ============ v2 纪元核心装配（C7 后棒：app.ts 消费 WeebPaintBackend）============
// 组合根不再自装配 history/wp2/view/layers——WeebPaintBackend 是唯一装配根（headless/MCP 同一套件，
// undo 配额也归它）。壳编排（error banner/面板刷新/wp:histchange/状态栏）经 inject.hooks 注入；
// 换文档仍走 wp2.load（进程内协作面；tab 管理器「弃旧建新」= embedding 纪元的事）。
// boot 落地画布 = 1024²（user 2026-08-28 拍板对齐 0819「2048 默认护栏没意义」——canvas-first 后这张
//   就是首开真画布/lazyblank 安家源，新建对话框默认同为 1024²）。此前 2048 是 canvas-first 前的占位化石。
const backend = WeebPaintBackend.blank({ width: 1024, height: 1024 }, {
  appVersion: WEEBPAINT_VERSION,
  // per-tenant 合成注入（C7）：本 backend 的 merged 合成面走 board GL（thunk——board 在下方 const，
  // 调用恒在 boot 后）。doc-render 全局接缝仍在（psd/session 等壳模块单租户消费，见下方 setDocCompositor*）。
  compositorBytes: (nodes, w, h, bg) => board.compositeNodesToBytes(nodes, w, h, bg ?? null),
  // T4d：desk persp 配置的读写口（doc 变换 remap 记账用；VP 编辑经 PerspComponent 收口，v0.8.29）
  persp: { snapshot: snapshotShapePersp, restore: restoreShapePersp, remap: remapShapePersp },
  hooks: {
    // 不可恢复（swap 中途失败 / 回滚自身失败）：栈已弃 → 从当前文档态重建画面 + error banner。
    onUnrecoverable: (e) => {
      reportError(new Error("[undo] unrecoverable undo exception; history reset (view rebuilt from current doc state): " + String(e)), "error");
      renderLayersPanel(); board.invalidateAll(); board.requestRender();
    },
    // 栈形状变化 → wp:histchange（session-state 编辑门 / topbar undo 按钮态 都吃这个事件，契约不变）。
    //   同时刷图层面板（总账 #81，2026-10-13）：每一步入栈都可能改层的内容边界（hasPx → ⋯ 菜单「按颜色拆分 / 清空」可点与否），
    //   以前只在 undo / redo（onApplied）刷——导入图片浮着时渲染的面板把那层记成空，应用变换落层后菜单一直灰到面板重开。
    onHistChange: (canUndo, canRedo) => { window.dispatchEvent(new CustomEvent("wp:histchange", { detail: { canUndo, canRedo } })); renderLayersPanel(); },
    // undo/redo 应用后统一刷新（旧 handler 里散落的 _afterDocChange 收拢到这一处；
    // 状态栏文案走 step.hint（o.statuses），不再经 onApplied）。
    onApplied: () => { renderLayersPanel(); board.invalidateAll(); board.requestRender(); },
    status: (m) => setStatus(m),
    // 写门（2026-11-08，家族「源文件原则上只读」）：开着的画锁着 → 不开写令牌、撤销重做不动（图层面板 / 滤镜 / 变换这些不经交互锁的按钮在这里被拒）。
    writeGate: (label) => editWriteGate(label),
  },
});
const history = backend.history;
const wp2 = backend.wp2;
const doc: PaintingView = backend.view;
const board = new Board(els.board as HTMLCanvasElement, doc);
els.canvasSizeLabel.textContent = `${doc.width}×${doc.height}`;
els.versionLabel.textContent = t("menu.version", { v: WEEBPAINT_VERSION || "?" });   // 挪到「强制更新」旁的菜单信息行
// gallery 也显版本号（footer 水印 + 菜单信息行）——配合「强制更新」让用户知道自己在哪个版本。
if (els.galleryFootVersion) els.galleryFootVersion.textContent = WEEBPAINT_VERSION || "?";
if (els.galleryMenuVersion) els.galleryMenuVersion.textContent = t("menu.version", { v: WEEBPAINT_VERSION || "?" });

// 编辑器「当前设成什么样」的反应式 RAM SSoT（主色 / 每工具 dial / 压感开关 / 棋盘等）= editor-state.ts。
// 当前笔（currentBrush computed）从这束 dial + 笔架预设纯派生（见下，组合接线留 app）。
const { state, dialReactive } = useDials();

// 左栏 dial = <LeftDial> Vue 组件（src/ui/left-dial.ts）：size/opacity 竖滑块 + 取样钮 + size popup（笔架钮 / 尺钮 2026-09-10 撤）。
// 全绑定反应式 dial SSoT（getter 读 state.toolStates/dialReactive → 组件 computed 自动追踪）。
// 取代旧的 updateSidebarBrushIndicator / _sidebarBrushBtn 手势 / showSizePopup / 两个 slider 监听 / applyToolState 的 slider-DOM-push。
// 笔架深模块（src/brush-rack-controller.ts）。持久化/云同步走 brushRackCollection（红线在库内）。
// editMode 走 thunk（构造早于 editMode）；DOM/panels 晚绑 init()。
// 格式版本纪律：笔架里第一次见到更新版本写的笔（major 更新 = 藏起来不碰；minor 更新 = 照用、未知字段带着）各说一次。
configureRackFormatNotice((kind) => showNotice({
  id: `rack-format-${kind}`, level: "info", text: t(kind === "too-new" ? "br.formatTooNew" : "br.formatNewerMinor"),
  dismissLabel: t("upd.dismiss"), autoHideMs: 10_000,
}));
const rack = new BrushRackController({
  collection: brushRackCollection,
  state, dialReactive,
  editMode: () => editMode,
  setStatus, confirm: openConfirmSheet,
  openExclusive, closeExclusive, registerPanel,
  isSignedIn, isOnline: cloudOnline,
});
// P3 热插拔接线：换库 → 笔架重挂新 collection（brushRackCollection 是 live binding，事件时刻已指新库）；
//   收口开画 gate = doc 的家是 gallery 就拒卸（挂载器官未接线时默认保守拒卸）。
setAttachmentGate(() => docHome()?.kind === "gallery");
window.addEventListener("wp:gallery-changed", () => {
  if (isSignedIn()) void offerPushLocalOnly();   // 挂上库（boot 领养 / 连接 / 切库）：只在本机的画问一次（登录在前、店在后的那种顺序靠这刀）
  rack.rebind(brushRackCollection).catch((e) => reportError(new Error("[brush-rack] rebind after gallery swap failed: " + String(e)), "error"));
});

// dial 写入（setSize/setOpacity 写 dial SSoT + LS）+ 当前 dial + 键盘 [ ] 调粗 = dial-controls.ts。
// editMode thunk：setSize 要早于 leftDial 可用，editMode const 晚声明。bindKeyboard 待 board/leftDial 后调。
const { setSize, setOpacity, bindKeyboard: bindSizeKeyboard } = makeDialControls({ state, rack, getEditMode: () => editMode });

const _leftDial = () => state.toolStates[rack.getRackToolKey(dialReactive.tool)] || state.toolStates.brush;
const leftDial = mountLeftDial(els.leftDialMount, {
  getSize: () => _leftDial().size,
  getOpacity: () => _leftDial().opacity ?? 1.0,
  // v0.6.14 缺笔自愈：resolveActiveBrushPure 与 currentBrush 同一套兜底（缺笔退默认笔），显示与手感一致
  getSizeMax: () => rack.resolveActiveBrushPure(_leftDial(), dialReactive.tool)?.size?.max || 200,
  getCanDraw: () => dialReactive.canDraw,
  getZoom: () => board?.viewport?.scale ?? 1,
  onSize: (px) => setSize(px),
  onOpacity: (frac) => setOpacity(frac),
  // 2026-09-06 一次性取样钮（ADR-0012 §6）：context 派生图标——现在只有吸色；克隆子工具落地后 = 定源点（user「仿制图章的时候就是需要变语义吧」）
  onPick: () => pickOnce(),
  onPickHoldStart: () => pickHoldBegin(),
  onPickHoldEnd: () => pickHoldEnd(),
  getPicking: () => isPicking(dialReactive.tool),
  getPickIcon: () => "eyedropper",
  getPickTitle: () => tLatin("tool.picker"),
});
// 【sunset 2026-08-28】v0.6.15/v0.6.32 的「禁用笔压」全局 toggle（独立按钮 + per-doc desk.pressureDisabled
//   + input.ts 恒压 0.5 thunk）整条撤除——user 0823 问「笔刷压感toggle还是是否有压感做成不同的笔刷？」
//   0828 拍板【分两支笔，笔压toggle sunset】（总账 §3 #12）。「不要压感」= 笔架里选「固定xx」那支
//   （builtin-brushes.json 的 -fixed 变体，三个压感 coeff 归零）。新变体到达路径 = ☰「还原内置笔刷…」。
// 键盘 [ ] 调粗接线（需 board/leftDial，已建好）。
// disposer 收进 __wpBootTeardown（v417）：真 app 永不调（监听活到页面结束）；**测试**要靠它拆。
//   app.ts 是纯 top-level 副作用模块、ESM 缓存下只能 import 一次，boot smoke（test/app-boot.test.mjs）
//   跑完若不拆掉这条 window 监听，后面的 dial-controls 测试派发 wp:adjsize 就会被处理两次（12→14 而非 13）
//   —— 这正是那个测试一直没被注册的原因（见 test/run.mjs 的说明）。
//   ⚠ 这只是**止血**：全 app 还有 20 个模块 57 处 addEventListener 没有 disposer，boot 并非真正可拆卸。
//   完整方案（子进程跑 boot smoke vs 全面 disposer 化）见 ai-docs/reports/20260718-boot-disposability-and-test-infra.html。
const _disposeSizeKeyboard = bindSizeKeyboard({ board, leftDial });
const _tileJobs = initTileJobs();
// S9：doc→合成像素的唯一生产面接 GL board（导出/缩略图/mergedimage/PSD/参考窗镜像共用）。
setDocCompositor((nodes, w, h, bg) => board.compositeNodesToCanvas(nodes, w, h, bg ?? null));   // interval + input 监听有 disposer（app-boot 测试要拆，否则 node 挂死）
setDocCompositorBytes((nodes, w, h, bg) => board.compositeNodesToBytes(nodes, w, h, bg ?? null));   // v0.6.39 字节面（merge-down 等字节 op）
(globalThis as { __wpBootTeardown?: Array<() => void> }).__wpBootTeardown = [_disposeSizeKeyboard, _tileJobs.dispose];

// 当前笔（ResolvedBrush）派生 + 引擎桥 = resolved-brush.ts makeCurrentBrush，input 前构造（见下）。手感数学全在 resolveBrush。


// undo 编排器/结构门面已随 backend 装配（history.attach、LayersFace status 钩子都在 backend ctor 内）。
// ctx.layers：layers-panel/import/explode/blender-sync 的图层结构入口。
const layers = backend.layersFace;
// 「裸写不可能」由令牌墙（_componentWrite throw）结构性给出（write-gate 已拆）。
const _afterDocChange = () => { renderLayersPanel(); board.invalidateAll(); board.requestRender(); };
// EditMode：独占编辑状态机，当前编辑模式（工具/transient）的 SSoT（取代旧 state.tool）。见 edit-mode.js / CONTEXT.md。
const editMode = new EditMode({ initialTool: "brush" });
// 当前笔派生（dial+预设+color+压感 → ResolvedBrush，resolved-brush.ts）。input 前建（getResolvedBrush 读它）。
const { currentBrush } = makeCurrentBrush({ state, dialReactive, rack });
const input = new InputController(board, doc, {
  getTool: () => editMode.current(),
  getResolvedBrush: () => currentBrush.value,
  // v132 filter brush: state.filterBrush = { Filter, params, variantLabel } 或 null
  getFilterBrushState: () => state.filterBrush || null,
  getLongPressPickEnabled: () => state.longPressPick,
  getSingleFingerDraw: () => state.singleFingerDraw,
  onPenFirstSeen: autoOffSingleFingerDrawOnPen,   // 总账 #85：第一次见到数位笔 → 单指绘画自动关一次（user 碰过开关则不动）
  getPickMode: () => state.pickMode,
  isContentReplacing: () => session.loadingDoc,   // N10：adopt 换内容中 → 起笔降级（session._loadingDoc）
  onColorSampled: (hex) => setColor(hex),
  status: setStatus,
  history,
  wp2,
  layerTiles: wp2.layerTiles,
  editMode,
});

// transient 面板抑制·复原 + panel z-order bringTop + transform commit/cancel 护栏 = transient-panels.ts。

// v111: iPad PWA 双击误触 window 拖动 → finger state 抽风修
// user：「有时双击时还是会错误拖动 ipad window 然后 finger state 抽风，按钮都按不了」
// iPad 系统手势抢断 canvas pointer 后偶尔不发 pointercancel 到 canvas，map 里残留 ghost。
// pointer 自愈 + iPad/触屏系统手势拦截 = platform-guards.ts initPlatformGuards。

// brush/形状笔 live 预览：GPU stamp overlay（活动引擎 collectStamps→GPU 栅格；选区/lockAlpha 在 shader 内裁）。
board.setStampProvider(() => input.collectActiveStamps());
// 形状笔视口相对几何（矩形/圆拟合沿屏幕轴；斜的 = 转视口画）——rot 注入，引擎不认识 Board。
input.shapeBrush.setViewportRotProvider(() => board.viewport.rot);
// strokeActiveHint：任一笔画进行中 → board 走 livePreview（直接合成，不用静态缓存）。
//   含 brush/像素笔/liquify/filterBrush（各自的显示宿见下两条接缝 + StrokeSession 的 shadow 注入）。
board.setStrokeActiveHint(() => input.isStrokeActive());
// GL live-sync：原地改真层的笔（draw/erase pixelMode）描边中把活动层每帧重传 GPU 才显预览。
//   buffered 笔走 GPU stamp overlay；液化/filterBrush/形状笔 pixelMode 走 stroke 替身
//   （StrokeSession→board.setStrokeShadows，C6）——此处都返 null。仅 GL 模式生效（board 内部门控）。
board.setLiveSyncProvider(() => input.liveMutatedLeaf());
// 自由变换 commit 烤定走 GPU warp（board.glWarpBakeFn）；lasso 仍 GL-blind，经 provider 拿。
input.lasso.setWarpBakeProvider(() => board.glWarpBakeFn());
board.setLassoProvider((() => ({
  selection:      doc.selection,
  // fill 模式蚂蚁线 toggle（ADR-0004 修订 v0.6.19）：非 fill 恒显；fill 按 desk（默认开）
  // v0.7.40 蚂蚁线 per-tool 路由（user：selection 也可关、双默认开）；非选区工具恒显
  showAnts:       editMode.current() === "fill" ? desk.fillTool.showAnts
                : editMode.current() === "lasso" ? desk.lassoTool.showAnts : true,
  drawingPath:    input.lasso.getDrawingPath(),
  polyFirst:      input.lasso.polygonFirstVertex(),   // v0.6.25 多边形首顶点标记（闭合提示）
  drawingRect:    input.lasso.getDrawingRect(),
  drawingEllipse: input.lasso.getDrawingEllipse(),
  floating:       input.lasso.getFloating(),
  handles:        input.lasso.visibleHandles(board.viewport.scale),
  sampleMode:     input.lasso.getSampleMode(),
  // v0.7.4 线稿调试视图：开着+lineart+分区已缓存才非 null（lasso 内部判，渲染不触发重建）
  lineartDebug:   input.lasso.lineartDebugInfo(doc.getFloodSourceLayer()),
})) as Parameters<typeof board.setLassoProvider>[0]);

// 蚂蚁线无动画（user 反馈太干扰）；选区改变时 setLassoProvider 已触发 invalidateAll。

// 笔架 boot（异步加载 IDB + toolStates 补齐 + 默认笔 merge）= boot.ts initRackBoot，ctx 建好后调（见下）。


// Composition Root：core 单例 + 跨模块函数装进显式 ctx，传给每个 initX(ctx)（取代全局 rt）。
// ctx 一次构造、即刻冻结（survey S1/S2 + boot-smoke 的搭档）。两道守卫，各有边界：
//   · Object.freeze：ESM strict 下任何 `ctx.x = …` 二次突变即抛——杜绝肢解时那套
//     「null 占位 + 晚期 Object.assign」两阶段突变复活。ctx 自此不可变、一次成形。
//   · 构造期断言：键在场但值为 undefined（import 名写错 / 引用未定义）→ boot 即响亮报错。
// 抓不到的（固有盲区，归 survey rec #2(a) 的「每 initX 声明自用 key」）：键整个漏写进字面量——
//   消费方只在事件 handler 里读到 undefined（boot 不触及，故 boot-smoke 也抓不到，仍是「点到才炸」）。
// 全部键早绑（import / hoisted function / 上方 const）；唯一晚绑是 gallery：用 getter 透传下方
// const（init 体只「存」不「解引用」，晚 init 在 gallery 构造后跑→读到真值，故无需 null 占位/二次 assign）。
function freezeCtx<T extends object>(obj: T): T {
  for (const k of Object.keys(obj)) {
    if (Object.getOwnPropertyDescriptor(obj, k)!.get) continue;   // getter（gallery）懒求值，构造期跳过
    if ((obj as Record<string, unknown>)[k] === undefined) throw new Error(`[ctx] composition-root key "${k}" is undefined at construction (typo in import name or unresolved ref)`);
  }
  return Object.freeze(obj);
}
// 「操作做到一半」统一谓词（user pin：auto 不打断半成品操作；消费者=idle autosave 让路）。
//   笔画进行中（brush/像素笔/liquify/filterBrush）| 浮层变换挂着 | transient 待决（调整/裁剪）
//   。crash-safety flush 不走这道门（数据安全词典序优先）。
//   ⚠fill 预览**不在**此谓词内（v0.5.12 复盘）：预览是可无限挂着的模式而非手势，塞进来 = idle autosave
//   饿死（脏内容永不落盘，数据安全词典序更高）；且 encode 拿冻结快照，本来就不打扰预览。
const isMidOperation = () =>
  input.isStrokeActive() || input.lasso.hasFloating() || editMode.hasPendingTransient();

const ctx: AppContext = freezeCtx({
  backend,
  state, dialReactive, currentBrush, editMode, doc, board, input, history, layers, wp2, layerTiles: wp2.layerTiles, isMidOperation,
  rack, setStatus, withBusy, leftDial,
  updateSaveStatus, updateZoomLabel, pullSettingsAndState,
  _suppressTransientPanels, _restoreTransientPanels, _bringPanelTop,
  _commitTransform, _cancelTransform, selectionToNewLayer,
  importImageAsLayer,   // selection-ops 的 Ctrl+V 粘贴 / drop 用（hoisted function）
  afterDocChange: _afterDocChange,
  referenceWindow, paletteWindow,   // side-windows.ts 的 import（module-eval 即构造，早可用）
  setColor, renderLayersPanel,
  setGalleryOpen, checkQuotaAndWarn, uniqueNameFor,
  showFullscreenBusy, hideFullscreenBusy,
  bgJobs: _tileJobs.jobs,
  get gallery() { return gallery; },   // 晚绑：gallery const 在下方 mountGallery 处构造
});
initColorPanel(ctx);
initTheme(ctx);
initBackgroundEdit(ctx);   // 借取色面板改背景色（要在 initColorPanel 之后：用它的 target 栈和开关监听）
initLayersPanel(ctx);
initDocOps(ctx);
initSettingsMenu(ctx);
initReadmePanel();     // 说明书 sheet + 菜单入口 + 深链（需 settings-menu 已 init：setMenuOpen）
initPressureToast();   // 一 session 一次的「没压感？」toast
initDiagLogSheet({ status: setStatus });   // dev 页「诊断日志」（看/复制/清空）
initExportImportMenu(ctx);
initFiltersAdjust(ctx);
initToolbar(ctx);
initSelectionOps(ctx);
initFillMode(ctx);   // v0.5.11 套索填充模式（原 #22 油漆桶的重生，见 fill-mode.ts 头注释）
initPerspEdit(ctx);  // ADR-0006 VP 编辑（形状笔透视 frame 的消失点 gizmo，crop 同款 transient）
initShapeToolbar(ctx);   // 形状条（线/矩/圆/格 + 约束 + 格线行列 + 透视四件）+ desk.shapeBrush ↔ 引擎回灌（ADR-0005，2026-09-18 回滚复活）
initSmoothDevPanel(ctx);
initTransientPanels(ctx);
initSideWindows(ctx);
initPlatformGuards(ctx);
// timelapse（宣发轮 2026-08-19）：commit 钩子=wp:histchange；per-doc 串扰墙在 session-state adopt 两端。
initTimelapse(doc, (nodes, w, h) => board.compositeDisplayBytes(nodes, w, h));   // 采帧=WYSIWYG（含 fill 预览/调整替身）
// 导出 mp4 文件名与其它导出 sink 同源（exportBaseName）：无地本地文件模式 session.name 恒 null
//   （双墙设计），基名用打开的本地文件 stem——录像跟着 ora 走，无地当然全量支持（user 2026-08-21）。
initTimelapseUi(() => exportBaseName(), () => session.enc.encrypted);

// 笔架异步 boot（fire-and-forget；ctx 已建好）。
initRackBoot(ctx);

// dial 写入（setSize/setOpacity）+ 当前 dial + 键盘 [ ] 调粗 已下沉 dial-controls.ts（见上方构造）。
// size/opacity popup + slider 监听 + slider-DOM 同步在 <LeftDial>（src/ui/left-dial.ts）。


// ---- undo / redo / fit ----
// undo/redo 按钮 + 清空图层 sheet + openSheet/closeSheet = topbar-menu.ts。

// ---- HUD ----
function updateZoomLabel() {
  els.zoomLabel.textContent = Math.round(board.viewport.scale * 100) + "%";
}
let statusTimer: ReturnType<typeof setTimeout> | null = null;
function setStatus(text: string, persist = false) {
  els.statusLabel.textContent = text;
  if (statusTimer) clearTimeout(statusTimer);
  if (!persist) {
    statusTimer = setTimeout(() => { els.statusLabel.textContent = t("status.ready"); }, 1800);
  }
}
// 统一 error banner：注入状态栏 sink（info 级走这）+ 接管内联 __errBar 的 fatal handler（往后走 severity）。
initErrorBadge({ status: setStatus });
initDiagLog();   // 页面生命周期/在线态面包屑 + pagehide flush（record 不依赖它）
// 文档版本 newer banner + save 按钮 4 态渲染 = save-status.ts。
// hook board render 更新 HUD
const origRender = board.render.bind(board);
board.render = function () {
  origRender();
  updateZoomLabel();
};

// 保存触发（wp:histchange dirty 门 / Ctrl+S / beforeunload）= topbar-menu.ts。
// 死 tile 图标 ICON_LOCAL/CLOUD_SOLID/SYNCED/PENDING 已删（无消费者）。

// 顶栏 save 按钮点击 = topbar-menu.ts。

// window.WeebPaint 调试/POC 控制台接口 = dev-console.ts。
initDevConsole();
// adjust 面板拖动 = topbar-menu.ts。

// 顶栏图库按钮 + 汉堡菜单项（rename/saveAs/revert/fit/brushSettings/gallery）= topbar-menu.ts。

// 参考小窗 + 调色板小窗（构造 + resize + 按钮接线）= side-windows.ts。

// 平滑调参 dev 面板（menuSmoothDev → 浮层）= smooth-dev-panel.ts（initSmoothDevPanel）。

// 强制清缓存重启 + 重置笔架 菜单项 = topbar-menu.ts。

// 参考图 menu/load/live/fit 按钮接线 = side-windows.ts initSideWindows。

// 图片/.ora 导入（oraFileInput 派发 / importImageAsNewDoc / importImageAsLayer / _openBigImportSheet）= import-image.ts。

// ---- 图库 全屏（v50 重做：无返回键、底栏 IDB 占用 + 清扫、加号 popup、云图标 popup） ----
// 退出画布回图库（保存 + 切指针 + 关库）= session.exit()，定义在 session-state.ts。
// gallery-first 设计：用 session.name == null 区分 gallery 状态。
// active session 持久层 = resume-slate 回执条（P5：device-kv per-gallery；typed 三态见 resume-slate.ts）。

// 锚定 popup 定位 helper（positionPopup 核心 + anchorPopupToBtn/anchorPopupBelowToolbars wrapper）= anchored-popup.ts。
// withBusy / showFullscreenBusy / hideFullscreenBusy = fullscreen-busy.ts。
// 等云端 push 完成（防 status race）= session.awaitCloudPushIdle()，定义在 session-state.ts。

// 图库外壳（setGalleryOpen/chrome/新建sheet/占用/配额/popup接线/uniqueNameFor）= gallery-shell.ts。
// ===== 图库 = <Gallery> 深模块（src/gallery/gallery.ts）。app 只供画布耦合 host 回调 + 无系统弹窗 UI =====
const gallery = mountGallery(document.getElementById("galleryMount")!, {
  signedIn: () => galleryOnline(),   // 语义=「云腿可达」（0828 修：folder 库权限即在线；字段名留 host 兼容）
  online: cloudOnline,
  // gallery 的「活动项」只对 gallery 家有意义（file/transient 家在图库里没有对应卡片）。
  activeName: () => { const h = session.home; return h?.kind === "gallery" ? h.path : null; },
  confirm: (title, m) => openConfirmSheet(title, m),
  input: (title, d, o) => openInputSheet(title, d, o),
  chooseFolder: async (title, message, options) => {
    const v = await lockSyncGate({ title, message, showSpinner: false, actions: [...options, { label: "✕ " + t("common.cancel"), value: "__cancel__" }] });
    return (v == null || v === "__cancel__") ? null : v;
  },
  status: (m, e) => setStatus(m, e),
  busy: (label, fn) => withBusy(label, fn),
  // 加密态探测 / 交互解锁：store 的 Item 内容盲（没有 encrypted 轴），由图库按夹自己探。
  //   isEncrypted = 纯本地 IDB 读文件头，无网络；unlock = busy 外弹密码 + verifyPassword（验 peek，便宜）。
  isEncrypted: (name) => requireStore().file(sessionFileName(name), { mode: "existing" }).isEncrypted(),   // gallery 项专用 → 必有库
  unlock: (name) => ensureUnlocked(name),
  // 画布耦合操作（open/push/unload/rename/exit/setName）gallery.ts 直调 session.*，不再经 host。
});
// 那扇门（家族「源文件原则上只读」）：开着的画锁着 → 画布顶上一条「锁着：接着改 / 存一版再改」；蹭到只闪不弹。解锁只在人点这两个钮（或图库菜单）时发生。
initEditLockDoor({
  activeIdentifier: () => { const h = session.home; return h?.kind === "gallery" ? sessionFileName(h.path) : null; },
  unlock: (id) => gallery.unlockEdit(id),
  saveVersionThenUnlock: (id) => gallery.saveVersionThenUnlock(id),
  unlockLocal: () => unlockLocalFile(),
});
window.addEventListener("wp:gallery-changed", () => refreshEditLock());   // 换库 → 重订解锁的订阅
// 画布文件菜单里的「锁上（先不改了）」（修改锁，user 2026-11-08）：这幅画解着的时候才出现。点了 = 先把改动存好（和按存一样），存成了才锁；
//   没存成不锁——锁了就存不了了，改动会卡在内存里。解锁不在菜单里：锁着时画布顶上那一条就是。
const _syncLockMenuItem = () => els.menuLockEdit?.classList.toggle("hidden", !canLockNow());
onEditLockChange(_syncLockMenuItem);
els.menuBtn?.addEventListener("click", _syncLockMenuItem, true);   // 开菜单那一下再对一次（新画存下来之后才变成「可以锁」，那一刻没有锁态变化的通知）
els.menuLockEdit?.addEventListener("click", async () => {
  setMenuOpen(false);
  if (!canLockNow()) return;
  const h = session.home;
  try {
    if (session.dirty) await session.saveAndPush();
    if (session.dirty) { setStatus(t("el.lockNotSaved"), true); return; }
    if (h?.kind === "gallery") await gallery.lockEdit(sessionFileName(h.path));   // 图库库自己说「已锁上」
    else if (h?.kind === "file") { lockLocalFile(); setStatus(t("el.lockedNow", { name: h.fileName })); }
  } catch (e) { reportError(e instanceof Error ? e : new Error(String(e)), "warning"); }
});


// gallery 现由 ctx 的 getter 透传（不再 ctx.gallery= / Object.assign 二次突变——ctx 已冻结、一次构造）。
// 晚 init 在此之后跑，故各模块 init 体里的 `x = ctx.gallery` 读到真值。
setSessionGallery(gallery);   // session 的晚绑 gallery handle（getter 已使其 init 期即读到真值；此调用保持幂等冗余）
initSession(ctx);
initImportImage(ctx);      // 图片/.ora 导入（需 late ctx：renderLayersPanel/setGalleryOpen/uniqueNameFor）
initGalleryShell(ctx);     // 图库外壳（需 ctx.gallery + late keys）
initCloudPickerHost(ctx);  // <wp-cloud-picker> 宿主层（需 ctx.gallery.getFolder / withBusy；三入口共用，spec 20260820）
initNotReadPage(ctx);
initTopbarMenu(ctx);       // 顶栏/菜单/sheet/save 触发 事件接线（需 ctx.gallery）
initBlenderSync(ctx);      // Blender 同步面板（菜单入口 menuBlender → 自建 float panel）
initCloudAuthUI(ctx);
initGalleryManageUI(ctx);   // P3 图库管理面（同住云 popup；连接/切换/卸下/忘记 + 离线横幅）

// v0.5.12（真机 bug 架构修）：board 订阅 docVersion——合成输出如今依赖 activeId/lockAlpha
//   （fill 预览落活动层 slot、尊重锁α），而 docVersion 正是图层面板态的既有失效信号；此前 board
//   缺席这个订阅 → 切图层/切锁α预览不刷。requestRender 无预览时走 present-only 快路径，近零成本。
//   一处闭环：未来一切 bumpDoc 的 UI 自动正确，不再逐处撒 requestRender。
watch(() => docVersion.value, () => board.requestRender());

// v236 加密常驻指示（顶栏小锁 + 菜单 label）：反应式跟 session.enc.encrypted。
watch(() => session.enc.encrypted, (enc) => {
  els.topEncLock?.classList.toggle("hidden", !enc);
  if (els.menuEncryptLabel) els.menuEncryptLabel.textContent = enc ? t("menu.decrypt") : t("menu.encrypt");
}, { immediate: true });
els.topEncLock?.addEventListener("click", () => session.decryptCurrent());

// 图库 popup 开启/关闭 + 菜单代理 + 新建文件夹 + 新建作品 sheet + IDB 占用/配额 = gallery-shell.ts。

// ---- 启动收尾：尝试加载上次的 session（异步，不阻塞 UI 显示） ----
setStatus(t("status.ready"));
sayHintOnce({ folderGallery: canPickFolderGallery() });   // itch / 备用版：开局一行「这一份连不了网盘……完整版在 weebpaint.com」（官网什么都不说）
if (storeAbsentReason === "storage-blocked") sayStorageBlockedOnce();   // 浏览器不给存（Safari 双击等）：「没测过 + 存不住设置和崩溃备份 + 报告入口」（2026-11-03 工单 B2）
updateZoomLabel();
updateSaveStatus();
updateCloudAuthUI();
// MSAL init（懒；只在配了 CLIENT_ID 才 load script），失败安静吞
// 2026-09-05：boot 期 auth 初始化 promise 单份持有——PWA 外壳的更新通知 / reload 要等它落地（见下方 PwaShell 接线）。
const authBootP: Promise<unknown> = isAuthConfigured() ? initAuth() : Promise.resolve();
if (isAuthConfigured()) {
  authBootP.then(() => {
    updateCloudAuthUI();
    _seedGalleryRegistry();                                   // P3 播种（幂等）：既有登录态 → legacy OneDrive 名册条目
    // gallery-first: boot 时 gallery 可能已经渲染过（auth 没好 → 只有本地）；
    // auth 完成后 if gallery 还开着 → 重渲染拿云端列表
    if (!els.galleryFull.classList.contains("hidden")) gallery.refresh();
  }).catch((e) => {
    reportError(new Error("[auth] init failed: " + String(e)), "log");
  });
}
// 掉登录 / 没网闸门（家族工单 G；设计稿 ai-docs/20261103-cloud-gate-design.md）。状态机 cloud-gate.ts，组装 cloud-gate-host.ts，这里只给接点。
const gateHost = createCloudGateHost({
  attached: () => { const a = galleryAttachment.state(); return isAuthConfigured() && a.kind === "attached" && a.entry.kind === "onedrive"; },
  authBoot: authBootP,
  isSignedIn,
  retrySilentSignIn: () => retrySilentSignIn(),
  reachable: () => cloudReachable(),
  signIn: () => beginSignInNav((e) => { setStatus(t("cf.signInFailed", { err: String((e as Error)?.message || e) }), true); gateHost.gate.reshowBlocked(); }),
  check: (g) => session.checkCloudOnce(g),
  dirtyCount: () => { const be = galleryBackend(); return be.kind === "live" ? be.store.files.dirty.count() : Promise.resolve(0); },
  openAttentionList: () => { void setGalleryOpen(true).then(() => gallery.setAttentionOnly(true)); },
  // 从「离线继续」回来：**不自己批量推**（WeebPaint 的推送 = 人按「存」；10-26「列表面」）。排空离线删除队列 + 有没同步好的就提一条「去处理」，和回线同一条路。
  catchUp: async () => {
    const be = galleryBackend();
    if (be.kind === "live") await be.store.files.drainOfflineQueue().catch((e) => reportError(new Error("drainOfflineQueue: " + String(e)), "log"));
    updateCloudAuthUI();
    pullSettingsAndState();                                  // 离线期间 online 事件那条路短路了，这里补上
    void session.refreshOpenDoc();
    void offerPushLocalOnly();
  },
  afterPass: () => {
    updateCloudAuthUI();
    const be = galleryBackend();
    if (be.kind === "live" && isSignedIn()) { be.store.files.drainOfflineQueue().catch((e) => reportError(new Error("drainOfflineQueue: " + String(e)), "log")); void offerPushLocalOnly(); }
  },
  note: (m) => diagNote("auth", m),
});
// P3 registry 播种（gallery-registry 器官保持纯净、不 import app 面——auth/pref 参数在此喂）。
// 幂等靠 dedup 不靠标记：冷 boot 时 activeAccount 可能还没从缓存醒来，故 initAuth 后 + 每次 auth 变化都试。
function _seedGalleryRegistry(): void {
  try {
    const acct = getActiveAccount() as { homeAccountId?: string; username?: string; name?: string } | null;
    if (!acct?.homeAccountId) return;
    galleryRegistry.seedLegacyOneDrive({
      homeAccountId: acct.homeAccountId,
      username: acct.username || acct.name || "",
    }).catch((e) => reportError(new Error("[gallery-registry] seed failed (soft): " + String(e)), "log"));
  } catch (e) { reportError(new Error("[gallery-registry] seed failed (soft): " + String(e)), "log"); }
}
// ── 回来（开机登录好 / 网回来）时没传的东西（规则书 §1 第 15 条，2026-11-03 夜改写；家族工单 G2；分法见 cloud-return.ts）──
//   (b) 开着那份按过存没传成 → 续传不问，每次回来都看。(a) 从没传过 → 问一次，点了才传。(c) 只是自动保存 → 不自动传，进「要处理」列表；别的画有 (c) = 说一声 +「传上去」，开着的这份不算（F-200）。一页只问一次。
//   WeebPaint 的传的时机（按「存」或退出）不变。pushAll 这条路只有 _pushAllNow 一处、只由人点的钮调（守卫核）；a、c 同时有时面上两样都说，人点了一起传（Fable 11-03 拍）。
//   吸取 10-26 的两条（user「弹了一个需要处理然后就什么交互都没了」）：话说真的；传完没传成的带名单、带「去处理」钮。
let askedPushLocalOnly = false;
let _offerRun: Promise<void> | null = null;
function offerPushLocalOnly(): Promise<void> { return (_offerRun ??= _offerOnce().finally(() => { _offerRun = null; })); }
async function _offerOnce(): Promise<void> {
  if (!isSignedIn() || !cloudOnline() || gateHost.gate.isRunning()) return;   // 闸门罩着：放行时再看（afterPass）
  if (askedPushLocalOnly && !session.pushOwed) return;
  const be = galleryBackend();
  if (be.kind !== "live") return;   // 店还没挂上：wp:gallery-changed 那一刀再试
  const files = be.store.files;
  const dirty = await files.dirty.count().catch((e) => { reportError(new Error("dirty.count: " + String(e)), "log"); return 0; });
  if (dirty <= 0) return;
  const listAll = async () => (await walkLibrary((folder) => snapshotFolderOnce((f, cb) => files.watchFolder(f, cb), folder))).files;
  let items: Awaited<ReturnType<typeof listAll>>;
  try { items = await listAll(); }
  catch (e) { reportError(new Error("list never-uploaded: " + String(e)), "log"); return; }
  const never = neverUploadedIds(items);
  const openId = session.openIdentifier, owed = session.pushOwed;
  const openAutosaveOnly = isOpenDocAutosaveOnly(items, openId, session.pushPending && !owed);   // 续传之前算（见函数注释）
  await session.resumeOwedPush(never);
  if (askedPushLocalOnly) return;
  const plan = planReturn(await files.dirty.count().catch(() => dirty), never.size, openAutosaveOnly);
  diagNote("sync", `back with unsynced: ${JSON.stringify(plan)}${openAutosaveOnly ? " (open doc is autosave-only, not counted)" : ""}`);
  if (plan.kind === "none") return;
  askedPushLocalOnly = true;
  if (plan.kind === "list") { showStillLocal(plan.total, stillLocalIds(owed ? await listAll().catch(() => items) : items, openAutosaveOnly ? openId : null), openAutosaveOnly); return; }
  const v = await lockSyncGate<"now" | "later">({
    title: plan.others > 0 ? t("pushAll.askMixed", { a: String(plan.neverUploaded), c: String(plan.others) }) : t("pushAll.askOnly", { a: String(plan.neverUploaded) }),
    message: t("pushAll.askNote"), showSpinner: false,
    actions: [{ label: t("pushAll.now"), value: "now", primary: true }, { label: t("pushAll.later"), value: "later" }],
    escValue: "later",
  });
  diagNote("sync", `push ask → ${v ?? "closed"}`);
  const total = plan.neverUploaded + plan.others;
  if (v !== "now") {   // 稍后 = 全部进列表，什么都不推；这一页不再问。回执一句就够（人刚说了稍后，不再追一个钮）
    if (!els.galleryFull.classList.contains("hidden")) gallery.setAttentionOnly(true);
    showNotice({ id: "unsynced", text: t("pushAll.kept", { n: String(total) }), autoHideMs: 4000 });
    return;
  }
  await _pushAllNow(total);
}
/** (c)：别的画改过、还只在这台设备上（开着这份不算）。人点「传上去」才传，留在画布上；「以后再说」= 图库「要处理」里照旧看得见。
 *  以前这里是「去处理」→ 进图库 = 人被带离画布（家族周账 F-200）。openToo = 开着这份也会一起传，说在前面，回执的数才对得上。 */
function showStillLocal(n: number, ids: readonly string[], openToo: boolean): void {
  if (!els.galleryFull.classList.contains("hidden")) gallery.setAttentionOnly(true);   // 已经在图库里：直接切到「要处理的」
  const names = ids.length ? `（${ids.slice(0, 3).map((x) => stripSessionExt(x)).join("、")}${n > 3 ? " …" : ""}）` : "";
  showNotice({ id: "unsynced", text: t("pushAll.stillLocal", { n: String(n), names }) + (openToo ? t("pushAll.stillLocalOpenToo") : ""), tapToDismiss: false, actions: [
    { label: t("pushAll.upload"), primary: true, onClick: () => { closeNotice("unsynced"); void _pushAllNow(n + (openToo ? 1 : 0)); } },
    { label: t("pushAll.notNow"), onClick: () => closeNotice("unsynced") },
  ] });
}
/** 人点了传（「现在传」/「传上去」共用这一条）。有没落盘的先落：说了连这份一起，就得是最新的那份。 */
async function _pushAllNow(total: number): Promise<void> {
  const be = galleryBackend();
  if (be.kind !== "live") return;
  const files = be.store.files;
  if (session.dirty) await session.save({ implicit: true }).catch((e) => reportError(e instanceof Error ? e : new Error(String(e)), "log"));
  const r = await files.dirty.pushAll().catch((e) => { reportError(e instanceof Error ? e : new Error(String(e)), "warning"); return null; });
  const left = await files.dirty.count().catch(() => total);
  diagNote("sync", `push: pushed=${r?.pushed ?? "-"} failed=${r?.failed.length ?? "-"} left=${left}`);
  if (r) session.noteAllPushed(r.failed);
  if (left === 0) showNotice({ id: "unsynced", text: t("pushAll.allDone", { n: String(r?.pushed ?? total) }), autoHideMs: 4000 });
  else {
    const named = (r?.failed ?? []).slice(0, 3).map((x) => stripSessionExt(x)).join("、");
    if (!els.galleryFull.classList.contains("hidden")) gallery.setAttentionOnly(true);
    const openList = (): void => { closeNotice("unsynced"); void setGalleryOpen(true).then(() => gallery.setAttentionOnly(true)); };   // 这条的「去处理」留着：真要人选（冲突 / 网络）
    showNotice({ id: "unsynced", level: "warning", text: t("pushAll.partial", { pushed: String(r?.pushed ?? 0), left: String(left), names: named ? `（${named}${left > 3 ? " …" : ""}）` : "" }), tapToDismiss: false, actions: [{ label: t("pushAll.ok"), primary: true, onClick: openList }] });
  }
  if (!els.galleryFull.classList.contains("hidden")) gallery.refresh();
}
// auth 可观察 seam（候选1）：接缝 app-store 在**每个** auth 转变（登录回来/后台silent/登出/过期F2）fire wp:auth-changed（库 0.1.0 起不碰 window 事件，接缝订阅 onAuthChanged 转发）。
// UI 订阅一次 → 按钮蓝/灰、save 图标、云列表 全自动同步，永不漂移、不再靠散落手 poke。
window.addEventListener("wp:auth-changed", () => {
  diagNote("auth", `changed signedIn=${isSignedIn()}`);
  updateCloudAuthUI();
  updateSaveStatus();                                       // 候选2：auth 变化影响 save 图标
  _seedGalleryRegistry();                                   // P3 播种（幂等；登录回来/silent 恢复都会经这里）
  // P3 离线态翻牌：OneDrive 库的 online = 登录态（token 掉=离线不算 logoff；重新登上=接通）。
  const att = galleryAttachment.state();
  if (att.kind === "attached" && att.entry.kind === "onedrive") galleryAttachment.setOnline(isSignedIn());
  void resumePendingOneDriveConnect();                      // iPad redirect 回程：把跳转前没办完的首次连接续办掉（幂等）
  if (isSignedIn()) gateHost.gate.onCloudMaybeBack();       // 登录落地：闸开着就重新核；选了离线就收条（工单 G）
  if (!els.galleryFull.classList.contains("hidden")) gallery.refresh();
  if (isSignedIn()) void offerPushLocalOnly();              // 登录回来：只在本机的画问一次（店还没挂上就等 wp:gallery-changed 那一刀）
});
// 在线 / 离线变化时刷新云端 UI（标签 / 按钮可见性）。
// online 时尝试 silent re-auth：boot 离线 → activeAccount 为 null；有网了主动 retry 一次
window.addEventListener("online", async () => {
  gateHost.gate.onCloudMaybeBack();
  if (isUserOffline()) { updateCloudAuthUI(); return; }      // 选了离线继续：网回来走 reconnect（上一行），这里不抢着打网
  if (!isSignedIn()) await retrySilentSignIn();
  pullSettingsAndState();                                    // 回线：拉 4 库 settings/state 对齐
  updateCloudAuthUI();
  { const be = galleryBackend(); if (be.kind === "live" && isSignedIn()) be.store.files.drainOfflineQueue().catch((e) => reportError(new Error("drainOfflineQueue: " + String(e)), "log")).then(() => offerPushLocalOnly()); }   // N3：重连重放离线删队列（无库=无队列）→ 队列回放之后再问「只在本机的画」
  if (!els.galleryFull.classList.contains("hidden")) gallery.refresh();
  if (isSignedIn() && session.home?.kind === "gallery") void session.refreshOpenDoc();   // 回线：显式快进（P1 2026-08-25——裸 pullIfClean 不接结果=画布陈旧的第二案，禁用回）
});
window.addEventListener("offline", () => { updateCloudAuthUI(); });

// ============ 设置/状态的导航前屏障（v417）============
// 4 个 collection 的 setItem 只改内存 + 排一个 400ms 防抖本地写（collection.ts:169-172）。
//   页面被关/被 reload 时那个定时器**随页面一起死**，最近 400ms 内的设置写入就此蒸发。
//   v417 之前这里什么都没有，症状是「语言切换无效」（setLang 写完立刻 reload，见 i18n/index.ts）
//   和「上次打开的画偶尔记不住」（currentFile 同一个防抖窗）。
//   文档有自己的落盘（editor-session.start 的 visibilitychange/pagehide），这里补的是**设置侧**。
// 为什么是这两个事件：pagehide 是移动端唯一可靠的"页面要走了"；visibilitychange:hidden 覆盖切后台
//   被系统回收的情况。beforeunload 在 iOS PWA 上不可靠，故不依赖它（topbar-menu 那个只管挽留对话框）。
// 不 await：卸载期没有时间预算，写请求发出去就行。
// ⚠ #60-C（2026-09-09）：只在 **persisted=false**（页面真在销毁）时写。persisted=true = 页面要进 bfcache：在 WebKit 上 pagehide 里
//   起的 IDB 写永远 commit 不了（冻结前没有事件循环轮次），只会把锁冻在旧页里、让 redirect 回来的新页面全挂（案卷
//   ai-docs/20260909-bfcache-idb-lock-daily-reauth-analysis.md）；store 0.12.1 起也会把这种写直接弃掉。要落盘的东西必须在
//   导航之前写完——redirect 登录走 gallery-manage-ui.redirectAfterFlush 两步手势。
const flushSettingsNow = (): void => {
  void flushPreferences();
  void flushAppState();
};
window.addEventListener("pagehide", (e: PageTransitionEvent) => { if (!e.persisted) flushSettingsNow(); });
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flushSettingsNow(); });
// 醒来（设计稿 §2：visibilitychange + pageshow，不用时钟）：同一套闸门；30 s 内刚核过不罩，已选离线不罩。
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") gateHost.wake("visible"); });
window.addEventListener("pageshow", (e) => { if (e.persisted) gateHost.wake("pageshow"); });

// 前台新鲜度活动监听 + idle tick 接线已切到 cloud-freshness.ts initCloudFreshness。
//
// ============ fixup 相（v409）：collection hydrate 完 → 把**真值**灌进上面已用 DEFAULTS 建好的 UI ============
// 为什么需要这一相：拆了 TLA 门后，组合根是在 collection hydrate **之前**同步跑完的，所以上面所有读过
//   pref/app-state 的地方拿到的都是 DEFAULTS。这里是**唯一**的补灌点 —— 6 个消费方一个都不能漏，
//   漏了的症状是「设置静默回默认」：不报错、只在真机上偶发。改这块时对着这张表逐条打勾。
//     ① stylus 平滑调参 ② 4 个开关（settings-menu）③ theme ④ lang ⑤ 图库上次的夹 ⑥ blender URL
//     ⑦ 上次打开的画（currentFile → bootRestoreSession，必须排在最后：它会开画/开图库）
// 纪律：这一相**只准 render / 不准写盘**（renderSettingsFromPrefs / hydrateFolder 都是不写盘的变体）。
//   若这里调了会 setItem 的路径（applyPixelGrid / gallery.setFolder），就等于「读完立刻回写」，
//   会把 uat 盖成 now → per-item LWW 退化成「最后冷启动的设备赢」= v406-v408 的 P0-1。
void prefsReady.then(() => {
  hydrateSmoothFromPrefs();      // ① 手感热路径：平滑调参合并进 SMOOTH（P5 device 层；eval 期是 SMOOTH_DEFAULTS）
  renderSettingsFromPrefs();     // ② longPressPick / singleFingerDraw / pixel-grid / show-fps（不写盘）
  reconcileThemeFromPrefs();     // ③ P5：播种后重读 device-kv，不符就地换（主题=css，无 reload；播种期后恒 no-op）
  reconcileLangFromPrefs();      // ④ 刷 boot 快照；与快照不符则 reload（lang 是 reload 制）—— 可能不返回
  try { gallery.hydrateFolder(appState.currentDirectory); } catch { /* 图库未挂/无夹 */ }   // ⑤ 不写盘变体
  reconcileBlenderUrlFromPrefs();   // ⑥ appState.blenderPanelUrl 真值刷进输入框（不写盘、不碰面板显隐）
}).catch((e) => reportError(new Error("[boot] settings fixup failed: " + String(e)), "log"));

// ⑦ 三态启动恢复（P5 起读 resume-slate 回执条：doc→自动开 / gallery→图库 / null→新画布）= boot.ts。
//   仍 await prefsReady：只为 legacy→回执条播种（幂等一次）；播种期过后可拆。
//   排在 fixup 之后（同一个 promise 的 then 按注册顺序跑）→ 开画时 desk/设置已就位。
// 2026-10-17：这台设备记着密码 → 先和 verifier 比、对了就解锁（要在开上次那幅画之前，不然加密作品先开成锁着的）。没记 = 一次 IDB 读。
// 工单 G：挂着 OneDrive = 这一段在闸门的罩子底下跑（before），然后续签 + 问云端一次；没挂 = 闸门直接跑 before、不罩。
const localBoot = (): Promise<void> => restoreRemembered()
  .then((r) => { if (r === "stale") setStatus(t("enc.rememberedStale"), true); }, (e) => reportError(new Error("[remember] restore failed: " + String(e)), "log"))
  .then(() => bootRestoreSession(ctx)).catch((e) => reportError(new Error("[boot] restore failed: " + String(e)), "log"));
void prefsReady
  .then(() => gateHost.gate.run("boot", { before: localBoot }))
  .then((o) => diagNote("boot", `gate → ${o}`), (e) => reportError(new Error("[boot] gate failed: " + String(e)), "warning"))
  // 2026-11-03 工单 B2：老库 `weebpaint` 的「回到之前」历史搬进带前缀的新库——开完上次那幅画之后、空闲时、一页一次（src/legacy-app-db.ts）。
  .finally(() => { if (!storeAbsent) migrateLegacyAppDbWhenIdle(); });
// T-crash 恢复横幅（P2 2026-08-26）：扫 crash 库，有崩溃快照 → 非模态浮卡叠画布（不挡 boot、不 await）。
initCrashBanner(ctx);
// N3：启动时若在线+已登录，排空上次离线攒下的删除队列（fresh boot 不触发 online 事件，故此处补一刀）。
{ const be = galleryBackend(); if (be.kind === "live" && cloudOnline() && isSignedIn()) be.store.files.drainOfflineQueue().catch((e: unknown) => reportError(new Error("drainOfflineQueue: " + String(e)), "log")).then(() => offerPushLocalOnly()); }

// 笔架深模块装配：mount sheet/settings 组件 + 注册 panel + 绑 DOM 事件 + 订阅 collection.onChange。
rack.init({
  els: {
    rack: {
      sheet: document.getElementById("brushRackSheet")!,
      title: document.getElementById("brushRackTitle")!,
      close: document.getElementById("brushRackClose")!,
      importBtn: document.getElementById("brushRackImport")!,
      newBtn: document.getElementById("brushRackNew")!,
      mount: document.getElementById("rackSheetMount")!,
      exportFolderBtn: document.getElementById("brushRackExportFolder")!,
      refreshBtn: document.getElementById("brushRackRefresh")!,
      resetBtn: document.getElementById("brushRackReset")!,
      dumpCodeBtn: document.getElementById("brushRackDumpCode")!,
    },
    settings: {
      view: document.getElementById("brushSettingsView")!,
      body: document.getElementById("brushSettingsBody")!,
      save: document.getElementById("brushSettingsSave")!,
      cancel: document.getElementById("brushSettingsCancel")!,
    },
  },
  blendModes: LAYER_MODE_LABEL,
  RACK_PANEL_BY_TOOL,
});

// canvas pointerdown → 关 exclusive panel（user：「画画时别让 panel 挡着」）
//   v0.6.27：浮出小菜单（组槽/变体/stepper/⋯）同待遇——下笔一把关（user：「slot 在下笔时也应该自动关」）
els.board.addEventListener("pointerdown", () => {
  if (getCurrentExclusive()) closeExclusive();
  closePopupMenu();
}, { capture: true });   // capture 在 input.js 处理 stroke 之前


// ---- PWA 外壳：service-worker 注册 + 更新 toast + dev chip（src/pwa-shell.ts）----
// 2026-09-05（user iPad 报「reconnect 与 update 同时弹，点了 reconnect 刷新后一直斜杠云」）：更新通知与 reload
//   都等 boot 期 auth 初始化落地（成功/失败都算；8s 封顶防 hang）。危险窗口 = MSAL redirect 回程
//   handleRedirectPromise 正用 URL 里的 code 换 token，此时 reload 会把 code 丢掉 → 回来只剩「有缓存账号
//   但没登上」的假离线。根因待 iPad 诊断日志确认；这条是对该窗口的护栏，合规时序下零行为变化（等待≈0）。
const AUTH_BOOT_HOLD_MS = 8000;
const authBootSettled = () => holdUntilSettled(authBootP, AUTH_BOOT_HOLD_MS);
const pwaShell = new PwaShell({
  // 2026-09-02 C7：更新提示走通知栈（ui/notice）——与压感 toast / 错误横幅 / 离线横幅同一条栈、同一样式
  showUpdateNotice: ({ onReload, onDismiss }) => {
    void authBootSettled().then((how) => {
      diagNote("sw", `update available → notice (auth boot ${how})`);
      showNotice({
        id: "sw-update", text: t("upd.available"),
        actions: [{ label: t("upd.reload"), primary: true, onClick: onReload }],
        dismissLabel: t("upd.dismiss"), tapToDismiss: false, onDismiss,
      });
    });
  },
  envChip: document.getElementById("envChip"),
  onBeforeReload: async () => {
    const how = await authBootSettled();
    diagNote("sw", `reload requested (auth boot ${how}) → flush`);
    return session.flushBeforeReload();   // 干净的不碰；改过没传的问人；false = 取消，这次不刷新（F-147 B）
  },
  onForeground: () => {
    pullSettingsAndState();                                   // 前台：拉 4 库
    gateHost.retrySilentQuietly("foreground");                // 开机探测没成 / 中途过期之后回前台补一次（设计稿 §1；以前只有回线补）
    if (isSignedIn() && session.home?.kind === "gallery" && !gateHost.gate.isRunning()) void session.refreshOpenDoc();   // 当前文件显式快进（P1 2026-08-25）
    // 图库开着回前台 → 刷新列表（fire-and-forget，判据同 auth/online 现有姿势）。云端帧只在
    //   watchFolder 订阅时来一次——回前台刷一次让「别的设备的新保存」可见。长驻前台的持续刷新
    //   由下方 A6 轮询承担（app 层定时器，store 保持被动——0821「store 变主动 agent」ADR 顾虑
    //   由此绕开，2026-08-28 user 拍板 a）。
    if (!els.galleryFull.classList.contains("hidden")) gallery.refresh();
  },
});
pwaShell.init();

// ── A6 图库长驻轮询（2026-08-28 user 拍板 a：轮询归 app、store 保持被动；只属 gallery store——device 槽无云）──
//   图库页开着不动时也定期拉云端（此前只有 focus/online/回前台三触发）。条件全满足才 tick：
//   前台可见（省电）+ 图库页开着 + 有库在线（galleryOnline 含 folder 权限语义——folder 库同样轮询，
//   顺带捡到外部程序改动的夹内文件）。refresh = 同夹重订阅：非清空刷新 + frame-gate 防误触
//   已在 gallery 侧承重，轮询帧原地 patch 不打扰正在操作的手。
const GALLERY_POLL_MS = 60_000;
setInterval(() => {
  if (document.visibilityState !== "visible") return;
  if (els.galleryFull.classList.contains("hidden")) return;
  if (!galleryOnline()) return;
  gallery.refresh();
}, GALLERY_POLL_MS);

// 无头探针钩子（test/probes/probe-cloud-gate.mjs；不是 API）。
(globalThis as { __wpProbe?: unknown }).__wpProbe = { isEncryptedBlob: (b: Blob) => appEncryption.isEncryptedBlob(b), pwaReload: () => pwaShell._reload(), allows, gateTune: gateHost.tune, session, gate: gateHost.gate, isUserOffline, requireStore, galleryBackend, galleryAttachment, setGalleryOpen, setPassword, getPassword, lockPasswords: () => lockPasswords(), diag: () => diagText(), editLocked: () => isEditLocked(), wp2begin: (label: string) => { const tok = wp2.begin(label); tok.cancel(); },
  hasSelection: () => !!doc.selection, floating: () => input.lasso.hasFloating(), canRedo: () => history.canRedo(), tool: () => editMode.current(),
  // ORA 4 工单第 6 刀：画的背景（只读）+ 按导出菜单同一条管线出一张整幅图（探针看导出的底）
  background: () => ({ ...doc.background }), exportImageBytes: async (fmt: "png" | "jpg") => new Uint8Array(await (await getExporter(fmt)!.encode(doc, { scope: "merged" })).arrayBuffer()) };
