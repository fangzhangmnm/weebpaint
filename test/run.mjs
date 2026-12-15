// WeebPaint 专属测试入口（store/cloud-sync/provider 契约在 lib 的 test/，这里只留 WeebPaint vendored adapter）。
import "./dom-shim-first.mjs";   // **必须第一**：在任何 import-Vue 之前装 DOM shim（见该文件头注释）。
import { run } from "./runner.mjs";
// 2026-09-10 收货 @internal/gallery：resume-slate / gallery-registry / library-backup / gallery-attachment / cloud-image-model / change-password /
//   gallery-model / boot-restore / gallery-view-model / frame-gate / first-frame-watchdog / diag-log 十二份契约测试随模块搬进包（internal-gallery/test/，153 绿），本仓不再重跑。
import "./editor-session.test.mjs";   // 家族共享模块 editor-session 生命周期编排（mock store+editor）
import "./checkpoint-policy.test.mjs";
import "./clipboard-policy.test.mjs";     // v0.9.22 剪贴板正宫化：双击 Ctrl+C 判窗 + 大图护栏阈值（spec 20260819）
import "./edit-mode-transient.test.mjs";  // v0.9.22 连贴收口=commit 钉子（applyPendingTransient 语义）
import "./local-file-session.test.mjs";   // v0.9.24 无地本地文件：WeebPaint 痕迹检测（原位 vs 导入 分流）
import "./doc-home.test.mjs";             // P1 2026-08-26 一画一家：keeper 单持权 + (家×动作) 保存派发矩阵（verdicts §4-P1）
import "./naming.test.mjs";               // P1 命名器官：yyyymmdd-hex4 / 下载分钟戳（verdicts §2.1 三粒度）
import "./crash-store.test.mjs";          // P2 T-crash 库：pending 拒删/原子领养/单帧覆盖（verdicts §2.2 契约钉）
import "./device-rack-slot.test.mjs";         // A2 终案：无库笔架 device 槽（reload 不丢/防抖/降级诚实）
import "./flow-lock.test.mjs";            // v0.12.0 attach/detach 单飞道（boot 领养×redirect 续办交错根除，案卷 20260830）
import "./app-prefs.test.mjs";            // P5 preferences 门面：scope 路由（device/gallery/session）+ 播种幂等
import "./brush-rack-migrate.test.mjs";
import "./engine-registry.test.mjs";
import "./registry.test.mjs";
import "./resolved-brush.test.mjs";
import "./pointer-gesture.test.mjs";
import "./pointer-gesture-parity.test.mjs";   // 2026-09-29 参考窗抽库后手势三角有两份：对拍守漂移
import "./crop-geometry.test.mjs";
import "./canvas-templates.test.ts";  // 画布尺寸模板 json SSoT：契约 + 「一份表喂新建和裁切两个面」
import "./deploy-assets.test.mjs";    // runtime fetch 的根 asset 必须同时进 SW 预缓存和 deploy.yml 白名单
import "./shape-geometry.test.mjs";   // 形状笔几何层（ADR-0005）：吸附/视口相对矩形/圆弧拟合(max范数+winding)/采样
import "./shape-brush.test.mjs";      // 形状笔引擎（ADR-0005；2026-09-18 回滚复活）：恒压 / taper 覆写 / 三子工具几何 / 约束 / cancel / pixelMode
import "./perspective-frame.test.mjs"; // 透视 frame（ADR-0006）：两角定形/homography/chart ε 护栏/snap 方向
import "./pixel-conic.test.mjs";       // 像素透视圆：Zingl 有理二次 Bézier conic（双向 Hausdorff 验证）
import "./polygon-lasso.test.mjs";     // 多边形套索：整数扫描线栅格器 + 会话两级 abort
import "./similar-select.test.mjs";    // v0.7.21 同色全图内核 + OKLab/RGB 颜色度量（color-dist）
import "./ramp-seg.test.mjs";          // v0.7.22 ramp-slider 分段步长模式（与 brush-size 段表互证）
import "./sel-pen.test.mjs";           // v0.7.25 选区笔：变体装配 + disc 同核光栅 + 引擎动力学全链
import "./iso-frame.test.mjs";         // isometric 透视模式：纯平行三轴/仿射度量/box
import "./page-title.test.mjs";        // 网页标题只是 WeebPaint（user 2026-10-14）
import "./deployment-guard.test.mjs";  // 部署方式只认一次 + policy = 家族规则书 §2 逐格 + 每个开关有消费者 + SITE_URL 一处（2026-11-03 工单 B）
import "./store-ui-rename-old.test.mjs"; // store 2.2.2 改名面：照抄 gallery 三句、人没点不回答、库在等答案时不动旧的（2026-11-03 工单 B2）
import "./legacy-app-db.test.mjs";      // 老库 weebpaint → 带前缀新库的一次性搬家：条数相等、老库删、没老库不建、可重复跑、失败留着（2026-11-03 工单 B2）
import "./cpu-tile-pool.test.mjs";
import "./soft-gl2-port.test.mjs";   // C8 SoftGl2Port：真消费类（栅格/合成/烤定）无 GL 跑通 + 对表纪律
import "./kernel-boundary.test.mjs";   // 2026-11-10 CatsUp 贴图主线 0-1：画画内核的边界 + 「内核自己的测试」名单（test/kernel-tests.json）不过时
import "./gl-port-shared-guard.test.mjs";   // 2026-11-10 CatsUp 贴图主线 0-4：共用画面时碰 GL 的方法先归位 + 没有页面元素上传
import "./fill-lockalpha.test.mjs";  // v0.9.12 lockAlpha 真 atop：α 不动/α=0 不写隐形色/erase 不受锁（fill 像素路径首次进 npm test）
import "./defringe.test.mjs";        // v0.9.13 导出贴图防黑边：α=0 回填边缘色 + PNG 往返保底
import "./defringe-paths.test.mjs";  // #3 对账：mergedimage.png / Blender push 现状不 defringe（默认值归 #5）
import "./ledger-lint.test.mjs";     // 2026-09-07 待办总账索引 lint：编号唯一 / 格式 / 指针存在 / #n 引用不指空
import "./export-bg.test.mjs";       // v0.9.14 导出底色：flattenToBg 数学 + parseExportBg 防御收口
import "./alpha-audit.test.mjs";     // #7 导出 alpha 护栏：正常/事故两类夹具床（判据与阈值的锚）
import "./background-sync-jobs.test.mjs";
import "./undo-stack.test.mjs";             // T1 workpiece v2（ADR-0008）：令牌/collector/自反 swap/配额/双计数
import "./layer-tiles.test.mjs";            // T2 像素组件：写时扣押（Krita memento）/verbs/computed 白名单+双捕获/no-op 守卫（pixel-tx-noop 后继）
import "./history.test.mjs";                // T5 History 编排器：withPoint 聚合/嵌套回滚/不可恢复协议（前身 legacy-bridge.test）
import "./hosted-steps.test.mjs";           // 2026-11-10 贴图主线 0-2：步交给宿主的栈（HostedSteps）——顺序把关、并步、不可恢复、后端注入口
import "./hosted-steps-guard.test.mjs";     // 0-2 的两条守卫（扫源码，不进内核名单）
import "./layer-tree-json.test.mjs";            // T3a 层树 json 组件：换根收集/tileset 引用计数（删组泄漏回归锚）/verbs/setActive 不记账
import "./painting-workpiece.test.mjs";     // T3b-1 树模式：load 令牌灌入（旧 doc 随 record 驱逐）/exportData 冻结往返/addGroup
import "./doc-resize.test.mjs";
import "./float-ops.test.mjs";     // S6：float 入 workpiece（lift/transform/reject/accept 整链 + 所有权/驱逐）
import "./undo-stack-integrity.test.mjs";   // v0.7.35 栈引用完整性（import 越狱病理钉子 + 合规形状 + v0.7.41 单整点）
import "./workpiece-layer-tree.test.mjs";   // v0.8.1 S1 LayerTree 门面（写即记账/treeTx/装配纪律；≠ layer-tree.test 的 doc 树模型）
import "./layer-ops-undo-fuzz.test.mjs";     // 2026-10-10 图层结构操作 × 撤销随机序列（拆分/组合并为图层后撤销炸「layer gone at undo swap」回归锚）
import "./selection-preview.test.mjs";      // v0.8.2 S2 选区写面锚（T5 换纯 v2：预览 tx 收编组件 + withPoint 记账）
import "./store-absent.test.mjs";           // v0.8.7 B 骑士：null-store/内存 collection/dormant auth + 子进程 nostore boot smoke
import "./sw-strategy.test.mjs";
import "./liquify-bbox.test.mjs";
import "./liquify-docspace-mask.test.mjs";
import "./liquify-group.test.mjs";        // 2026-08-28 液化对图层组：共享位移场逐叶重采样 + 一步 undo + 组能力门
import "./timelapse.test.mjs";       // 宣发轮：取景框/平采样闸门/帧合成/mux↔demux round-trip/录制态自愈/编码器注入槽（spec=ai-docs/20260819-timelapse-spec.md）
import "./timelapse-ora.test.mjs";   // timelapse×ora：entry 进出/顺序契约（thumbnail 恒最后）/DocState 整链 round-trip
import "./ora-references.test.mjs";       // 参考目录 × ora（format 3）：目录原样进出 / thumbnail 垫尾 / 停写非点 weebpaint/
import "./format-layout.test.mjs";        // 2026-09-29 持久化立宪：布局归一化表 + 子结构版本链
import "./format-samples.test.mjs";       // 2026-09-29 持久化立宪：冻结样本往返（老文件永远能开、语义无损、写成当前布局）
import "./format-migrate.test.mjs";       // 2026-10-21 格式版本纪律 F-69：拍子表 / 判决 / 迁移链 / desk·录像直通袋 / 笔架咽喉
import "./format-ora-unreadable.test.mjs";   // ORA 4 工单第 2 刀：读不了的图层只拒读这一层、没人认领的 entry 带着
import "./painting-background.test.mjs";   // ORA 4 工单第 4 刀：背景的数据、合成、读写
import "./format-stack-xml-unknown.test.mjs";   // 2026-10-21 审计第 1 条：stack.xml 未知属性 / 子元素读写会丢（钉住；靠 app 版本号那层兜）
import "./editor-session-write-gate.test.mjs";
import "./editor-session-edit-lock.test.mjs";   // 2026-11-08：保存这一层的锁（家族「源文件原则上只读」）
import "./edit-lock.test.mjs";   // 2026-11-08：开着的画锁没锁 + 界面的只读锁 + 写门
import "./edit-lock-guard.test.mjs";   // 2026-11-08：解锁只在人的手势里（结构守卫）
import "./app-version.test.mjs";                 // parseAppVersion 全序（较新 app 写的画那一层的判据；2026-10-21 审计恢复）  // 2026-10-21 审计第 6 条：覆盖前确认的最后一道 = editor-session persist 的 mayWrite 闸
import "./reference-transcode.test.mjs";  // 0830 参考图压缩政策纯函数（1024² 面积/豁免/拍平白底）
import "./reference-icons.test.mjs";      // 0830 参考窗图标 SSoT：id 全在 sprite（零自绘几何那条 2026-09-29 随组件搬进库仓）
import "./resample-bytes.test.mjs"; // 字节重采样：面积平均严格box/alpha加权/限幅
import "./png-codec.test.mjs"; // PNG 接缝（UPNG 内脏）：低α无损roundtrip/pHYs
import "./password-verifier.test.mjs";
import "./remember-password.test.mjs";   // 2026-10-17 在这台设备上记住密码（≤ 30 天）
import "./csp-guard.test.mjs";
import "./storage-whitelist.test.mjs";   // 2026-10-21 持久层显式白名单（家族规程；CLAUDE.md 同名表）
import "./vue-templates-compiled.test.mjs";   // #89：模板生成物不过期 / 无 eval / 组件里不许长回 template:           // 2026-10-17 CSP 逐条钉死
import "./deploy-list.test.mjs";           // 2026-10-17 新根文件要进部署清单
import "./liquify-bilinear.test.mjs";
import "./liquify-bicubic.test.mjs";
// ── 新引擎红线对抗 battery（2026-07-12 从 JRP 按模块测试移植；旧 store-flow/store-p0-batch 等 import 已删的
//    monolithic store.ts、早成孤儿不跑 → 这批直接验新模块的红线：If-Match/parentBase/conflict→backup/move-aside/… ）──
import "./name-normalization.test.ts";   // P4: 身份在赋值处归一化（非单射的 sessionFileName）
import "./app-state.test.mjs";            // 2026-07-14 app-state struct 门面：冷字段直读写 collection（不落 RAM）+ push/pull
import "./editor-state.test.mjs";         // 2026-07-14 desk struct：默认/setDirtyFlag/Serialize 往返/Unserialize 容错/reset
import "./verbs.test.mjs";                // 2026-09-06 ADR-0012 顶栏动词表：路由自洽/mode 反推/图标与 i18n 齐全
import "./verb-segment.test.mjs";           // 2026-09-06 晚 ADR-0012 修订 ③：上下文条左段子工具栏
import "./select-field-icon.test.mjs";   // 2026-09-09 修订 ④：SelectItem.icon → 钮面图标随当前项走（手指位子工具下拉）
import "./select-field-face.test.mjs";   // 2026-09-11 钮面三档（label/short 定宽缩写/icon）+ 角落小三角
import "./icon-sprite-inline.test.mjs";   // 2026-09-09 index.html 内联 sprite 与 assets/icons.svg 对账（v0.14.1 漏贴 finger-paint 病例）
import "./color-model.test.mjs";
import "./brush-size.test.mjs";
import "./drag-value.test.mjs";   // 拖动核纯状态机（v0.7.8）：shift 细调相对累积/无缝切换/clamp
import "./anim-curve.test.mjs";   // 2026-09-05 Unity 式关键帧曲线数学（clampedAuto 不过冲/constant 阶跃/verb/wrap/sanitize）
import "./curve-editor.test.mjs"; // 2026-09-05 曲线编辑器皮：把手几何互逆/＋🗑 规则/键盘微调 + dom-shim 构造不抛
import "./color-ramp.test.mjs";   // 2026-09-05 色带：constant 二分 LUT 精确/sRGB·OKLab 端点回归/verb + 渐变映射 kernel（luma 查表、alpha 原样、mask）
import "./ramp-editor.test.mjs";  // 2026-09-05 色带编辑器皮：256 段硬边渐变串/插入位置/hex + dom-shim 构造不抛
import "./pressure-curve.test.mjs"; // 2026-09-05 压感曲线：LUT 恒等/gamma 回落/常数=无压感/笔刷 JSON 可选键透传（resolveBrush·smudge）
import "./brush-settings-model.test.mjs";
import "./brush-rack-view.test.mjs";
import "./brush-rack-reactive.test.mjs";   // ★笔架↔collection 绑定回归（v415 漏接过）
import "./builtin-brushes.test.ts";        // 出厂笔数据契约 + 「固定」变体 = 原笔逐字拷贝仅三 coeff 归零（2026-08-28 笔压 toggle sunset）
import "./pointer-route.test.mjs";
import "./pressure-probe.test.mjs";     // 2026-09-02 压感自诊探针：pen-flat / absolute-mouse 判定边界 + 鼠绘零误报钉子
import "./md-lite.test.mjs";            // 2026-09-02 in-app 说明书极简 md 渲染：转义先行/块/行内
import "./panel-gizmo.test.mjs";        // 2026-09-02 浮窗把手深模块：视口钳制纯函数 + 拖动/缩放把手接线
import "./floating-window.test.mjs";    // 2026-09-02 C2 浮窗深模块：出血区地板纯函数/z 栈/transient 去留/restore·open·视口钳制
import "./interaction-lock.test.mjs";   // 2026-09-02 C8 交互锁：白名单策略表 + 运行时 + busy 期开对话框 throw
import "./sheet.test.mjs";              // 2026-09-02 C3 Sheet 系统：单 backdrop / 栈与 band / 与交互锁 / dismiss
import "./stroke-input-smooth.test.mjs";
import "./stroke-smoother.test.mjs";
import "./stroke-session.test.mjs";
import "./stroke-shadow.test.mjs";
import "./selection-morph.test.mjs";
import "./selection-tiles.test.mjs";       // S5：gray8 tile 选区底座（布尔/所有权/ants/SelectionComponent）
import "./pending-fill.test.mjs";         // T4c：PendingFill 组件（预览换色可撤/笔刷色不被 undo 碰）
import "./persp-component.test.mjs";      // T4d：PerspComponent（doc 变换 remap 记账，信封退役）
import "./flood-select.test.mjs";
import "./gap-flood-morph.test.mjs";         // 2026-09-06 容隙形态学内核「细部整块归属」（handoff 20260906-gap-closing）
import "./flat-coloring-partition.test.mjs";  // 线稿分区管线（论文 Fourey-Tschumperlé-Revoy）：EDT/曲率端点/样条闭合/label map/线下瓜分
import "./flat-coloring-oracle.test.mjs";     // 线稿 oracle 接缝：tap→Selection + contentRev 缓存失效
import "./magic-drag.test.mjs";        // 魔棒 drag 连续选：多区累积/跳过已盖点/一笔一 undo/cancel 无痕
import "./fill-mode.test.mjs";
import "./tok-ucsur.test.mjs";           // v0.5.35 tok→UCSUR 转写四条件+escape 规则           // v0.5.11 填充模式：active 谓词/开关事件（像素正确性在 gl-smoke fillParity）          // v0.5 #22/#31 flood 内核 + compose 非消费语义（v0.5.11 桶退役，内核归魔棒）
import "./floating-transform.test.mjs";
import "./bspline.test.mjs";   // 预滤波 B 样条插值（多次变换保锐核）：插值性/单位分解/vs CR 累积误差
import "./rotsprite.test.mjs";  // RotSprite 像素完美：EPX 规则手算/级数预算
import "./editable-leaf.test.mjs";          // Slice 4：requireEditableLeaf 单谓词（组/隐藏 gate）
import "./doc-rotate.test.mjs";             // v258 逆时针旋转 90°（bbox 公式 + 4 次恒等 + 方向）
import "./doc-offset.test.mjs";             // 偏移接缝（环绕）：像素环绕映射 + 恒等性 + selection bbox
import "./doc-mergedown-clip.test.mjs";     // v258 剪裁层向下合并（dst-in 裁基底 + 链内保剪裁 + 拒绝反向）
import "./layer-cap-budget.test.mjs";        // v339 动态字节预算图层上限（预算内放硬顶 / 达预算冻结 / 模式档 countMat）
import "./brush-collect-stamps.test.mjs";    // Stage 3：brush.collectStamps GPU stamp-list 出栈（复用手感数学 / 椭圆透传 / pixelMode null）
import "./brush-dwell-pressure.test.mjs";   // 2026-09-06 起笔静止期不积压感（墨点案）
import "./stroke-core-golden.test.mjs";     // 2026-11-10 贴图主线 0-6：一笔的手感拆出来之前冻的样本（主门）
import "./stroke-core.test.mjs";
import "./dirty-rects.test.mjs";             // 1-4d 第 6 条：一帧改到的那几块整理成两两不相交的单子            // 0-6 一笔的手感不管几维：三维间距 / 单位 / 断开 / 定型 / 停顿
import "./incremental-composite.test.mjs";    // 1-4d 第 6 条：增量合成 = 整张重合（随机层栈 × 随机改动，逐像素）
import "./gl-board-dispose.test.mjs";         // 0-3a 画板退租：建的纹理全删、借的离屏图全还、arena 退租（以前只在 kernel-tests.json、CatsUp 那边跑，这里漏登记了）
import "./gl-board-sleep.test.mjs";           // 施工单十九第 2 刀：画板睡和醒 + 几块画板合用一个图块池（八条）
import "./host-overlay.test.mjs";             // 宿主画好的薄层（host overlay）进合成 / 落层（以前只在 kernel-tests.json 里）
import "./host-external.test.mjs";            // 宿主的外部纹理（wrapExternal）（以前只在 kernel-tests.json 里）
import "./frame-demand.test.mjs";             // 一帧要多少片 → 池先长（以前只在 kernel-tests.json 里）
import "./bake-cells.test.mjs";              // 1-4d 第 8 条：落层只读回报的格 = 读整个方框（逐字节）；报漏了 / 假叠法查得出
import "./bake-scope.test.mjs";              // K2：落层那一遍只合方框外扩到图块边 = 和整张合逐字节一样；着色器逐点守卫
import "./ora-ids.test.mjs";                 // .ora 图层 id：读到不是数的当没有、写的时候没 id 不写属性 + 像素文件名不撞（CatsUp v0.19.60 的空白画样本）
import "./ora-ids-unchanged.test.mjs";       // ora 图层 id 那一改：仓里的 ora 样本解开再编，stack.xml 和条目名单和改之前一样（金样本）
import "./stroke-core-guard.test.mjs";      // 0-6 守卫（扫源码，不进内核名单）
import "./layer-composite.test.mjs";        // deep module A：clip 基底解析（同级/链共基底/基底隐显/组作基底）
import "./tile-geometry.test.mjs";          // tile 几何纯函数（自 tile-store.test 迁出）
import "./gpu-tile-pool.test.mjs";          // S7：GPU tile 池（fake backend；pin 两档/批次/grow/leaky-GPU 对抗）
import "./tile-bridge.test.mjs";            // S7：cpu-gpu-tile-bridge（身份去重/purgeDead/FBO 切片）
import "./render-plan.test.mjs";            // S7b：render-plan 分区 golden（prefix/iso 并段/clip pin/pass-through 展开）
import "./tile-pixels.test.mjs";
import "./blend-glsl.test.mjs";             // WebGL2+tiling Stage 2：12 blend GLSL 生成（像素 parity 在 npm run smoke）
import "./gl-compose-plan.test.mjs";        // WebGL2+tiling Stage 2：clip 基底解析 + 组隔离判定（与 layer-composite 对齐）
import "./gl-doc-bridge.test.mjs";       // WebGL2+tiling 接 board：doc 树→CompNode 翻译 + safeMode
import "./ora-tree.test.mjs";               // batch 2 step3：ORA 嵌套组序列化（buildStackXml↔parseStackXml + id + active 往返）
import "./weebpaint-backend.test.mjs";       // C7：WeebPaintBackend 装配（born-loaded 工厂/逐字节 round-trip/多 backend 并发/dispose/onChange）
import "./backend-stroke.test.mjs";         // C8：stroke 档口（一笔一步/no-op/cancel 无痕/单令牌墙/决定论/pixelMode/erase——SoftGl2Port 全链）
import "./filter-gate.test.mjs";            // C8：filter 档口（kernel 清单/参数重算一步落层/重算不累积/identity 不占步/cancel 无痕/单令牌墙/选区 mask）
import "./mcp-redteam.test.mjs";            // C8：MCP server 红队（spawn 真子进程走 stdio JSON-RPC——握手/全动词流程/决定论穿墙/敌意输入不死）
// app-boot 必须是套件里**第一个**触发 Vue 求值的测试：Vue（vue.esm-browser）在 module-eval 时把
// document 缓存成 module 级 const（createText 等用它）。boot-smoke 装了 DOM shim 后才 import app.js，
// 故 Vue 求值时 document 有效（=shim doc）；若让别的 import-Vue 的测试先跑（node 无 document），
// Vue 缓存 doc=null，boot-smoke 里 Vue mount 即 `null.createTextNode` 炸。current-brush 故排其后。
// app-boot 于 v417 **重新注册**（v415 查明它从没跑过）。当时的阻塞：boot 装的全局 `wp:adjsize` 监听
//   拆不掉 → dial-controls 派发的键盘事件被处理两次（12→14 而非 13）。dom-shim 是套件级单例、二次
//   install 是 no-op，所以 uninstallDomShim 救不了。
//   止血修法：app.ts 把 bindSizeKeyboard 的 disposer 收进 globalThis.__wpBootTeardown，
//   app-boot.test.mjs 的 finally 里调掉。它**必须排在 dial-controls 之前**（上面 Vue 求值顺序那条约束）。
//   ⚠ 这不等于 boot 可拆卸：全 app 还有 20 个模块 57 处 addEventListener 没有 disposer。将来若又出现
//   "注册 app-boot 就有别的测试挂"，先怀疑又一条没拆的全局监听，别直接把 app-boot 摘掉了事。
//   完整方案（子进程 vs 全面 disposer 化）见 ai-docs/reports/20260718-boot-disposability-and-test-infra.html。
import "./app-boot.test.mjs";        // 组合根 boot smoke：22×initX + 5×Vue mount + reactive flush 全程不抛。
import "./context-toolbar.test.mjs";   // 2026-09-02 C4 顶栏条登记表守卫（跑在 app-boot 之后：各 owner init 已登记）
import "./timelapse-panel-z.test.mjs";  // 录制窗接进 surfaces window band：开窗即置顶 + 点窗即置顶（user 2026-08-23）。
                                        // 排在 app-boot 之后：它同样动态 import app 侧整链（见该文件头注释的污染说明）。
