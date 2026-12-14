# 讨论日记：文件契约的长远规划（起因 = 背景色）

> created 20261214 by Claude Fable 5.2（家族根开的设计会话，只讨论、不施工）· as-of WeebPaint v0.14.96（main `bf52602f`）
> 形状照三维仓 `ai-docs/talks/`：每条 = user 原话照抄 + 两边说法 + 状态。没拍的写明没拍，不当规矩。
> 背景那张便条 = `ai-docs/inbox/20261213-from-catsup-background-layer.md`。

## 0. 起因（user 12-14 第一句）

> 「WeebPaint: 我们现在来收一下工单，特别是呼吁了很久的background color的问题。现在的问题是要不要好好的长远地定一下数据契约，如果以后有文字图层，矢量图层，live2d之类地，免得出现catsup那个返工好几个礼拜的事故。关键是weebpaint现在已经是actively in production，所以后兼容不能断，反反复复改很麻烦。而且也不一定适合用tentative的open major模式。如果可能好好调查一下有什么能参考的成熟的数据契约可能会少一些反复，但是如果接不住我们也没有用。这么说的话其实矢量就是svg? 然后其实比起live2d，真正重要的未来大方向是动画，就是那几个常用的unity插件和2d游戏动画，live2d是这个子集吧，以及像素动画。这个有什么成熟的契约参考，但是还有一个思路是新的坑可以用一个独立的文件格式然后就可以tentative。总之这是一个long horizon planning问题，不是简简单单的数据契约上面加几个键。以及可能我们需要写golden svg了。看一下catsup。」

## 1. 背景色：定了的

| 事 | user 原话（12-14 第二轮） | 状态 |
|---|---|---|
| 背景色是文件一级的，不是图层 | 「然后颜色我建议是跟着文件而不是图层」 | 定了 |
| 背景的眼睛归看法（锁着能点、不写文件），颜色不归 | 「对」 | 定了 |
| 「透明显示」开关退役，背景的眼睛取代 | 「对」 | 定了 |
| 导出跟着眼前的画，导出底色设置退役（改 08-19「导出底色、画板底色、主题互不同步」） | 「对」 | 定了 |
| 文件里没有背景的老画 = 背景不显示（屏幕上底下是主题底色；导出和以前一样） | 「不说谎。」 | 定了 |

模型本身（一个颜色、一个眼睛、新画只有一层空图层）= 12-13 便条第二节，user 当时同意的。

## 2. `stack.xml`：不冻结；带着；加东西 = minor；照三维的版本号规则对齐

- AI 第一轮提：`stack.xml` 冻结，新东西都进 `.weebpaint/`。
- user：「stack.xml 冻结 为什么，以后还会加吧，特别是openraster自己支持的我们欠债的，应该是不带东西和加东西=major的问题才是问题。你看一下catsup，加东西应该是minor.好好对齐一下catsup的版本号规则。如果你批判性地想觉得没问题的话我们就用这个」
- 状态：冻结 = 否了。方向 = 照三维的规则（号 = 读这份内容最低需要哪一版；不认识的原样带着；minor 说一句、major 拒读）。
- AI 核对三维 `src/backward-compatibility/`（judge.ts / client.ts / version.ts）之后的结论：
  - 能搬：三档的意思、判断那张表、每样东西自己的号（成员的号写在装着它的那一格里）、号照内容算（`needs` = 用到的东西里最新的那个）、带着没读的东西有一张看得见的单子、只为 major 放代码。
  - **搬过来要付一次 ora major（3 → 4）**：线上已经发出去的版本（v0.14.96 及以前）在 `stack.xml` 里不带着，这一点改不了；「加东西 = minor」只对会带着的读者成立。4 = 「`stack.xml` 会带着」的那一代。**等 user 批**（家规：major 要 user 明说）。
  - 搬不过来的两处：① 三维「开发版不承诺稳定、号到发正式版才算」——画画的 user 自己的画就存在开发版里，推到开发版就算出过门；② 三维的文件只有自己读，ORA 还有 Krita、GIMP、MyPaint 读——它们不带着、不看 WeebPaint 的号，这一条规则管不到。
