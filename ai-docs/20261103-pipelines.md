# WeebPaint 代码流程图（pipelines）

> created 20261103 by Claude Opus 5.5 · as-of v0.14.52 / 2026-11-03
> **这份还不全**：家族 ritual（CLAUDE.md「代码流程图」）要求每个 TS 兄弟项目有一份，本仓之前没有。这里先写工单 G 碰到的两条：开机 / 醒来，什么时候推。笔触、合成这些以后碰到再补。

## 总图

```
开机 ──► prefsReady（按名册挂库）──► gate.run("boot", { before: 恢复上次的画 })
                                       没挂 OneDrive：跑 before，不罩
                                       挂着：罩 → before → 等 authBoot / 静默续签 → 问云端一次 → 放行
                                                                     ├ 真分叉 → 库的面（叠在罩子上）
                                                                     └ 续签失败 / 没网 / 8 s → 闸（重新登录 / 离线继续）
回前台 / pageshow ──► gate.run("wake")（30 s 内核过不罩；已选离线不罩）
```

## 哪个操作走哪条

| 操作 | 流程 | 亚种 |
|---|---|---|
| 开机，挂着 OneDrive | 闸门 | `before` = 恢复，也算超时（登录和恢复并行，恢复可能碰网） |
| 开机，文件夹图库 / 无库 / itch / 备用版 | 直接恢复 | 不罩 |
| 回前台 | 闸门 + `onForeground`（拉设置、快进） | 快进在途时闸门加入它 |
| 回线 | `onCloudMaybeBack` + 老的一串 | 选了离线：走 reconnect，老的一串在 `catchUp` 里补 |
| 打开 .ora（`intakeOraDoc`；v0.15.4） | 能原位写回 → `openLocalFile`（file 家）；不能 → 解码后看有没有图库 | 有 = `adoptAsNew`（gallery 家，首存进库），来的是加密容器 = `importSealed`（v0.15.5：容器原样写进库、读回来对过，再换画布）；没有 = `adoptAsTransient`（没有家，不自动存，按存走 `settleToFile`）|
| 从图片 / 剪贴板新建（`importImageAsNewDoc`；v0.15.4） | 解码、缩放 → 看有没有图库 | 有 = `newDoc`；没有 = `newTransientDoc({ from })`，一来就算有改动 |
| 没有家的画，之后连上图库 | `adoptTransientIntoGallery` | 带着名字的沿用（撞名加后缀）；加密的走 `saveAs`，封成容器再进库 |

## 闸门（`cloud-gate.ts` 状态机，零 DOM，单测；`cloud-gate-host.ts` 组装）

1. 罩子（`sheets.ts openSyncGate`，栈）+ 交互锁 `gate`。O(1)。开头 120 ms 不显形。
2. `before`：恢复上次的画（`session.restore` → `es.open`，O(画)）。和逃生、8 s 赛跑；口令面板 / 冲突面上停表。
3. 续签：等 `authBoot`，没登录就 `retrySilentSignIn`（一次 MSAL）。
4. 问云端（`session.checkCloudOnce`）：干净 → `refreshOpenDoc`（一次 fetchMeta；云端动了才下载，O(画)）；有没传的 → 库的 `open`（回执丢失自愈，真分叉才弹面）。同一轮面只问一次。
5. 放行：排空离线删除队列 + 看没传的（见「回来时没传的」）。实测没事时 112 ms（含第 2 步的本地读）。

选了离线：`user-offline.ts` 内存布尔接进 OneDrive 那家 store 的 `isOnline`，库零请求（文件夹图库不吃）。回来 = 续签 → `catchUp`：排空队列 + 拉设置 + 快进 + 提一条。**不自己批量推。**

**离线态回来**（设计稿 §3 硬要求，v0.14.54）：选了「离线继续」之后，`online` 事件 / 回前台 / 每 60 s（只在前台、浏览器说有网时）走同一个 `reconnect`：静默续签 → 问云端一次（`provider.getItemByPath`，不经 store，硬超时 8 s）→ 都通才清离线、补传、收条；不通什么都不弹，下一拍再试。碰多少：一次续签 + 一次很小的 Graph 请求，不随画涨。

## 什么时候推

> 2026-11-09（v0.14.66）：存盘模块里所有会写盘、会换身份的动作**排成一队**（保存 / 开画 / 改名 / 删除），前一个落地了下一个才开始；每一轮保存在起跑时钉住「存给谁」。所以：按存撞上在飞的自动保存 = 等它落地再完整存一遍并推；换画 = 上一幅真的存完、试推过才换。为什么 = 家族根 `ai-docs/20261109-editor-session-serialize.md`。

