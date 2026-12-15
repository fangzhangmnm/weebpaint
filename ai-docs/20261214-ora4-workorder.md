# ORA 4 工单：带着、GUID、背景

> created 2026-12-14 by Claude Fable 5.2（家族根开的设计会话：只列工单、不施工）· as-of WeebPaint 本地 main `0fd5820a`（v0.14.96；正式版 v0.14.94）
> 讨论的经过和 user 的原话 = `ai-docs/talks/20261214-file-contract-long-horizon.md`（下面引的轮次指它）。大局图 = `ai-docs/golden/文件契约.svg`（设计稿：4 做完之前程序里还是 3；做完一刀把那一刀的虚框改成实的）。
> 带引号的是 user 的原话。标【AI 提的】的 user 没逐条批：施工的人照着走，开始碰到时在对话里报一次。
> **第三节的清单 user 12-14 回的是「不明白，tentative」**：方向（第二节）是定了的，清单里每一刀的切法和细节是 AI 排的，可以改。

## 〇、现在站在哪；怎么开工

- 现在：ORA 的号 3.0.0。`stack.xml` 里不认识的属性和子元素读一次写一次就没了（`test/format-stack-xml-unknown.test.mjs` 钉着「丢」）；`.weebpaint/` 以外没人认领的 entry 不带着；一层的 PNG 解不开 = 整份打不开；节点的身份是整数 `id`（`layer-tree.ts` 重新打开后从最大的号往上接，会重用）；背景在文件里没有（白纸是 `board.ts` 里的常数，「透明显示」和导出底色在 desk 里）。
- **第 1–6 刀在同一个 worktree 上连着做，合回 main 的那一次就是 4.0.0；中间不往开发版推。**原因：推到开发版就算出过门（user 第三轮：「对的，我们已经宣发，还毕业了」）；写出 4 的画的程序必须同时会带着，半截的状态不能出门。
- 第 1–5 刀动画画内核（`src/backend/`，范围 = `test/kernel-tests.json`）。内核是三维共用的，改要 user 批：这一页的范围 user 12-14 批了（第二节）。给三维的话在第五节。
- 合回 main 的那一次升 app 的小号：v0.14.x → **v0.15.0**（user 2026-12-15，第 1 刀施工的会话：「对了，weebpaint需要bump minor」；之前这里写的是只升补丁号）。升小号之前照家规先问 user 要不要把上一版推正式版（12-15 问了，user：「不推：正式版停在 94，ORA 4 这一轮（第 1–6 刀）合回 main 的那一次升到 v0.15.0」）。推正式版照旧先问 user。edited by Claude Fable 5.2 2026-12-15
- 每一刀收工时在这一页最后加一节「第 N 刀做出来的样子」，写一行：跑了哪一档测试、结果、在哪个提交上。
- 动了图里讲的东西（文件的样子、号、带着的规矩），同一个提交改 `ai-docs/golden/文件契约.gen.py` 再跑。

## 一、要做成什么

1. **图层面板最下面有一行「背景」**：一个颜色、一个眼睛。新建的画只有一层空的图层，背景显示、白色。橡皮擦到底露出背景色；关掉眼睛，没有像素的地方是透明的。显示、文件里的合成图、缩略图、导出，看到的是同一张图。
2. **文件的号升到 4**，4 的意思 = 「`stack.xml` 会带着」的那一代。从 4 起，往 `stack.xml` 加东西是 minor。
3. **每个图层和图层组有 GUID**，别的东西以后按它指着图层。

## 二、定了的（user 的话，12-14）

1. **ORA major 3 → 4**（第三轮）：「可以，付，但是区别在于我们major是可以升级上去的。三维是因为没宣发而且之前很乱，所以可以不要。」
   - 新版本读所有老画：照原样读，不转换、不弹框 →「对，我们需要这个」。
   - 正式版 v0.14.94 及以前打开新版本存过的画：拒开，提示要更新，什么都不写；itch 和备用版的下载件要重新下 →「可以」。
2. **照三维的版本号规则**（第二轮）：「应该是不带东西和加东西=major的问题才是问题。你看一下catsup，加东西应该是minor.好好对齐一下catsup的版本号规则。」三维的规则 = 三维仓 `ai-docs/golden/文件契约.svg` 第二组、`src/backward-compatibility/judge.ts`。搬不过来的一处：三维「开发版不承诺稳定」——画画推到开发版就算出过门。
3. **`stack.xml` 欠的一起还**（第三轮）：「对，这个也一起进工单。需要支持」。欠的 = 不认识的混合模式读成正常再写回正常；`xres` / `yres` 一律写成 72；组的 `x` / `y` 不读；不认识的属性和子元素丢掉；没名字的图层写回「Layer」。
4. **私有的 workpiece 东西住哪**（第四轮）：写在 `stack.xml` 里、带 `weebpaint:` 前缀、挂在它所属的那样东西上（整幅画的挂 `<image>`，某个图层的挂那个 `<layer>` / `<stack>`）；要单独成文件的放 `data/`，由 `stack.xml` 指过去；`.weebpaint/` 只放不是画的东西 →「可以」。
5. **`.weebpaint/` 一家一个文件夹**：`workbench/`、`timelapse/`、`references/`（第四轮）→「可以」。
6. **扩展名留 `.ora`**（第四轮）→「好」。
7. **GUID**（第五轮）：「比如guid，这个我建议有，非常重要」「我是非常想要guid的」。文件里的身份只有 GUID，整数 id 只当内存里的句柄、不再写进文件，像素文件照 GUID 起名（第六轮）→「可以」。
8. **背景**：
   - 模型（12-13，便条 `ai-docs/inbox/20261213-from-catsup-background-layer.md` 第二节）：一张画 = 一个不是像素的背景 + 图层；一个颜色、一个眼睛。
   - 背景色是文件一级的（第二轮）：「然后颜色我建议是跟着文件而不是图层」。
   - 眼睛归看法（锁着能点、锁着期间不写文件），颜色不归（第二轮）→「对」。
   - 「透明显示」开关退役，背景的眼睛取代（第二轮）→「对」。
   - 导出跟着眼前的画，导出底色的设置退役；这一条改 08-19「导出底色、画板底色、主题互不同步」（第二轮）→「对」。
   - 文件里没有背景的老画 = 背景不显示：屏幕上底下是主题底色，导出和以前一样（第二轮）→「不说谎。」
9. **不在这一版**：flipbook（第五轮：「flipbook也是迫在眉睫的，但是不是今天。可以等下一个fable额度周期」；第四轮的草案 user 说「听起来有点混乱」，没定）、SVG 图层（方向定了 = SVG 文件当图层的源、不另存像素，做文字工具时设计）、clip、rig。它们对这一版的约束只有三条：节点有 GUID；不认识的都带着；源的类型不认识的图层只拒读这一层。

## 三、刀表（tentative）

| 刀 | 在哪 | 做什么 | 依赖 |
|---|---|---|---|
| 1 | 内核 | `stack.xml` 带着：不认识的属性、不认识的子元素原位置写回；欠的五样 | — |
| 2 | 内核 | zip 里没人认领的 entry 带着；读不了的图层只拒读这一层 | 1 |
| 3 | 内核 | 节点的 GUID | 1 |
| 4 | 内核 | 背景的数据、合成、读写 | 1 |
| 5 | 内核 + 壳 | 号翻到 4.0.0；`.weebpaint/` 三个文件夹；「较新版本写的画，存之前确认」那一层退役；冻样本 | 1–4 |
| 6 | 壳 | 背景的界面；「透明显示」和导出底色退役 | 4 |
| 7 | 壳 | ☰ 里一张单子：文件里这个程序带着没读的东西 | 5；可以在 4.0.0 推出去之后做 |

第 2、3、4 刀互不依赖，但都改 `ora-stack-xml.ts` 和 `PaintingData`，同一个 worktree 上顺着做比并行省事。第 6 刀可以和第 5 刀同时做。

## 四、每一刀的设计

### 第 1 刀　`stack.xml` 带着；欠的五样

改的地方：`src/backend/ora-stack-xml.ts`、`src/backend/ora.ts`、`src/backend/workpiece/painting-workpiece.ts`（`PaintingData`）、`src/backend/workpiece/layer-tree.ts`（节点上多带一个袋子）。

