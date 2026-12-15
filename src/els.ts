// 职责：DOM 元素注册表。getElementById 一次性查全（app.js 在 </body> 前加载、DOM 已就绪）。
// 所有 UI 模块直接 import { els }，无需经 ctx 注入（纯查表、零构造依赖）。
//
// 类型（candidate 4）：这些 id 都是 index.html 里静态存在的元素，app.js 在 DOM 就绪后才 import els，
// 故断言**非空**——消费方拿到 HTMLElement（而非 HTMLElement|null），不必到处 `!`/`?.`。
// 个别需要更窄类型（HTMLInputElement 等）的，待该消费方入门时再 byId<T>("id") 收窄。
function byId<T extends HTMLElement = HTMLElement>(id: string): T {
  return document.getElementById(id) as T;
}

export const els = {
  board: byId("board"),
  zoomLabel: byId("zoomLabel"),
  canvasSizeLabel: byId("canvasSizeLabel"),
  statusLabel: byId("statusLabel"),
  versionLabel: byId("versionLabel"),
  leftDialMount: byId("leftDialMount"),   // <LeftDial> Vue 组件挂载点（size/opacity/笔指示/popup）
  undoBtn: byId<HTMLButtonElement>("undoButton"),
  redoBtn: byId<HTMLButtonElement>("redoButton"),
  layersBtn: byId("layersButton"),
  layersPanel: byId("layersPanel"),
  layersPanelHead: byId("layersPanelHead"),
  layersPanelClose: byId("layersPanelClose"),
  layersList: byId("layersList"),
  layersCountLabel: byId("layersCountLabel"),
  layerAddBtn: byId<HTMLButtonElement>("layerAddBtn"),
  // v123：del/up/down 挪进 per-row "⋯" 菜单；footer 只剩 layerAddBtn
  menuBtn: byId("menuButton"),
  menuGallery: byId("menuGallery"),
  // menuSignIn 已删 2026-08-21：编辑器内登录统一走 smart save sheet（topbar-menu.smartSaveAndPush）
  menuPanel: byId("menuPanel"),
  menuLongPressPick: byId("menuLongPressPick"),
  menuSingleFingerDraw: byId("menuSingleFingerDraw"),
  menuTheme: byId("menuTheme"),
  menuClear: byId("menuClear"),
  // v120 (user：「导出项目和导出语义分开 + 小扳手」)
  // 旧 5 项 (menuImport / menuExportPng/Jpg/Ora/Psd / menuClipboardCopy/Paste) → 新 3 行
  menuExportImage: byId("menuExportImage"),
  menuExportImageConfig: byId("menuExportImageConfig"),
  menuFit: byId("menuFit"),
  // v109: brushPanel + brush* sliders 撤了（平滑 per-preset，进 brush settings 调）
  topSaveBtn: byId("topSaveBtn"),
  topAdjustBtn: byId("topAdjustBtn"),
  adjustPopup: byId("adjustPopup"),
  // v110 crop / resample / adjust
  resampleSheet: byId("resampleSheet"),
  resampleW: byId<HTMLInputElement>("resampleW"),
  resampleH: byId<HTMLInputElement>("resampleH"),
  resampleLock: byId<HTMLInputElement>("resampleLock"),
  resampleMode: byId("resampleMode"),   // 2026-09-02 C6：select-field 按钮（原生 select 退役）
  resampleCancel: byId("resampleCancel"),
  resampleConfirm: byId("resampleConfirm"),
  // 偏移接缝（环绕）对话框
  offsetSheet: byId("offsetSheet"),
  offsetX: byId<HTMLInputElement>("offsetX"),
  offsetY: byId<HTMLInputElement>("offsetY"),
  offsetHalf: byId("offsetHalf"),
  offsetCancel: byId("offsetCancel"),
  offsetConfirm: byId("offsetConfirm"),
  adjustPanel: byId("adjustPanel"),
  adjustPanelHead: byId("adjustPanelHead"),
  adjustPanelTitle: byId("adjustPanelTitle"),
  adjustParamsBody: byId("adjustParamsBody"),
  menuReference: byId("menuReference"),
  menuResetBrushRack: byId("menuResetBrushRack"),
  menuForcePwaReset: byId("menuForcePwaReset"),
  menuSmoothDev: byId("menuSmoothDev"),
  // 参考窗 DOM 归 <wp-reference-window> 组件 shadow（C9）；宿主只剩文件 input
  referenceFileInput: byId<HTMLInputElement>("referenceFileInput"),
  galleryFull: byId("galleryFull"),
  galleryAddBtn: byId("galleryAddBtn"),
  galleryAddPopup: byId("galleryAddPopup"),
  galleryTrashBtn: byId("galleryTrashBtn"),
  galleryTrashBar: byId("galleryTrashBar"),
  galleryTrashBack: byId("galleryTrashBack"),
  galleryTrashMenuBtn: byId("galleryTrashMenuBtn"),
  galleryTrashMenuPopup: byId("galleryTrashMenuPopup"),
  galleryEmptyTrashLocalBtn: byId("galleryEmptyTrashLocalBtn"),
  galleryEmptyTrashCloudBtn: byId("galleryEmptyTrashCloudBtn"),
  galleryAsideTitle: byId("galleryAsideTitle"),                 // 回收站 / 备份箱共用的 bar 标题（gallery 0.5.0 搁置区，2026-10-21）
  galleryEmptyAsideLocalLabel: byId("galleryEmptyAsideLocalLabel"),
  galleryEmptyAsideCloudLabel: byId("galleryEmptyAsideCloudLabel"),
  galleryMenuBackupBox: byId("galleryMenuBackupBox"),           // 图库菜单「备份箱」入口
  addNewFolder: byId("addNewFolder"),
  addNew: byId("addNew"),
  addImportPhoto: byId("addImportPhoto"),
  addImportClipboard: byId("addImportClipboard"),
  cloudIconBtn: byId("cloudIconBtn"),
  cloudAccountPopup: byId("cloudAccountPopup"),
  cloudAccountInfo: byId("cloudAccountInfo"),
  galleryCurrentInfo: byId("galleryCurrentInfo"),   // P3 图库管理面（gallery-manage-ui）
  galleryConnectBox: byId("galleryConnectBox"),     // 2026-08-30 重构：动态项区（连接选项/切换/重新连接）
  galleryDetachBtn: byId("galleryDetachBtn"),       // = 断开连接（卸库+退出登录）
  cloudRefreshBtn: byId("cloudRefreshBtn"),
  galleryFootUsage: byId("galleryFootUsage"),
  galleryFootVersion: byId("galleryFootVersion"),
  galleryMenuBtn: byId("galleryMenuBtn"),
  galleryMenuPopup: byId("galleryMenuPopup"),
  galleryMenuVersion: byId("galleryMenuVersion"),
  galleryMenuForceUpdate: byId("galleryMenuForceUpdate"),
  menuGenAI: byId("menuGenAI"),
  galleryMenuLock: byId("galleryMenuLock"),
  galleryMenuChangePw: byId("galleryMenuChangePw"),   // 2026-09-09 换密码入口
  galleryMenuForgetPw: byId("galleryMenuForgetPw"),   // 2026-10-17 忘记这台设备记着的密码
  galleryMenuBackup: byId("galleryMenuBackup"),   // #18 全库备份入口（2026-08-28）
  newDocSheet: byId("newDocSheet"),
  newDocName: byId<HTMLInputElement>("newDocName"),
  newDocCustomRow: byId("newDocCustomRow"),
  newDocW: byId<HTMLInputElement>("newDocW"),
  newDocH: byId<HTMLInputElement>("newDocH"),
  newDocConfirm: byId("newDocConfirm"),
  newDocCancel: byId("newDocCancel"),
  menuRename: byId("menuRename"),
  // timelapse（宣发轮 2026-08-19）
  menuTimelapse: byId<HTMLButtonElement>("menuTimelapse"),
  menuTimelapseState: byId("menuTimelapseState"),
  tlRecChip: byId<HTMLButtonElement>("tlRecChip"),
  tlRecLabel: byId("tlRecLabel"),
  tlPanel: byId("tlPanel"),
  tlPanelHead: byId("tlPanelHead"),
  tlPanelBody: byId("tlPanelBody"),
  tlPanelClose: byId<HTMLButtonElement>("tlPanelClose"),
  // menuSaveAs 已删（2026-08-21）：另存为并入「导出与另存」hub（export-import-menu 的 choice sheet）
  menuRevertToOpen: byId("menuRevertToOpen"),
  menuEncrypt: byId("menuEncrypt"),
  menuEncryptLabel: byId("menuEncryptLabel"),
  menuLockEdit: byId("menuLockEdit"),
  menuNotRead: byId("menuNotRead"),
  menuNotReadCount: byId("menuNotReadCount"),
  topEncLock: byId("topEncLock"),
  menuPixelGrid: byId("menuPixelGrid"),
  menuDocGrid: byId("menuDocGrid"),           // #10 主栅格开关
  menuDocGridCell: byId("menuDocGridCell"),   // #10 主栅格尺寸…

  menuFps: byId("menuFps"),
  menuCheckUpdate: byId("menuCheckUpdate"),
  oraFileInput: byId<HTMLInputElement>("oraFileInput"),
  toolBtns: [...document.querySelectorAll<HTMLElement>(".tool[data-tool]")],
  activeSwatch: byId("activeSwatch"),
  // 浮动色板
  colorPanel: byId("colorPanel"),
  colorPanelHead: byId("colorPanelHead"),
  colorPanelClose: byId("colorPanelClose"),
  colorPanelBody: document.querySelector("#colorPanel .float-panel-body"),  // 色轮 Vue 组件挂载点
  // clear sheet
  // （update toast 2026-09-02 C7 退役：通知走 ui/notice.ts）
};
