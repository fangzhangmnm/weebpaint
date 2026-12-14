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

---

# 第三轮（12-14，同一个会话）

## 8. ora major 3 → 4：批了

- user：「可以，付，但是区别在于我们major是可以升级上去的。三维是因为没宣发而且之前很乱，所以可以不要。」
- 「新版本读所有老画：照原样读，不转换、不弹框。」→ user：「对，我们需要这个」
- 「正式版 v0.14.94 及以前，打开新版本存过的画：拒开，提示要更新，什么都不写。网站上的会自己更新；itch 和备用版的下载件要重新下。」→ user：「可以」
- 「推到开发版就算出过门」→ user：「对的，我们已经宣发，还毕业了」
- `stack.xml` 欠的那几样（第 2 节末尾）→ user：「对，这个也一起进工单。需要支持」
- 状态：定了。4 = 「`stack.xml` 会带着」的那一代；老 major（0–3）一直读得上来。

## 9. 私有的 workpiece 东西放哪

- user：「workpiece 的东西不进 .weebpaint/；把 .weebpaint/ 整个删掉，画不变。 -> 那么我们私有的workpiece东西怎么办？」
- AI 第三轮答（没拍）：写在 `stack.xml` 里它所属的那样东西上（整幅画的 → `<image>`，某个图层的 → 那个 `<layer>` / `<stack>`），用 `weebpaint:` 前缀；要单独成文件的放 `data/`，由 `stack.xml` 指过去。分界线 = 是不是画，不是「是不是 OpenRaster 规范里的」。理由：不认识它的程序复制、移动、删除一个图层时，挂在图层上的东西跟着图层走；另放一处就要按 id 对账。

## 10. `.weebpaint/` 里的路径、扩展名

- user：「三家的路径 什么意思，解释一下」→ AI 解释：desk 的 `editor-state.json`、录像的 `timelapse.mp4` + `timelapse.json`、参考窗的 `references/`；问的是要不要趁 major 改成一家一个文件夹。没拍。
- user：「Krita 之类打开带 SVG 图层的文件会怎样，不由 WeebPaint 定。 可以幻想一下，不强求其实说起来反而是我们格式已经蛮私有了……要不要改扩展名？或者还是用ora，不吓人？」
- AI 建议（没拍）：留 `.ora`。只有像素图层的画在别的程序里照常打开；`mergedimage.png` 永远是整张合成图；改扩展名 = 每幅画的路径变（家族里文件的身份是路径）。

## 11. 表情和动画的形状

- user：「像素动画和 flipbook建议留在画的文件里，不另开文件类型同意，而且我也是希望每一个图层有自己的时间轴。到时候catsup可以做表情动画，这个在indie game精度的角色里面是承重的。我们不能面瘫。以及我们自己画galgame角色也可以做换表情了。但是这样和图层组显示隐藏的区别是什么，哪个更方便管理？先想好定好形状，这样数据契约不会后悔」
- 状态：留在画的文件里 = 定了；每个图层有自己的时间轴 = user 的要求。
- AI 第三轮改了上一轮的建议（上一轮 = 照 Aseprite 的图层 × 帧；没拍过）。新建议（没拍）：
  - 基本件 = 一个图层组标成「一次只显示一个子节点」（X3D 的 Switch 节点；Clip Studio Paint 的 animation folder 和 cel；Spine 的 slot 和 attachment；Unity Sprite Library 的 category 和 label；Ren'Py layeredimage 的 group 和 attribute）。显示哪一个 = 子节点自己的 `visibility`，文件里不另存一份。子节点可以是图层也可以是组。
  - 时间 = clip：有名字，里面每个 Switch 组一条 track，track 上一串 key（显示哪个子节点、多长）。一个表情 = 每条 track 只有一个 key 的 clip。
  - 和「图层组显示隐藏」的关系：数据上就是它，多了一个标记（保证只显示一个）和 clip（可以被名字、时间、游戏驱动）。标记拿掉就退回普通的组。
  - 装得下 Aseprite：一个 Aseprite 图层 → 一个 Switch 组，不重复的 cel → 子节点，tag → clip。反过来装不下（Aseprite 全局一条帧轴，眼睛和嘴不能各走各的；一个 cel 只能是一张图）。
  - 前置：节点的身份（clip 要指着组和子节点）。现在是整数、重开会重用；建议 4 那一代给每个节点加 GUID。内核是三维共用的。
- 核过的（12-14）：Clip Studio 的 animation folder 里图层和图层文件夹都可以当 cel、由时间轴指定显示哪个；Unity Sprite Resolver 的 category / label 可以在 Animation 窗口里打关键帧（切线要设成 Constant）；Spine 一个 slot 一次显示一个 attachment 或者不显示、可以打 key；Ren'Py 的 group 让里面的 attribute 互斥、default 是没选时用的那个。PSDTool 的 `*` 单选约定没核到（凭记忆）。

---

# 第四轮（12-14，同一个会话）

## 12. 定了的三样