- **不认识的属性**：`<image>`、`<stack>`、`<layer>` 上，这一版不读的属性（不管有没有前缀）原样收进这个节点的袋子，写的时候原样写回。认识的属性永远由程序自己写，袋子里不许有认识的名字。
- **不认识的子元素**：`<image>` 下面、`<layer>` 里面的，整个元素（连同它里面的）原样收着，写回原来的父元素里。`<stack>` 里面既不是 `<layer>` 也不是 `<stack>` 的元素归第 2 刀（它占着图层栈里的一个位置）。
- 袋子跟着节点走：移动、改名、改像素都在；复制一个节点，袋子一起复制；删掉节点，袋子一起没。撤销、重做带着它。
- **不认识的混合模式**：`composite-op` 的原文收着，原样写回；合成时当正常，打开时说一句（走 `format-notice` 的口，每幅画一次）。人在界面上给这一层换了混合模式之后，写新的。
- **`xres` / `yres`**：读进来、原样写回；文件里没有就不写（现在是一律写 72）。新建的画写 72。
- **组的 `x` / `y`**【AI 提的】：读的时候加到这个组里每个图层的位置上，写的时候组不写 `x` / `y`。画面不变。内核里组没有位移这个概念，这一刀不加。
- **没名字的图层**【AI 提的】：`name` 属性没有就是没有，内存里记成空，写回去也不写；界面上显示成现在的兜底名，不写进文件。
- `<image version>` 照旧写 `0.0.3`【AI 提的：不动；规范后来的版本加了什么，这一刀不查】。

验收：
- `test/format-stack-xml-unknown.test.mjs` 里的「丢」全部改成「在」，并且位置对（`future-child` 还在那个 `<layer>` 里，`future-sibling` 还在 `<image>` 下）。
- 新测试：一份带 `svg:color`、`xres="300"`、组上 `x="10"`、没名字的图层的 `stack.xml`，读 → 写 → 再读，逐条一样；组里的图层位置加了 10。
- 复制、删除、撤销之后袋子的去向各一条。
- `npm test` 全过。

### 第 2 刀　没人认领的 entry 带着；读不了的图层只拒读这一层

改的地方：`src/backend/ora.ts`、`src/backend/ora-stack-xml.ts`、`src/backend/workpiece/layer-tree.ts`、`src/backend/doc-render.ts`（合成时跳过）、`src/backend/layers-face.ts`；壳里 `src/layers-panel.ts`（那一行的样子）。

- **没人认领的 entry**：zip 里这一版不认识、也没有被哪个读了的图层指着的文件，不管在哪个目录，原样带着，写的时候排在缩略图之前。现在只带 `.weebpaint/` 下面的。旧轨 `webpaint/state.json` 照旧（只读、原样留着）。
- **读不了的图层** = 下面两种，都当成图层栈里的一个「读不了的节点」：
  - `<layer>` 的 `src` 指的文件，开头不是 PNG 的签名（8 个字节）。
  - `<stack>` 里面既不是 `<layer>` 也不是 `<stack>` 的元素。
- 读不了的节点：整个元素原样收着，它指着的文件原样带着；图层面板里有一行，写明「这个版本读不了」；不参与合成；不能画、不能改属性、不能当当前图层。能删（人点的，能撤销）；别的图层可以挪到它上面或下面，它自己不挪【AI 提的】。打开时说一句。
- **PNG 签名对、解不开** = 坏了：照现在的样子报错，不带着、不替人修。
- `src` 指的文件不在 zip 里：照现在的样子报错【AI 提的：这一刀不改】。

验收：
- 夹具：一份 `stack.xml` 里有一个 `src="data/x.svg"` 的图层和一个 `<weebpaint:future-layer>`，zip 里多一个 `extra/unknown.bin`。打开 → 存 → 解开看：三样的字节一样，位置一样，`Thumbnails/thumbnail.png` 还是最后一个。
- 合成出来的图里没有那两层；别的图层画面不变。
- 对读不了的节点开写令牌被拒；删了能撤销回来，字节一样。
- `npm test` 全过；GL smoke 过。

### 第 3 刀　节点的 GUID

改的地方：`src/backend/workpiece/layer-tree.ts`、`painting-workpiece.ts`、`ora-stack-xml.ts`、`ora.ts`、`layers-face.ts`；GUID 的生成放 `src/common/`（内核要在 Node 里跑；仓里现成的一处在 `src/brushes.ts`，那是壳的，不引用它）。

- 每个节点（图层、图层组、读不了的节点）多一个 `guid`：字符串，UUID 的写法。
- **什么时候发新的**：新建、复制、粘贴、导入出来的节点；文件里没有 GUID 的节点（老画、别的程序存过的画）在打开时；文件里和前面重复的那一个（说一句）。
- **什么时候不变**：改名、移动、改属性、改像素；向下合并留下的那个节点；撤销删除回来的节点。
- **文件里**：`weebpaint:guid` 写在 `<layer>` / `<stack>` 上。`weebpaint:id` 不再写。像素文件 = `data/<guid>.png`。
- 读老画：`weebpaint:id` 不再有用（内存里的整数 id 照先后发），「当前图层」「参考图层」两个标记本来就写在节点自己身上，不受影响。
- 整数 `id` 留着当内存里的句柄，接口不变；`LayersFace` 多两个口：按 GUID 找节点、问一个节点的 GUID。
- 文件里指着节点的地方，以后一律用 GUID（这一版还没有这样的地方）。

验收：
- 存 → 开 → 存，GUID 不变；同一份内容两次编码字节一样（决定论的 encode 那条测试照新的文件名改）。
- 上面「发新的」「不变」每种一条。
- 没有 GUID 的老样本（`test/fixtures/format/` 里现成的）读进来每个节点都有、互不重复。
- `test/format-samples.test.mjs`、`npm test` 全过。

### 第 4 刀　背景的数据、合成、读写

改的地方：`painting-workpiece.ts`（`PaintingData.background`）、新的一个部件放 `src/backend/workpiece/`、`doc-render.ts`、`src/backend/gl/`（合成）、`src/shell/gl-board.ts`、`ora-stack-xml.ts`、`ora.ts`、`weebpaint-backend.ts`（`encodeOra`、导出图）、`psd.ts`。

- **数据**：一幅画有 `background = { color, visible }`。`color` = sRGB 的 `#rrggbb`，可以没有；`visible` = 真或假。
- **写**：两个操作，各自一个写令牌的标签——改颜色 `backgroundColor`（内容），开关眼睛 `backgroundVisible`（看法，进文件）。都进撤销。
- **文件里**：`<image weebpaint:background-color="#ffffff" weebpaint:background-visibility="visible">`（`visibility` 的两个词照规范里图层的写法：`visible` / `hidden`）。存的时候两个都明写；`color` 没有就不写那一个。
- **读**：两个属性都没有（老画、别的程序存过的画）= `visible` 假、`color` 没有。不猜、不补白。
- **合成**：内核交出去的合成图（显示用的、只合成不上屏的、`mergedimage.png`、缩略图、导出图、`renderNodesToBytes`）在 `visible` 为真而且有 `color` 时，最底下垫这个颜色，结果不透明；否则和现在一样保留 alpha。`visible` 为真、`color` 没有 = 当不显示【AI 提的：界面不会造出这种状态，这是读别人写的文件时的出口】。
- **宿主传的底**（`gl-board` 的 `docBg`）：以后只管「背景不显示时，透明的地方屏幕上垫什么」（主题底色），不进任何交出去的图。三维现在拿它放材质的底色，收内核时改成用画自己的背景（第五节）。
- **defringe**：背景显示时合成图没有透明的地方，不用填；不显示时照 12-13 的家规（合成图、缩略图过 `defringeAlphaZero`）。
- **吸管**：吸到的是合成图上的颜色，所以背景显示时能吸到背景色；不显示时吸到的照现在（主题底色）。
- **PSD 导出**【AI 提的】：背景显示时，PSD 里最底下多一张填满这个颜色的像素图层，名字「Background」；合成图那一份带背景色。PSD 没有文件一级的背景色。
- 这一刀不碰号：`FORMAT.ora` 在第 5 刀翻。

验收：
- 读写：有、没有、只有一个属性，各一条；老样本读出来 = 不显示。
- 合成：一层半透明的红 + 背景白色显示 = 不透明的粉；关掉眼睛 = 和现在逐字节一样。CPU 那一份和 GL 那一份各一条。
- 撤销：改颜色、开关眼睛各一步。
- `npm test` 全过；GL smoke 过。

### 第 5 刀　号翻到 4.0.0；`.weebpaint/` 三个文件夹；第二层退役；冻样本

改的地方：`src/backend/format/migrate.ts`（`FORMAT.ora`）、`src/backend/format/layout.ts`、`src/backend/ora.ts`、`src/backend/ora-stack-xml.ts`（头上的注释）、`src/session-state.ts`、`src/format-notice.ts`、`test/fixtures/format/`、`CLAUDE.md`。