| 时机 | 落本地 | 推 |
|---|---|---|
| 人按「存」（`saveAndPush`） | ✓ | ✓，不脏也推 |
| 退出到图库（`flushAndPush`） | 脏才写 | 脏或待推才推 |
| 点「有新版本」，选「存好再刷新」 | ✓，不设时限 | 最多等 5 s，推不完就走 |
| 点「有新版本」，选「先不传」/ 够不着云 | ✓ | 不推 |
| 空闲 30 s（bg-jobs）、切后台、blur、pagehide | ✓（`persist(false)`） | **不推**（`pushOn: ["exit"]`；守卫核） |

每条写本地 = encode 全量，O(画)。

## 回来时没传的（`cloud-return.ts` 纯函数；`app.ts _offerOnce`；规则书第 15 条，v0.14.53）

开机放行 / 网回来 / 挂上库后走一遍，`dirty.count()` 为 0 就到此为止（碰多少：一次本地读）。不为 0：

1. `walkLibrary` 逐夹走一遍，找 `syncState === "float"`（从没传过）。碰多少：每夹一次云端列举 + 约 800 ms 等帧；随文件夹数涨，不随画的大小涨。
2. (b) 开着那份 `isPushOwed`（人按过存、没传成、之后没再改）且不是从没传过 → `flushAndPush` 续传，不问；每次回来都看。
3. `planReturn(剩下的脏, float 数)`，一页只走一次：
   - 没有 float → (c) 不传不问，常驻通知「N 份没传上去，在「要处理」列表里」+「去处理」。
   - 有 float → 面「有 A 份只在这台设备，现在传上去？」；还有别的脏就是「有 A 份只在这台设备，还有 C 份改过没传。现在全传？」。两键「现在传 / 稍后」，Esc = 稍后。
   - 现在传 = `dirty.pushAll()`（全仓这条自动路径的唯一调用点）；稍后 = 全部进列表，什么都不推。传完没传成的带名单 +「去处理」。

## 加密作品出门（规则书第 5 条，v0.14.53）

| 动作 | 字节 |
|---|---|
| 复制一份到图库 / 另存为（`saveAs`）| `sealForSaveAs` 封成容器再 `save`（库原样透传），本地、云端都是密文；锁着 = 拒，打不出容器 = 拒 |
| 存为本地加密文件（hub 主按钮）| `readEncryptedBytes`：原样搬 at-rest 容器 |
| 存为本地 .ora（这份是明文、没有加密）| 显式那一行，明文 |
| 导出图片 / psd | 按钮上写着那句话；格式天然明文；`.ora` 工程格式走这里也是容器 |
| 录像 mp4 | 下载前面上明说，取消不导 |
| 没有图库时打开的加密 .ora.zip：存成文件 / 下载 / 崩溃快照（v0.15.4）| `_packSessionContainer` 用这幅画自己的口令封成容器；口令不在 = 抛，不写明文 |

## 口令：图库的一把，和单幅自己的（v0.15.5）

> as-of v0.15.5 / 2026-12-29（Claude Code）。来由、边界、测试见 `20261229-drawing-passwords-review.md`。

| 动作 | 走哪 |
|---|---|
| 打开加密的画 / 口令对不上时人按存 | `unlockDrawing`：试记着的（解预览，O(1)）→ 试图库的 → 问。验过的交 `filePassword`：过得了图库的校验值 = 图库的；过不了 = 只归这一幅；图库没有校验值 = 只归这一幅，人勾了才设成图库的 |
| 存一幅加密的画（所有入口） | app 拿到的 store 都带 `seal-guard`：先拿现在的口令解原来那份的预览，解不开 = 抛，不写 → 同步库封容器（O(画)）→ 落盘 |
| 后台保存、口令对不上 | 状态行说明，改动留在内存里；不弹面板 |
| 更改图库密码 | 旧口令打得开的逐件重封；打不开的（有自己口令）不动，报件数 |

## 锁：图库里的画默认只读（修改锁；v0.14.59 起，v0.14.64 理成「一张表、各层都查」）

> as-of v0.14.64 / 2026-11-09（Claude Fable 5.1）。两个问题各只有一处回答：
> **这幅画锁着吗** = `src/edit-lock.ts` 的 `isEditLocked()`（现算，不记状态）：库开了 `lockByDefault` ∧ 开着的画住在图库里 ∧ 不是空白 / 刚新建还没首存的 ∧ 这台设备上没有活着的解锁；或者开着的是硬盘上的单个文件、这一次打开还没解。
> **这个操作锁着能做吗** = `src/edit-lock-table.ts` 那张表。键 = 操作的名字 = 写令牌的标签；列进去的是「看法」（现在两个：`layerVisible` 图层的眼睛，进文件；`selection` 选区，不进文件），没列的一律是内容。