- 查到的 `stack.xml` 欠账（现在读一次写一次会变的）：不认识的 composite-op（`svg:color`、`svg:luminosity`、`svg:plus`、`svg:src-atop`……）读成正常再写回正常；`xres` / `yres` 一律写成 72；组的 `x` / `y` 不读；不认识的属性和子元素丢掉；没名字的图层写回「Layer」。

## 3. 分类：workpiece / workbench

- AI 第一轮提：新开一个 entry 放「画的内容里不属于图层栈的部分」。
- user：「这里也和catsup不一样，catsup是分workbench和workpiece地，workbench乱一点没关系」「.weebpaint/这个我还是有点担心，关键是里面需要分类」
- 状态：那个 entry = 否了。AI 第二轮提的分法（没拍）：根目录 = workpiece（`stack.xml` + `data/`）和派生数据（`mergedimage.png`、缩略图）；`.weebpaint/` = 不是画的东西，里面三家：workbench（desk）、录像、参考窗；workpiece 的东西不进 `.weebpaint/`。

## 4. 不是像素的图层：SVG，不另存一份像素

- AI 第一轮提：在 `stack.xml` 里是一张光栅化的像素图层，源挂在 `.weebpaint/`，用像素的哈希对账（PSD 的做法）。
- user：「不太同意，那不是胖吗，就是svg当文字和矢量图吧」
- 状态：光栅化副本 = 否了。文字和矢量图层 = SVG 文件当图层的源，定了方向；具体长什么样等做文字工具时设计。连带的事实：不认识 SVG 图层的 WeebPaint 版本 = 那一层拒读、原样带着、列表里看得见；Krita 之类打开这种文件会怎样不由 WeebPaint 定。

## 5. 动画

- 绑定类（骨骼、参数变形）用独立的文件、引用画、不改画：user「好主意。」= 定了。
- user：「然后像素或者flipbook动画怎么办，这个对我们更有可能发生」
- AI 第二轮的建议（没拍）：留在画的文件里，做成一个自己带号的客户（不是离不了的）；数据模型照 Aseprite（图层 × 帧 = cel、linked cel、每帧自己的时长、tag），它装得下 Procreate 那种「一帧 = 一个图层或组」；`stack.xml` 照旧是一份普通的图层栈（第一帧）。在有东西按 id 引用图层之前先定图层的身份（现在是整数、重开会重用；家规要 GUID）。

## 6. 查到的成熟格式（事实，12-14 上网核过的标「核」）

- OpenRaster baseline：没有背景，规范写明根 stack 合成在「应用自己选的背景」上（核）；SVG 图层只在邮件列表提过，没进 baseline（核）。
- MyPaint：背景 = 最底下一个普通图层，整张填好的 PNG 外加一个 tile（核）。
- Krita `.kra`：矢量图层 = 包里 `layers/<名>.shapelayer/content.svg`（核）；文档级画布底色、每层的关键帧表（凭记忆）。
- PSD：文字、形状图层另带一份光栅化的像素（凭记忆）。
- Procreate：文档级背景色 + 显不显示；Animation Assist 一帧 = 最上层一个图层或组（凭记忆）。
- Aseprite：规范公开；图层有 Background 标记；cel = 图层 × 帧，有 linked cel；tag 带循环方向；每帧自己的时长（核）；Unity 有官方导入包（核）。
- Spine：4.2 直接读 PSD，图层名里的 `[bone]` `[slot]` `[skin]` 标记（核）。Unity PSD Importer 读 PSB（核）。Live2D 原画 = 分层 PSD（凭记忆）。
- Inochi2D：开放，INP 规范写明 1.0 前会变（核）。DragonBones：JSON 5.5 有文档（核）。
- Live2D 不是骨骼动画的子集：一边是 bone + skin weight + 关键帧，一边是 parameter + deformer。两边向画画软件要的输入一样 = 分层、名字稳定的 PSD；WeebPaint 已经能导出分层 PSD。

## 7. golden

- user：「以及可能我们需要写golden svg了。看一下catsup。」
- 状态：没开始。第一张 = 文件契约；等第 2 节的 major 批了再画。