- `FORMAT.ora = 4.0.0`。读 0–3：照原样读（`layout.ts` 的表接着用）。老版本读 4：它们自己的判断就是拒开，这边不用做什么。
- **写的号**【AI 提的】：照三维的意思是「读这份内容最低需要哪一版」。4.0.0 存出来的每份画都有 GUID，所以都是 4.0.0，这一刀写成常数；以后加东西时再改成照内容算。
- **`.weebpaint/` 的新路径**：

  | 老 | 新 |
  |---|---|
  | `.weebpaint/editor-state.json` | `.weebpaint/workbench/editor-state.json` |
  | `.weebpaint/timelapse.mp4` | `.weebpaint/timelapse/timelapse.mp4` |
  | `.weebpaint/timelapse.json` | `.weebpaint/timelapse/timelapse.json` |
  | `.weebpaint/references/…` | 不动（归参考窗的库） |

  读认老名字，写只写新名字，值不动、不出提示（`layout.ts` 加三行）。`KNOWN_WEEBPAINT_ENTRIES` 跟着改。
- **第二层退役**：「写这画的 app 版本比本版新 → 警告 + 顶栏红边 + 落盘前确认」（`session-state.ts` 的 `_loadedDocIsNewer`、`_gateNewerOverwrite`、`mayWrite` 那一半；`format-notice.ts` 的 `newer-app`）整个拿掉。它存在的理由是 `stack.xml` 不带着；4 的画靠带着。`weebpaint:wrote-with` 照写，只当记录。
- 规矩改字：`migrate.ts` 头、`ora-stack-xml.ts` 头、本仓 `CLAUDE.md`「持久化立宪」那一条里「同 major 内不准往 stack.xml 加东西」「第二层并存」改成现在的样子：往 `stack.xml` 加属性、加子元素 = minor。
- 冻样本：`node tools/freeze-format-sample.mjs` 冻一份 `real/v4.0.0`（带背景、带 GUID、带一个读不了的图层、带一个没人认领的 entry）；`test/format-samples.test.mjs` 加上它；「未来版本」的样本改成 5。
- 存出来的目录表见第六节。

验收：
- `test/format-migrate.test.mjs`、`test/format-samples.test.mjs`、`test/editor-session-write-gate.test.mjs`（第二层那几条删掉或者改）、`test/storage-whitelist.test.mjs` 全过。
- 真 app 无头：用正式版 v0.14.94 的包打开一份 4.0.0 的画 = 拒开、提示要更新、文件字节没动（照 `ai-docs/20261021-format-discipline-adversarial-audit.md` 里拿老包验的做法）。
- 真 app 无头：开一份 3.0.0 的老画 → 存 → 解开看，目录表 = 第六节的「4」那一列。
- 这是红线那一组的事（老文件打不打得开）：合回 main 的那个提交上 `npm test` 全绿。

### 第 6 刀　背景的界面；「透明显示」和导出底色退役

改的地方：`src/layers-panel.ts`、`index.html`、`styles.css`、`src/edit-lock-table.ts`、`src/board.ts`、`src/settings-menu.ts`、`src/workbench-state.ts`、`src/exporters.ts`、`src/export-import-menu.ts`、`src/session-state.ts`（`newDoc`、`newTransientDoc`）、`src/i18n/strings.ts`（四种语言）。

- **图层面板最下面一行「背景」**：左边眼睛，右边一个色块。点色块 = 用现成的取色面板改背景色（一步撤销）。这一行不能拖、不能删、不能选成当前图层。
- **锁着的时候**：眼睛能点（`edit-lock-table.ts` 加一行 `backgroundVisible: { inFile: true }`，眼睛上标 `data-op="backgroundVisible"`，照 `ai-docs/20261109-edit-lock-single-table.md` 的四步），色块不能点。
- **第一次打开眼睛、文件里还没有颜色**：颜色 = 白，和打开眼睛并成一步【AI 提的】。
- **新建的画**：一层空的图层 + 背景显示、白色。导入照片新建的画同样（照片在那一层里）。
- **画布上**：背景显示 = 画的范围里垫背景色；不显示 = 垫主题底色。`board.ts` 里「白纸 = 显示常量」拿掉。
- **「透明显示」**：菜单项、`state.checkerboard`、`board.setShowCheckerboard` 拿掉。desk 的 `checkboard` 键停止写，读到了不用。
- **导出底色**：导出设置里那一项拿掉；desk 的 `export.bg` 键停止写，读到了不用；`flatten-bg.ts` 只留给 JPG 用。
- **JPG**【AI 提的】：JPG 装不了透明。背景不显示时照现在垫白，导出设置的说明行里写明。
- desk 是 workbench，这两个键退役不升 desk 的 major【AI 提的：desk 的 minor +1，冻一份样本】。

验收：
- 无头探针（临时的，不进仓）：新建 → 面板最下面有「背景」、画布是白的；关眼睛 → 画布是主题底色、导出的 PNG 是透明的；开眼睛改成蓝色 → 导出的 PNG 不透明、底是蓝的；撤销两步回到白。
- 锁着：眼睛能点、色块点了门闪一下；锁着期间文件没写；解锁后欠的那一笔进保存（照 `test/probes/probe-edit-lock.mjs` 的写法加几条）。
- 开一份 3.0.0 的老画：面板有「背景」一行、眼睛关着、画布底下是主题底色。
- 截图看一眼：浅色、深色主题各一张。`test/edit-lock-guard.test.mjs` 过。

### 第 7 刀　带着没读的东西的单子

改的地方：`src/topbar-menu.ts`（或者 ☰ 菜单所在的文件）、一个新的小面板、`src/i18n/strings.ts`。

- ☰ 里一项「文件里这个程序不认识或者读不了的数据…」，有才出现。照三维的那一张（三维仓 `ai-docs/golden/文件契约.svg` 第二组最下面）：列出读不了的图层、没人认领的 entry，每行写是什么、多大。
- 点一行 = 清掉：存的时候才从文件里拿掉，存之前放得回去【AI 提的】。节点袋子里的属性和子元素不在单子上、清不了。
- 这一刀是界面，不动文件的样子，可以在 4.0.0 推出去之后做。

验收：截图；用第 2 刀的夹具点一遍。

## 五、给三维的（收内核时要看）

三维经 `scripts/pull-paint-kernel.sh <提交>` 收。这一轮内核变了的：

- `PaintingData`：节点多 `guid`、多一个袋子；多一种「读不了的节点」；整幅画多 `background` 和 `<image>` 上的袋子。三维的图层页要认得「读不了的节点」这一行。
- ORA 的号 4.0.0：三维文件里存着的画，收了内核之后存一次就是 4；没收内核的老三维读不了它。
- 背景：三维绘制第 35 刀等的就是第 4 刀。`gl-board` 的 `docBg` 不再进交出去的图：三维现在拿它放材质的底色，要改成创建画布时把背景色的初值写进画里（12-13 便条第四节里 Claude Fable 5.2 的建议）。**user 2026-12-15 定了**：「以画为准，单一真相，三维不写额外的逻辑，就是画给你的是什么就是什么」；三维创建画布时把底色的初值写进画里、之后只认画自己的背景、宿主传底色那个口拿掉 →「对」；三维背景那一刀照这个做、口可以删 →「对」。先后：三维先改成写初值，画画仓再删 `docBg`（总账 #111）。
- 文件名：像素文件从 `data/layer<id>.png` 变成 `data/<guid>.png`。
- 内核文件的名单要是变了（多了放 GUID 生成的文件、背景的部件），在合回 main 的提交说明里写明。

## 六、存出来的目录表（照「ora 布局变更纪律」）

| 3（现在） | 4 | 说明 |
|---|---|---|
| `mimetype` | `mimetype` | 不动 |
| `stack.xml` | `stack.xml` | 多 GUID、背景、带着的属性和子元素；不再写 `weebpaint:id` |
| `mergedimage.png` | `mergedimage.png` | 背景显示时带背景色 |
| `data/layer<id>.png` × N | `data/<guid>.png` × N | 改名 |
| — | 读不了的图层指着的文件、没人认领的 entry | 原路径原样带着 |
| `.weebpaint/timelapse.mp4` | `.weebpaint/timelapse/timelapse.mp4` | 搬 |
| `.weebpaint/timelapse.json` | `.weebpaint/timelapse/timelapse.json` | 搬 |
| `.weebpaint/references/manifest.json`、`r<i>.<ext>` | 同左 | 不动 |
| `.weebpaint/editor-state.json` | `.weebpaint/workbench/editor-state.json` | 搬；`checkboard`、`export.bg` 两个键停止写 |
| `Thumbnails/thumbnail.png` | `Thumbnails/thumbnail.png` | 不动，还是最后一个；背景显示时带背景色 |
| `webpaint/state.json`（旧轨，只读） | 同左 | 不动 |

## 七、记账、不在这一版