各层怎么问（都拿操作的名字来问，不各写各的名单）：

| 层 | 在哪 | 怎么拿到操作的名字 | 被拒了怎样 |
|---|---|---|---|
| 指针 | `input.ts` 按下那一刻 → `interaction-lock.allows(intent, { op })` | `pointer-route.pointerOp(role, tool, floating)`：套索工具画选区 = `selection`；拖浮着的那块 = `floatTransform`；油漆桶 = `fill`；落笔 / 擦不细分（内容） | 不收，门闪一下 |
| 快捷键 | `input.ts` 快捷键表 → 同一个 `allows` | 每条自带 `op`（全选 / 反选 / 去选 / 多边形收尾 = `selection`；撤销重做 = 现算要翻的那一步）；复制两条标 `intent: "copy"` = 读 | 不收，门闪一下 |
| 面板按钮 | `edit-lock-door.ts` 捕获阶段 | 离被点元素最近的 `data-op`（`index.html` / `vue-templates.ts` 里标）：`view` = 不碰画，表里的看法 = 放，`content` 和别的 = 拦 | 点不动、门闪一下、淡一档（`styles.css` 一条规则） |
| 写令牌 | `Workpiece.writeGate` → `edit-lock.editWriteGate(label)` | 开令牌时 `begin(label)`；并进一个已经开着的令牌的每个微步，`History.withPoint` 再问一次（不许搭车） | 抛 `WriteRefusedError`；全局筛子翻成门闪一下 + 状态行 |
| 撤销 / 重做 | `History.undo / redo` → 同一个 `writeGate` | 要翻的那一步的标签（`UndoStack.peekLabel`）；几个不同名字的微步并成的一步，标签 = 名字用 `+` 连起来，表里查不到 = 内容 | 不动，门闪一下 |
| 保存 | `editor-session.persist` 的 `editLocked` | **不看表**：锁着 ∧（内存脏 ∨ 人按了存）→ 抛 `EditLockedError`、改动留在内存；只欠一推 → 不走保存 | — |
| 库 | `@internal/store` `lockByDefault` | **不看表**：没解锁 `file.save` 抛 `LockedError` | — |

- **看法锁着能动，但对文件一个字节都不写**：会话（`session-state.ts`）锁着时进来的变化一概不标脏、不留崩溃影子、不碰保存。进文件的看法（表里 `inFile: true`）过写门时由 `edit-lock.ts` 记一笔欠着，解锁那一刻会话用 `takeLookOwed()` 取走、转成待保存改动；只动过选区 → 解锁后还是干净的；没解锁就关掉 / 换画（标签 `load`）→ 欠的作废。导出 / 复制 / 另存为跟着眼前的样子。
- **油漆桶锁着整个不起作用**（`fill-mode.ts` `fillPreviewActive` 锁着恒 false）：不出预览、✓ 不出现、切走不落色也不清选区；解锁后预览自己回来。
- 换画 / 新建 / 还原（整份装入）：标签 `load`，写门永远放行；新建的首存库不拦，存成后库发一枚解锁。
- **解锁只在人点钮时发生**：画布顶上那扇门（`src/edit-lock-door.ts`，「接着改」「存一版再改」）和图库卡片菜单；`test/edit-lock-guard.test.mjs` 钉着 src 里没有第三处。解锁记在这台设备、放凉一天过期、每存一次往后推、正开着的那幅不打断（都是库的事）。
- 锁上：图库卡片菜单和画布文件菜单的「锁上（先不改了）」（后者先存好再锁；存的那一下会把浮着的变换自动应用）。
- **硬盘上的单个文件（v0.14.61）**：不经过库，所以没有库那一层；锁跟着这一次打开的这个文件（句柄），打开默认锁着、门上只有「接着改」、解到关掉为止；写回文件那一层 = `saveLocalFileNow` 开头的拦；新画存成的文件不锁；导出 / 另存为照常。文件夹图库走库，和云端一样。
- **参考窗（v0.14.61）**：窗里挪卡 / 删卡 / 加画布镜像问同一个地方（`ref.canEdit`）；从 app 这头加参考图在入口问（`editWriteGate("reference.add")`）；翻页、跳转不问、不欠。
- 不归这把锁管：空白画布、改名、加密 / 解密、删除（归星）、同步、导出 / 另存为。
- **加一类看法怎么加**：表里加一行 → 给它的写入口一个专属标签 → 它的按钮标 `data-op`、快捷键标 `op` → `styles.css` 那条规则的例外名单加一个词。漏了哪一步 `test/edit-lock-guard.test.mjs` 会红（表里的词必须真有写入口在用、界面上的词必须在表里、样式的例外名单必须和表一样、门里不许手写面板名单）。
- 验收：`node test/probes/probe-edit-lock.mjs`（真 bundle + 真库 + 假网盘，无头，≈ 25 s；⑤″ = 选区那一段 20 条）。

