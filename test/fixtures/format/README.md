# 冻结样本（持久化立宪，2026-09-29）

> created 2026-09-29 by Claude Fable 5.1

规矩：**只增不改**。每发过一版格式就冻结一份新样本进新目录；`test/format-samples.test.mjs` 必须永远读得了这里的每个文件，
而且「读 → 用当前写入器写 → 再读」语义逐字段一致（CatsUp 契约 §7.9「完美」的定义）。

| 文件 | 类别 | 是什么 |
|---|---|---|
| `real/v2/references-live-timelapse.ora` | **真** | v0.14.20 的写入器真写出来的 format 2：两层像素、参考清单在 desk 的 `refPanels` 里（图片 / 画布小窗 / 图片，当前第三张）、录像 json + mp4 桩字节 |
| `real/v2/plain.ora` | **真** | 同一写入器，没有参考没有录像 |
| `real/v3/references-live-timelapse.ora` | **真** | v0.14.44 的写入器真写出来的 format 3（`tools/freeze-format-sample.mjs v3`，2026-10-21 Opus 5.5 冻）：stack.xml `weebpaint:format="3"`、desk `version:1`、参考清单 `.weebpaint/references/manifest.json` `version:1`（三张卡）、录像 json `v:1` + mp4 桩字节。v0.14.21–v0.14.44 都是这个写法（minor / patch 键还没有 = 3.0.0 / 1.0.0） |
| `real/v3/plain.ora` | **真** | 同一写入器，没有参考没有录像；desk 改了导出格式 jpg / 白底两个非默认值 |
| `real/v3.0.0/references-live-timelapse.ora` | **真** | v0.14.46 的写入器（三级拍子起点，`tools/freeze-format-sample.mjs v3.0.0`，2026-10-21 Opus 5.5 冻）：stack.xml `weebpaint:format="3" format-minor="0" format-patch="0"`、desk `version:1 minor:0 patch:0`、录像 json 由 TimelapseDocState 真写（`v:1 minor:0 patch:0`）+ mp4 桩字节、参考清单库 0.5.0 写（1.1.0） |
| `real/v3.0.0/plain.ora` | **真** | 同一写入器，没有参考没有录像；desk 导出 jpg / 白底 |
| `real/v3.0.0-desk1.1.0/plain.ora`、`references-live-timelapse.ora` | **真** | v0.14.67 的写入器（`tools/freeze-format-sample.mjs v3.0.0-desk1.1.0`，2026-11-09 Fable 5.2 冻）：desk 拍子 1.1.0 = 多一个顶层键 `exportUpscale`（导出放大倍数，一个数）；plain 那份倍数 = 4；别的子结构拍子没变。**旧读者实测**（不进仓的探针，拿正式版 v0.14.54 的真代码开 plain 那份 → 改导出格式 → 存回）：判决 newer-minor，`exportUpscale: 4` 原样带回 |
| `real/v4.0.0/plain.ora` | **真** | ORA 4.0.0 的写入器（分支 `ora4`，ORA 4 工单第 5 刀；`tools/freeze-format-sample.mjs v4.0.0`，2026-12-15 Fable 5.2 冻；冻的时候 app 的版本号还是 v0.14.98，合回 main 的那一次升 v0.15.0）：stack.xml `weebpaint:format="4"`、两层各带 `weebpaint:guid`（写死的 `00000000-0000-4000-8000-00000000000N`）、不写 `weebpaint:id`、像素文件 `data/<guid>.png`、背景白色显示、desk 在 `.weebpaint/workbench/editor-state.json` |
| `real/v4.0.0/references-live-timelapse.ora` | **真** | 同一写入器：背景 `#336699` 不显示；录像在 `.weebpaint/timelapse/`（json 真写、mp4 桩字节）；参考目录三张卡（位置没变） |
| `real/v4.0.0-desk1.2.0/plain.ora`、`references-live-timelapse.ora`、`carried.ora` | **真** | 同一个分支上第 6 刀之后的写入器（`tools/freeze-format-sample.mjs v4.0.0-desk1.2.0`，2026-12-15 Opus 5.5 冻；app 版本号还是 v0.14.98）：desk 拍子 1.2.0 = 不再写 `checkboard`（「透明显示」）和 `export.bg`（导出底色），这两样退役（背景的眼睛、画的背景取代）；别的和 `real/v4.0.0` 一样 |
| `real/v4.0.0/carried.ora` | **真** | 同一写入器写出来的「带着的东西」：先往一份画里放别的程序会写的东西（图层上一个不认识的属性 `weebpaint:future-layer-flag`、一个 `src="data/text.svg"` 的图层、一个 `<weebpaint:future-layer>` 元素、一个 `extra/unknown.bin`），读进来再写出去——冻的是写出去的那一份。测：读 → 写，stack.xml 除了 wrote-with 一个字不变、带着的文件逐字节一样 |
| `synthetic/future-minor/all-parts-ora4.ora` | **拼** | 4 这一代的「更新的 minor 写的」（`gen-future.mjs`，2026-12-15）：stack.xml 4.1.0、desk minor 9 + `futureDesk`（第 5 刀拼的那一份是 minor 2；第 6 刀 desk 到了 1.2.0，minor 2 不再比本版新，同一天删了重拼——这份没出过门，Opus 5.5）、录像 minor 1 + `futureTimelapse`、参考清单 minor 9 + `futureDeck`、外加 `.weebpaint/future-notes.json`；新路径 |
| `synthetic/future-major/ora-5.ora` | **拼** | stack.xml `weebpaint:format="5"`：整张 major 更新 → 拒开、不写（2026-12-15；取代 `ora-4.ora`） |
| `synthetic/future-minor/all-parts.ora` | **拼** | **3 那一代的**（ora 3.1.0、老路径；现在 ora 判 older，desk / 录像 / 参考的 minor 更新照旧）「更新的 minor 写的」（`gen-future.mjs` 2026-10-21 的那一版）：stack.xml minor 1、desk minor 2 + 顶层 `futureDesk`、录像 minor 1 + 顶层 `futureTimelapse`（无 mp4）、参考清单 minor 9 + 顶层 `futureDeck`、外加 `.weebpaint/future-notes.json`。测：打开 → 改一笔 → 存 → 未知的都还在 |
| ~~`synthetic/future-major/ora-4.ora`~~ | **删了** | 2026-12-15 删（ORA 4 工单第 5 刀，Claude Fable 5.2）：它是 3 的写入器写的内容、号改成 4，用来当「比本版新的 major」；4 现在是真的号，那份不是任何 4 的写入器写的。这是这个目录「只增不改」里唯一删掉的一份；真写出来的样本没有删过 |
| `synthetic/future-major/desk-2.ora` | **拼** | ora 3.0.0、desk `version:2`（形状变了）：desk 按默认显示、存回原字节 |
| `real/v1/reference-timelapse.ora` | **真** | format 1 最后一版写入器（commit bfb9f08，v0.12.6 时代，2026-08-30）真写的：非点 `weebpaint/reference.png` 单张参考（老视口在 desk `refPanel.viewport`）+ 根目录 `timelapse.mp4` + `.weebpaint/timelapse.json`。生成法 = `gen-v1-at-bfb9f08.mjs` 放进 `git archive bfb9f08` 解出的源码树里跑（本机 node 直接跑得了）。2026-10-21 审计第 2 条，Claude Fable 5.1 冻 |
| `real/v1/plain.ora` | **真** | 同一写入器，没有参考没有录像；desk 导出 jpg / 白底 |
| `synthetic/future-app/newer-app-same-format.ora` | **拼** | 拍子全是本版（3.0.0 / desk 1.0.0），只有 wrote-with = v9.9.9-future，`<layer>` 上多一个 `weebpaint:future-layer-flag`：原来是第二层「较新 app 写的 → 说一次 + 落盘前确认」的样本；2026-12-15 起那一层退役，这份现在测的是那个属性存一次还在、wrote-with 不拿来判 |
| `synthetic/future-major/references-2.ora` | **拼** | 参考清单 `version:2`（库只认到 1）：目录原样带着、这张画上不能再加参考、存回逐字节相同 |
| `synthetic/v0/webpaint-dirs.ora` | **拼** | 无 `weebpaint:format` 戳时代的布局，按 ora.ts 当时读端路由表手工拼：`webpaint/state.json`、`webpaint/reference.png`、根目录 `timelapse.mp4`、`.webpaint/` 点目录 |
| `synthetic/v1/weebpaint-nondot.ora` | **拼** | format 1：非点 `weebpaint/reference.png` + 根目录 mp4 + `.weebpaint/` 点目录 |