- flipbook：下一个额度周期谈。方向里 user 说过的：留在画的文件里；一个组或一个图层一个时间轴；像 Aseprite；不要一帧一个图层；每帧存最小 bbox 的像素；画这边只是像素和 flipbook 的仓库，时间归 controller。
- clip：只有一套，curve = 指着谁 + 一串 key + 插值方式；照谁的格式到时候调研。rig：独立的文件，引用画、不改画。
- SVG 图层（文字、矢量）：做文字工具时设计。
- 三维的版本号规则里这一版没搬的：每样东西自己的号、照内容算的号、改名表的那套登记和守卫、发正式版时拿前后两次的登记比。`layout.ts` 里老布局的那几条搬动、desk 的迁移链照旧，是家规「文件就是语义」一节记着的欠账，不在这一页。

## 第 1 刀做出来的样子

> 2026-12-15 Claude Fable 5.2 · worktree `.claude/worktrees/ora4`（分支 `ora4`，从 main `e6a989ee` = v0.14.98 开）· 没推开发版、没升版本号（照第〇节：第 1–6 刀合回 main 的那一次才出门）

- 跑了：`npm test` 全套 1864 过、1 红（红的是总账 lint 的一条指针 `../ai-docs/…`，worktree 里路径找不到，主文件夹里不红）；内核那一组（`test/run-kernel.mjs`）全过；`tsc --noEmit` 过。GL smoke 没跑（这一刀不碰合成）。`api/` 没重打（合回 main 时打）。
- 数据：节点上多两个可以没有的键 `carried`（袋子 = `{ attrs, children }`）、`unknownCompositeOp`；整幅画多 `xres`、`yres`（原文的字符串）、`stackXmlCarried`（`<image>` 的袋子、根 `<stack>` 之前的子元素、根 `<stack>` 的全部属性）。`TreeJson`、`PaintingData`、活的视图（`ViewLeaf` / `ViewGroup` / `PaintingView`）、编码器的 `EncodeDoc` 四处同名。
- 和第四节写的不一样、或者第四节没写到的（都是 Claude Fable 5.2 定的，user 没逐条批）：
  1. **「原样」是 XML 内容一样，不是字节一样**：子元素读进来之后重新写成文字（属性的先后、值、里面的文字和嵌套都在；引号的写法、自闭合的写法、标签里的空白照这个程序的写法）。写出来的再读再写一个字不变。元素之间的注释、空白不带。
  2. **根 `<stack>` 的属性整个带着**（包括 `name`、`x`、`y`、`opacity`）：这一版对根 `<stack>` 一个属性都不读。文件里根 `<stack>` 没有 `name` 就不加；新建的画写 `name="root"`。
  3. **图层组上声明的前缀**（`xmlns:…`）：组里的节点的袋子用到了、自己又没声明的，读的时候把声明补进那个节点自己的袋子。不补的话，把这个节点挪出组再存，文件里就有一个没声明的前缀，整份 `stack.xml` 解析失败。`<image>` 和根 `<stack>` 上的声明跟着它们自己，不动。
  4. **袋子里有这一版认识的名字 = 写的时候抛**（写出去是同一个属性两次，文件读不回）。读的时候不会收进这种名字；能造出来的只有手写 `PaintingData` 的调用方。
  5. **按颜色拆分**：拆出来的每一张都带一份源图层的袋子和不认识的混合模式的原文（和复制同一个做法）。**组烤成一张图层**：组的袋子不带过去（`<stack>` 上的属性不搬到 `<layer>` 上），不认识的混合模式的原文跟着（混合模式是继承的）。**向下合并**：留下的那一层混合模式改成正常，原文拿掉。
  6. 旧前缀 `webpaint:` 的已知属性（改名前的）照旧读了写成 `weebpaint:`，不进袋子；`xmlns:webpaint` 的声明进 `<image>` 的袋子带着。
  7. 没名字的图层在图层面板上显示 `doc.layerName` 那个词（图层 / Layer / レイヤー），不是固定的「Layer」。别处（状态栏的句子、PSD 导出的图层名）拿到的是空的名字，没改。
  8. 不认识的混合模式那一句提示：info 级、不自己收（`ss.docUnknownBlend`，四种语言）。解码的结果多 `_unknownCompositeOps`（原文的名单），壳照它说。
  9. `xres` / `yres` 新建时的 72 写在三处建新画的地方（`PaintingWorkpiece` 出生的那一份、`session-state` 的两个新建、无头后端的 `blank` / 从一张图新建），不是编码器里的默认。
- 测试：`test/format-stack-xml-unknown.test.mjs` 整个重写（「丢」→「在」+ 位置 + 欠的几样 + 整份 .ora 经无头后端打开、加一层、再存）；`test/workpiece-layer-tree.test.mjs` 末尾加一组（袋子在改名、移动、改像素、复制、删除、撤销、换混合模式、拆分、烤组之后的去向）；`test/format-samples.test.mjs` 那条「重写后 future-layer-flag 没了」改成「还在」；`test/fixtures/format/ora-reencode-golden.json` 里 `future-app/newer-app-same-format` 一份重冻（多了带着的那个属性），别的样本再编出来一个字节没变。
- 测试用的 XML 垫片 `test/xml-shim.mjs` 多了三样：`attributes`、`childNodes`（元素和文字）、数字字符引用。内核读 `stack.xml` 现在要这几样 DOM 接口（浏览器的 `DOMParser` 本来就有）。**给三维的**：收内核时垫片一起收（它在内核测试的 helpers 名单里）。
- 没碰：号（还是 3.0.0）、`session-state` 的第二层、`migrate.ts` 头和本仓 `CLAUDE.md`「持久化立宪」里「同 major 内不准往 stack.xml 加东西」那几句（都在第 5 刀）。大局图里这一刀讲的几处本来就是实线框，没改图。
- `<stack>` 里面既不是 `<layer>` 也不是 `<stack>` 的元素（包括根 `<stack>` 里的）这一刀之后还是丢，第 2 刀接。

## 第 2 刀做出来的样子

> 2026-12-15 Claude Fable 5.2 · 同一个 worktree（分支 `ora4`，接在第 1 刀 `ba9ee446` 后面）· 没推开发版、没升版本号

- 跑了：`npm test` 全套 1879 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；内核那一组 682 全过、泄漏 0；`tsc --noEmit` 过；GL smoke 过。真 app 无头（临时探针，不进仓）：打开一份带两个读不了的节点和一个 `extra/unknown.bin` 的画 → 面板里两行、提示一句、画面只有读得了的两层 → 删一行、撤销回来 → 存出来解开看，两个元素在原位置、`data/x.svg` 和 `extra/unknown.bin` 在、缩略图是最后一个；页面零报错。`api/` 没重打（合回 main 时打）。
- 数据：图层栈里多了第三种节点「读不了的节点」，不是图层、不是组——`{ id, unreadable: { xml, why, tag, name, files } }`（`UnreadableStackNode`，在 `layer-tree.ts`）。`TreeJson`、`PaintingData`、编码器的 `EncodeDoc`、写 `stack.xml` 的 `OraDoc` 四处同形；判别 = `"unreadable" in n`，先于 `"children" in n`。
- 和第四节写的不一样、或者第四节没写到的（都是 Claude Fable 5.2 定的，user 没逐条批）：
  1. **合成那一头没改（`doc-render.ts` 没动）**：`PaintingView.layers` 和组的 `children` 只放这一版读得了的图层和组，合成、画笔、导出图、PSD 都走它们，所以读不了的节点不参与合成、画不上去。要看整个图层栈走新的 `stackNodes` / 组的 `stackChildren`（图层面板、同级位置的计算用）。`locateNode` 的 `index` 改成整个图层栈里的位置，多返回 `siblings`。
  2. **「原样」是 XML 内容一样，不是字节一样**（和第 1 刀同一个做法）。读不了的 `<layer>` 在带 `x` / `y` 的组里：组的位移加到它自己的 `x` / `y` 上（和读得了的图层一样，因为组写回去不写 `x` / `y`）；不认识的元素不动——它在带位移的组里时，那个位移带不到它身上。组上声明的前缀，元素用到了、自己没声明的，补到元素自己身上。
  3. **内存里的 id**：读不了的 `<layer>` 用它自己的 `weebpaint:id`（和别的节点同一套认领的规矩）；不认识的元素发一个新的。元素的原文里的 `weebpaint:id`、`weebpaint:active` 不改；当前图层永远不会是读不了的节点。
  4. **它指着的文件**：读不了的 `<layer>` 的 `src` 那个文件跟着节点走（删节点一起没、撤销一起回来）。不认识的元素这一版不知道它指着什么，它的文件算没人认领的 entry，跟着文件走——删了那个节点，文件还在。
  5. **各个动作碰到它**：改属性、当当前图层、复制、挪它自己 = 拒绝，不占撤销的步。别的节点可以越过它。正下方是它的图层不能向下合并。复制一个组：组里读不了的节点不进副本（这一版不知道它里面有什么，不造第二份）。解组：提出来。组烤成一张图层：它不烤、不丢，放在新图层上面。删组：一起删（人点的，能撤销）。
  6. **没人认领的 entry 现在包括旧轨 `webpaint/state.json` 和老布局搬动之后剩下的文件**：以前存一次就没了，现在一直带着。
  7. **路径撞上**：没人认领的 entry、读不了的节点指着的文件占着的路径，图层的像素文件绕开（改用 `data/layer-<第几个>.png`，`weebpaint:id` 照写）。调用方交回来的 entry 撞上写端自己的名字（`stack.xml`、两张预览图、`.weebpaint/` 下认识的三个、参考目录）= 抛。
  8. **根上一个读得了的节点都没有**（只有读不了的）：补一张空图层在最上面。这是原来「完全空的 .ora 给一个默认层」那条防御放宽了一点。
  9. **打开时那一句**：info 级、不自己收（`ss.docUnreadableLayers`，四种语言）；解码的结果多 `_unreadableNodes`。面板那一行：虚线框、斜体「〔名字 ·〕这个版本读不了」、一个垃圾桶钮（标 `data-op="content"`，锁着时点不动）。
  10. 导出 `.ora` 那条路（`exporters.ts`）改成从冻结快照编码（`PaintingView.exportData()`），不再把视图直接交给编码器——视图的 `layers` 里没有读不了的节点。