## 显卡那一层的两种建法（`src/shell/browser-gl2-port.ts`；v0.14.70，Claude Opus 5.5，CatsUp 贴图主线 0-4）

```
画画软件：new BrowserGl2Port(canvas) ──► 自己的画面（alpha:false / preserveDrawingBuffer）──► 合成 → 贴到画板（target "screen"）
CatsUp：  BrowserGl2Port.fromContext(three 的 gl) ──► 共用画面
            每个碰 GL 的入口先 _ensureBase()（把宿主留下的状态设回默认）
            合成进借来的 FBO（GLBoard.composite 交出合成好的那张，见「一帧」）──► glTextureOf(fbo) ──► three 的 ExternalTexture 直接采样（不读回）
            画到 "screen" = 抛；内核做完一批，宿主 renderer.resetState()
```

- 自己的画面：`_ensureBase` 什么都不做（零开销）。共用：每个入口多二十来个设状态的调用（CatsUp 探路量过：一次 three 的 resetState 约 0.04 ms，CPU 时间）。
- 归位单子和来历在 `_ensureBase` 的注释里；守卫 `test/gl-port-shared-guard.test.mjs`；显卡冒烟测试的「共用画面」那一轮。为什么 = ADR-0009 追加注。

## 一帧（合成 → 上屏；2026-11-10 贴图主线 0-5 拆成两半，Claude Opus 5.5）

```
board.render / GLBoard.render
 → RenderTree.renderFrame
     = compositeFrame（合成整幅画到一张离屏图 _display）
         装这一帧的薄层（room.setStampOverlays：每层最多一张）→ 规划（段缓存 / 实时叶）→ 合成
         快路径：没脏、没实时叶、签名没变 → 不重合成，直接交出上一张 _display
     + _present（把 _display 按视图变换画到屏幕：底色 / 点网格 / 缩放）
CatsUp：GLBoard.composite（参数同 render，去掉屏幕那几个）→ RenderTree.compositeFrame → 交出 _display（预乘、和画布一样大、第 0 行 = 画布第 0 行）
          那张图归内核：下一次合成之前有效，宿主不归还、不改采样设置；底色可以给不透明的颜色 [r, g, b, a]（材质自己的底色）→ 交出去的图不透明
```

- 两半是同一段代码，不是两份：`renderFrame` 只是先调 `compositeFrame` 再调 `_present`。合成那一半碰的东西随这一帧动了的图层涨（段缓存命中的不重合成）；上屏那一半随屏幕大小涨。
- 和一次性合成（`RasterService.compositeOnce`：导出 / 吸管，不建缓存）结果逐像素相同：`test/host-overlay.test.mjs` B（十帧：改图层、挂撤薄层、几种底色、实时叶）。
- 显卡冒烟测试：渲染树 / 提交 / 裁剪实时 / 填充四个用例各有一份「只合成」版，共用画面那一轮也跑、和独占那一轮逐字节比。

## 一笔的第五种预览方式：宿主画好的薄层（host；2026-11-10 贴图主线 0-5，Claude Opus 5.5）

```
三维的空间层（CatsUp）：笔尖列表（空间里的）→ 画到贴图格子上 → 一张和画布一样大的预乘薄层（宿主借的 FBO）
 → StrokeSession（preview "host"）：开写令牌
     每帧 setHostLayers(list)：每层最多一张；浓度 / 橡皮 / 混合方式宿主给，锁透明（图层的）和选区（现在的 bboxMask）档口补 → deps.setHostOverlays
       → room 的薄层：host 这一支直接进 _addPremulOverlay（预乘转直值 → 带选区 → 登记），和二维笔尖画完之后是同一段；宿主的图不归还
     抬笔 end：逐张 deps.commitHost（= bakeStamps 写回链：显卡合并 → 读回范围 → applyRegionDiff → 收养）→ 一个令牌 = 一步撤销
       有一张没落成（返回 false 或自己抛）→ 令牌取消（已落的跟着回滚）、通知重画、抛（HOST_COMMIT_FAILED 或原错误）；空的（范围宽或高 ≤ 0）跳过
     取消：撤显示、取消令牌（真层从没被写）
```