「拼」的样本不是历史上真存在过的字节，是按读端当时写明的兼容路径拼出来的；本机没有真的历史文件。
用户真机上若有更老的画，读不开就是这两个样本没覆盖到的路径——把那个文件（去掉隐私内容）冻结进来。

**format 3 起冻结 = `node tools/freeze-format-sample.mjs <新目录名>`**（用当前写入器写两份小画；目录已存在就拒绝，只增不改）。2026-10-21 起目录名 = ora 的三级拍子（`v3.0.0`）；
`real/v3` 和 `real/v3.0.0` 语义都是 3.0.0，差别是前者没写 minor / patch 键（v0.14.21–v0.14.45 的写法）。
「未来版本写的」样本 = `node test/fixtures/format/gen-future.mjs`（当前写入器写 → 按更新版本的样子改字节；文件已存在就拒绝）。edited by Claude Opus 5.5 2026-10-21

`gen.mjs` 是当时生成 v2 / v0 / v1 这四个样本的脚本：它用的是 format 2 的写入器 API（`refEntryName`、`desk.refPanels`），
在 format 3 的代码上跑不了，留着只为记录样本是怎么来的。下一版格式要冻结样本时，另写 `gen-v<N>.mjs`，
或者直接把当时 app 保存出来的真文件拷进来。