- 无头后端的接口多两个：`unreadableNodes()`（id、在图层栈里的位置、哪一种、元素名、名字、文件多大）、`unreadableRemove(id)`；`layerTree()` 照旧只有读得了的。
- 测试：新文件 `test/format-ora-unreadable.test.mjs`（15 条，进了内核名单）。「PNG 签名对、解不开」那一条在全套里只断言「没有被当成读不了的图层读成功」：全套里别的测试装过壳的 PNG 解码回退，模拟的浏览器里它不回来。
- **给三维的**：收内核时，图层页要画的行从 `unreadableNodes()` 拿（它带位置）；`sidecar.extraEntries` 现在是 zip 里所有没人认领的 entry，照旧整份递回 `encodeOra`；自己走 `PaintingData` 的代码要先判 `"unreadable" in n`。
- 没碰：号（还是 3.0.0）、本仓 `CLAUDE.md`「持久化立宪」里「`.weebpaint/` 下未知 entry 原样写回」那一句（第 5 刀改字时一起）。大局图里这一刀讲的几处本来就是实线框，对过一遍，没改图。
- worktree 里手动把主文件夹的 `tools/esbuild` 链了进来（它不进仓，没有它 GL smoke 和打包起不来）；没提交。

## 第 3 刀做出来的样子

> 2026-12-15 Claude Fable 5.2 · 同一个 worktree（分支 `ora4`，接在第 2 刀 `710e36f3` 后面）· 没推开发版、没升版本号

- 跑了：`npm test` 全套 1892 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；内核那一组 695 全过；全量层（`test/run-full.mjs`）3 过；`tsc --noEmit` 过；GL smoke 过。真 app 无头（临时探针，不进仓）：新建的画存出来每层带 `weebpaint:guid`、没有 `weebpaint:id`、像素文件是 `data/<guid>.png`；开 `real/v3.0.0/plain.ora`（老画）不出提示，存出来两层有 GUID，把存出来的再开、再存，GUID 和 `stack.xml` 一个字不变；把文件改成两层同一个 GUID 再开，出一句提示、存出来不重复；页面零报错。`api/` 没重打（合回 main 时打）。
- 数据：图层栈里三种节点（图层、图层组、读不了的节点）都多一个 `guid`（字符串）。`TreeJson` 的节点上必有；`PaintingData`、编码器的 `EncodeDoc`、写 `stack.xml` 的 `OraDoc` 上可以没有。活的视图（`ViewLeaf` / `ViewGroup` / `ViewUnreadable`）同名。
- GUID 的写法和生成 = 新文件 `src/common/guid.ts`（内核的）：UUID 的 36 个字符、十六进制一律小写。`newGuid()` 发随机的一个；`setGuidSource()` 换掉来源（给要逐字节比的测试和冻样本的工具用）；`countingGuidSource()` 是按先后数数的来源。
- 文件里：`weebpaint:guid` 写在 `<layer>` / `<stack>` 上；`weebpaint:id` 不再写；像素文件 = `data/<guid>.png`。「当前图层」「参考图层」两个标记照旧写在节点自己身上。
- 接口：`LayerTree.nodeByGuid(guid)`；`LayersFace.idByGuid(guid)`、`LayersFace.guidOf(id)`；无头后端 `nodeIdByGuid(guid)`，`layerTree()`、`unreadableNodes()` 的每一行多 `guid`；`decodeOraToPainting(blob, { newGuid })`、`parseStackXml(xml, { newGuid })`；解码的结果多 `_guidsIssued: { missing, duplicate }`。`layerIdPlan` 改名 `layerWritePlan`（多返回 `guids`）。
- 和第四节写的不一样、或者第四节没写到的（都是 Claude Fable 5.2 定的，user 没逐条批）：
  1. **写法不对的 GUID 当没有**：大写、带花括号、没有连字符、别的字，读的时候都发新的。它要拿来当 zip 里的文件名，所以只认一种写法。
  2. **「前面」= 从下到上、组先于它的子节点**：文件里两个节点同一个 GUID 时，照这个先后，后面的那个换新的。
  3. **按颜色拆分出来的每一张、组烤成的那一张图层、删组删空之后补的那一张 = 发新的**。拆分之后源图层的 GUID 没了；烤组之后组的 GUID 没了（撤销回来的还是原来的）。大局图第 4 组的表里加了一行。
  4. **读不了的节点**：读不了的 `<layer>`（src 不是 PNG）是图层，文件里有 GUID 就用，没有就发一个并写到带着的那个元素的 `weebpaint:guid` 上（元素别的地方不动）。不认识的元素一个字不改：它自己带 `weebpaint:guid` 就用它的，并且它的先占——别的节点和它重复时让开；它没有的话只在内存里发一个，不写进文件，每次打开不一样。
  5. **读不了的 `<layer>` 的原文里的 `weebpaint:id` 还在**：那个元素是原样带着的，这一版只往上面加 GUID。读得了的节点上的 `weebpaint:id` 读了不理、不带着（它是这一版认识的名字，不进袋子），存一次就没了。
  6. **内存里的整数 id 照读的先后从 1 发**（从下到上、组先于它的子节点），和文件里老的 `weebpaint:id` 无关。同一份文件两次打开 id 一样，但它不是身份：存的时候不写。
  7. **编码器不自己发 GUID**：交来的节点没有 GUID、写法不对、和前面的重复时，那个节点不写 `weebpaint:guid`、像素文件叫 `data/layer-<第几个>.png`、经 `warn` 报一句，读的时候发新的（11-12 对没有 id 的层定的做法原样搬过来）。经 `PaintingWorkpiece.load` 进来的画每个节点都有 GUID（没给的、重复的在装载时发新的），所以画画自己的路不会走到这一条。
  8. **发出来的新 GUID 撞上这份文件里已有的**：再发一个，直到不撞。
  9. **打开时那一句只在有重复时说**（`ss.docDuplicateGuids`，四种语言，info 级、不自己收）。老画每个节点都没有 GUID、都发新的，这件事不出提示。
  10. **同一个建画的脚本跑两次，存出来的字节不一样了**（新建的节点各发一个随机的 GUID）。同一份内容编两次字节一样，存 → 开 → 存字节一样，这两条没变。要逐字节重现一份画的调用方先 `setGuidSource(countingGuidSource(1))`。`test/full-painting-roundtrip.test.mjs` 第二条照这个改了。
  11. 老画打开之后不存就关，下次打开发的是另一批 GUID。这一版文件里没有指着节点的地方，所以没有东西会断。
- 测试：`test/ora-tree.test.mjs` 末尾加一组（GUID 的读写：照读、重复、写法不对、撞上、写的时候没有 GUID、两个标记）；`test/workpiece-layer-tree.test.mjs` 末尾加一组（「发新的」「不变」每种一条 + 装载）；`test/ora-ids.test.mjs` 里对 id 的几条改成对 GUID 的；`test/format-ora-unreadable.test.mjs` 加一条读不了的节点的 GUID；`test/format-samples.test.mjs` 的布局名单照读出来的 GUID 拼、语义快照里加了 GUID；`test/fixtures/format/ora-reencode-golden.json` 整份重冻（读的时候注入按先后数数的来源；重冻 = `UPDATE_ORA_REENCODE_GOLDEN=1` 跑 `test/ora-ids-unchanged.test.mjs`）。
- **给三维的**：
  - 内核文件多一个 `src/common/guid.ts`（在 `src/common` 里，名单不用改）。
  - `layerIdPlan` 改名 `layerWritePlan`。`ViewUnreadable` 的构造多一个参数。
  - 三维自己拼 `PaintingData` / `EncodeDoc` 的地方：不经 `PaintingWorkpiece.load` 直接交给编码器的节点要自己带 `guid`，不然每次存都是 `data/layer-<第几个>.png`、读回来 GUID 每次不一样。
  - 三维的文件里要是存着画的图层的整数 id（指着哪一层），要换成 GUID：整数 id 现在每次打开照先后发，图层的先后一变就对不上。
  - 要逐字节比两次建出来的画的测试，先注入 GUID 的来源（上面第 10 条）。