- 一笔碰的东西：每帧 = 这一帧交上来的薄层张数（每张整幅一次预乘转直值）；落层 = 每张读回它的范围。
- 「笔尖从硬芯到边缘怎么淡下去」只有一份：`src/backend/gl/stamp-falloff.ts`（GLSL 片段 `STAMP_FALLOFF_GLSL` + 同算式 JS `stampFalloff`，软件显卡也从 `soft-shaders.ts` 导出）；淡彩最后上色那一遍 = `GLStampRasterizer.colorize`。三维的空间层用这两样，不另写。守卫 `test/host-overlay-guard.test.mjs`。
- 和二维笔尖同一条路：`test/host-overlay.test.mjs` A（十种：淡彩、叠色、橡皮、锁透明、选区、几种混合、浓度 < 1、椭圆笔尖；预览和落层逐像素相同）。

## 还随整张画涨的点

恢复（第 2 步）和快进下载随画大小涨；「存好再刷新」的本地那步不设时限，大画遮罩会转得久。

## 一笔（缓冲笔 brush / erase；2026-11-10 贴图主线 0-6 拆出 `StrokeCore`，Claude Opus 5.5）

```
指针事件（屏幕 / 画布坐标，压感，时间）
 → BrushEngine.beginStroke / extendStroke（brush.ts：图层那一半）
   → StrokeCore（stroke-core.ts：一笔的手感，不认识图层、不管几维）
       extend：停顿那条规矩（死区锚没离开落笔点 → 压感 LPF 只对钟）→ PressureLPF → StrokeSmoother.push + update（屏幕上的平滑中心线 cx / cy / cp）
       path()：没有 PathPlacer = 中心线本身（二维、unit 1）；三维的宿主给 PathPlacer = 把中心线落到模型表面上（落密、打射线、判断断开都是宿主的事）
       collect()：walkPath 沿路从头走步（间距 = stepFor，最少 0.5 × unit；断开处不插、不算长度、余数带过去）→ 每颗 stampParamsOf（压感曲线、大小 / 流量 / 浓度、起收笔渐细；最小 0.5 × unit）
                  → StrokeTips（位置、大小、浓度、走了多远；frozenCount = 来自路上不会再变的部分且离那部分尾巴超过收笔渐细长度的前缀）
       finish()：平滑器收尾（弧尾、钉终点）；有收笔渐细 → 沿整条路干走一遍量总长
 → BrushEngine.collectStamps：笔尖拼回 Stamp[] + 包围盒（画布坐标、+1 像素余量、夹边）+ 合成参数 → board 的 GLStampRasterizer（live / commit 同一份）
```

- 每帧从头重走一遍（O(这一笔的长度)）；二维这边不用 frozenCount（它给三维用：定型的笔尖只往贴图上画一次）。
- 像素笔（pixelMode）不走这里：`_extendImmediate` 沿原始点直接落层，它自己的走步循环留着（1-5 再看）。
- 拆前拆后逐位相同：`test/stroke-core-golden.test.mjs`（12 条笔画、每帧的 collectStamps 和抬笔结果按位取哈希）。

## 追记 2026-11-11（v0.14.74，Claude Opus 5.5）：撤回 v0.14.72 / v0.14.73 的「宿主登记程序」口

- v0.14.72 给显卡接口加过 `registerProgram`（内核外面的程序在同一处交 GLSL 和软件显卡里的 JavaScript 版），v0.14.73 加过「名字要带前缀」。**两版都撤回**，源码、测试、接口签名回到 v0.14.71 的样子（`common/cpu-draw.ts`、`test/host-program.test.mjs` 删了）。
- 原因（统筹 11-11 转 user 原话）：「画画的内核还是用一个尽可能小……你三维这边另外开一个，就相当于我们二维模式的时候，你永远不用动三维的这个内核」。画画内核的显卡那一层（gl2-port、软件显卡、程序表、离屏图的池子）是它自己的内部零件，三维不在上面登记着色器、不借它的图；三维的空间层在三维仓自己的显卡接口上画。

## 追记 2026-11-11（v0.14.75，Claude Opus 5.5；CatsUp 贴图主线 1-4b，统筹定的形状）：外面的图进内核的门 `wrapExternal`

