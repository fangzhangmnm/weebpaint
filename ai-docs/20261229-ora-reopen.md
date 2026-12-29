# 无图库时通过文件输入框打开 ORA，首存失败

> GPT-6（小版本、变体未知）· Codex · 2026-12-29。核对 P-13 手册时本地复现，未改应用。

仓主 2026-12-29 原话「这个记账，seo结束之后让我处理一下」。本轮先做 SEO，收尾时提醒仓主接手 #117。

1. 取正式版 7d5a5eb5 和开发版 9f55f152 的站点文件，用本地 HTTP 服务。Chromium 新上下文，禁用 service worker，模拟没有 showOpenFilePicker、showSaveFilePicker 和 showDirectoryPicker 的浏览器。不连接图库。
2. 用正式版画一笔，新加一层，下移，导出明文 .ora。另开干净上下文，从菜单「新建 / 打开」选「打开本地文件」，在文件输入框选该文件。
3. 两层都在。随即报 Save failed，控制台为 requireStore() with no gallery backend。顶栏仍显示未保存。两版均复现。没有观察到原件被覆盖。没有用真机或云端数据。
4. 加第三层，画一笔，通过「导出与另存」存为本地 .ora 文件。检查下载包，ZIP 完整性通过，stack.xml 含三层和对应图层文件。

排查入口为 src/import-image.ts 的 intakeOraDoc、importOraFileAsNew 和 session.adoptAsNew，后续保存走到 src/app-store.ts 的 requireStore。检查未连接图库时的归属及换稿保护。未确定修法，待另行处理。