- 没碰：号（还是 3.0.0）；本仓 `CLAUDE.md`；图层面板（这一刀没有界面）。`src/backend/format/layout.ts` 头上的目录表改了一行字。大局图第 4 组本来就是实线框，表里加了一行（上面第 3 条）。

## 第 4 刀做出来的样子

> 2026-12-15 Claude Fable 5.2 · 同一个 worktree（分支 `ora4`，接在第 3 刀 `994aa762` 后面）· 没推开发版、没升版本号

- 跑了：`npm test` 全套 1912 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；内核那一组 715 全过、泄漏 0；`tsc --noEmit` 过；GL smoke 过（里面新加两条真显卡的：垫一个颜色合成 ≡ 最底下多一张填满这个颜色的不透明图层，maxΔ = 0；不给颜色 = 保留 alpha）。真 app 无头探针这一刀没跑（没有界面；壳里只改了几处调用多传一个参数）。`api/` 没重打（合回 main 时打）。
- 数据：`PaintingBackground = { color?, visible, unreadColor?, unreadVisibility? }`（`src/common/painting-background.ts`，内核的新文件）。部件 = `src/backend/workpiece/background-component.ts`（`PaintingWorkpiece.background`，进撤销）。`PaintingData`、编码器的 `EncodeDoc`、写 `stack.xml` 的 `OraDoc` 上多一个可以没有的 `background`；`exportData()` 交出来的一定有；`PaintingView.background` 是读口。
- 两个操作在 `LayersFace`：`setBackgroundColor(color)`（标签 `backgroundColor`）、`setBackgroundVisible(visible)`（标签 `backgroundVisible`）。各一步撤销；和现在一样 = `{ ok: false, msg: "unchanged" }`、不占步；颜色不是 `#rrggbb` = `bad-color`。无头后端接口多三个：`background()`、`backgroundSetColor`、`backgroundSetVisible`。
- 文件里：`<image … weebpaint:background-color="#rrggbb" weebpaint:background-visibility="visible|hidden">`，排在 `weebpaint:wrote-with` 后面、带着的属性前面。给了背景就明写 visibility，没有颜色不写 color。读：两个都没有 = 不显示、没有颜色。
- 合成：垫不垫只有一个判断 `shownBackgroundColor()`；垫 = 合成器已有的铺底口，混合模式照着背景色算。哪些图垫、哪些不垫的表在 `ai-docs/20261103-pipelines.md` 末尾的追记里。
- 和第四节写的不一样、或者第四节没写到的（都是 Claude Fable 5.2 定的，user 没逐条批）：
  1. **`renderNodesToBytes` 不是自己带背景，是多了第四个参数**：它收的是一串节点、不是整幅画，向下合并、组烤成一张图层、盖印也走它，这几样要的是图层的像素，不能垫。所以交整幅画的调用方传 `shownBackgroundColor(doc.background)`，要图层像素的调用方不传（不传 = 和以前逐字节一样）。`DocCompositorBytesFn`、`renderNodesToCanvas`、`GLBoard.compositeToBytes`、`RasterService.compositeToBytes` 同样多一个参数。
  2. **`GLBoard.composite()` 的 `docBg` 没拿掉**：第四节写的是宿主传的底「不进任何交出去的图」。现在做成：画自己的背景显示着 = 垫它、`docBg` 不起作用；不显示 = `docBg` 照旧起作用。原因：三维现在靠它放材质的底色，「背景色在三维里以谁为准」user 还没回（第五节），拿掉等于替 user 定了。三维收内核时不用马上改；要拿掉等 user 回了那一条。
  3. **这一版读不了的值带着**：`background-color` 不是 `#rrggbb`、`background-visibility` 既不是 `visible` 也不是 `hidden` 时，原文收在 `unreadColor` / `unreadVisibility`，原样写回；合成时当没有颜色 / 不显示；人改了那一样之后原文就没了（撤销回得来）。和第 1 刀不认识的混合模式同一个做法。解码的结果多 `_unreadBackground`；**打开时那一句还没接**（壳里没有提示的字），留给第 6 刀。
  4. **颜色的大小写照写的人**：`#12abEF` 读进来、写出去都是 `#12abEF`。
  5. **改名前的前缀**（`webpaint:background-color`）这一版不读，进 `<image>` 的袋子带着。
  6. **无头后端新建的画（`blank()`、从一张图 `open()`）= 背景显示、白色**（常量 `NEW_PAINTING_BACKGROUND`，在 `weebpaint-backend.ts`）。第四节没写、第六节第 6 刀写的是壳的 `newDoc`。放在这一刀是因为新建的画的背景只该有一处定：第 6 刀的壳直接用这个常量。连带的：**壳开机时的那一张空白画现在带白色背景**（它是 `blank()` 建的），存出来的合成图、导出的 PNG 是不透明的白底，第 6 刀之前没有界面关它；壳的 `newDoc` / `newTransientDoc` 建的画这一刀没动（没有背景 = 不显示）。这个中间状态不出门（第 1–6 刀一起合）。
  7. **壳里交整幅画的几处这一刀就接了**（第四节的文件名单里没有）：保存的合成图（`session-state.ts`）、导出 `.ora`（`exporters.ts`）、导出图片的整幅（`session.ts`；只导出当前图层不垫）、参考窗的镜像（`side-windows.ts`）、录像的帧（`board.ts`）、`app.ts` 的三处注入。都是多传一个参数。不接的话第 6 刀有了界面之后，画布上有背景、存出来的合成图没有。导出底色的设置、「透明显示」、`board.ts` 的白纸常量没动（第 6 刀）：背景显示时结果已经不透明，导出底色和 defringe 这时不起作用。
  8. **PSD**：背景那一张图层的名字「Background」、填满整幅、不透明、正常混合，是第一条记录（最底下）。
  9. 显示着但没有颜色（界面造不出来；读别人的文件、或者老画第一次打开眼睛还没给颜色时）= 不垫，合成图保留 alpha。「第一次打开眼睛时颜色 = 白，并成一步」是第 6 刀的事。
  10. 部件的写口没变化时不摸部件（不占撤销的步）；`load` 里背景色不是 `#rrggbb` = 开令牌之前抛。
- 测试：新文件 `test/painting-background.test.mjs`（20 条，进了内核名单）：读写的有、没有、只有一个、读不了的值、旧前缀；新建的画；两个操作的撤销、标签、写门；软件显卡的合成（半透明的红 + 白 = 不透明的粉；关眼睛 = 和不垫的合成逐字节一样；正片叠底照着背景色算；向下合并不带背景）；ORA 存了再开、合成图和缩略图、没有背景的画；`GLBoard` 的 `composite` / `pickColor` / `compositeToBytes`；PSD 的图层数。`test/gl-smoke/harness.ts` 加两条（上面）。`test/fixtures/format/ora-reencode-golden.json` 重冻：17 份样本的 `<image>` 上各多一个 `weebpaint:background-visibility="hidden"`，别的一个字没变。
- **给三维的**：
  - 内核文件多两个：`src/common/painting-background.ts`、`src/backend/workpiece/background-component.ts`（都在内核的目录里，名单不用改）。`LayersFace` 的构造多一个必给的 `background`（三维要是自己建 `LayersFace` 要传 `wp.background`；经 `WeebPaintBackend` 的不用管）。
  - `WeebPaintBackend.blank()` 和从一张图 `open()` 出来的画现在带白色、显示着的背景：`encodeOra` 的合成图和 `exportImage` 变成不透明的白底。三维创建画布时要别的颜色 = 建完调 `backgroundSetColor`；要透明 = `backgroundSetVisible(false)`。
  - 自己注入 `compositorBytes` 的：签名多了第四个参数 `background`（`"#rrggbb"` 或者没有）。不接它 = 合成图不带背景色。照 `test/painting-background.test.mjs` 的 `mkInject` 写。
  - `GLBoard.composite(doc, docBg)`：`doc.background` 显示着时垫它、`docBg` 不起作用；`doc` 是 `PaintingView` 时自动带着。三维现在传材质底色的做法在背景不显示时照旧。
  - 三维绘制第 35 刀等的三样都有了：数据和两个操作、合成图带不带背景色、存进 ORA 读回来还在。