- 宿主（三维）在自己那边画好一张薄层，要交给内核的档口（0-5 的 host 方式）。以前 `HostOverlayInput.tex` 只收内核池子里的离屏图；现在多收一种：`wrapExternal` 包进来的外来的图（`ExternalTexture`）。**这是外面的图进内核的唯一一道门**（以后贴一张图上去、放下浮着的那一块也走它）。
- 两个接口各收一种形态：真显卡 `{ gl: WebGLTexture, w, h, prec: "u8" }`（包一层、不拷贝、不进任何重建 / 回收名单，画面丢了宿主自己重建再包）；软件显卡 `{ pixels, w, h, prec: "u8" }`（按引用读、不拷贝）。给错形态 / 精度不是 u8 / 宽高 ≤ 0 / 像素长度不对 = 抛；对包进来的 `deleteTexture` = 抛。
- 精度：内核二维笔尖交进 `_addPremulOverlay` 的那张是 8 位（`rasterize` / `colorize` 都借 u8 的离屏图），所以外来的也只收 8 位。
- 内核拿到它只做一件事：`_addPremulOverlay` 里那一遍「预乘转直」（`presentTo` 本来就收任何纹理源）；大小和画布不一样在两处查：档口 `setHostLayers` 交进来的那一刻、`_addPremulOverlay`（`HOST_OVERLAY_SIZE`）。
- 画画软件自己不用这个门；每一帧、每一笔走的路一步没变。测试 `test/host-external.test.mjs`（进内核名单）：同一份像素放在池子里走 vs 包进来走，合成和落层逐像素相同。

## 追记 2026-11-11（v0.14.76 / v0.14.77，Claude Opus 5.5；CatsUp 0-3a「内存的额度接上」，统筹定的）：画板退租

- **画板退租** `GLBoard.dispose()`：原来只有建、没有拆（画画软件一辈子一块画板，现在也不调）；宿主有很多块、会扔，建和拆要成对。
  ```
  GLBoard.dispose → RenderTree.dispose（借的 _display 离屏图还进 Port 的池；段缓存的索引纹理逐个删）→ GlRoom.dispose（叶的索引纹理 / 选区 / 填充 / 浮层纹理 / live clip / overlay FBO / arena 退租）
  ```
  调两次没事；之后再用任何动词 = 抛（`GLBoard: disposed`）；排着的预热片到点不做；Port 画面恢复的广播不再碰它。离屏图只还进池、不删（池归 Port、几块画板共用；宿主扔光了自己 `clearPool`）。碰多少：随这块画板占的纹理数，一次。测试 `test/gl-board-dispose.test.mjs`（数 Port 的建 / 删纹理、借 / 还离屏图，拆完相等）。
- v0.14.76 同时加过「图块池额度的口」`setTilePoolRawQuota`，v0.14.77 撤了：池对象上本来就有 `setRawQuotaBytes(n)`（宿主拿 `appTilePool()` 直接调），新口是重复的。

## 追记 2026-11-11（v0.14.79–v0.14.81，Claude Opus 5.5；CatsUp 贴图主线 1-4d 第 6 条）：只合改到的那些格
```
宿主报块：ExternalTexture.markChanged(x, y, w, h)（叫过一次之后，改了像素就必须报；没叫过 = 每帧整张，画画软件自己就是这样）
  → 内核把这一帧报来的块标进脏格子位图（common/dirty-rects.ts DirtyCells，8 像素见方；两两不相交、不用合并）
  → RenderTree.compositeFrame：条件都满足（签名没变、缓存段都命中、层的像素没变、总面积不过半）→ 在上一张 _display 上就地只重合这些格（Gl2DrawSpec.rects，一次实例化画完）
     不满足 = 整张（lastPath.path = rects / same / full，探针读）
```
- 证明：`test/incremental-composite.test.mjs`（随机层栈 × 随机一串改动，每一步增量 = 整张逐像素；含奇数 / 非 8 倍数画布、换底色不报 dirty、落在半格上的浮点底色）+ 显卡冒烟 incremental（真显卡逐字节，两种形状：薄层挂在组里那层 = 底色烤在缓存段里；薄层挂在最底下那层 = 底色在增量里现铺，CatsUp 就是这种）。画画软件自己没叫 markChanged，每一帧走的路没变。
- **v0.14.81 修了两处**（都是 CatsUp 三维那条线的探针查出来的）：
  1. 底色进累积器之前量化成 8 位（`gl-compositor.ts fillBg` → `quantizeBg`）：整张用清屏、增量用 fill 着色器，对恰好落在半格上的值（显卡 32 位浮点里 0.3 × 255 = 76.5）取整方向不一样（SwiftShader：清屏 77、着色器 76），增量 ≠ 整张差 1。量化用的四舍五入和以前清屏的结果一样，整张的输出不变。**规矩：同一个值经两条不同的显卡路写进去，先量化成目标的精度再写**（以后铺透明、铺别的底照这个办）。
  2. **画画软件自己的老毛病**：换底色时纯色换纯色不让缓存段作废（段的键只认底色的种类：颜色 / 棋盘 / 透明，不认颜色），最底下那段留着旧底色，直到下一次报 dirty。现在底色一变段全作废（`render-tree.ts _segBg`）。行为变化 = 变对：画画软件里换纸色时没报 dirty 的那条路，以前会短暂显示旧纸色。

