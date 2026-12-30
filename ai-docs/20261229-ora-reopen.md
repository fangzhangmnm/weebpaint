# 无图库时通过文件输入框打开 ORA，首存失败

> GPT-6（小版本、变体未知）· Codex · 2026-12-29。核对 P-13 手册时本地复现，未改应用。

仓主 2026-12-29 原话「这个记账，seo结束之后让我处理一下」。本轮先做 SEO，收尾时提醒仓主接手 #117。

1. 取正式版 7d5a5eb5 和开发版 9f55f152 的站点文件，用本地 HTTP 服务。Chromium 新上下文，禁用 service worker，模拟没有 showOpenFilePicker、showSaveFilePicker 和 showDirectoryPicker 的浏览器。不连接图库。
2. 用正式版画一笔，新加一层，下移，导出明文 .ora。另开干净上下文，从菜单「新建 / 打开」选「打开本地文件」，在文件输入框选该文件。
3. 两层都在。随即报 Save failed，控制台为 requireStore() with no gallery backend。顶栏仍显示未保存。两版均复现。没有观察到原件被覆盖。没有用真机或云端数据。
4. 加第三层，画一笔，通过「导出与另存」存为本地 .ora 文件。检查下载包，ZIP 完整性通过，stack.xml 含三层和对应图层文件。

排查入口为 src/import-image.ts 的 intakeOraDoc、importOraFileAsNew 和 session.adoptAsNew，后续保存走到 src/app-store.ts 的 requireStore。检查未连接图库时的归属及换稿保护。未确定修法，待另行处理。

## 修了（v0.15.4，Claude Code · 2026-12-29）

原因：`importOraFileAsNew` 不管有没有图库都走 `session.adoptAsNew`，把画登记成图库家，自动保存就去找不存在的库。崩溃恢复和「新建作品」早有没有图库的那一支，导入 .ora 和从图片 / 剪贴板新建漏了。

- 没有图库 = 开成 transient（没有家的画），名字带在 `DocHome.name` 上。保存走 `settleToFile`：有系统存文件框就存成文件，没有就下载。下载之后仍算没存（下载不是家，原有约定）。有没有图库在装入那一刻判断。
- 刚打开、没改过的 .ora 不算有改动；从图片新建的一来就算有改动。
- 来的是加密的 .ora.zip：下载、存成文件、崩溃快照、之后连上图库收进库，都仍是加密容器。口令不在就抛，不写明文。
- 之后再连图库：收进库，名字不变，撞名加后缀。
- `adoptAsNew` 第一行先 `requireStore()`：以后再有漏判断的入口，会在换内容之前停。

测了：新探针 `test/probes/probe-no-gallery-open.mjs`（修之前红、修之后全过；无头 Chromium，模拟没有那三个文件接口），`npm test` 1919 条，老探针 edit-lock、cloud-gate。没测：真机、单文件包（standalone / itch）；从剪贴板新建和从图片新建是同一个函数，没单独测。

两件留着的：

1. 手册 `scripts/manual/guide.mjs` 里「打开文件后提示保存失败，请先别关页面……」那句按正式版写，正式版 v0.14.94 还有这个问题。正式版带上 v0.15.4 时删掉。
2. **连着图库时**打开加密的 .ora.zip，进图库后是明文（本地用文件夹图库核过，`isEncrypted()` 为 false）。原来就这样，这次没改，总账 #118。→ v0.15.5 改了，见 `20261229-drawing-passwords-review.md`。