- 没碰：号（还是 3.0.0）；`edit-lock-table.ts`（`backgroundVisible` 那一行是第 6 刀，这一刀里它按内容算、锁着不能动）；图层面板；本仓 `CLAUDE.md`。大局图第五组对过一遍，没改图。

## 第 5 刀做出来的样子

> 2026-12-15 Claude Fable 5.2 · 同一个 worktree（分支 `ora4`，接在第 4 刀 `6b49ebc2` 后面）· 没推开发版、没升版本号、没合回 main（第 6 刀做完一起合）

- 跑了：`npm test` 全套 1910 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；内核那一组 712 全过；`tsc --noEmit` 过。GL smoke 没跑（这一刀不碰合成）。`api/` 没重打（合回 main 时打）。
- 真 app 无头（两样都跑了）：
  - **正式版 v0.14.94 的包（远端 `prod` 分支解出来的）打开 4.0.0 的画**（`real/v4.0.0/` 三份，临时探针、不进仓）：三份都是拒开、留在图库、通知条「格式 4.0.0，这版只认到 3.0.0…请先「强制更新」再打开」、文件字节没动。
  - **`tools/preflight/f12-format-discipline.mjs` 整个重写、全过**：major 5 拒开不写；4.1.0 的画说一次、没有确认面、存回未知键和没人认领的 entry 都在；desk major 更新的原字节写在新路径、老路径不再有；只有 wrote-with 更新的画没有警告、图层上不认识的属性存一次还在；参考清单 major 更新照旧；**`real/v3.0.0` 的老画打开不出提示，画一笔存出来的目录 = 第六节「4」那一列**（`data/<guid>.png` × 2、`.weebpaint/timelapse/timelapse.mp4` + `.json`、`.weebpaint/references/` 三个不动、`.weebpaint/workbench/editor-state.json`、缩略图最后；stack.xml 的号 4.0.0、没有 `weebpaint:id`、背景 `hidden` 不写颜色）。
- 号：`FORMAT.ora = 4.0.0`，写的号是常数。读 0–3 照 `layout.ts` 读。
- `.weebpaint/` 三个文件夹：路径的常量只在 `layout.ts`（`DESK_PATH`、`TIMELAPSE_MP4_PATH`、`TIMELAPSE_JSON_PATH`），`ora.ts` 的读和写都用它；`layout.ts` 最后加一步 ⑤ = 三条搬动（只改路径，字节对象原样）。
- 退役的那一层拿掉的东西：`session-state.ts` 的三个旗标、`_gateNewerOverwrite` 和它的八处调用、`mayWrite`；`format-notice.ts` 的 `newer-app`；`save-status.ts` 的 `updateNewerBanner`、`styles.css` 的红边两条；四条文案（`ss.overwriteNewerTitle` / `Msg`、`ss.docNewerWarning`、`ss.notPushedNewer`，四种语言）。
- 和第四节写的不一样、或者第四节没写到的（都是 Claude Fable 5.2 定的，user 没逐条批）：
  1. **`editor-session` 里的 `mayWrite` 闸整个拿掉了**（第四节只写了 `session-state.ts` 的那一半）：它唯一的用处是那一层，留着就是一个没有人接的口。`test/editor-session-write-gate.test.mjs` 删了。
  2. **`parseAppVersion` 拿掉了**（在 `ora.ts`，内核的）：唯一的用处是拿 wrote-with 比新旧。`test/app-version.test.mjs` 删了（内核测试名单 `test/kernel-tests.json` 少一行）。
  3. **新旧两个名字都在一份文件里**（这一版写不出这种文件）：读新名字的那一个，老名字的那一个算没人认领的 entry、原样带着。
  4. **`synthetic/future-major/ora-4.ora` 删了**，换成 `ora-5.ora`：那份是 3 的写入器写的内容、号改成 4；4 现在是真的号。样本目录的规矩是只增不改，这是唯一删掉的一份（拼的，不是真写出来的），README 里留了一行。
  5. **3 那一代拼的四份未来样本留着**（`future-minor/all-parts.ora`、`future-major/desk-2.ora`、`references-2.ora`、`future-app/newer-app-same-format.ora`）：现在 ora 这一级判 older，测的是 desk / 录像 / 参考各自的 minor、major 更新和老路径 → 新路径。另拼了 4 这一代的 `future-minor/all-parts-ora4.ora`（4.1.0、新路径）。`gen-future.mjs` 现在只拼 4 这一代的两份。
  6. **4.1.0 的画被 4.0.0 的程序存一次，号写回 4.0.0**（带着的东西都在）。这是「写的号 = 常数」的直接结果，第四节说的「以后加东西时再改成照内容算」还没做；第一次给 ora 升 minor 之前要先做。
  7. **冻的样本 `real/v4.0.0` 是三份**：`plain.ora`（背景白色显示）、`references-live-timelapse.ora`（背景 `#336699` 不显示）、`carried.ora`（图层上不认识的属性、一个 src 是 SVG 的图层、一个不认识的元素、一个 `extra/unknown.bin`）。GUID 是写死的，重冻出来字节一样。样本里的 wrote-with 是 `v0.14.98-2026-12-15`（冻的时候 app 的版本号还没升）。
  8. **F12 探针补了「先点门上的『接着改』」**：它是 10-21 写的，11-08 修改锁开了之后画不上去、文件不会被改写，这一条探针从那时起应该就是红的（没查它上一次是什么时候跑的）。通知条不跟着换画收，探针每一节只看新出来的。
- 测试：`test/format-samples.test.mjs` 加 `real/v4.0.0` 一组三条、3 那一代的 minor 样本一条，老样本的断言照「3 → 4 有三条搬动、ora 判 older」改；`test/format-layout.test.mjs` 加两条（三个文件搬进文件夹、新旧两个名字都在）；`test/format-migrate.test.mjs`、`test/timelapse-ora.test.mjs`、`test/format-ora-unreadable.test.mjs` 照新号新路径改；`test/fixtures/format/ora-reencode-golden.json` 重冻（核过：16 份老样本只有 `weebpaint:format="3"` → `"4"` 这一处变了；去掉 `ora-4.ora`、加五份新样本）。
- 改了字的规矩：`migrate.ts` 头、`ora-stack-xml.ts` 的号的说明、`layout.ts` 头、`ora.ts` 的目录表、本仓 `CLAUDE.md`「持久化立宪」那一条和大局图那一条、`test/fixtures/format/README.md`、`ai-docs/golden/README.md`。大局图只改了头上那一行状态（图里画的本来就是 4）。
- **给三维的**：
  - `ora.ts` 不再导出 `parseAppVersion`；`KNOWN_WEEBPAINT_ENTRIES` 的三个路径换成新的；`layout.ts` 多导出 `DESK_PATH`、`TIMELAPSE_MP4_PATH`、`TIMELAPSE_JSON_PATH`。
  - 收了内核之后存一次的画号是 4.0.0，desk、录像写在新路径；没收内核的老三维读不了它（它自己的判断就是拒开）。
  - 内核测试名单少了 `test/app-version.test.mjs`。
- 没碰：desk 的 `checkboard`、`export.bg` 两个键（第 6 刀）；app 的版本号；`api/`；`dist/`（验证时打过一次包，验完撤回了）。

## 第 6 刀做出来的样子

> 2026-12-15 Claude Opus 5.5 · 同一个 worktree（分支 `ora4`，接在第 5 刀 `99001446` 后面）· 没推开发版、没升版本号、没合回 main