## 追记 2026-11-11（v0.14.82，Claude Opus 5.5；CatsUp 贴图主线 1-4d 第 8 / 9 条）：落层只读回这一笔碰过的格 + forEachTip 的 from
```
落层 bakeStamps（宿主薄层 host）：合出 merged（底 ⊕ 薄层，和以前一样）
  宿主给了 cells（HostOverlayInput.cells = 这一笔碰过的格，脏格子位图）且读这些格比读方框省：
    region-load 取这一层原来存着的字节（只取方框）= base
    bake-pack 一次画一张小暂存图：上半 = 报了的每一格原样拷进一个格位；下半 = 核对片（方框里每格一个像素 = 这一格 merged 和 base 任一通道差的最大值，报了的格 = 0）
    一次 readPixels 读整张暂存图 → 核对片干净 = 按格位拆回、每一段行程 apply 一次（图块里没读的部分保持原样）
                                 → 核对片有不是 0 的 = 报漏了 → 照旧读整个方框（绝不少写）
  没给 / 不省 = 照旧读整个方框（画画软件自己就是这条）
  GLBoard.lastBake = { path: box | cells | box-unreported, readCalls, readBytes, cells, strayCells }（宿主看 path 自己记日志）
```
- 核对比的是「这一格真变了没有」（merged vs 这一层存着的字节），不是「薄层 α 是不是 0」：α = 0 不改底下只是现在几种叠法正好成立的性质（统筹 11-11）。原来的取 region-load（和 CPU 那份同一份字节），不现合一张。
- apply 分几次调、中途抛 = 原样抛出去，借的 FBO / 纹理在 finally 里还；整笔不落归档口（host 落层抛 = 取消令牌，已写的跟着回滚）。
- 证明：`test/bake-cells.test.mjs`（软件版：30 个随机场景只读格 = 读方框逐字节、变了的图块一样；少报真变了的一段 = 查出来；假叠法 = 合出来的那张在 α = 0 的一格被改了也查得出；读格不比方框省 = 读方框）+ 显卡冒烟 bake-cells（真 WebGL 同三条）。
- 画画软件自己不给 cells，落层走的路没变。
- `StrokeCore.forEachTip(emit, path?, from?)`：定型的笔尖从第 from 颗开始回调（界：0 ≤ from ≤ frozenTipCount，超了 / 负的 / 不是整数 = 抛）；不给 = 0 = 和以前一样。测试 stroke-core F3。
- v0.14.83 补两处（CatsUp 那边的测试抓到的）：① 拆回的行段夹进方框（格子可以伸出方框，方框外合出来的那张不是落层的那一块：全透明却带颜色的像素合一遍颜色会归 0，写回去 = 改了原来存着的字节）；② 核对片里「前后都全透明」= 没变（全透明的像素颜色看不见、不是画；读整个方框那条路本来就把它的颜色归 0、白白算成改了图块）。所以只读格那条路写回的图层 = 读方框的「看得见的逐字节一样」，改的图块 ⊆ 读方框的。随机测试加了全透明带颜色的像素。
- v0.14.84：拆回改成一个图块一次 apply（那一块现在存着的字节贴上读回来的格），不再一段行程一次——CatsUp 规模探针量出来几百段 = 几百次 apply、每次都有固定花费，CPU 那一半比读整框还慢（wip2021 跨很多面：apply 9 → 178 ms）；按图块 = 几次。
- 「全透明像素的颜色不算画」的依据（核对片「前后都全透明 = 没变」靠它；2026-11-11 核过）：会读底下像素的笔（涂抹、模糊 / 锐化、液化、变换）取样都先预乘；合成预乘、源 α = 0 不贡献；锁 α 在 α = 0 处换完颜色还是 α = 0。**app 里看不见；出 app 的文件里还带着**：.ora / 项目文件图层原样存，PNG 导出「防白边」默认开但能关——别的软件按直值缩放会出色边 = 周账 F-255。