import "./i18n-localize-dom.test.mjs";  // v421：data-i18n 桥不得冲掉内联 <svg><use> 图标（v419 出过）。
import "./editor-session-safety.test.mjs";   // v417 止血：开文件事务性 / 保存失败不宣布干净 / create 标记 per-name。全是曾会丢画的路径。
import "./dial-controls.test.mjs";   // dial 写入 setSize/setOpacity + 键盘 [ ] 段量化调粗。
import "./current-brush.test.mjs";   // currentBrush 反应式接线 + 纯度。v415 发现它一直**没被注册**=从没跑过。
import "./editor-state-restore.test.mjs";   // adoptLoadedDoc 的 toolStates 反序列化下沉（v98 兼容）。
import "./color-cluster.test.ts";    // v0.7.9 按颜色拆分：确定性 k-means + 硬分配（分片互斥 ∪=原字节）。
import "./color-name.test.ts";       // v0.7.10 颜色命名：xkcd top-120 表完整性/四语互异 + OKLab nearest + 四语 parse。
import "./effective-pressure.test.ts";   // 2026-09-02 压感取值纯函数：coalesced 样本无 pressure 回退派发事件（iPad 测试者无压感案）。
import "./settle-hold.test.ts";             // 2026-09-05 更新通知/reload 等 auth boot 落地（holdUntilSettled 契约）
import "./pressure-level.test.ts";          // 2026-09-05 压感四档（无/弱/中/强）纯函数 + 当前档
import "./color-mix.test.ts";               // 2026-09-05 混色空间（srgb / oklab 保色度 / 颜料谱 WGM）
import "./smudge-engine.test.mjs";          // 2026-09-05 手指/涂抹引擎（smear/dull/paint，premult，夹 doc，选区，lockAlpha）
import "./smudge-plugin.test.mjs";          // 2026-09-05 手指插件：ResolvedBrush→设置映射 + Filter brush 契约跑一笔
import "./smudge-wet.test.mjs";              // 2026-09-06 湿画笔补全（稀释/压感反向/多分辨率/记忆解耦；handoff 20260906-wet-brush）
import "./smudge-golden.test.mjs";          // 2026-09-18 手指 GPU 化轮：旧 CPU 引擎录的 golden 锚（fixtures/smudge-golden.json），新引擎 ±2/255 对拍
import "./liquify-golden.test.mjs";         // 2026-09-19 液化 golden 锚（fixtures/liquify-golden.json，旧 CPU 引擎录）；GPU 版 ±2/255 对同一张表
import "./region-programs.test.mjs";        // 2026-09-18 区域程序 GLSL ↔ CPU 孪生：注册表全覆盖 + 各 program 语义单测（SoftGl2Port）
import "./region-stroke.test.mjs";          // 2026-09-18 RegionStroke：装载 W 往返精确 / 空叶 / 选区 / dirty→overlay / caps 守卫 / 读写冲突 / dispose
import "./region-commit.test.mjs";          // 2026-09-18 区域程序提交链：RegionStroke → bakeStamps(replace overlay) → applyRegionDiff → 叶像素往返逐字节
import "./gl-group-clip.test.mjs";         // 2026-10-13 #79 剪贴蒙版以组为底：组体合成段当蒙版，组底 == 叶底逐字节、隔离组、两叶并集、空组无基底
import "./stroke-session-region.test.mjs";  // 2026-09-18 StrokeSession preview="region" 生命周期（fake deps）：open/setRegion/commit/dispose/cancel/失败路径
import "./color-brush-premul.test.mjs";     // 2026-09-05 滤镜笔混回图层末步预乘（模糊黑边残留回归）
import "./color-brush-spacing.test.mjs";    // 2026-09-05 晚 模糊/锐化间距地板 10%（user「有模糊的话改回10%」；大滤镜笔性能）
import "./color-brush-wash.test.mjs";       // 2026-09-06 模糊/锐化 wash 幂等：来回描 = 描一遍 / 满覆盖处 = 一次滤波 / 密疏间距同值（议程 §E）
import "./color-mix-lut.test.mjs";          // 2026-09-06 sRGB 传递函数 LUT 层 1：fast 版误差 < 1/255（议程 §H）
import "./smudge-rack.test.mjs";            // 2026-09-05 手指笔架别名/默认小滤镜笔/出厂 spacing 自愈