- 跑了：`npm test` 全套 1912 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；`tsc --noEmit` 过。GL smoke 没跑（这一刀不碰内核、不碰合成器）。`api/` 没重打（合回 main 时打）。
- 真 app 无头（临时探针、不进仓，浅色和深色主题各跑一遍、都全过、零页面错误）：新建 → 面板最下面是「背景」、眼睛开、色块白、画布白、导出 PNG 不透明白；关眼睛 → 画布 = 主题底色（浅 `#e6e2d6` / 深 `#0a0a09`）、导出 PNG 透明；开眼睛、点色块、取色面板里填 `#2050c0` → 画布立刻变蓝（预览）、停手后记进画里、导出 PNG 不透明蓝；撤销一步一步回到新建时的白；锁着 → 眼睛能点、不脏、色块变淡、点了门闪一下、不进改色，点「接着改」后欠的那一笔进保存；开 `real/v3.0.0/plain.ora` → 背景不显示、没有颜色、色块画成「没有颜色」、画布是主题底色，第一次开眼睛 = 补白并显示、一步撤销回去。JPG 的像素没在探针里解出来看（只是一行垫白，见下）。
- 做了什么：
  - **面板**：`vue-templates.ts` 图层列表最后一行「背景」（眼睛 `data-op="backgroundVisible"`、色块 `data-op="content"`）；行本身点了什么都不做；`styles.css` 加这一行的样子、修改锁的淡化例外名单加 `backgroundVisible`。
  - **两个动作** = 新文件 `src/background-edit.ts`：眼睛 = `LayersFace.setBackgroundVisible` 一步；文件里没有颜色时补白和打开并成一步（标签 `backgroundColor+backgroundVisible` = 内容，锁着不让）。色块 = 在取色面板的 target 栈上登记「改背景色」，拖动时 `board.setBackgroundPreview` 只改画面，停手 350 ms / 再点色块 / 关取色面板 / 在画布上落笔 / 锁上时记一步；背景没显示时挑了颜色 = 连眼睛一起开、并成一步。
  - **修改锁表**：`edit-lock-table.ts` 加 `backgroundVisible: { inFile: true }`。
  - **画布**：`board.ts` 的白纸常量和 `setShowCheckerboard` 拿掉；画布上垫什么只看 `_shownBackground()` = 预览色 ?? 画自己的背景；吸管、录像的帧跟着。
  - **「透明显示」退役**：菜单项、`state.checkerboard`、`applyCheckerboard`、两条文案（四种语言）拿掉；desk 的 `checkboard` 进退役键表（读到不理、不进直通袋、不写）。
  - **导出底色退役**：导出设置里那一节换成一行说明（跟着画的背景；JPG 没有透明、背景不显示时垫白）；`renderDocToImageBlob` / `copyImageToClipboard` / `ExportOpts` 的 `bg` 参数拿掉；desk 的 `export.bg` 停写（嵌在 `export` 里，读的时候本来就不认）。defringe 的勾在背景显示时灰掉（原来是选了底色时灰）。
  - **新建的画**：`session-state.ts` 的 `newDoc` / `newTransientDoc` 用 `NEW_PAINTING_BACKGROUND`（第 4 刀放在无头后端的那个常量）。导入照片新建走 `newDoc`，同样。
  - **第 4 刀留下的那一句**：背景的值这一版读不了时，打开说一句（`format-notice.ts` 的 `unread-background`，info 级，文案四种语言）。
  - **desk 1.1.0 → 1.2.0**；冻样本 `real/v4.0.0-desk1.2.0`（三份）；`synthetic/future-minor/all-parts-ora4.ora` 删了重拼（desk minor 2 → 9，不然它不再比本版新；没出过门）。
  - `__wpProbe` 多两个口：`background()`、`exportImageBytes(fmt)`（给探针看画的背景和导出的底）。
- 和第四节写的不一样、或者第四节没写到的（Claude Opus 5.5 定的，user 没逐条批）：
  1. **改色时画面先预览、停手才记一步**：取色面板拖一下就是一次「挑颜色」，每一下都记会攒一长串撤销。预览只在壳里（`board.setBackgroundPreview`），没给内核加「只改不记」的口（内核这一刀不动）。
  2. **背景不显示时挑了颜色 = 连眼睛一起开**：预览就是显示着的样子，记下来的要和看到的一样。
  3. **改背景色期间顶栏的笔刷色圆点显示背景色**：取色面板改谁、圆点显示谁，和油漆桶改色时同一个做法；色块外面亮一圈表示正在改背景色。
  4. **内核的 `flatten-bg.ts` 没动**：`parseExportBg` 现在没有调用方了（壳里的都拿掉了），它在内核范围里、三维的内核拷贝里也有；要删等下次动内核时一起报。`flattenToBg` 照旧给 JPG 用。
  5. 图标库里的 `checkerboard-background` 留在 sprite 里没删（重跑 extract 时自然掉）。
- 内核只动了一行：`src/backend/format/migrate.ts` 的 `FORMAT.desk` 1.1.0 → 1.2.0（拍子表在内核里；给三维：收内核之后三维存出来的 desk 是 1.2.0，三维不写这两个键的话没有别的影响）。别的内核文件没碰。
- 没碰：app 的版本号；`api/`；`dist/`（验证时打过一次包，验完撤回了）。

## 第 7 刀做出来的样子

> 2026-12-15 Claude Opus 5.5 · 同一个 worktree（分支 `ora4`，接在第 6 刀 `ed4a3fbe` 后面）· 没推开发版、没升版本号、没合回 main

- 跑了：`npm test` 全套 1917 过、1 红（还是总账 lint 那一条指针，worktree 里路径找不到）；`tsc --noEmit` 过；`scripts/build.sh` 过（验完撤回了 `dist/`）。GL smoke 没跑（不碰内核、不碰合成器）。`api/` 没重打（合回 main 时打）。
- 真 app 无头（临时探针、不进仓，浅色和深色各一遍、都全过、零页面错误）：用 `real/v4.0.0/carried.ora`。空白画和 `plain.ora` 没有这一项；有的画 ☰「文件」页最下面多一项，右边写个数 → 点开三行（不认识的元素、SVG 图层、`extra/unknown.bin`），各有大小 → 锁着：看得见、变淡、点不动 → 解锁后清掉文件：行划掉、存出来解开看没有它 → 删图层那一行：行没了，Ctrl+Z 回来 → **存过之后**再点一下放回去，再存，字节和原来一样、缩略图还是最后一个。
- 做了什么：
  - `src/not-read-data.ts`（新，不碰界面）：没人认领的 entry 的主人（原来是 `session-state.ts` 里的 `_extraEntries`）：打开时装进来、存的时候减去清掉的、清掉 ↔ 放回去、列出单子上的行。
  - `src/not-read-page.ts`（新）：☰ 里那一项 + 翻开的一页（零件库的 `openMenuPage`，和「连接图库…」「新建 / 打开…」同一种）。图层那一种和图层面板的垃圾桶是同一个动作（`layers-panel.ts` 的 `deleteUnreadableNode`）。文案四种语言。
- 和第四节写的不一样、或者第四节没写到的（Claude Opus 5.5 定的，user 没逐条批）：
  1. **文件清掉之后，关掉这幅画之前都放得回去**，不是「存之前」：自动保存停笔 30 秒就落盘，以存为界等于放不回去。字节留在内存里，放回去再存一次就回到文件里。
  2. **菜单里的字是「不认识或者读不了的数据…」**（去掉了「文件里这个程序」）：300 px 宽的菜单里一行放得下。
  3. 没人认领的文件，要是图层栈里某个不认识的元素的原文里写着它的路径，那一行写出来是哪个元素（它多半在用这个文件）。只是查字，不拦。
  4. 单子里没有的：节点袋子里的属性和子元素（第四节定的）；工作台设置、录像、参考清单整个比这一版新的那三样（打开时各有各的提示，字节各自带着）。
- 内核没动；给三维的：没有。

## 合回 main 之前的数据安全审查（2026-12-15，Claude Fable 5.2；user：「审查一下数据安全红线。没问题就合吧」）

- 读了：`ora.ts`、`ora-stack-xml.ts`、`format/layout.ts`、`format/migrate.ts` 全文，`layer-tree.ts` 里搬动袋子和读不了的节点的操作，`session-state.ts` / `editor-session.ts` / `session.ts` / `not-read-data.ts` / 修改锁表 / 部件和门面的改动。
- 修了一处：读不了的图层的 `src` 指着这一版自己会写的路径（desk、录像的 json 和 mp4、参考目录里的文件）时，编码器把那个路径写两遍，zip 打包抛 `File already exists`，这幅画从此存不上。现在那个路径只留这一版写的那一份；这一次不写那个文件时，带着的那一份照旧写回。测试在 `test/format-ora-unreadable.test.mjs` 最后一条。
- 「写这画的 app 版本比本版新 → 落盘前确认」那一层退役（第 5 刀）：刀表里的，刀表 user 回的是「tentative」；合回之后在对话里报了来历（05-28 v72 立、10-21 删过又恢复）和拿掉的理由，user 2026-12-15：「好，那么拿掉」。
- 跑了：`npm test` 1918 过、1 红（总账 lint 的指针，worktree 里找不到那个文件，主文件夹里不红）；`tsc --noEmit` 过。在提交 2342dc26 上。

## 结案（2026-12-15，user：「然后结案」）

- 七刀都在 main，开发版 v0.15.0，ORA 的号 4.0.0。正式版停在 v0.14.94（user 12-15 定不推）。
- user 12-15 结案时定的：「落盘前确认」那一层维持拿掉；背景只认画自己的（第五节、总账 #111）；`ora4` 的 worktree 收掉。
- 留下的：总账 #111（删 `docBg`，等三维先写初值）；第一次给 ora 升 minor 之前把「写的号」改成照内容算（第 5 刀做出来的样子第 6 条）；`parseExportBg` 没有调用方了，下次动内核时一起报（第 6 刀第 4 条）。