## 追记 2026-12-15（ORA 4 工单第 4 刀，Claude Fable 5.2；没推开发版，和第 1–6 刀一起出门）：画的背景

背景 = 一个颜色、一个眼睛，文件一级的，不是图层。数据在 `PaintingWorkpiece.background`（`backend/workpiece/background-component.ts`），读口 `PaintingView.background`。

| 操作 | 流程 | 写令牌的标签 |
|---|---|---|
| 改背景色 | `LayersFace.setBackgroundColor` → `BackgroundComponent.setColor`，一步撤销 | `backgroundColor`（内容） |
| 开关背景的眼睛 | `LayersFace.setBackgroundVisible` → `BackgroundComponent.setVisible`，一步撤销 | `backgroundVisible`（看法、进文件；修改锁的表里那一行在第 6 刀加） |
| 装入一幅画 | `PaintingWorkpiece.load` 的令牌里 `background.replace(data.background)`；没给 = 不显示、没有颜色 | `load` |

合成：「垫不垫背景色」只有一个判断 = `shownBackgroundColor(background)`（`common/painting-background.ts`：显示而且有颜色才垫）。垫 = 合成器的铺底（`GLCompositor.fillBg`，和以前显示用的白纸、棋盘是同一个口），混合模式照着它算，结果不透明。

| 交出去的图 | 垫不垫 | 在哪 |
|---|---|---|
| 画布上的一帧、只合成不上屏的那张、吸管 | 垫画自己的；不显示时才轮到宿主传的 `docBg` | `shell/gl-board.ts` 的 `render` / `composite` / `pickColor`（看 `GLDoc.background`） |
| `mergedimage.png`、缩略图、导出图、PSD 的合成图、参考窗的镜像、录像的帧 | 垫（调用方把 `shownBackgroundColor(doc.background)` 传给 `renderNodesToBytes` / `renderNodesToCanvas` 的第四个参数） | `weebpaint-backend.ts`、`psd.ts`、`session-state.ts`、`exporters.ts`、`session.ts`、`side-windows.ts`、`board.ts` |
| 向下合并、组烤成一张图层、盖印、只导出当前图层 | 不垫（要的是图层的像素） | 不传第四个参数 |

文件：`stack.xml` 的 `<image>` 上 `weebpaint:background-color`、`weebpaint:background-visibility`（`backend/ora-stack-xml.ts`）。每一步碰多少东西：数据和读写不随画的大小涨；合成多一次整幅铺底（和以前铺白纸一样）。

## 追记 2026-12-15（ORA 4 工单第 6 刀，Claude Opus 5.5；没推开发版，和第 1–6 刀一起出门）：背景的界面

| 操作 | 流程 | 写令牌的标签 |
|---|---|---|
| 点背景那一行的眼睛 | 图层面板（`vue-templates.ts` 背景那一行，`data-op="backgroundVisible"`）→ `background-edit.ts toggleBackgroundVisible` → `LayersFace.setBackgroundVisible`，一步撤销。文件里没有颜色时：`history.withPoint` 里先 `setBackgroundColor("#ffffff")` 再 `setBackgroundVisible(true)`，并成一步 | `backgroundVisible`（看法，锁着能点）；补白那种 = `backgroundColor+backgroundVisible`（内容，锁着不让） |
| 点色块改背景色 | `toggleBackgroundColorEdit` → 在 `color-panel` 的 target 栈上登记一个「改背景色」→ 取色面板每一下 = `board.setBackgroundPreview(hex)`（只改画面，不进画）→ 停手 350 ms / 再点色块 / 关取色面板 / 在画布上落笔 / 锁上 = `LayersFace.setBackgroundColor`，一步撤销（背景没显示 = 连眼睛一起开，并成一步） | `backgroundColor`（内容，锁着点不动） |
| 换画 / 新建 / 还原 | `session-state resetEditorState` → `dropBackgroundEditForNewDoc`：没记的预览作废、不改了（要在回灌界面、关取色面板之前） | — |

画布上垫什么只看画自己的背景：`board.ts _shownBackground()` = 预览色 ?? `shownBackgroundColor(doc.background)`；显示 = GLBoard 垫背景色，不显示 = doc 透明、底下是主题底色和点网格。吸管、录像的帧和画面一样带预览色。「白纸 = 显示常量」和「透明显示」开关退役。
导出图片：底 = 画的背景（上一节的表），v0.9.14 的「导出底色」退役；JPG 在背景不显示时垫白（`session.ts renderDocToImageBlob`）。每一步碰多少东西：眼睛、颜色都不随画的大小涨；预览每一下多一帧重画（和改图层可见性一样）。