- 私有的 workpiece 写在 `stack.xml` 里、带 `weebpaint:` 前缀、挂在它所属的东西上；单独成文件的放 `data/`；`.weebpaint/` 只放不是画的东西 → user：「可以」
- `.weebpaint/` 改成一家一个文件夹（`workbench/`、`timelapse/`、`references/`）→ user：「可以」
- 扩展名留 `.ora` → user：「好」

## 13. 表情和动画：画是仓库，时间归 controller

- user：「表情和动画的形状 我还是比较喜欢一个组或者一个图层一个时间轴。不过是不是不用急着拍这个，不过也不一定，因为它还是决定了我们的形状。其实比起switch节点我还是喜欢aseprite那种的。但是switch也许也能接。关键是我不想一帧一个图层。然后还有就是我们当然要接spine + live2d，特别是有了动画之后，不能有两个不同逻辑的时间轴。我们要深模块窄接口单一职责无知。中心化唯一真相。所以也许一起设计一下？」
- user：「以及我还有一个想法是画这边是放像素和flipbook的仓库。时间怎么演是controller的事情，以及ui怎么排也是，这样就把两个问题给分开了。以及flipbook的话每一个帧也是用最小的bbox存像素，和我们的规矩一样」
- 状态：
  - Switch 组（第 11 节的建议）= 撤回。user 不要一帧一个图层。
  - 「画是像素和 flipbook 的仓库；时间归 controller；界面另算」= user 提的方向。
  - 时间轴只能有一套逻辑 = user 的要求。
- AI 第四轮照这个推出来的（没拍）：
  - 三层，下面的不知道上面的：① 画（像素、图层、flipbook、现在显示哪一帧；没有时长）② rig（bone、mesh、deformer、parameter：把参数的值变成画里节点的状态；没有时间；Spine 式和 Live2D 式的区别全在这一层）③ clip（随时间变的 curve，驱动 ① 的属性或 ② 的参数；只有一套）。界面在三层之外。
  - ③ 的形状有成熟的：glTF 的 animation（sampler + channel，插值 STEP / LINEAR / CUBICSPLINE）；Spine 的 animation、Unity 的 AnimationClip、Live2D 的 motion3.json 同形（凭记忆）。flipbook 换帧 = STEP 的 curve。三维做骨骼动画也要 ③，所以 ③ 不放进画画内核、也不只属于三维。
  - ① 里 flipbook 的草案：一串帧属于一个节点（一个图层或一个组）；组拥有时，组里跟着它的图层每帧一个 cel（Aseprite 的图层 × 帧，范围是这个组）；cel 不是图层；每个 cel 自己的最小 bbox；可以空、可以几帧共用；帧有 GUID 和可以不写的名字，只有先后、没有时长；「现在显示哪一帧」每串帧一个值，存在文件里、归看法；`<layer>` 的 `src` 指着现在这一帧。
  - 4 那一代不含 flipbook。现在要钉的只有：三层的分界、画里没有时长、节点和帧用 GUID 被指着。
- 还没答的：每个节点加 GUID（动内核）。

---

# 第五轮（12-14，同一个会话）

## 14. clip 那一层

- 「curve = 指着谁 + 一串 key + 插值方式，只有一套」→ user：「可以，很好，但是学谁到时候需要好好调研一下」
- 状态：方向定了；照谁的格式 = 到时候调研，没定。

## 15. flipbook 今天不定；这一版只看约束；GUID 要

- user：「仓库里 flipbook 的草案 这个不定会影响做背景吗？你这个版本听起来有点混乱，我可能要狐疑一下，我们只看对于我们这个版本它们需要的约束，比如guid，这个我建议有，非常重要，但是这个和ora打架吗，我是非常想要guid的」
- user：「我们现在的目标是吧新的文件版本的需要的东西定下来，现在的交付就是图层背景，但是flipbook也是迫在眉睫的，但是不是今天。可以等下一个fable额度周期」
- 状态：
  - 第 13 节的 flipbook 草案 = 没定，user 说听起来乱、存疑；下一个额度周期再谈。
  - 每个节点有 GUID = user 要（「非常重要」「非常想要」）。动内核，三维共用。
  - 今天的交付 = 背景；这个会话的目标 = 把 ora 4 需要的东西定下来。
- AI 查的：内核里节点的身份是整数 `id`（内存里到处当句柄用），写进文件是 `weebpaint:id`，像素文件叫 `data/layer<id>.png`；desk、录像里没有按图层 id 存的东西。GUID 和 OpenRaster 规范不冲突（带前缀的属性）；别的程序存一次会把它丢掉。
- AI 列的「flipbook 和 SVG 图层对 ora 4.0.0 的约束」（没拍）：① 节点有 GUID；② `stack.xml` 里不认识的属性和子元素、zip 里没人认领的 entry 都带着；③ 源是这个版本不认识的类型的图层 = 只拒读这一层、原样带着、列表里有一行、不参与合成（没有这一条，以后出现 SVG 图层时 4.0.0 的程序会整份打不开，又要一次 major）。别的不需要。
- AI 推的（没拍）：文件里的身份只有 GUID，整数 id 只当内存里的句柄、不再写进文件，像素文件照 GUID 起名。依据 = 家规「不用序号」「同一样东西只许有一套约定」。