console.log("\n  WeebPaint —— vendored OneDriveProvider 适配验收（lib 契约在 sync-store/test/）\n");
await run();

// ── tile 句柄泄漏门（v0.10.9）：CpuTilePool 的泄漏 assert（FinalizationRegistry）曾只在进程
// 退出时打 console——「不红测试的告警」在套件里躺了很久没人认领（broken windows）。这里在全绿
// 之后强制 GC + 排水 finalizer，把泄漏升级成 exit 1。需要 --expose-gc（npm test 已带）；
// 裸跑 node test/run.mjs 时门静默跳过（别让本地随手跑变红）。
if (globalThis.gc) {
  const { setTilePoolLeakReporter } = await import("../src/backend/tiles/app-tile-pool.ts");
  const { CpuTilePool } = await import("../src/backend/tiles/cpu-tile-pool.ts");
  setTilePoolLeakReporter((info) => { console.error("  [leak-gate] " + info); });
  for (let i = 0; i < 3; i++) {   // 多轮：句柄→registry 回调可能链式解除可达
    globalThis.gc();
    await new Promise((r) => setTimeout(r, 30));
  }
  // 2026-11-09（家族周账 F-190）：数的是整个进程一共报过几次——套件中途自然 GC 报的那些走 app 的上报口（app-boot 测试接的 reportError，
  //   日志里是「[wp] Error: [tile-pool] …」），以前不进这里的计数，push-prod 日志里躺了 10 行没人红。
  const leaks = CpuTilePool.leaksSeen;
  if (leaks) {
    console.error(`\n  [leak-gate] ${leaks} 个 TileHandle 泄漏（GC 时仍未 release）——去修拿了句柄没放的测试/代码`);
    process.exit(1);
  }
  console.log("  [leak-gate] 0 leaks");
}
import "./cloud-gate.test.mjs";   // 掉登录 / 没网闸门 + F-147 B + F-148（工单 G，2026-11-03 Opus）
import "./exit-rule.test.mjs";    // 加密作品的出门规则（工单 G2，2026-11-03 Opus）
import "./cloud-return.test.mjs"; // 回来时没传的分三种（工单 G2，2026-11-03 Opus）
import "./share-platform.test.mjs";   // 2026-11-09 F-111 黑匣子分享：只给手机 / 平板，桌面下载
import "./export-upscale.test.mjs";   // 2026-11-09 F-230 图片导出整数倍放大（像素画）
import "./sw-channels.test.mjs";  // 正式版 / 开发版壳缓存不互删（F-145）
import "./sw-redirect.test.mjs";   // 2026-10-14 离线壳：跳转响应原样交回（家族周账 F-28）
