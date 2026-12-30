export type Lang = "zh" | "en" | "ja" | "tok";
export type Entry = {
    zh: string;
    en: string;
    ja: string;
    tok?: string;
};
export declare const S: {
    readonly "tool.menu": {
        readonly zh: "菜单";
        readonly en: "Menu";
        readonly ja: "メニュー";
        readonly tok: "nasin";
    };
    readonly "tool.brush": {
        readonly zh: "笔刷 (B)";
        readonly en: "Brush (B)";
        readonly ja: "ブラシ (B)";
        readonly tok: "ilo sitelen (B)";
    };
    readonly "tool.eraser": {
        readonly zh: "橡皮 (E)";
        readonly en: "Eraser (E)";
        readonly ja: "消しゴム (E)";
        readonly tok: "ilo weka (E)";
    };
    readonly "tool.picker": {
        readonly zh: "吸色 (I)";
        readonly en: "Eyedropper (I)";
        readonly ja: "スポイト (I)";
        readonly tok: "ilo pi kama kule (I)";
    };
    readonly "tool.fill": {
        readonly zh: "油漆桶 (G)";
        readonly en: "Paint bucket (G)";
        readonly ja: "塗りつぶし (G)";
        readonly tok: "ilo pi kule ma (G)";
    };
    readonly "tool.lasso": {
        readonly zh: "套索 (L)";
        readonly en: "Lasso (L)";
        readonly ja: "投げ縄 (L)";
        readonly tok: "ilo pi ma wile (L)";
    };
    readonly "tool.smudge": {
        readonly zh: "手指";
        readonly en: "Smudge";
        readonly ja: "指先";
        readonly tok: "ilo luka";
    };
    readonly "tool.shapeBrush": {
        readonly zh: "形状笔 (S)";
        readonly en: "Shape brush (S)";
        readonly ja: "図形ブラシ (S)";
        readonly tok: "ilo selo (S)";
    };
    readonly "tool.pan": {
        readonly zh: "平移 (H / Space)";
        readonly en: "Pan (H / Space)";
        readonly ja: "手のひら (H / Space)";
        readonly tok: "ilo tawa (H / Space)";
    };
    readonly "tool.adjust": {
        readonly zh: "调整";
        readonly en: "Adjust";
        readonly ja: "調整";
        readonly tok: "ante kule";
    };
    readonly "tool.layers": {
        readonly zh: "图层";
        readonly en: "Layers";
        readonly ja: "レイヤー";
        readonly tok: "lipu";
    };
    readonly "tool.color": {
        readonly zh: "颜色 (C)";
        readonly en: "Color (C)";
        readonly ja: "カラー (C)";
        readonly tok: "kule (C)";
    };
    readonly "action.undo": {
        readonly zh: "撤销 (Ctrl+Z)";
        readonly en: "Undo (Ctrl+Z)";
        readonly ja: "元に戻す (Ctrl+Z)";
        readonly tok: "o weka e pali pini (Ctrl+Z)";
    };
    readonly "action.redo": {
        readonly zh: "重做 (Ctrl+Shift+Z)";
        readonly en: "Redo (Ctrl+Shift+Z)";
        readonly ja: "やり直す (Ctrl+Shift+Z)";
        readonly tok: "o pali sin (Ctrl+Shift+Z)";
    };
    readonly "nav.gallery": {
        readonly zh: "图库";
        readonly en: "Gallery";
        readonly ja: "ギャラリー";
        readonly tok: "tomo sitelen";
    };
    readonly "menu.backToGallery": {
        readonly zh: "回到图库";
        readonly en: "Back to gallery";
        readonly ja: "ギャラリーに戻る";
        readonly tok: "o tawa tomo sitelen";
    };
    readonly "menu.newArtwork": {
        readonly zh: "新建 / 打开…";
        readonly en: "New / Open…";
        readonly ja: "新規 / 開く…";
        readonly tok: "sitelen sin / open…";
    };
    readonly "menu.openLocalFile": {
        readonly zh: "打开本地文件…";
        readonly en: "Open local file…";
        readonly ja: "ローカルファイルを開く…";
        readonly tok: "o open e lipu lon ilo ni…";
    };
    readonly "menu.installApp": {
        readonly zh: "安装 WeebPaint 到桌面";
        readonly en: "Install WeebPaint";
        readonly ja: "WeebPaint をインストール";
        readonly tok: "o pana e WeebPaint tawa supa ilo";
    };
    readonly "nav.trash": {
        readonly zh: "回收站";
        readonly en: "Trash";
        readonly ja: "ゴミ箱";
        readonly tok: "poki jaki";
    };
    readonly "save.tip": {
        readonly zh: "保存 / 上传";
        readonly en: "Save / Upload";
        readonly ja: "保存 / アップロード";
        readonly tok: "awen / pana tawa poki sewi";
    };
    readonly "enc.locked": {
        readonly zh: "已加密 · 点击解除加密";
        readonly en: "Encrypted · tap to decrypt";
        readonly ja: "暗号化済み · タップで解除";
        readonly tok: "ni li len. sina luka e ni la len li weka.";
    };
    readonly "enc.locked.aria": {
        readonly zh: "已加密";
        readonly en: "Encrypted";
        readonly ja: "暗号化済み";
        readonly tok: "len";
    };
    readonly "cloud.account": {
        readonly zh: "云端账号";
        readonly en: "Cloud account";
        readonly ja: "クラウドアカウント";
        readonly tok: "nimi sina pi poki sewi";
    };
    readonly "cloud.refresh": {
        readonly zh: "刷新云端列表";
        readonly en: "Refresh cloud list";
        readonly ja: "クラウド一覧を更新";
        readonly tok: "o lukin sin e poki sewi";
    };
    readonly "account.add.aria": {
        readonly zh: "账号 / 新增";
        readonly en: "Account / Add";
        readonly ja: "アカウント / 追加";
        readonly tok: "nimi sina / sin";
    };
    readonly "menu.longPressPick": {
        readonly zh: "单指长按吸色";
        readonly en: "Long-press to pick color";
        readonly ja: "長押しでスポイト";
        readonly tok: "luka awen li kama e kule";
    };
    readonly "menu.singleFingerDraw": {
        readonly zh: "单指绘画";
        readonly en: "One-finger drawing";
        readonly ja: "一本指で描画";
        readonly tok: "luka wan li sitelen";
    };
    readonly "menu.pressureLevel": {
        readonly zh: "压感强度";
        readonly en: "Pressure sensitivity";
        readonly ja: "筆圧感度";
        readonly tok: "wawa pi ilo sitelen";
    };
    readonly "pressure.none": {
        readonly zh: "无";
        readonly en: "None";
        readonly ja: "なし";
        readonly tok: "ala";
    };
    readonly "pressure.weak": {
        readonly zh: "弱";
        readonly en: "Weak";
        readonly ja: "弱";
        readonly tok: "lili";
    };
    readonly "pressure.mid": {
        readonly zh: "中";
        readonly en: "Medium";
        readonly ja: "中";
        readonly tok: "meso";
    };
    readonly "pressure.strong": {
        readonly zh: "强";
        readonly en: "Strong";
        readonly ja: "強";
        readonly tok: "wawa";
    };
    readonly "menu.pixelGrid": {
        readonly zh: "像素栅格（放大时）";
        readonly en: "Pixel grid (when zoomed)";
        readonly ja: "ピクセルグリッド（拡大時）";
        readonly tok: "kulupu leko lili (lon lukin suli)";
    };
    readonly "menu.docGrid": {
        readonly zh: "主栅格（对齐网格）";
        readonly en: "Main grid (alignment)";
        readonly ja: "メイングリッド（整列）";
        readonly tok: "kulupu leko suli";
    };
    readonly "nd.grp.painting": {
        readonly zh: "绘画";
        readonly en: "Painting";
        readonly ja: "ペイント";
        readonly tok: "sitelen";
    };
    readonly "nd.grp.print": {
        readonly zh: "打印 · 300dpi";
        readonly en: "Print · 300dpi";
        readonly ja: "印刷 · 300dpi";
        readonly tok: "suli lipu · 300dpi";
    };
    readonly "nd.grp.pixel": {
        readonly zh: "像素画";
        readonly en: "Pixel art";
        readonly ja: "ドット絵";
        readonly tok: "sitelen leko";
    };
    readonly "nd.o1920": {
        readonly zh: "1920 × 1080（横）";
        readonly en: "1920 × 1080 (landscape)";
        readonly ja: "1920 × 1080（横）";
        readonly tok: "1920 × 1080 (poka)";
    };
    readonly "nd.o1080": {
        readonly zh: "1080 × 1920（竖）";
        readonly en: "1080 × 1920 (portrait)";
        readonly ja: "1080 × 1920（縦）";
        readonly tok: "1080 × 1920 (sewi)";
    };
    readonly "nd.o1200x900": {
        readonly zh: "1200 × 900（横 4:3）";
        readonly en: "1200 × 900 (landscape 4:3)";
        readonly ja: "1200 × 900（横 4:3）";
        readonly tok: "1200 × 900 (poka 4:3)";
    };
    readonly "nd.o900x1200": {
        readonly zh: "900 × 1200（竖 3:4）";
        readonly en: "900 × 1200 (portrait 3:4)";
        readonly ja: "900 × 1200（縦 3:4）";
        readonly tok: "900 × 1200 (sewi 3:4)";
    };
    readonly "nd.print6in": {
        readonly zh: "6寸照片 4×6in 竖";
        readonly en: "4×6″ photo, portrait";
        readonly ja: "写真 KG判 4×6in 縦";
        readonly tok: "sitelen lili 4×6in (sewi)";
    };
    readonly "nd.print8in": {
        readonly zh: "8寸照片 6×8in 竖";
        readonly en: "6×8″ photo, portrait";
        readonly ja: "写真 6×8in 縦";
        readonly tok: "sitelen suli 6×8in (sewi)";
    };
    readonly "nd.printPostcard": {
        readonly zh: "明信片 100×148mm 竖";
        readonly en: "Postcard 100×148 mm, portrait";
        readonly ja: "はがき 100×148mm 縦";
        readonly tok: "lipu toki 100×148mm (sewi)";
    };
    readonly "nd.printPostcardLand": {
        readonly zh: "明信片 100×148mm 横";
        readonly en: "Postcard 100×148 mm, landscape";
        readonly ja: "はがき 100×148mm 横";
        readonly tok: "lipu toki 100×148mm (poka)";
    };
    readonly "nd.print8inLand": {
        readonly zh: "8寸照片 6×8in 横";
        readonly en: "6×8″ photo, landscape";
        readonly ja: "写真 6×8in 横";
        readonly tok: "sitelen suli 6×8in (poka)";
    };
    readonly "nd.print6inLand": {
        readonly zh: "6寸照片 4×6in 横";
        readonly en: "4×6″ photo, landscape";
        readonly ja: "写真 KG判 4×6in 横";
        readonly tok: "sitelen lili 4×6in (poka)";
    };
    readonly "nd.print5x7": {
        readonly zh: "5×7in 竖";
        readonly en: "5×7″, portrait";
        readonly ja: "5×7in 縦";
        readonly tok: "5×7in (sewi)";
    };
    readonly "nd.print5x7Land": {
        readonly zh: "5×7in 横";
        readonly en: "5×7″, landscape";
        readonly ja: "5×7in 横";
        readonly tok: "5×7in (poka)";
    };
    readonly "nd.printA5": {
        readonly zh: "A5 竖";
        readonly en: "A5 portrait";
        readonly ja: "A5 縦";
        readonly tok: "A5 (sewi)";
    };
    readonly "nd.printA5Land": {
        readonly zh: "A5 横";
        readonly en: "A5 landscape";
        readonly ja: "A5 横";
        readonly tok: "A5 (poka)";
    };
    readonly "nd.printA4": {
        readonly zh: "A4 竖";
        readonly en: "A4 portrait";
        readonly ja: "A4 縦";
        readonly tok: "A4 (sewi)";
    };
    readonly "nd.printA4Land": {
        readonly zh: "A4 横";
        readonly en: "A4 landscape";
        readonly ja: "A4 横";
        readonly tok: "A4 (poka)";
    };
    readonly "tm.configRange": {
        readonly zh: "裁剪";
        readonly en: "Crop";
        readonly ja: "切り抜き";
        readonly tok: "kipisi";
    };
    readonly "tm.clipToSelection": {
        readonly zh: "裁到选区";
        readonly en: "Clip to selection";
        readonly ja: "選択範囲に切り抜き";
        readonly tok: "o kipisi tawa ma wile";
    };
    readonly "tm.defringe": {
        readonly zh: "贴图防黑边（透明区回填边缘色，仅 PNG）";
        readonly en: "Defringe for textures (extend edge colors under transparency, PNG only)";
        readonly ja: "テクスチャ用フリンジ除去（透明部に縁色を延長、PNG のみ）";
        readonly tok: "pona e selo (kule pi poka li tawa insa pi ala, PNG taso)";
    };
    readonly "tm.configUpscale": {
        readonly zh: "放大";
        readonly en: "Upscale";
        readonly ja: "拡大";
        readonly tok: "suli";
    };
    readonly "tm.upscaleNone": {
        readonly zh: "原样";
        readonly en: "Original size";
        readonly ja: "等倍";
        readonly tok: "sama";
    };
    readonly "tm.upscaleTooBig": {
        readonly zh: "（太大）";
        readonly en: " (too large)";
        readonly ja: "（大きすぎ）";
        readonly tok: " (suli ike)";
    };
    readonly "tm.upscaleNote": {
        readonly zh: "一个像素变成 N×N 块，不糊（像素画发社交媒体）。倍数跟着这幅画，画保存时一起存；锁着的画不存。";
        readonly en: "Each pixel becomes an N×N block, no blur (pixel art for social media). The factor stays with this artwork and is stored when the artwork is saved; a locked artwork stores nothing.";
        readonly ja: "1 ピクセルが N×N のブロックに（ぼけない、ドット絵の SNS 投稿向け）。倍率はこの作品と一緒で、作品を保存するときに記録されます。ロック中の作品には記録されません。";
        readonly tok: "kule lili wan li kama leko N×N. sina awen e sitelen la nanpa suli li awen lon ona. sitelen li awen la nanpa li awen ala.";
    };
    readonly "tm.upscaleClamped": {
        readonly zh: "放大 ×{want} 超过上限，这次按 ×{got} 导出了。";
        readonly en: "Upscaling ×{want} is over the size limit; exported at ×{got} this time.";
        readonly ja: "×{want} の拡大は上限を超えるため、今回は ×{got} で書き出しました。";
        readonly tok: "suli ×{want} li suli mute. tenpo ni la mi pana e suli ×{got}.";
    };
    readonly "tm.alphaGuard": {
        readonly zh: "导出护栏：检测到 {n} 个可疑半透明像素（{pm}‰）——可能是软橡皮误擦或喷枪喷出界。图已导出，建议在黑底上看一眼";
        readonly en: "Export check: {n} suspicious semi-transparent pixels ({pm}‰) — could be a stray soft eraser or airbrush pass. The file was exported; take a look at it on a dark background";
        readonly ja: "書き出しチェック：疑わしい半透明ピクセルが {n} 個（{pm}‰）——消しゴムやエアブラシのはみ出しかもしれません。書き出しは完了しています。黒背景で確認してください";
        readonly tok: "o lukin: nanpa {n} pi sike kule lili ({pm}‰) li nasa — ken la ilo weka anu ilo kon li pakala. sitelen li kama lipu. o lukin e ona lon monsi pimeja";
    };
    readonly "tm.configBg": {
        readonly zh: "背景";
        readonly en: "Background";
        readonly ja: "背景";
        readonly tok: "monsi";
    };
    readonly "tm.bgFollowsPainting": {
        readonly zh: "跟着画：图层面板最下面「背景」那一行显示着，导出的图就垫背景色；不显示，PNG 透明的地方是透明的，JPG 没有透明，垫白。";
        readonly en: "Follows the artwork: if the Background row at the bottom of the layers panel is shown, the exported image has the background color under it; if not, PNG keeps transparency and JPG (which has no transparency) gets white.";
        readonly ja: "作品に従います：レイヤーパネルの一番下の「背景」が表示されていれば、書き出した画像に背景色が敷かれます。非表示なら PNG の透明部分は透明のまま、透明のない JPG は白になります。";
        readonly tok: "ni li kepeken sitelen: lipu \"monsi\" lon anpa pi poki lipu li lon la, kule monsi li lon anpa. ona li lon ala la, PNG li jo e ala, JPG li jo e walo.";
    };
    readonly "tm.noSelectionNow": {
        readonly zh: "当前无选区";
        readonly en: "no selection";
        readonly ja: "選択なし";
        readonly tok: "ma wile li lon ala";
    };
    readonly "sub.selection": {
        readonly zh: "选区";
        readonly en: "selection";
        readonly ja: "選択範囲";
        readonly tok: "ma wile";
    };
    readonly "menu.docGridCell": {
        readonly zh: "主栅格尺寸…";
        readonly en: "Main grid size…";
        readonly ja: "メイングリッドのサイズ…";
        readonly tok: "suli pi kulupu leko…";
    };
    readonly "menu.docGridCellTitle": {
        readonly zh: "主栅格尺寸（doc 像素，2–1024）";
        readonly en: "Main grid cell size (doc px, 2–1024)";
        readonly ja: "メイングリッドのサイズ（docピクセル、2–1024）";
        readonly tok: "suli pi kulupu leko (px 2–1024)";
    };
    readonly "menu.genAI": {
        readonly zh: "启用生成式 AI 功能";
        readonly en: "Enable generative AI";
        readonly ja: "生成 AI 機能を有効化";
        readonly tok: "o ken e ilo sona";
    };
    readonly "status.genAI": {
        readonly zh: "生成式 AI 功能：{s}";
        readonly en: "Generative AI: {s}";
        readonly ja: "生成 AI 機能：{s}";
        readonly tok: "ilo sona: {s}";
    };
    readonly "menu.theme": {
        readonly zh: "主题";
        readonly en: "Theme";
        readonly ja: "テーマ";
        readonly tok: "nasin kule";
    };
    readonly "menu.language": {
        readonly zh: "语言";
        readonly en: "Language";
        readonly ja: "言語";
        readonly tok: "toki";
    };
    readonly "menu.shortcuts": {
        readonly zh: "快捷键";
        readonly en: "Shortcuts";
        readonly ja: "ショートカット";
        readonly tok: "nena pi tenpo lili";
    };
    readonly "menu.readme": {
        readonly zh: "帮助";
        readonly en: "Help";
        readonly ja: "ヘルプ";
        readonly tok: "sona";
    };
    readonly "menu.timelapse": {
        readonly zh: "过程录像…";
        readonly en: "Timelapse…";
        readonly ja: "タイムラプス…";
        readonly tok: "sitelen tawa…";
    };
    readonly "tl.title": {
        readonly zh: "过程录像";
        readonly en: "Timelapse";
        readonly ja: "タイムラプス";
        readonly tok: "sitelen tawa";
    };
    readonly "tl.rec": {
        readonly zh: "录制中";
        readonly en: "REC";
        readonly ja: "録画中";
        readonly tok: "lukin";
    };
    readonly "tl.aspect": {
        readonly zh: "画幅比例";
        readonly en: "Aspect ratio";
        readonly ja: "アスペクト比";
    };
    readonly "tl.longEdge": {
        readonly zh: "分辨率（最长边）";
        readonly en: "Resolution (long edge)";
        readonly ja: "解像度（長辺）";
    };
    readonly "tl.start": {
        readonly zh: "开始录制";
        readonly en: "Start recording";
        readonly ja: "録画開始";
        readonly tok: "o open lukin";
    };
    readonly "tl.pause": {
        readonly zh: "停止";
        readonly en: "Stop";
        readonly ja: "停止";
    };
    readonly "tl.resume": {
        readonly zh: "继续录制";
        readonly en: "Resume";
        readonly ja: "再開";
    };
    readonly "tl.preview": {
        readonly zh: "预览";
        readonly en: "Preview";
        readonly ja: "プレビュー";
    };
    readonly "tl.export": {
        readonly zh: "导出视频";
        readonly en: "Export video";
        readonly ja: "動画を書き出す";
    };
    readonly "tl.clear": {
        readonly zh: "清除录像…";
        readonly en: "Clear recording…";
        readonly ja: "録画を消去…";
    };
    readonly "tl.quarantineNote": {
        readonly zh: "这张画的录像是更新版本的 WeebPaint 写的，这版读不了：先原样留着。要在这张画上开新录，得先清除那段录像（不可恢复）；或者先「强制更新」再看";
        readonly en: "This painting's recording was written by a newer WeebPaint this version can't read: it's kept as-is. To start a new recording here you'd have to clear that one first (can't be undone) — or Force update and look at it there";
        readonly ja: "この絵の録画は新しい WeebPaint で書かれていて、この版では読めません。いまはそのまま残しています。この絵で新しく録画するには、先にその録画を消す必要があります（元に戻せません）。または先に「強制更新」してから見てください";
        readonly tok: "ilo sin li pali e sitelen tawa ni. ilo ni li ken ala open e ona. sina wile pali e sitelen tawa sin la o weka e ona. ona li kama ala sin.";
    };
    readonly "tl.quarantineClear": {
        readonly zh: "清除那段录像，再开新录…";
        readonly en: "Clear that recording, then record anew…";
        readonly ja: "その録画を消して、新しく録画…";
        readonly tok: "o weka e sitelen tawa ni. o open e sin…";
    };
    readonly "tl.quarantineClearMsg": {
        readonly zh: "那段录像是更新版本写的，这版看不了也救不回来。清除后在这张画上重新开录。";
        readonly en: "That recording was written by a newer version; this one can't view or recover it. After clearing, you can start a new recording on this painting.";
        readonly ja: "その録画は新しいバージョンで書かれていて、この版では見ることも復元することもできません。消した後、この絵で新しく録画できます。";
        readonly tok: "sitelen tawa ni li tan ilo sin. ilo ni li ken ala lukin e ona. sina weka e ona la ona li kama ala sin. ni la sina ken open e sitelen tawa sin.";
    };
    readonly "tl.clearConfirmTitle": {
        readonly zh: "清除录像";
        readonly en: "Clear recording";
        readonly ja: "録画を消去";
    };
    readonly "tl.clearConfirmMsg": {
        readonly zh: "已录的过程视频将被删除。此操作无法撤销（画作本身不受影响）。";
        readonly en: "The recorded footage will be deleted. This cannot be undone (your artwork is unaffected).";
        readonly ja: "録画した映像を削除します。この操作は元に戻せません（作品自体は影響を受けません）。";
    };
    readonly "tl.state.recording": {
        readonly zh: "录制中";
        readonly en: "Recording";
        readonly ja: "録画中";
    };
    readonly "tl.state.paused": {
        readonly zh: "已停止";
        readonly en: "Stopped";
        readonly ja: "停止中";
    };
    readonly "tl.state.off": {
        readonly zh: "未录制";
        readonly en: "Off";
        readonly ja: "未録画";
    };
    readonly "tl.pendingFrames": {
        readonly zh: "{n} 帧待保存";
        readonly en: "{n} frames pending save";
        readonly ja: "{n}フレーム保存待ち";
    };
    readonly "tl.lockedNote": {
        readonly zh: "画幅与分辨率在开录时锁定；要更改请清除后重录。";
        readonly en: "Aspect and resolution are locked when recording starts; clear the recording to change them.";
        readonly ja: "アスペクト比と解像度は録画開始時に固定されます。変更するには消去して録り直してください。";
    };
    readonly "tl.unsupported": {
        readonly zh: "此设备不支持视频编码（WebCodecs）";
        readonly en: "Video encoding (WebCodecs) is not supported on this device";
        readonly ja: "このデバイスは動画エンコード（WebCodecs）非対応です";
    };
    readonly "tl.probing": {
        readonly zh: "正在检测设备编码能力…";
        readonly en: "Checking encoder support…";
        readonly ja: "エンコーダー対応を確認中…";
    };
    readonly "tl.restoreLost": {
        readonly zh: "过程录像数据读取失败，录制已停止（原始数据已保留在文件里，画作不受影响）";
        readonly en: "Timelapse data could not be read; recording stopped (raw data kept in file, artwork unaffected)";
        readonly ja: "タイムラプスのデータを読み込めず録画を停止しました（元データはファイル内に保持・作品は無事です）";
    };
    readonly "tl.restoreDegraded": {
        readonly zh: "过程录像素材部分受损，已按可读部分继续录制（画作不受影响）";
        readonly en: "Timelapse footage partially damaged; continuing with the readable part (artwork unaffected)";
        readonly ja: "タイムラプスの映像が一部破損していたため、読める部分から録画を継続します（作品は無事です）";
    };
    readonly "tl.restoreTooNew": {
        readonly zh: "过程录像是更新版本的 WeebPaint 写的，本版本不读也不改（原始数据已保留在文件里，画作不受影响）";
        readonly en: "The timelapse was written by a newer WeebPaint; this version leaves it untouched (raw data kept in file, artwork unaffected)";
        readonly ja: "タイムラプスは新しいバージョンの WeebPaint で書かれたため、このバージョンでは読まず変更もしません（元データはファイル内に保持・作品は無事です）";
    };
    readonly "tl.pauseConfirmTitle": {
        readonly zh: "停止录制";
        readonly en: "Stop recording";
        readonly ja: "録画を停止";
    };
    readonly "tl.pauseConfirmMsg": {
        readonly zh: "停止后将不再记录绘画过程。已录素材保留，可随时继续录制。";
        readonly en: "Painting will no longer be recorded. Existing footage is kept; you can resume anytime.";
        readonly ja: "停止すると描画過程は記録されません。既存の映像は保持され、いつでも再開できます。";
    };
    readonly "tl.captureHalted": {
        readonly zh: "过程录像已暂停（编码器故障，已录素材已保留）";
        readonly en: "Timelapse paused (encoder failure; existing footage kept)";
        readonly ja: "タイムラプスを一時停止しました（エンコーダー障害・既存の映像は保持）";
    };
    readonly "menu.resetRack": {
        readonly zh: "还原内置笔刷…";
        readonly en: "Restore built-in brushes…";
        readonly ja: "内蔵ブラシを復元…";
        readonly tok: "o kama sin e ilo pi tan open…";
    };
    readonly "menu.forceReset": {
        readonly zh: "强制更新";
        readonly en: "Force update";
        readonly ja: "強制更新";
        readonly tok: "o sin wawa e mi";
    };
    readonly "menu.smoothDev": {
        readonly zh: "平滑调参（dev）";
        readonly en: "Smoothing tuning (dev)";
        readonly ja: "スムージング調整（dev）";
        readonly tok: "nasin pi linja pona (\"dev\")";
    };
    readonly "menu.fps": {
        readonly zh: "FPS 计";
        readonly en: "FPS meter";
        readonly ja: "FPS 表示";
        readonly tok: "nanpa pi sitelen tawa";
    };
    readonly "menu.diagLog": {
        readonly zh: "诊断日志…";
        readonly en: "Diagnostic log…";
        readonly ja: "診断ログ…";
    };
    readonly "diag.title": {
        readonly zh: "诊断日志";
        readonly en: "Diagnostic log";
        readonly ja: "診断ログ";
    };
    readonly "diag.hint": {
        readonly zh: "最近 {n} 条，只存在这台设备上，不会上传。复制后可粘贴给开发者。";
        readonly en: "{n} recent entries, kept on this device only (never uploaded). Copy to share with the developer.";
        readonly ja: "最近の {n} 件。この端末にのみ保存され、送信されません。コピーして開発者に共有できます。";
    };
    readonly "diag.copy": {
        readonly zh: "复制";
        readonly en: "Copy";
        readonly ja: "コピー";
    };
    readonly "diag.clear": {
        readonly zh: "清空";
        readonly en: "Clear";
        readonly ja: "消去";
    };
    readonly "diag.close": {
        readonly zh: "关闭";
        readonly en: "Close";
        readonly ja: "閉じる";
    };
    readonly "diag.copied": {
        readonly zh: "已复制 {n} 条日志";
        readonly en: "Copied {n} log entries";
        readonly ja: "ログ {n} 件をコピーしました";
    };
    readonly "diag.copyFailed": {
        readonly zh: "复制失败：文本已选中，请长按「拷贝」，或用「分享…」";
        readonly en: "Copy failed: text is selected — long-press to copy, or use Share…";
        readonly ja: "コピーに失敗：テキストを選択済み。長押しでコピー、または「共有…」を使ってください";
    };
    readonly "diag.share": {
        readonly zh: "分享…";
        readonly en: "Share…";
        readonly ja: "共有…";
    };
    readonly "diag.shareFailed": {
        readonly zh: "分享未完成";
        readonly en: "Share did not complete";
        readonly ja: "共有は完了しませんでした";
    };
    readonly "diag.download": {
        readonly zh: "下载 .txt";
        readonly en: "Download .txt";
        readonly ja: ".txt をダウンロード";
    };
    readonly "diag.downloaded": {
        readonly zh: "已下载 {name}";
        readonly en: "Downloaded {name}";
        readonly ja: "{name} をダウンロードしました";
    };
    readonly "diag.cleared": {
        readonly zh: "日志已清空";
        readonly en: "Log cleared";
        readonly ja: "ログを消去しました";
    };
    readonly "diag.empty": {
        readonly zh: "（暂无日志）";
        readonly en: "(no entries yet)";
        readonly ja: "（ログはまだありません）";
    };
    readonly "menu.version": {
        readonly zh: "{v}";
        readonly en: "{v}";
        readonly ja: "{v}";
        readonly tok: "{v}";
    };
    readonly "theme.auto": {
        readonly zh: "跟随系统";
        readonly en: "System";
        readonly ja: "システムに従う";
        readonly tok: "sama tenpo";
    };
    readonly "theme.day": {
        readonly zh: "日";
        readonly en: "Light";
        readonly ja: "ライト";
        readonly tok: "suno";
    };
    readonly "theme.night": {
        readonly zh: "夜";
        readonly en: "Dark";
        readonly ja: "ダーク";
        readonly tok: "pimeja";
    };
    readonly "common.on": {
        readonly zh: "开";
        readonly en: "On";
        readonly ja: "オン";
        readonly tok: "lon";
    };
    readonly "common.off": {
        readonly zh: "关";
        readonly en: "Off";
        readonly ja: "オフ";
        readonly tok: "ala";
    };
    readonly "common.ok": {
        readonly zh: "确定";
        readonly en: "OK";
        readonly ja: "OK";
        readonly tok: "pona";
    };
    readonly "common.cancel": {
        readonly zh: "取消";
        readonly en: "Cancel";
        readonly ja: "キャンセル";
        readonly tok: "weka";
    };
    readonly "common.notice": {
        readonly zh: "提示";
        readonly en: "Notice";
        readonly ja: "お知らせ";
        readonly tok: "toki";
    };
    readonly "common.close.aria": {
        readonly zh: "关闭";
        readonly en: "Close";
        readonly ja: "閉じる";
        readonly tok: "pini";
    };
    readonly "common.apply": {
        readonly zh: "应用";
        readonly en: "Apply";
        readonly ja: "適用";
        readonly tok: "o kepeken";
    };
    readonly "common.save": {
        readonly zh: "保存";
        readonly en: "Save";
        readonly ja: "保存";
        readonly tok: "awen";
    };
    readonly "common.reset": {
        readonly zh: "重置";
        readonly en: "Reset";
        readonly ja: "リセット";
        readonly tok: "kama sin";
    };
    readonly "common.exit": {
        readonly zh: "退出";
        readonly en: "Exit";
        readonly ja: "終了";
        readonly tok: "weka";
    };
    readonly "common.custom": {
        readonly zh: "自定义";
        readonly en: "Custom";
        readonly ja: "カスタム";
        readonly tok: "nasin sina";
    };
    readonly "status.ready": {
        readonly zh: "就绪";
        readonly en: "Ready";
        readonly ja: "準備完了";
        readonly tok: "pona";
    };
    readonly "status.longPressPick": {
        readonly zh: "长按吸色 · {s}";
        readonly en: "Long-press pick · {s}";
        readonly ja: "長押しスポイト · {s}";
        readonly tok: "luka awen li kama e kule · {s}";
    };
    readonly "status.singleFingerDraw": {
        readonly zh: "单指绘画 · {s}";
        readonly en: "One-finger draw · {s}";
        readonly ja: "一本指描画 · {s}";
        readonly tok: "luka wan li sitelen · {s}";
    };
    readonly "status.singleFingerDrawPenOff": {
        readonly zh: "检测到数位笔，单指绘画已自动关（设置里可再开）";
        readonly en: "Pen detected — one-finger drawing turned off (turn it back on in settings)";
        readonly ja: "ペンを検出：一本指描画をオフにしました（設定で再びオンにできます）";
        readonly tok: "ilo sitelen li lon. luka wan li sitelen ala. sina ken open e ni lon lipu ilo.";
    };
    readonly "status.pixelGrid": {
        readonly zh: "像素栅格 · {s}";
        readonly en: "Pixel grid · {s}";
        readonly ja: "ピクセルグリッド · {s}";
        readonly tok: "kulupu leko lili · {s}";
    };
    readonly "status.docGrid": {
        readonly zh: "主栅格 · {s}";
        readonly en: "Main grid · {s}";
        readonly ja: "メイングリッド · {s}";
        readonly tok: "kulupu leko suli · {s}";
    };
    readonly "status.docGridCell": {
        readonly zh: "主栅格尺寸 · {n}px";
        readonly en: "Main grid size · {n}px";
        readonly ja: "メイングリッドのサイズ · {n}px";
        readonly tok: "suli pi kulupu leko · {n}px";
    };
    readonly "status.fps": {
        readonly zh: "FPS 计 · {s}";
        readonly en: "FPS meter · {s}";
        readonly ja: "FPS 表示 · {s}";
        readonly tok: "nanpa pi sitelen tawa · {s}";
    };
    readonly "status.theme": {
        readonly zh: "主题 · {s}";
        readonly en: "Theme · {s}";
        readonly ja: "テーマ · {s}";
        readonly tok: "nasin kule · {s}";
    };
    readonly "status.pressureLevel": {
        readonly zh: "压感强度 · {s}";
        readonly en: "Pressure sensitivity · {s}";
        readonly ja: "筆圧感度 · {s}";
        readonly tok: "wawa pi ilo sitelen · {s}";
    };
    readonly "menu.tab.file": {
        readonly zh: "文件";
        readonly en: "File";
        readonly ja: "ファイル";
        readonly tok: "sitelen";
    };
    readonly "menu.tab.canvas": {
        readonly zh: "画布";
        readonly en: "Canvas";
        readonly ja: "キャンバス";
        readonly tok: "supa";
    };
    readonly "menu.tab.settings": {
        readonly zh: "设置";
        readonly en: "Settings";
        readonly ja: "設定";
        readonly tok: "nasin";
    };
    readonly "menu.tab.plugins": {
        readonly zh: "插件";
        readonly en: "Plugins";
        readonly ja: "プラグイン";
        readonly tok: "ilo namako";
    };
    readonly "menu.tab.dev": {
        readonly zh: "dev";
        readonly en: "dev";
        readonly ja: "dev";
        readonly tok: "\"dev\"";
    };
    readonly "menu.exportHub": {
        readonly zh: "导出与另存…";
        readonly en: "Export & save…";
        readonly ja: "書き出しと別名保存…";
        readonly tok: "pana en awen…";
    };
    readonly "menu.rename": {
        readonly zh: "重命名当前画作…";
        readonly en: "Rename artwork…";
        readonly ja: "作品名を変更…";
        readonly tok: "ante nimi…";
    };
    readonly "menu.revert": {
        readonly zh: "回到打开时的版本…";
        readonly en: "Back to opened version…";
        readonly ja: "開いた時点のバージョンに戻す…";
        readonly tok: "kama sin tawa tenpo open…";
    };
    readonly "menu.encrypt": {
        readonly zh: "加密保护…";
        readonly en: "Encrypt…";
        readonly ja: "暗号化…";
        readonly tok: "len…";
    };
    readonly "menu.decrypt": {
        readonly zh: "解除加密…";
        readonly en: "Decrypt…";
        readonly ja: "暗号化を解除…";
        readonly tok: "weka len…";
    };
    readonly "menu.cropToSelection": {
        readonly zh: "裁切到选区";
        readonly en: "Crop to selection";
        readonly ja: "選択範囲で切り抜き";
        readonly tok: "o kipisi tawa ma wile";
    };
    readonly "menu.cropFree": {
        readonly zh: "裁切…";
        readonly en: "Crop…";
        readonly ja: "切り抜き…";
        readonly tok: "kipisi…";
    };
    readonly "menu.flipH": {
        readonly zh: "水平翻转";
        readonly en: "Flip horizontal";
        readonly ja: "左右反転";
        readonly tok: "o jasima e poka";
    };
    readonly "menu.rotate90": {
        readonly zh: "逆时针旋转 90°";
        readonly en: "Rotate 90° CCW";
        readonly ja: "反時計回りに90°回転";
        readonly tok: "o sike (90°)";
    };
    readonly "menu.offset": {
        readonly zh: "偏移接缝（环绕）…";
        readonly en: "Offset seam (wrap)…";
        readonly ja: "シームをずらす（ラップ）…";
        readonly tok: "tawa sike…";
    };
    readonly "menu.resample": {
        readonly zh: "调整尺寸";
        readonly en: "Resize";
        readonly ja: "サイズ変更";
        readonly tok: "ante suli";
    };
    readonly "menu.reference": {
        readonly zh: "参考小窗";
        readonly en: "Reference window";
        readonly ja: "参考ウィンドウ";
        readonly tok: "lupa lukin";
    };
    readonly "menu.fit": {
        readonly zh: "视口复位";
        readonly en: "Reset view";
        readonly ja: "ビューをリセット";
        readonly tok: "o kama sin e lukin";
    };
    readonly "menu.config.exportImage": {
        readonly zh: "配置导出";
        readonly en: "Export settings";
        readonly ja: "書き出し設定";
        readonly tok: "nasin pana";
    };
    readonly "sub.activeLayer": {
        readonly zh: "当前层";
        readonly en: "Active layer";
        readonly ja: "アクティブ層";
        readonly tok: "lipu ni";
    };
    readonly "sub.merged": {
        readonly zh: "合并";
        readonly en: "Merged";
        readonly ja: "統合";
        readonly tok: "wan pi lipu ale";
    };
    readonly "sub.clipboard": {
        readonly zh: "剪切板";
        readonly en: "Clipboard";
        readonly ja: "クリップボード";
        readonly tok: "poki kipisi";
    };
    readonly "sub.print": {
        readonly zh: "打印";
        readonly en: "Print";
        readonly ja: "印刷";
        readonly tok: "ilo lipu";
    };
    readonly "sub.cloud": {
        readonly zh: "云盘";
        readonly en: "Cloud";
        readonly ja: "クラウド";
        readonly tok: "poki sewi";
    };
    readonly "sub.file": {
        readonly zh: "文件";
        readonly en: "File";
        readonly ja: "ファイル";
        readonly tok: "lipu";
    };
    readonly "sub.newLayer": {
        readonly zh: "新图层";
        readonly en: "New layer";
        readonly ja: "新規レイヤー";
        readonly tok: "lipu sin";
    };
    readonly "save.none": {
        readonly zh: "未打开作品";
        readonly en: "No artwork open";
        readonly ja: "作品が開かれていません";
        readonly tok: "sitelen li lon ala";
    };
    readonly "save.dirty": {
        readonly zh: "保存 + 推送 (Ctrl+S) · {name} · 未保存";
        readonly en: "Save + push (Ctrl+S) · {name} · unsaved";
        readonly ja: "保存＋アップロード (Ctrl+S) · {name} · 未保存";
        readonly tok: "o awen (Ctrl+S) · {name} · awen ala";
    };
    readonly "save.synced": {
        readonly zh: "已同步到图库（上次保存时）· 点击检查是否有新版本 · {name}";
        readonly en: "Synced to gallery (at last save) · tap to check for newer · {name}";
        readonly ja: "ギャラリー同期済み（前回保存時）· タップで更新確認 · {name}";
        readonly tok: "sitelen li lon poki sitelen · sina luka la mi alasa e sin · {name}";
    };
    readonly "save.localOnly": {
        readonly zh: "已存本地（还没进图库——图库接通后会自动补推） · {name}";
        readonly en: "Saved locally (not in the gallery yet; pushes when the gallery is reachable) · {name}";
        readonly ja: "ローカル保存済み（ギャラリー未反映——接続時に自動送信） · {name}";
        readonly tok: "sitelen li awen lon ilo ni taso · poki sitelen li kama la mi pana e ona · {name}";
    };
    readonly "save.localFileDirty": {
        readonly zh: "有未保存修改，Ctrl+S 写回 · {name}";
        readonly en: "Unsaved changes — Ctrl+S writes back · {name}";
        readonly ja: "未保存の変更あり、Ctrl+Sで書き戻し · {name}";
        readonly tok: "ante li awen ala. o luka e Ctrl+S · {name}";
    };
    readonly "save.transientDirty": {
        readonly zh: "这幅画还没有家——点击保存成文件";
        readonly en: "This artwork has no home yet — click to save it to a file";
        readonly ja: "この作品にはまだ保存先がありません——クリックでファイルに保存";
        readonly tok: "sitelen ni li jo ala e tomo. o luka ni tawa awen lon lipu.";
    };
    readonly "save.localFileSaved": {
        readonly zh: "已保存到本地文件 · {name}";
        readonly en: "Saved to local file · {name}";
        readonly ja: "ローカルファイルに保存済み · {name}";
        readonly tok: "sitelen li awen lon lipu ilo · {name}";
    };
    readonly "save.unpushed": {
        readonly zh: "已存本地，未上云（回线后接着传 · 点击重试推送） · {name}";
        readonly en: "Saved locally, not uploaded (resumes when back online · tap to retry) · {name}";
        readonly ja: "ローカル保存済み、クラウド未送信（オンライン復帰後に続きから送信 · タップで再試行） · {name}";
        readonly tok: "awen lon ilo ni · pana tawa poki sewi li pakala · sina luka la mi pana sin · {name}";
    };
    readonly "mode.normal": {
        readonly zh: "正常";
        readonly en: "Normal";
        readonly ja: "通常";
        readonly tok: "sama";
    };
    readonly "mode.multiply": {
        readonly zh: "正片叠底";
        readonly en: "Multiply";
        readonly ja: "乗算";
        readonly tok: "pimeja kule";
    };
    readonly "mode.screen": {
        readonly zh: "滤色";
        readonly en: "Screen";
        readonly ja: "スクリーン";
        readonly tok: "walo kule";
    };
    readonly "mode.overlay": {
        readonly zh: "叠加";
        readonly en: "Overlay";
        readonly ja: "オーバーレイ";
        readonly tok: "pimeja walo";
    };
    readonly "mode.darken": {
        readonly zh: "变暗";
        readonly en: "Darken";
        readonly ja: "比較（暗）";
        readonly tok: "pimeja";
    };
    readonly "mode.lighten": {
        readonly zh: "变亮";
        readonly en: "Lighten";
        readonly ja: "比較（明）";
        readonly tok: "walo";
    };
    readonly "mode.colorDodge": {
        readonly zh: "颜色减淡";
        readonly en: "Color Dodge";
        readonly ja: "覆い焼きカラー";
        readonly tok: "walo wawa";
    };
    readonly "mode.colorBurn": {
        readonly zh: "颜色加深";
        readonly en: "Color Burn";
        readonly ja: "焼き込みカラー";
        readonly tok: "pimeja wawa";
    };
    readonly "mode.hardLight": {
        readonly zh: "强光";
        readonly en: "Hard Light";
        readonly ja: "ハードライト";
        readonly tok: "suno kiwen";
    };
    readonly "mode.softLight": {
        readonly zh: "柔光";
        readonly en: "Soft Light";
        readonly ja: "ソフトライト";
        readonly tok: "suno ko";
    };
    readonly "mode.difference": {
        readonly zh: "差值";
        readonly en: "Difference";
        readonly ja: "差の絶対値";
        readonly tok: "ante";
    };
    readonly "mode.exclusion": {
        readonly zh: "排除";
        readonly en: "Exclusion";
        readonly ja: "除外";
        readonly tok: "ante lili";
    };
    readonly "mode.passThrough": {
        readonly zh: "穿透";
        readonly en: "Pass Through";
        readonly ja: "パススルー";
        readonly tok: "lupa";
    };
    readonly "mode.normalShort": {
        readonly zh: "正常";
        readonly en: "Normal";
        readonly ja: "通常";
    };
    readonly "mode.multiplyShort": {
        readonly zh: "正片";
        readonly en: "Mult";
        readonly ja: "乗算";
    };
    readonly "mode.screenShort": {
        readonly zh: "滤色";
        readonly en: "Screen";
        readonly ja: "スクリーン";
    };
    readonly "mode.overlayShort": {
        readonly zh: "叠加";
        readonly en: "Overlay";
        readonly ja: "オーバレイ";
    };
    readonly "mode.darkenShort": {
        readonly zh: "变暗";
        readonly en: "Darken";
        readonly ja: "比較暗";
    };
    readonly "mode.lightenShort": {
        readonly zh: "变亮";
        readonly en: "Lighten";
        readonly ja: "比較明";
    };
    readonly "mode.colorDodgeShort": {
        readonly zh: "减淡";
        readonly en: "Dodge";
        readonly ja: "覆い焼き";
    };
    readonly "mode.colorBurnShort": {
        readonly zh: "加深";
        readonly en: "Burn";
        readonly ja: "焼き込み";
    };
    readonly "mode.hardLightShort": {
        readonly zh: "强光";
        readonly en: "Hard";
        readonly ja: "ハード";
    };
    readonly "mode.softLightShort": {
        readonly zh: "柔光";
        readonly en: "Soft";
        readonly ja: "ソフト";
    };
    readonly "mode.differenceShort": {
        readonly zh: "差值";
        readonly en: "Diff";
        readonly ja: "差分";
    };
    readonly "mode.exclusionShort": {
        readonly zh: "排除";
        readonly en: "Excl";
        readonly ja: "除外";
    };
    readonly "mode.passThroughShort": {
        readonly zh: "穿透";
        readonly en: "Pass";
        readonly ja: "パス";
    };
    readonly "lp.badge": {
        readonly zh: "不透明度 {o}% · 模式 {m}";
        readonly en: "Opacity {o}% · Mode {m}";
        readonly ja: "不透明度 {o}% · モード {m}";
        readonly tok: "wawa kule {o}% · nasin {m}";
    };
    readonly "lp.visible": {
        readonly zh: "可见";
        readonly en: "Visible";
        readonly ja: "表示";
        readonly tok: "lukin";
    };
    readonly "lp.hidden": {
        readonly zh: "已隐藏";
        readonly en: "Hidden";
        readonly ja: "非表示";
        readonly tok: "lukin ala";
    };
    readonly "lp.expandGroup": {
        readonly zh: "展开组";
        readonly en: "Expand group";
        readonly ja: "グループを展開";
        readonly tok: "o open e kulupu";
    };
    readonly "lp.collapseGroup": {
        readonly zh: "折叠组";
        readonly en: "Collapse group";
        readonly ja: "グループを折りたたむ";
        readonly tok: "o pini e kulupu";
    };
    readonly "lp.clippedTip": {
        readonly zh: "已剪贴到下方第一个非剪贴蒙版图层";
        readonly en: "Clipped to first non-clip layer below";
        readonly ja: "下の最初の非クリップ層にクリップ";
        readonly tok: "lipu ni li lon insa pi lipu anpa";
    };
    readonly "lp.lockAlphaTip": {
        readonly zh: "锁定不透明度：笔只改已有像素的颜色";
        readonly en: "Lock alpha: brush only recolors existing pixels";
        readonly ja: "不透明度をロック：既存ピクセルの色のみ変更";
        readonly tok: "ilo sitelen li ken kule e ma sitelen taso. ma ante li awen kon.";
    };
    readonly "fm.commit": {
        readonly zh: "填充并清除选区";
        readonly en: "Fill and clear selection";
        readonly ja: "塗りつぶして選択解除";
        readonly tok: "o kule e ma wile o weka e ona";
    };
    readonly "fm.commitFailed": {
        readonly zh: "填充提交失败";
        readonly en: "Fill commit failed";
        readonly ja: "塗りつぶしの確定に失敗しました";
        readonly tok: "pali kule li pakala";
    };
    readonly "fm.exitNoFill": {
        readonly zh: "未填充（图层不可编辑），选区已清除";
        readonly en: "Not filled (layer not editable) — selection cleared";
        readonly ja: "塗りつぶし未実行（レイヤーは編集不可）。選択を解除しました";
        readonly tok: "kule ala (lipu li ken ala ante) — ma wile li weka";
    };
    readonly "lp.refTip": {
        readonly zh: "参考层：魔棒 / 填充读这一层";
        readonly en: "Reference layer: magic wand / fill read this layer";
        readonly ja: "参照レイヤー：自動選択 / 塗りつぶしがこの層を参照";
        readonly tok: "lipu lukin: ilo pi ma sama en ilo pi kule ma li lukin e lipu ni";
    };
    readonly "lp.layerMenu": {
        readonly zh: "图层菜单";
        readonly en: "Layer menu";
        readonly ja: "レイヤーメニュー";
        readonly tok: "nasin lipu";
    };
    readonly "lp.rename": {
        readonly zh: "重命名…";
        readonly en: "Rename…";
        readonly ja: "名前を変更…";
        readonly tok: "ante nimi…";
    };
    readonly "lp.duplicate": {
        readonly zh: "复制图层";
        readonly en: "Duplicate layer";
        readonly ja: "レイヤーを複製";
        readonly tok: "o pali e lipu sama";
    };
    readonly "lp.ungroup": {
        readonly zh: "解组";
        readonly en: "Ungroup";
        readonly ja: "グループ解除";
        readonly tok: "o tu e kulupu";
    };
    readonly "lp.moveIntoGroup": {
        readonly zh: "移入图层组";
        readonly en: "Move into group";
        readonly ja: "グループへ移動";
        readonly tok: "tawa insa kulupu";
    };
    readonly "lp.choose": {
        readonly zh: "选择…";
        readonly en: "Choose…";
        readonly ja: "選択…";
        readonly tok: "o wile…";
    };
    readonly "lp.moveOut": {
        readonly zh: "移出组";
        readonly en: "Move out of group";
        readonly ja: "グループから出す";
        readonly tok: "tawa selo kulupu";
    };
    readonly "lp.lockAlpha": {
        readonly zh: "锁定不透明度";
        readonly en: "Lock alpha";
        readonly ja: "不透明度をロック";
        readonly tok: "ma sitelen taso";
    };
    readonly "lp.clip": {
        readonly zh: "剪贴蒙版";
        readonly en: "Clip";
        readonly ja: "クリップ";
        readonly tok: "insa anpa";
    };
    readonly "lp.clipGroup": {
        readonly zh: "剪贴蒙版（整组）";
        readonly en: "Clip group";
        readonly ja: "グループをクリップ";
        readonly tok: "insa anpa (kulupu)";
    };
    readonly "lp.refLayer": {
        readonly zh: "参考层";
        readonly en: "Reference layer";
        readonly ja: "参照レイヤー";
        readonly tok: "lipu lukin";
    };
    readonly "lp.mergeDown": {
        readonly zh: "向下合并";
        readonly en: "Merge down";
        readonly ja: "下のレイヤーと結合";
        readonly tok: "o wan e lipu anpa";
    };
    readonly "lp.explodeColors": {
        readonly zh: "按颜色拆分";
        readonly en: "Split by color";
        readonly ja: "色で分解";
        readonly tok: "o tu e lipu kepeken kule";
    };
    readonly "lp.clearContent": {
        readonly zh: "清空内容";
        readonly en: "Clear contents";
        readonly ja: "内容を消去";
        readonly tok: "o weka e insa";
    };
    readonly "lp.delGroup": {
        readonly zh: "删除组";
        readonly en: "Delete group";
        readonly ja: "グループを削除";
        readonly tok: "o weka e kulupu";
    };
    readonly "lp.del": {
        readonly zh: "删除";
        readonly en: "Delete";
        readonly ja: "削除";
        readonly tok: "o weka";
    };
    readonly "lp.opa": {
        readonly zh: "透";
        readonly en: "Opac";
        readonly ja: "透";
        readonly tok: "kon";
    };
    readonly "lp.mode": {
        readonly zh: "模式";
        readonly en: "Mode";
        readonly ja: "モード";
        readonly tok: "nasin";
    };
    readonly "lp.st.maxLayers": {
        readonly zh: "图层数已达上限 {n}";
        readonly en: "Layer limit reached: {n}";
        readonly ja: "レイヤー数が上限 {n} に達しました";
        readonly tok: "lipu li mute sewi ({n}). lipu sin li ken ala kama.";
    };
    readonly "lp.st.restoredGroup": {
        readonly zh: "已恢复组「{name}」";
        readonly en: "Restored group “{name}”";
        readonly ja: "グループ「{name}」を復元";
        readonly tok: "kulupu \"{name}\" li kama sin";
    };
    readonly "lp.collapseToLayer": {
        readonly zh: "合并组为一层";
        readonly en: "Flatten group to layer";
        readonly ja: "グループを1レイヤーに統合";
        readonly tok: "o wan e kulupu tawa lipu wan";
    };
    readonly "lp.st.collapsedGroup": {
        readonly zh: "已把组「{name}」合并为一层";
        readonly en: "Flattened group “{name}” to a layer";
        readonly ja: "グループ「{name}」を1レイヤーに統合しました";
        readonly tok: "kulupu \"{name}\" li kama lipu wan";
    };
    readonly "lp.st.glNeeded": {
        readonly zh: "合成需要 WebGL2，当前不可用";
        readonly en: "Compositing needs WebGL2, which is unavailable";
        readonly ja: "合成には WebGL2 が必要ですが利用できません";
        readonly tok: "wan lipu li wile e ilo \"WebGL2\". taso ilo ni li lon ala.";
    };
    readonly "lp.st.stamped": {
        readonly zh: "已合并全部为新层（其他图层已隐藏）";
        readonly en: "Collapsed all into a new layer (others hidden)";
        readonly ja: "すべてを結合して新規レイヤーにしました（他は非表示）";
        readonly tok: "mi wan e lipu ale tawa lipu sin. lipu ante li kama lukin ala.";
    };
    readonly "lp.st.unstamped": {
        readonly zh: "已撤销合并";
        readonly en: "Collapse undone";
        readonly ja: "結合を取り消しました";
        readonly tok: "wan li weka";
    };
    readonly "doc.layerName": {
        readonly zh: "图层";
        readonly en: "Layer";
        readonly ja: "レイヤー";
        readonly tok: "lipu";
    };
    readonly "doc.copySuffix": {
        readonly zh: "副本";
        readonly en: "copy";
        readonly ja: "コピー";
        readonly tok: "sama";
    };
    readonly "doc.stampName": {
        readonly zh: "合并";
        readonly en: "Merged";
        readonly ja: "統合";
        readonly tok: "lipu wan";
    };
    readonly "lp.st.exploded": {
        readonly zh: "已把「{name}」按颜色拆分为 {k} 层";
        readonly en: "Split “{name}” into {k} layers by color";
        readonly ja: "「{name}」を色で {k} レイヤーに分解しました";
        readonly tok: "lipu \"{name}\" li kama lipu {k} kepeken kule";
    };
    readonly "lp.st.unexploded": {
        readonly zh: "已还原拆分：「{name}」";
        readonly en: "Split undone: “{name}”";
        readonly ja: "分解を取り消しました：「{name}」";
        readonly tok: "tu li weka: \"{name}\"";
    };
    readonly "ex.title": {
        readonly zh: "按颜色拆分图层";
        readonly en: "Split layer by color";
        readonly ja: "レイヤーを色で分解";
        readonly tok: "o tu e lipu kepeken kule";
    };
    readonly "ex.hint": {
        readonly zh: "像素按最近的中心色硬分配到多张新图层，叠加显示与原层一致";
        readonly en: "Each pixel goes wholly to the layer of its nearest cluster color; stacked result matches the original";
        readonly ja: "各ピクセルは最も近い中心色のレイヤーへ振り分けられます。重ねた表示は元と同じです";
        readonly tok: "leko kule ale li tawa lipu pi kule sama. lipu ale li lukin sama lipu open.";
    };
    readonly "ex.k": {
        readonly zh: "颜色数";
        readonly en: "Colors";
        readonly ja: "色数";
        readonly tok: "nanpa kule";
    };
    readonly "ex.commit": {
        readonly zh: "拆分";
        readonly en: "Split";
        readonly ja: "分解";
        readonly tok: "o tu";
    };
    readonly "ex.empty": {
        readonly zh: "图层没有可拆分的内容";
        readonly en: "Layer has nothing to split";
        readonly ja: "分解できる内容がありません";
        readonly tok: "lipu li jo e ala";
    };
    readonly "ex.culture": {
        readonly zh: "色名词库";
        readonly en: "Color names";
        readonly ja: "色名辞典";
        readonly tok: "nimi kule";
    };
    readonly "ex.tooMany": {
        readonly zh: "图层数已接近上限 {n}，放不下拆分结果";
        readonly en: "Too close to the layer limit ({n}) to split";
        readonly ja: "レイヤー上限 {n} に近く、分解結果を置けません";
        readonly tok: "lipu li mute sewi ({n}). tu li ken ala.";
    };
    readonly "lp.st.deletedGroup": {
        readonly zh: "已删除组「{name}」";
        readonly en: "Deleted group “{name}”";
        readonly ja: "グループ「{name}」を削除";
        readonly tok: "kulupu \"{name}\" li weka";
    };
    readonly "lp.st.mergeIntoGroup": {
        readonly zh: "下方是图层组，不能合并进去";
        readonly en: "Below is a group — can't merge into it";
        readonly ja: "下がグループのため結合できません";
        readonly tok: "anpa li kulupu. wan li ken ala.";
    };
    readonly "lp.st.keepOne": {
        readonly zh: "至少保留一层";
        readonly en: "Keep at least one layer";
        readonly ja: "最低1レイヤーは必要です";
        readonly tok: "lipu wan li wile awen";
    };
    readonly "lp.st.newGroup": {
        readonly zh: "已新建组「{name}」";
        readonly en: "Created group “{name}”";
        readonly ja: "グループ「{name}」を作成";
        readonly tok: "kulupu sin li lon: \"{name}\"";
    };
    readonly "lp.st.newGroupColon": {
        readonly zh: "已新建图层组：{name}";
        readonly en: "New layer group: {name}";
        readonly ja: "新規グループ：{name}";
        readonly tok: "kulupu sin li lon: {name}";
    };
    readonly "lp.st.regrouped": {
        readonly zh: "已重新编组";
        readonly en: "Regrouped";
        readonly ja: "再グループ化しました";
        readonly tok: "kulupu li sin";
    };
    readonly "lp.st.ungrouped": {
        readonly zh: "已解组";
        readonly en: "Ungrouped";
        readonly ja: "グループを解除しました";
        readonly tok: "kulupu li tu";
    };
    readonly "lp.st.ungroupedName": {
        readonly zh: "已解组：{name}";
        readonly en: "Ungrouped: {name}";
        readonly ja: "グループ解除：{name}";
        readonly tok: "kulupu li tu: {name}";
    };
    readonly "lp.st.movedOut": {
        readonly zh: "已移出组";
        readonly en: "Moved out of group";
        readonly ja: "グループから出しました";
        readonly tok: "lipu li tawa selo kulupu";
    };
    readonly "lp.st.movedIn": {
        readonly zh: "已移入组";
        readonly en: "Moved into group";
        readonly ja: "グループへ移動しました";
        readonly tok: "lipu li tawa insa kulupu";
    };
    readonly "lp.st.movedBack": {
        readonly zh: "已移回组";
        readonly en: "Moved back into group";
        readonly ja: "グループに戻しました";
        readonly tok: "lipu li kama sin lon kulupu";
    };
    readonly "lp.st.movedInColon": {
        readonly zh: "已移入组：{name}";
        readonly en: "Moved into group: {name}";
        readonly ja: "グループへ移動：{name}";
        readonly tok: "lipu li tawa insa kulupu: {name}";
    };
    readonly "lp.st.movedOutColon": {
        readonly zh: "已移出组：{name}";
        readonly en: "Moved out of group: {name}";
        readonly ja: "グループから出す：{name}";
        readonly tok: "lipu li tawa selo kulupu: {name}";
    };
    readonly "lp.st.alreadyEmpty": {
        readonly zh: "图层已经是空的";
        readonly en: "Layer is already empty";
        readonly ja: "レイヤーは既に空です";
        readonly tok: "lipu li jo e ala";
    };
    readonly "lp.st.cleared": {
        readonly zh: "已清空：{name}";
        readonly en: "Cleared: {name}";
        readonly ja: "消去：{name}";
        readonly tok: "insa li weka: {name}";
    };
    readonly "lp.st.duplicated": {
        readonly zh: "已复制：{name}";
        readonly en: "Duplicated: {name}";
        readonly ja: "複製：{name}";
        readonly tok: "lipu sama li lon: {name}";
    };
    readonly "lp.st.mergeBottom": {
        readonly zh: "已经是最底层，没法向下合";
        readonly en: "Already the bottom layer, can't merge down";
        readonly ja: "最下層です。下と結合できません";
        readonly tok: "lipu ni li anpa ale la wan anpa li ken ala";
    };
    readonly "lp.st.mergeClipUnder": {
        readonly zh: "下方是剪贴蒙版，不能合到它上面（先取消下方的剪贴蒙版）";
        readonly en: "Layer below is a clip layer; cancel its clip first";
        readonly ja: "下がクリップ層です（先に下のクリップを解除）";
        readonly tok: "lipu anpa li lon insa pi lipu ante. o weka e nasin ni lon tenpo open.";
    };
    readonly "lp.st.mergeFail": {
        readonly zh: "无法向下合并";
        readonly en: "Can't merge down";
        readonly ja: "下と結合できません";
        readonly tok: "wan anpa li ken ala";
    };
    readonly "cw.svPad": {
        readonly zh: "饱和度 / 明度面板";
        readonly en: "Saturation / Value panel";
        readonly ja: "彩度 / 明度パネル";
        readonly tok: "mute kule / suno";
    };
    readonly "cw.hue": {
        readonly zh: "色相";
        readonly en: "Hue";
        readonly ja: "色相";
        readonly tok: "kule";
    };
    readonly "ld.size": {
        readonly zh: "笔粗";
        readonly en: "Brush size";
        readonly ja: "筆の太さ";
        readonly tok: "suli linja";
    };
    readonly "ld.opacity": {
        readonly zh: "不透明度";
        readonly en: "Opacity";
        readonly ja: "不透明度";
        readonly tok: "wawa kule";
    };
    readonly "rs.rackEmpty": {
        readonly zh: "笔架是空的——内置笔刷可能还没加载好（离线时会自动重试）。";
        readonly en: "The rack is empty — the built-in brushes may not have loaded yet (it retries automatically when offline).";
        readonly ja: "ブラシ棚が空です — 内蔵ブラシがまだ読み込めていない可能性があります（オフライン時は自動で再試行します）。";
        readonly tok: "poki pi ilo sitelen li jo e ala. ilo pi tan open li kama ala lon tenpo ni. mi alasa sin e ona.";
    };
    readonly "rs.resetRack": {
        readonly zh: "还原内置笔刷";
        readonly en: "Restore built-in brushes";
        readonly ja: "内蔵ブラシを復元";
        readonly tok: "o kama sin e ilo pi tan open";
    };
    readonly "rs.empty": {
        readonly zh: "此工具暂无笔刷。点「+ 新建」加一个。";
        readonly en: "No brushes for this tool. Tap “+ New” to add one.";
        readonly ja: "このツールにブラシがありません。「+ 新規」で追加。";
        readonly tok: "ilo ni li jo e ilo sitelen ala. o luka e \"+ sin\".";
    };
    readonly "rs.edit": {
        readonly zh: "编辑";
        readonly en: "Edit";
        readonly ja: "編集";
        readonly tok: "ante";
    };
    readonly "bs.basic": {
        readonly zh: "基本";
        readonly en: "Basic";
        readonly ja: "基本";
        readonly tok: "open";
    };
    readonly "bs.name": {
        readonly zh: "名字";
        readonly en: "Name";
        readonly ja: "名前";
        readonly tok: "nimi";
    };
    readonly "bs.tool": {
        readonly zh: "工具";
        readonly en: "Tool";
        readonly ja: "ツール";
        readonly tok: "ilo";
    };
    readonly "bs.toolBrush": {
        readonly zh: "笔刷";
        readonly en: "Brush";
        readonly ja: "ブラシ";
        readonly tok: "ilo sitelen";
    };
    readonly "bs.toolEraser": {
        readonly zh: "橡皮";
        readonly en: "Eraser";
        readonly ja: "消しゴム";
        readonly tok: "ilo weka";
    };
    readonly "bs.blendMode": {
        readonly zh: "混合模式";
        readonly en: "Blend mode";
        readonly ja: "描画モード";
        readonly tok: "nasin pi wan anpa";
    };
    readonly "bs.folder": {
        readonly zh: "文件夹";
        readonly en: "Folder";
        readonly ja: "フォルダ";
        readonly tok: "poki";
    };
    readonly "bs.shape": {
        readonly zh: "形状";
        readonly en: "Shape";
        readonly ja: "形状";
        readonly tok: "selo";
    };
    readonly "bs.shapeKind": {
        readonly zh: "类型";
        readonly en: "Type";
        readonly ja: "種類";
        readonly tok: "nasin";
    };
    readonly "bs.round": {
        readonly zh: "圆";
        readonly en: "Round";
        readonly ja: "円";
        readonly tok: "sike";
    };
    readonly "bs.ellipse": {
        readonly zh: "椭圆";
        readonly en: "Ellipse";
        readonly ja: "楕円";
        readonly tok: "sike palisa";
    };
    readonly "bs.aspect": {
        readonly zh: "长短轴";
        readonly en: "Aspect";
        readonly ja: "縦横比";
        readonly tok: "suli poka";
    };
    readonly "bs.rotation": {
        readonly zh: "旋转°";
        readonly en: "Rotation°";
        readonly ja: "回転°";
        readonly tok: "sike (°)";
    };
    readonly "bs.hardness": {
        readonly zh: "硬度";
        readonly en: "Hardness";
        readonly ja: "硬さ";
        readonly tok: "kiwen";
    };
    readonly "bs.sizeTitle": {
        readonly zh: "粗细 (size)";
        readonly en: "Size";
        readonly ja: "サイズ (size)";
        readonly tok: "suli linja (size)";
    };
    readonly "bs.sizeBase": {
        readonly zh: "基础";
        readonly en: "Base";
        readonly ja: "基本";
        readonly tok: "open";
    };
    readonly "bs.sizeMax": {
        readonly zh: "最大";
        readonly en: "Max";
        readonly ja: "最大";
        readonly tok: "sewi";
    };
    readonly "bs.dynamics": {
        readonly zh: "压感 (−1..1，0 = 不响应、负数 = 反向)";
        readonly en: "Pressure (−1..1; 0 = none, negative = inverted)";
        readonly ja: "筆圧 (−1..1、0 = 無効、負 = 反転)";
        readonly tok: "ante tan wawa luka (−1..1, 0 = ala, nanpa anpa = nasin ante)";
    };
    readonly "bs.defaults": {
        readonly zh: "默认值（选笔时拷给 opacity 滑块）";
        readonly en: "Defaults (copied to opacity slider on select)";
        readonly ja: "既定値（選択時に不透明度スライダーへ）";
        readonly tok: "nanpa open";
    };
    readonly "bs.defaultOpa": {
        readonly zh: "默认 opacity";
        readonly en: "Default opacity";
        readonly ja: "既定の不透明度";
        readonly tok: "\"opacity\" open";
    };
    readonly "bs.smooth": {
        readonly zh: "笔画平滑";
        readonly en: "Stroke smoothing";
        readonly ja: "ストローク補正";
        readonly tok: "linja pona";
    };
    readonly "bs.advanced": {
        readonly zh: "高级";
        readonly en: "Advanced";
        readonly ja: "詳細";
        readonly tok: "ijo insa";
    };
    readonly "bs.composite": {
        readonly zh: "重叠模式 compositeMode";
        readonly en: "Overlap (compositeMode)";
        readonly ja: "重なり (compositeMode)";
        readonly tok: "nasin pi wan linja (\"compositeMode\")";
    };
    readonly "bs.wash": {
        readonly zh: "Wash（max；自交不变深，有上限）";
        readonly en: "Wash (max; self-overlap won’t darken, capped)";
        readonly ja: "ウォッシュ（max；自己重なりで濃くならない、上限あり）";
        readonly tok: "\"Wash\" (sewi li lon. linja sama li pimeja ala.)";
    };
    readonly "bs.buildup": {
        readonly zh: "Build-Up（累积；可达 100%，喷枪 feel）";
        readonly en: "Build-Up (accumulates; up to 100%, airbrush feel)";
        readonly ja: "ビルドアップ（累積；100%まで、エアブラシ感）";
        readonly tok: "\"Build-Up\" (kule li kama mute. ken ale 100%.)";
    };
    readonly "bs.pressureCurve": {
        readonly zh: "压感曲线";
        readonly en: "Pressure curve";
        readonly ja: "筆圧カーブ";
    };
    readonly "bs.useCurve": {
        readonly zh: "改用曲线";
        readonly en: "Use curve";
        readonly ja: "カーブを使う";
    };
    readonly "bs.useGamma": {
        readonly zh: "改回 gamma";
        readonly en: "Back to gamma";
        readonly ja: "gamma に戻す";
    };
    readonly "bs.pixelModeHelp": {
        readonly zh: "开 = 整数 snap + fillRect 无 AA（像素艺术）";
        readonly en: "On = integer snap + fillRect, no AA (pixel art)";
        readonly ja: "オン = 整数スナップ + fillRect、AAなし（ドット絵）";
        readonly tok: "lon = leko kiwen (sitelen leko)";
    };
    readonly "bs.spacingTitle": {
        readonly zh: "间距 (% 直径)";
        readonly en: "Spacing (% of diameter)";
        readonly ja: "間隔 (% 直径)";
        readonly tok: "weka pi sitelen lili (% suli)";
    };
    readonly "bs.spacing": {
        readonly zh: "间距";
        readonly en: "Spacing";
        readonly ja: "間隔";
        readonly tok: "weka pi sitelen lili";
    };
    readonly "bs.taper": {
        readonly zh: "收尾";
        readonly en: "Taper";
        readonly ja: "テーパー";
        readonly tok: "pini linja";
    };
    readonly "bs.taperIn": {
        readonly zh: "入端";
        readonly en: "In";
        readonly ja: "入り";
        readonly tok: "open";
    };
    readonly "bs.taperOut": {
        readonly zh: "出端";
        readonly en: "Out";
        readonly ja: "抜き";
        readonly tok: "pini";
    };
    readonly "bs.taperFloor": {
        readonly zh: "收尾下限";
        readonly en: "Taper floor";
        readonly ja: "テーパー下限";
        readonly tok: "anpa";
    };
    readonly "bs.exportBrush": {
        readonly zh: "导出此笔为 JSON 文件";
        readonly en: "Export this brush as JSON";
        readonly ja: "このブラシをJSONで書き出す";
        readonly tok: "o pana e ilo ni tawa lipu JSON";
    };
    readonly "bs.deleteBrush": {
        readonly zh: "删除此笔";
        readonly en: "Delete this brush";
        readonly ja: "このブラシを削除";
        readonly tok: "o moli e ilo ni";
    };
    readonly "gal.loading": {
        readonly zh: "加载中…";
        readonly en: "Loading…";
        readonly ja: "読み込み中…";
        readonly tok: "o awen lili…";
    };
    readonly "gal.retry": {
        readonly zh: "重试";
        readonly en: "Retry";
        readonly ja: "再試行";
    };
    readonly "gal.firstFrameTimeout": {
        readonly zh: "图库读取超时：本地存储没有响应";
        readonly en: "Gallery listing timed out: local storage did not respond";
        readonly ja: "ギャラリーの読み込みがタイムアウトしました：ローカルストレージが応答しません";
    };
    readonly "gal.firstFrameFailed": {
        readonly zh: "图库读取失败（详见诊断日志）";
        readonly en: "Gallery listing failed (see the diagnostic log)";
        readonly ja: "ギャラリーの読み込みに失敗しました（診断ログ参照）";
    };
    readonly "gal.openDiag": {
        readonly zh: "诊断日志";
        readonly en: "Diagnostic log";
        readonly ja: "診断ログ";
    };
    readonly "gal.reload": {
        readonly zh: "重新载入应用";
        readonly en: "Reload app";
        readonly ja: "アプリを再読み込み";
    };
    readonly "gal.folder": {
        readonly zh: "文件夹";
        readonly en: "Folder";
        readonly ja: "フォルダ";
        readonly tok: "poki";
    };
    readonly "gal.emptyFolder": {
        readonly zh: "空文件夹";
        readonly en: "Empty folder";
        readonly ja: "空のフォルダ";
        readonly tok: "poki pi jo ala";
    };
    readonly "gal.more": {
        readonly zh: "更多操作";
        readonly en: "More actions";
        readonly ja: "その他の操作";
        readonly tok: "ijo ante";
    };
    readonly "gal.lockedThumb": {
        readonly zh: "已加密 —— 点锁解锁预览";
        readonly en: "Encrypted — tap lock to unlock preview";
        readonly ja: "暗号化済み — ロックをタップしてプレビュー";
        readonly tok: "ni li len. o luka e len la sina ken lukin.";
    };
    readonly "gal.delEmptyFolder": {
        readonly zh: "删除空文件夹";
        readonly en: "Delete empty folder";
        readonly ja: "空のフォルダを削除";
        readonly tok: "o weka e poki ni";
    };
    readonly "gal.delFolderNonEmpty": {
        readonly zh: "删除（请先清空里面）";
        readonly en: "Delete (empty it first)";
        readonly ja: "削除（先に中を空に）";
        readonly tok: "weka (o weka e ijo insa lon tenpo open)";
    };
    readonly "gal.divergedNote": {
        readonly zh: "云端副本已被别的设备移动或删除；本地这份有未推送的修改。";
        readonly en: "The cloud copy was moved or deleted by another device; this local copy has unpushed changes.";
        readonly ja: "クラウド側は別端末で移動/削除されました。ローカルには未送信の変更があります。";
        readonly tok: "ilo ante li tawa anu weka e sitelen ni lon poki sewi. sitelen pi ilo ni li jo e ante. ante ni li lon ala poki sewi.";
    };
    readonly "gal.renameKeep": {
        readonly zh: "重命名留存";
        readonly en: "Rename & keep";
        readonly ja: "名前を変えて保持";
        readonly tok: "o ante e nimi o awen";
    };
    readonly "gal.rename": {
        readonly zh: "重命名";
        readonly en: "Rename";
        readonly ja: "名前を変更";
        readonly tok: "ante nimi";
    };
    readonly "gal.moveTo": {
        readonly zh: "移动到…";
        readonly en: "Move to…";
        readonly ja: "移動…";
        readonly tok: "tawa poki ante…";
    };
    readonly "gal.copy": {
        readonly zh: "创建副本";
        readonly en: "Duplicate";
        readonly ja: "複製を作成";
        readonly tok: "o pali e sama";
    };
    readonly "gal.pullLocal": {
        readonly zh: "拉取到本地";
        readonly en: "Pull to local";
        readonly ja: "ローカルに取得";
        readonly tok: "o kama jo tawa ilo ni";
    };
    readonly "gal.unloadLocal": {
        readonly zh: "卸载本地";
        readonly en: "Unload local";
        readonly ja: "ローカルを解放";
        readonly tok: "o weka e ona tan ilo ni (poki sewi li awen jo)";
    };
    readonly "gal.toTrash": {
        readonly zh: "送到回收站";
        readonly en: "Move to trash";
        readonly ja: "ゴミ箱へ";
        readonly tok: "tawa poki jaki";
    };
    readonly "gal.emptyTrashBtn": {
        readonly zh: "清空回收站…";
        readonly en: "Empty trash…";
        readonly ja: "ゴミ箱を空に…";
        readonly tok: "o moli e ale lon poki jaki…";
    };
    readonly "gal.emptyBackupBtn": {
        readonly zh: "清空备份箱…";
        readonly en: "Empty backups…";
        readonly ja: "バックアップを空に…";
        readonly tok: "o moli e ale lon poki awen…";
    };
    readonly "gal.resolve": {
        readonly zh: "处理…";
        readonly en: "Resolve…";
        readonly ja: "処理…";
        readonly tok: "o pona e ni…";
    };
    readonly "gal.busy.resolve": {
        readonly zh: "正在处理 {name}…";
        readonly en: "Resolving {name}…";
        readonly ja: "{name} を処理中…";
        readonly tok: "mi pona e {name}…";
    };
    readonly "gal.st.resolve.tookCloud": {
        readonly zh: "云端覆盖了本地：{name}（这台的那份进了备份箱）";
        readonly en: "Cloud overwrote local: {name} (this device's copy went to the backup bin)";
        readonly ja: "クラウドでローカルを上書き：{name}（この端末の版はバックアップへ）";
        readonly tok: "sitelen pi poki sewi li awen: {name}. sitelen pi ilo ni li tawa poki awen.";
    };
    readonly "gal.st.resolve.pushed": {
        readonly zh: "本地覆盖了云端：{name}";
        readonly en: "Local overwrote cloud: {name}";
        readonly ja: "ローカルでクラウドを上書き：{name}";
        readonly tok: "sitelen pi ilo ni li tawa poki sewi: {name}";
    };
    readonly "gal.st.resolve.trashed": {
        readonly zh: "跟了云端：云端那份已经没了，这台的 {name} 移到回收站（能恢复）";
        readonly en: "Followed the cloud: it is gone there, so {name} on this device went to the trash (recoverable)";
        readonly ja: "クラウドに合わせました：クラウドに無いので {name} はごみ箱へ（復元可）";
        readonly tok: "poki sewi li jo ala e ona la {name} pi ilo ni li tawa poki jaki. sina ken kama sin e ona.";
    };
    readonly "gal.st.resolve.cancelled": {
        readonly zh: "这次没动：{name}";
        readonly en: "Nothing changed: {name}";
        readonly ja: "変更なし：{name}";
        readonly tok: "mi ante ala e {name}";
    };
    readonly "gal.st.resolve.clean": {
        readonly zh: "{name} 没有要处理的改动";
        readonly en: "{name} has nothing to resolve";
        readonly ja: "{name} に処理すべき変更はありません";
        readonly tok: "{name} li jo ala e ante";
    };
    readonly "gal.st.resolve.offline": {
        readonly zh: "现在离线，连不上云端：{name}";
        readonly en: "Offline, cannot reach the cloud: {name}";
        readonly ja: "オフラインのためクラウドに接続できません：{name}";
        readonly tok: "toki li ken ala. mi ken ala tawa poki sewi: {name}";
    };
    readonly "gal.st.resolve.unresolved": {
        readonly zh: "没处理成：{name}（{e}）";
        readonly en: "Could not resolve: {name} ({e})";
        readonly ja: "処理できませんでした：{name}（{e}）";
        readonly tok: "mi ken ala pona e {name} ({e})";
    };
    readonly "gal.keepOffline": {
        readonly zh: "留一份离线";
        readonly en: "Keep offline";
        readonly ja: "オフライン用に保存";
        readonly tok: "o awen lon ilo ni";
    };
    readonly "gal.busy.keepOffline": {
        readonly zh: "正在下载「{name}」…";
        readonly en: "Downloading “{name}”…";
        readonly ja: "「{name}」をダウンロード中…";
        readonly tok: "mi kama jo e \"{name}\"…";
    };
    readonly "gal.st.keptOffline": {
        readonly zh: "已留离线：{name}";
        readonly en: "Kept offline: {name}";
        readonly ja: "オフライン保存済み：{name}";
        readonly tok: "{name} li awen lon ilo ni";
    };
    readonly "gal.st.keepOfflineFail": {
        readonly zh: "留离线失败：{e}";
        readonly en: "Keep offline failed: {e}";
        readonly ja: "オフライン保存に失敗：{e}";
        readonly tok: "awen li pakala: {e}";
    };
    readonly "gal.keptAside": {
        readonly zh: "留底";
        readonly en: "kept";
        readonly ja: "保管";
        readonly tok: "awen";
    };
    readonly "gal.tile.active": {
        readonly zh: "编辑中";
        readonly en: "Editing";
        readonly ja: "編集中";
        readonly tok: "lon pali";
    };
    readonly "gal.marker.unread": {
        readonly zh: "未读";
        readonly en: "Unread";
        readonly ja: "未読";
        readonly tok: "lukin ala";
    };
    readonly "gal.empty.backup": {
        readonly zh: "备份箱是空的。同步冲突里被换下的那一版会留在这里。";
        readonly en: "No backups. When a sync conflict replaces a version, the replaced one is kept here.";
        readonly ja: "バックアップはありません。同期の競合で置き換えられたバージョンはここに保管されます。";
        readonly tok: "poki awen li jo e ala. ante tu la sitelen weka li awen lon ni.";
    };
    readonly "gal.busy.emptyBackup": {
        readonly zh: "正在清空{label}备份箱…";
        readonly en: "Emptying {label} backups…";
        readonly ja: "{label}のバックアップを空に…";
        readonly tok: "mi moli e ale lon poki awen {label}…";
    };
    readonly "gal.dlg.emptyBackupTitle": {
        readonly zh: "清空{label}备份箱？";
        readonly en: "Empty {label} backups?";
        readonly ja: "{label}のバックアップを空に？";
        readonly tok: "sina wile ala wile moli e ale lon poki awen {label}?";
    };
    readonly "gal.dlg.emptyBackupMsg": {
        readonly zh: "{label}备份箱里留底的版本会被彻底删除，不可撤销。";
        readonly en: "Versions kept in the {label} backups will be permanently deleted. Cannot be undone.";
        readonly ja: "{label}のバックアップに保管されたバージョンを完全に削除します。元に戻せません。";
        readonly tok: "sitelen lon poki awen {label} li moli. sina ken ala kama sin e ona.";
    };
    readonly "gal.st.emptyBackupDone": {
        readonly zh: "已清空{label}备份箱";
        readonly en: "Emptied {label} backups";
        readonly ja: "{label}のバックアップを空にしました";
        readonly tok: "poki awen {label} li jo e ala";
    };
    readonly "gal.st.emptyBackupPartial": {
        readonly zh: "清空时部分失败";
        readonly en: "Some items failed to clear";
        readonly ja: "一部の削除に失敗しました";
        readonly tok: "moli pi sitelen wan li pakala";
    };
    readonly "gal.st.emptyBackupCloudFail": {
        readonly zh: "{n} 项云端没清（可能离线），回线再清";
        readonly en: "{n} cloud item(s) not cleared (maybe offline); retry when online";
        readonly ja: "{n} 件がクラウドで未削除（オフライン？）。オンライン復帰後に再試行";
        readonly tok: "sitelen {n} li awen lon poki sewi (ken la toki li ken ala). o pali sin lon tenpo kama.";
    };
    readonly "gal.st.emptyBackupCloudNeedLogin": {
        readonly zh: "清空云端备份箱需先登录并联网";
        readonly en: "Emptying cloud backups requires sign-in and network";
        readonly ja: "クラウドのバックアップを空にするにはサインインと接続が必要です";
        readonly tok: "o kama sona e poki sewi. toki li wile lon. ni la sina ken moli e ale lon poki awen pi poki sewi.";
    };
    readonly "gal.deleted": {
        readonly zh: "删除";
        readonly en: "deleted";
        readonly ja: "削除";
        readonly tok: "weka";
    };
    readonly "gal.restore": {
        readonly zh: "恢复";
        readonly en: "Restore";
        readonly ja: "復元";
        readonly tok: "o kama sin";
    };
    readonly "gal.purge": {
        readonly zh: "永久删除";
        readonly en: "Delete forever";
        readonly ja: "完全に削除";
        readonly tok: "o moli";
    };
    readonly "gal.empty.trash": {
        readonly zh: "回收站是空的。";
        readonly en: "Trash is empty.";
        readonly ja: "ゴミ箱は空です。";
        readonly tok: "poki jaki li jo e ala.";
    };
    readonly "gal.empty.folder": {
        readonly zh: "文件夹 \"{f}\" 是空的";
        readonly en: "Folder “{f}” is empty";
        readonly ja: "フォルダ「{f}」は空です";
        readonly tok: "poki \"{f}\" li jo e ala";
    };
    readonly "gal.empty.none": {
        readonly zh: "还没有保存的作品。点右上加号新建一个，或先在 PC 上画一笔。";
        readonly en: "No saved artwork yet. Tap + at top-right to create one, or draw on PC first.";
        readonly ja: "保存された作品がありません。右上の＋で新規作成、またはPCで描いてください。";
        readonly tok: "sitelen li lon ala. o luka e \"+\" lon poka sewi la sina pali e sitelen sin.";
    };
    readonly "gal.loc.local": {
        readonly zh: "本地";
        readonly en: "Local";
        readonly ja: "ローカル";
        readonly tok: "ilo ni";
    };
    readonly "gal.loc.cloud": {
        readonly zh: "云端";
        readonly en: "Cloud";
        readonly ja: "クラウド";
        readonly tok: "poki sewi";
    };
    readonly "gal.scope.local": {
        readonly zh: "本地";
        readonly en: "local";
        readonly ja: "ローカル";
        readonly tok: "ilo ni";
    };
    readonly "gal.scope.cloud": {
        readonly zh: "云端";
        readonly en: "cloud";
        readonly ja: "クラウド";
        readonly tok: "poki sewi";
    };
    readonly "gal.scope.both": {
        readonly zh: "本地和云端";
        readonly en: "local and cloud";
        readonly ja: "ローカルとクラウド";
        readonly tok: "ilo ni en poki sewi";
    };
    readonly "gal.root": {
        readonly zh: "根目录";
        readonly en: "root";
        readonly ja: "ルート";
        readonly tok: "poki lawa";
    };
    readonly "gal.rootFolder": {
        readonly zh: "/ 根目录";
        readonly en: "/ root";
        readonly ja: "/ ルート";
        readonly tok: "/ poki lawa";
    };
    readonly "gal.verb.encrypt": {
        readonly zh: "加密";
        readonly en: "encrypt";
        readonly ja: "暗号化";
        readonly tok: "len";
    };
    readonly "gal.verb.decrypt": {
        readonly zh: "解除加密";
        readonly en: "decrypt";
        readonly ja: "暗号化解除";
        readonly tok: "weka len";
    };
    readonly "gal.dlg.rename": {
        readonly zh: "重命名";
        readonly en: "Rename";
        readonly ja: "名前を変更";
        readonly tok: "ante nimi";
    };
    readonly "gal.dlg.renameNote": {
        readonly zh: "重命名（{note}）";
        readonly en: "Rename ({note})";
        readonly ja: "名前を変更（{note}）";
        readonly tok: "ante nimi ({note})";
    };
    readonly "gal.ph.newName": {
        readonly zh: "新名字";
        readonly en: "New name";
        readonly ja: "新しい名前";
        readonly tok: "nimi sin";
    };
    readonly "gal.note.empty": {
        readonly zh: "名字不能空";
        readonly en: "Name can’t be empty";
        readonly ja: "名前は空にできません";
        readonly tok: "nimi li wile lon";
    };
    readonly "gal.note.fail": {
        readonly zh: "失败：{e}";
        readonly en: "Failed: {e}";
        readonly ja: "失敗：{e}";
        readonly tok: "pakala: {e}";
    };
    readonly "gal.note.taken": {
        readonly zh: "{loc}已有同名，换一个";
        readonly en: "{loc} already has this name, pick another";
        readonly ja: "{loc}に同名あり、別名に";
        readonly tok: "nimi sama li lon {loc}. o ante.";
    };
    readonly "gal.dlg.moveTitle": {
        readonly zh: "移动「{base}」到…";
        readonly en: "Move “{base}” to…";
        readonly ja: "「{base}」を移動…";
        readonly tok: "o tawa e \"{base}\" tawa…";
    };
    readonly "gal.dlg.moveMsg": {
        readonly zh: "选择目标文件夹";
        readonly en: "Choose target folder";
        readonly ja: "移動先フォルダを選択";
        readonly tok: "o wile e poki";
    };
    readonly "gal.dlg.decryptTitle": {
        readonly zh: "解除「{base}」的加密？";
        readonly en: "Decrypt “{base}”?";
        readonly ja: "「{base}」の暗号化を解除？";
        readonly tok: "sina wile ala wile weka e len tan sitelen \"{base}\"?";
    };
    readonly "gal.dlg.decryptMsg": {
        readonly zh: "内容将以明文存放在本机与云端，任何能访问此设备或云账号的人都能查看。";
        readonly en: "Contents will be stored as plaintext locally and in the cloud; anyone with access to this device or cloud account can view them.";
        readonly ja: "内容はローカルとクラウドに平文で保存され、この端末やクラウドにアクセスできる人は誰でも閲覧できます。";
        readonly tok: "len li weka la sitelen li open tawa jan ale. ona li lon ilo ni li lon poki sewi. jan pi ken open li ken lukin e ona.";
    };
    readonly "gal.dlg.delTitle": {
        readonly zh: "删除 \"{name}\"？";
        readonly en: "Delete “{name}”?";
        readonly ja: "「{name}」を削除？";
        readonly tok: "sina wile ala wile weka e \"{name}\"?";
    };
    readonly "gal.dlg.purgeTitle": {
        readonly zh: "永久删除 \"{name}\"？";
        readonly en: "Delete “{name}” forever?";
        readonly ja: "「{name}」を完全に削除？";
        readonly tok: "sina wile ala wile moli e \"{name}\"?";
    };
    readonly "gal.dlg.purgeMsg": {
        readonly zh: "不可撤销。";
        readonly en: "Cannot be undone.";
        readonly ja: "元に戻せません。";
        readonly tok: "sina ken ala weka e pali ni.";
    };
    readonly "gal.dlg.emptyTrashTitle": {
        readonly zh: "清空{label}回收站？";
        readonly en: "Empty {label} trash?";
        readonly ja: "{label}のゴミ箱を空に？";
        readonly tok: "sina wile ala wile moli e ale lon poki jaki {label}?";
    };
    readonly "gal.dlg.emptyTrashMsg": {
        readonly zh: "{label}回收站会被彻底清空，不可撤销。";
        readonly en: "The {label} trash will be permanently emptied. Cannot be undone.";
        readonly ja: "{label}のゴミ箱を完全に空にします。元に戻せません。";
        readonly tok: "ale lon poki jaki {label} li moli. sina ken ala weka e pali ni.";
    };
    readonly "gal.del.dirtyDetail": {
        readonly zh: "本地有**未推送到云端的修改**，删除会丢这些改动。云端备份进回收站可恢复。";
        readonly en: "Local has **unpushed changes**; deleting loses them. The cloud backup goes to trash and can be restored.";
        readonly ja: "ローカルに**未送信の変更**があり、削除すると失われます。クラウドのバックアップはゴミ箱に入り復元可能です。";
        readonly tok: "ilo ni li jo e ante pi pana ala. sina weka la ante ni li moli. sitelen pi poki sewi li tawa poki jaki la sina ken kama sin e ona.";
    };
    readonly "gal.del.syncedDetail": {
        readonly zh: "本地副本会一起删，云端进回收站可恢复。";
        readonly en: "The local copy is deleted too; the cloud copy goes to trash and can be restored.";
        readonly ja: "ローカルも削除され、クラウドはゴミ箱に入り復元可能です。";
        readonly tok: "sitelen pi ilo ni li weka kin. sitelen pi poki sewi li tawa poki jaki. sina ken kama sin e ona.";
    };
    readonly "gal.del.cloudDetail": {
        readonly zh: "会进云端回收站，可恢复。";
        readonly en: "Goes to cloud trash; can be restored.";
        readonly ja: "クラウドのゴミ箱に入り、復元可能です。";
        readonly tok: "ona li tawa poki jaki pi poki sewi. sina ken kama sin e ona.";
    };
    readonly "gal.del.localDetail": {
        readonly zh: "会进本地回收站，可恢复。";
        readonly en: "Goes to local trash; can be restored.";
        readonly ja: "ローカルのゴミ箱に入り、復元可能です。";
        readonly tok: "ona li tawa poki jaki pi ilo ni. sina ken kama sin e ona.";
    };
    readonly "gal.del.activeSuffix": {
        readonly zh: " 当前画布会关闭。";
        readonly en: " The current canvas will close.";
        readonly ja: " 現在のキャンバスは閉じられます。";
        readonly tok: " supa sitelen ni li pini.";
    };
    readonly "gal.busy.rename": {
        readonly zh: "正在重命名 {name} → {to}…";
        readonly en: "Renaming {name} → {to}…";
        readonly ja: "名前変更中 {name} → {to}…";
        readonly tok: "mi ante e nimi: {name} → {to}…";
    };
    readonly "gal.busy.move": {
        readonly zh: "正在移动 {base} → {target}…";
        readonly en: "Moving {base} → {target}…";
        readonly ja: "移動中 {base} → {target}…";
        readonly tok: "mi tawa e ona: {base} → {target}…";
    };
    readonly "gal.busy.copy": {
        readonly zh: "正在创建副本 {base}…";
        readonly en: "Duplicating {base}…";
        readonly ja: "複製中 {base}…";
        readonly tok: "mi pali e sama tan \"{base}\"…";
    };
    readonly "gal.busy.del": {
        readonly zh: "正在删除 {name}…";
        readonly en: "Deleting {name}…";
        readonly ja: "削除中 {name}…";
        readonly tok: "mi weka e {name}…";
    };
    readonly "gal.busy.restore": {
        readonly zh: "正在恢复 {name}…";
        readonly en: "Restoring {name}…";
        readonly ja: "復元中 {name}…";
        readonly tok: "mi kama sin e {name}…";
    };
    readonly "gal.busy.purge": {
        readonly zh: "正在永久删除 {name}…";
        readonly en: "Deleting {name} forever…";
        readonly ja: "完全に削除中 {name}…";
        readonly tok: "mi moli e {name}…";
    };
    readonly "gal.busy.emptyTrash": {
        readonly zh: "正在清空{label}回收站…";
        readonly en: "Emptying {label} trash…";
        readonly ja: "{label}のゴミ箱を空に…";
        readonly tok: "mi moli e ale lon poki jaki {label}…";
    };
    readonly "gal.st.cancelled": {
        readonly zh: "已取消";
        readonly en: "Cancelled";
        readonly ja: "キャンセルしました";
        readonly tok: "pali li weka";
    };
    readonly "gal.st.cancelledPw": {
        readonly zh: "已取消（需要密码）";
        readonly en: "Cancelled (password required)";
        readonly ja: "キャンセル（パスワードが必要）";
        readonly tok: "pali li weka (nimi len li wile)";
    };
    readonly "gal.st.nameUnchanged": {
        readonly zh: "名字未变";
        readonly en: "Name unchanged";
        readonly ja: "名前は変わっていません";
        readonly tok: "nimi li ante ala";
    };
    readonly "gal.st.renamed": {
        readonly zh: "已重命名：{to}";
        readonly en: "Renamed: {to}";
        readonly ja: "名前変更：{to}";
        readonly tok: "nimi sin li lon: {to}";
    };
    readonly "gal.st.renamed2": {
        readonly zh: "已重命名：{from} → {to}";
        readonly en: "Renamed: {from} → {to}";
        readonly ja: "名前変更：{from} → {to}";
        readonly tok: "nimi li ante: {from} → {to}";
    };
    readonly "gal.st.noOtherFolder": {
        readonly zh: "没有别的文件夹可移（先新建一个）";
        readonly en: "No other folder to move to (create one first)";
        readonly ja: "移動先のフォルダがありません（先に作成）";
        readonly tok: "poki ante li lon ala. o pali e poki sin lon tenpo open.";
    };
    readonly "gal.st.alreadyInFolder": {
        readonly zh: "已在该文件夹";
        readonly en: "Already in that folder";
        readonly ja: "既にそのフォルダ内です";
        readonly tok: "ona li lon poki ni";
    };
    readonly "gal.st.nameTakenTarget": {
        readonly zh: "{loc}目标已有同名「{base}」";
        readonly en: "{loc} target already has “{base}”";
        readonly ja: "{loc}の移動先に同名「{base}」あり";
        readonly tok: "nimi sama \"{base}\" li lon poki {loc}";
    };
    readonly "gal.st.moved": {
        readonly zh: "已移动到：{target}";
        readonly en: "Moved to: {target}";
        readonly ja: "移動先：{target}";
        readonly tok: "tawa li pini: {target}";
    };
    readonly "gal.st.moveFail": {
        readonly zh: "移动失败：{e}";
        readonly en: "Move failed: {e}";
        readonly ja: "移動失敗：{e}";
        readonly tok: "tawa li pakala: {e}";
    };
    readonly "gal.st.copyNoBytes": {
        readonly zh: "找不到源作品的字节，复制失败";
        readonly en: "Source artwork bytes not found; duplicate failed";
        readonly ja: "元作品のデータが見つからず複製失敗";
        readonly tok: "ijo pi sitelen mama li weka. pali sama li pakala.";
    };
    readonly "gal.st.copied": {
        readonly zh: "已创建副本：{name}";
        readonly en: "Duplicated: {name}";
        readonly ja: "複製：{name}";
        readonly tok: "sama sin li lon: {name}";
    };
    readonly "gal.st.copyFail": {
        readonly zh: "创建副本失败：{e}";
        readonly en: "Duplicate failed: {e}";
        readonly ja: "複製失敗：{e}";
        readonly tok: "pali sama li pakala: {e}";
    };
    readonly "gal.st.openActive": {
        readonly zh: "这画正开着 —— 先退出到图库再{verb}";
        readonly en: "This artwork is open — exit to gallery first to {verb}";
        readonly ja: "この作品は開いています — 先にギャラリーに戻って{verb}";
        readonly tok: "sitelen ni li open. o tawa tomo sitelen lon tenpo open. sina ken {verb} lon tenpo kama.";
    };
    readonly "gal.st.cloudPullFirst": {
        readonly zh: "纯云端作品先拉取到本地再{verb}";
        readonly en: "Pull the cloud-only artwork to local first to {verb}";
        readonly ja: "クラウドのみの作品は先にローカルへ取得してから{verb}";
        readonly tok: "sitelen ni li lon poki sewi taso. o kama jo e ona tawa ilo ni lon tenpo open. sina ken {verb} lon tenpo kama.";
    };
    readonly "gal.st.encNeedOnline": {
        readonly zh: "已同步过云端的作品需在线操作（本地与云端要一起换）";
        readonly en: "Cloud-synced artwork needs to be online (local and cloud swap together)";
        readonly ja: "クラウド同期済みの作品はオンラインで操作（ローカルとクラウドを同時に）";
        readonly tok: "sitelen ni li lon poki sewi kin. ilo li wile ken toki tawa poki sewi. sitelen pi ilo ni en sitelen pi poki sewi li wile ante lon tenpo sama.";
    };
    readonly "gal.st.noLocalBytes": {
        readonly zh: "本地字节缺失";
        readonly en: "Local bytes missing";
        readonly ja: "ローカルデータがありません";
        readonly tok: "ijo pi sitelen ni li lon ala ilo ni";
    };
    readonly "gal.st.encConflict": {
        readonly zh: "云端有更新版本：{name} —— 本地已换、已标未推送；打开后按冲突流程处理";
        readonly en: "Newer version in cloud: {name} — local swapped and marked unpushed; resolve conflict after opening";
        readonly ja: "クラウドに新しい版：{name} — ローカルは変更・未送信済み。開いてから競合を解決";
        readonly tok: "poki sewi li jo e sitelen sin: {name}. mi ante e sitelen pi ilo ni. pana li wile lon tenpo kama. sina open e ona la nasin pi ante tu li open.";
    };
    readonly "gal.st.encDeferred": {
        readonly zh: "{okMsg}（本地完成；云端暂未跟上，已标未推送，回线后推送即同步）";
        readonly en: "{okMsg} (local done; cloud not yet, marked unpushed; push when back online)";
        readonly ja: "{okMsg}（ローカル完了；クラウド未追従、未送信。オンライン復帰後に送信で同期）";
        readonly tok: "{okMsg} (ilo ni li pini. poki sewi li kama ala lon tenpo ni. sina ken toki tawa poki sewi la o pana.)";
    };
    readonly "gal.st.alreadyEnc": {
        readonly zh: "已是加密作品";
        readonly en: "Already encrypted";
        readonly ja: "既に暗号化済みです";
        readonly tok: "sitelen ni li len";
    };
    readonly "gal.st.encryptedOk": {
        readonly zh: "已加密：{name}（7-Zip 输此密码可恢复；忘记密码内容永久找不回）";
        readonly en: "Encrypted: {name} (7-Zip with this password can recover; forgotten password = permanently lost)";
        readonly ja: "暗号化：{name}（このパスワードで7-Zip復元可；忘れると内容は永久に失われます）";
        readonly tok: "len li lon: {name}. ilo \"7-Zip\" en nimi len ni li ken open e ona. sina weka e nimi len la sitelen li moli. sina ken ala open e ona lon tenpo ale.";
    };
    readonly "gal.st.encFail": {
        readonly zh: "加密失败：{e}";
        readonly en: "Encryption failed: {e}";
        readonly ja: "暗号化失敗：{e}";
        readonly tok: "len li pakala: {e}";
    };
    readonly "gal.st.notEnc": {
        readonly zh: "这不是加密作品";
        readonly en: "This artwork isn’t encrypted";
        readonly ja: "これは暗号化作品ではありません";
        readonly tok: "sitelen ni li jo e len ala";
    };
    readonly "gal.st.decrypted": {
        readonly zh: "已解除加密：{name}";
        readonly en: "Decrypted: {name}";
        readonly ja: "暗号化解除：{name}";
        readonly tok: "len li weka: {name}";
    };
    readonly "gal.st.decryptFail": {
        readonly zh: "解除加密失败：{e}";
        readonly en: "Decryption failed: {e}";
        readonly ja: "暗号化解除失敗：{e}";
        readonly tok: "weka len li pakala: {e}";
    };
    readonly "gal.st.unlocked": {
        readonly zh: "已解锁加密作品（密码只在内存，关页即忘）";
        readonly en: "Unlocked (password kept in memory only, forgotten on close)";
        readonly ja: "ロック解除（パスワードはメモリのみ、閉じると破棄）";
        readonly tok: "sitelen len li open. nimi len li awen lon tenpo ni taso. sina pini e ilo la mi weka e ona.";
    };
    readonly "gal.st.deleted": {
        readonly zh: "已删除：{name}";
        readonly en: "Deleted: {name}";
        readonly ja: "削除：{name}";
        readonly tok: "weka li pini: {name}";
    };
    readonly "gal.st.delCancelled": {
        readonly zh: "已取消，没有删除「{name}」";
        readonly en: "Cancelled — \"{name}\" was not deleted";
        readonly ja: "キャンセルしました。「{name}」は削除していません";
        readonly tok: "pali li weka. mi weka ala e \"{name}\".";
    };
    readonly "gal.st.delNothing": {
        readonly zh: "「{name}」本地和云端都没有，无事可删";
        readonly en: "\"{name}\" exists neither locally nor in the cloud — nothing to delete";
        readonly ja: "「{name}」はローカルにもクラウドにも存在しません";
        readonly tok: "\"{name}\" li lon ala ilo ni li lon ala poki sewi. mi ken weka e ala.";
    };
    readonly "gal.st.delLocalOnly": {
        readonly zh: "「{name}」已从本地移入回收站，但云端那份还在（离线或来历不明，没敢删）";
        readonly en: "\"{name}\" was moved to the local recycle bin, but the cloud copy remains (offline or unknown lineage)";
        readonly ja: "「{name}」をローカルのごみ箱に移動しましたが、クラウド側は残っています（オフラインまたは由来不明）";
        readonly tok: "\"{name}\" li tawa poki jaki pi ilo ni. taso sitelen pi poki sewi li awen. mi sona pona ala e ona la mi weka ala e ona.";
    };
    readonly "gal.st.delFail": {
        readonly zh: "删除失败：{e}";
        readonly en: "Delete failed: {e}";
        readonly ja: "削除失敗：{e}";
        readonly tok: "weka li pakala: {e}";
    };
    readonly "gal.st.folderDeleted": {
        readonly zh: "已删除空文件夹：{name}";
        readonly en: "Deleted empty folder: {name}";
        readonly ja: "空のフォルダを削除：{name}";
        readonly tok: "poki li weka: {name}";
    };
    readonly "gal.st.folderDelFail": {
        readonly zh: "删除文件夹失败：{e}";
        readonly en: "Folder delete failed: {e}";
        readonly ja: "フォルダ削除失敗：{e}";
        readonly tok: "weka poki li pakala: {e}";
    };
    readonly "gal.st.restored": {
        readonly zh: "已恢复：{name}";
        readonly en: "Restored: {name}";
        readonly ja: "復元：{name}";
        readonly tok: "kama sin li pini: {name}";
    };
    readonly "gal.st.restoredRenamed": {
        readonly zh: "已恢复：{name}（原名 {orig} 已被占用）";
        readonly en: "Restored: {name} (original name {orig} was taken)";
        readonly ja: "復元：{name}（元の名前 {orig} は使用中）";
        readonly tok: "kama sin li pini: {name}. nimi open {orig} li lon la mi pana e nimi sin.";
    };
    readonly "gal.st.restoreFail": {
        readonly zh: "恢复失败：{e}";
        readonly en: "Restore failed: {e}";
        readonly ja: "復元失敗：{e}";
        readonly tok: "kama sin li pakala: {e}";
    };
    readonly "gal.st.purged": {
        readonly zh: "已永久删除：{name}";
        readonly en: "Permanently deleted: {name}";
        readonly ja: "完全に削除：{name}";
        readonly tok: "moli li pini: {name}";
    };
    readonly "gal.st.purgeFail": {
        readonly zh: "永久删除失败：{e}";
        readonly en: "Permanent delete failed: {e}";
        readonly ja: "完全削除失敗：{e}";
        readonly tok: "moli li pakala: {e}";
    };
    readonly "gal.st.emptyTrashCloudNeedLogin": {
        readonly zh: "清空云端回收站需先登录并联网";
        readonly en: "Emptying cloud trash requires sign-in and network";
        readonly ja: "クラウドのゴミ箱を空にするにはサインインと接続が必要です";
        readonly tok: "poki sewi li wile sona e sina. ilo li wile ken toki tawa poki sewi.";
    };
    readonly "gal.st.emptyTrashCloudFail": {
        readonly zh: "{n} 项云端没清（可能离线），回线再清";
        readonly en: "{n} cloud item(s) not cleared (maybe offline); retry when online";
        readonly ja: "{n} 件がクラウドで未削除（オフライン？）。オンライン復帰後に再試行";
        readonly tok: "ijo {n} pi poki sewi li moli ala (ken la toki li pakala). o pali sin lon tenpo kama.";
    };
    readonly "gal.st.emptyTrashPartial": {
        readonly zh: "清空时部分失败";
        readonly en: "Some items failed to clear";
        readonly ja: "一部の削除に失敗しました";
        readonly tok: "ijo lili li moli ala";
    };
    readonly "gal.st.emptyTrashDone": {
        readonly zh: "已清空{label}回收站";
        readonly en: "Emptied {label} trash";
        readonly ja: "{label}のゴミ箱を空にしました";
        readonly tok: "poki jaki {label} li jo e ala";
    };
    readonly "sc.cat.edit": {
        readonly zh: "编辑";
        readonly en: "Edit";
        readonly ja: "編集";
        readonly tok: "ante";
    };
    readonly "sc.cat.lasso": {
        readonly zh: "套索";
        readonly en: "Lasso";
        readonly ja: "投げ縄";
        readonly tok: "ma wile";
    };
    readonly "sc.cat.tools": {
        readonly zh: "工具";
        readonly en: "Tools";
        readonly ja: "ツール";
        readonly tok: "ilo";
    };
    readonly "sc.cat.panels": {
        readonly zh: "窗格";
        readonly en: "Panels";
        readonly ja: "パネル";
        readonly tok: "lupa";
    };
    readonly "sc.cat.view": {
        readonly zh: "视图";
        readonly en: "View";
        readonly ja: "表示";
        readonly tok: "lukin";
    };
    readonly "sc.cat.size": {
        readonly zh: "笔粗";
        readonly en: "Size";
        readonly ja: "太さ";
        readonly tok: "suli linja";
    };
    readonly "sc.cat.other": {
        readonly zh: "其它";
        readonly en: "Other";
        readonly ja: "その他";
        readonly tok: "ijo ante";
    };
    readonly "sc.undo": {
        readonly zh: "撤销";
        readonly en: "Undo";
        readonly ja: "元に戻す";
        readonly tok: "weka pi pali pini";
    };
    readonly "sc.redo": {
        readonly zh: "重做";
        readonly en: "Redo";
        readonly ja: "やり直す";
        readonly tok: "pali sin";
    };
    readonly "sc.copyClip": {
        readonly zh: "复制到剪贴板";
        readonly en: "Copy to clipboard";
        readonly ja: "クリップボードにコピー";
        readonly tok: "pana tawa poki kipisi";
    };
    readonly "sc.copyMergedClip": {
        readonly zh: "合并复制（合成图）";
        readonly en: "Copy merged (composite)";
        readonly ja: "結合コピー（合成画像）";
        readonly tok: "pana e sitelen wan tawa poki kipisi";
    };
    readonly "sc.copyMergedDouble": {
        readonly zh: "连按两次 = 合并复制";
        readonly en: "Press twice = copy merged";
        readonly ja: "2回押し＝結合コピー";
        readonly tok: "luka tu la sitelen wan li tawa poki kipisi";
    };
    readonly "sc.cutClip": {
        readonly zh: "剪切到剪贴板";
        readonly en: "Cut to clipboard";
        readonly ja: "クリップボードに切り取り";
        readonly tok: "kipisi tawa poki kipisi";
    };
    readonly "sc.mergeDown": {
        readonly zh: "向下合并图层";
        readonly en: "Merge layer down";
        readonly ja: "下のレイヤーと結合";
        readonly tok: "wan e lipu anpa";
    };
    readonly "sc.pasteLayer": {
        readonly zh: "粘贴为新层";
        readonly en: "Paste as new layer";
        readonly ja: "新規レイヤーとして貼り付け";
        readonly tok: "kama jo tawa lipu sin";
    };
    readonly "sc.applyTransform": {
        readonly zh: "应用变换";
        readonly en: "Apply transform";
        readonly ja: "変形を適用";
        readonly tok: "pini pi ante selo";
    };
    readonly "sc.cancelTransform": {
        readonly zh: "取消变换";
        readonly en: "Cancel transform";
        readonly ja: "変形をキャンセル";
        readonly tok: "weka pi ante selo";
    };
    readonly "sc.nudgeFloat": {
        readonly zh: "微调浮层（1 像素）";
        readonly en: "Nudge float (1 px)";
        readonly ja: "浮遊レイヤーを微調整（1px）";
        readonly tok: "tawa lili pi lipu sewi";
    };
    readonly "sc.nudgeFloat10": {
        readonly zh: "微调浮层（10 像素）";
        readonly en: "Nudge float (10 px)";
        readonly ja: "浮遊レイヤーを微調整（10px）";
        readonly tok: "tawa lili mute pi lipu sewi";
    };
    readonly "sc.deselect": {
        readonly zh: "取消选区";
        readonly en: "Deselect";
        readonly ja: "選択を解除";
        readonly tok: "wile ala";
    };
    readonly "sc.selectAll": {
        readonly zh: "全选";
        readonly en: "Select all";
        readonly ja: "すべて選択";
        readonly tok: "wile ale";
    };
    readonly "sc.invert": {
        readonly zh: "反选";
        readonly en: "Invert selection";
        readonly ja: "選択を反転";
        readonly tok: "wile ante";
    };
    readonly "sc.transformSel": {
        readonly zh: "变换选区";
        readonly en: "Transform selection";
        readonly ja: "選択範囲を変形";
        readonly tok: "ante selo pi ma wile";
    };
    readonly "sc.transformSelPwa": {
        readonly zh: "变换选区（仅 PWA；浏览器标签页内 Ctrl+T 被占用）";
        readonly en: "Transform selection (PWA only; Ctrl+T is taken in a browser tab)";
        readonly ja: "選択範囲を変形（PWAのみ；ブラウザタブでは Ctrl+T が使用中）";
        readonly tok: "ante selo pi ma wile (PWA taso)";
    };
    readonly "sc.floatCopy": {
        readonly zh: "复制选区为浮层";
        readonly en: "Copy selection to float";
        readonly ja: "選択を浮遊レイヤーに複製";
        readonly tok: "pali sama tawa lipu sewi";
    };
    readonly "sc.brush": {
        readonly zh: "笔刷";
        readonly en: "Brush";
        readonly ja: "ブラシ";
        readonly tok: "ilo sitelen";
    };
    readonly "sc.eraser": {
        readonly zh: "橡皮";
        readonly en: "Eraser";
        readonly ja: "消しゴム";
        readonly tok: "ilo weka";
    };
    readonly "sc.eraserHold": {
        readonly zh: "按住＝临时橡皮（松开回原工具）";
        readonly en: "Hold = temporary eraser (release to restore tool)";
        readonly ja: "長押し＝一時的な消しゴム（離すと元のツールに戻る）";
        readonly tok: "luka awen la ilo weka (luka weka la ilo pini li kama sin)";
    };
    readonly "sc.picker": {
        readonly zh: "吸色";
        readonly en: "Eyedropper";
        readonly ja: "スポイト";
        readonly tok: "ilo pi kama kule";
    };
    readonly "sc.lasso": {
        readonly zh: "套索";
        readonly en: "Lasso";
        readonly ja: "投げ縄";
        readonly tok: "ilo pi ma wile";
    };
    readonly "sc.fillMode": {
        readonly zh: "油漆桶（填充工具）";
        readonly en: "Paint bucket (fill tool)";
        readonly ja: "塗りつぶしツール";
        readonly tok: "ilo pi kule ma";
    };
    readonly "sc.pan": {
        readonly zh: "平移";
        readonly en: "Pan";
        readonly ja: "手のひら";
        readonly tok: "ilo tawa";
    };
    readonly "sc.colorPanel": {
        readonly zh: "颜色窗格";
        readonly en: "Color panel";
        readonly ja: "カラーパネル";
        readonly tok: "lupa kule";
    };
    readonly "sc.layerPanel": {
        readonly zh: "图层窗格";
        readonly en: "Layers panel";
        readonly ja: "レイヤーパネル";
        readonly tok: "lupa lipu";
    };
    readonly "sc.centerCanvas": {
        readonly zh: "画布居中";
        readonly en: "Center canvas";
        readonly ja: "キャンバスを中央に";
        readonly tok: "supa lon insa";
    };
    readonly "sc.zoomIn": {
        readonly zh: "放大";
        readonly en: "Zoom in";
        readonly ja: "拡大";
        readonly tok: "lukin suli";
    };
    readonly "sc.zoomOut": {
        readonly zh: "缩小";
        readonly en: "Zoom out";
        readonly ja: "縮小";
        readonly tok: "lukin lili";
    };
    readonly "sc.sizeDown": {
        readonly zh: "笔粗 -";
        readonly en: "Size −";
        readonly ja: "太さ −";
        readonly tok: "suli linja −";
    };
    readonly "sc.sizeUp": {
        readonly zh: "笔粗 +";
        readonly en: "Size +";
        readonly ja: "太さ +";
        readonly tok: "suli linja +";
    };
    readonly "gal.chrome.add": {
        readonly zh: "新增";
        readonly en: "Add";
        readonly ja: "追加";
        readonly tok: "sin";
    };
    readonly "gal.chrome.menuTip": {
        readonly zh: "图库菜单（更新 / 设置）";
        readonly en: "Gallery menu (updates / settings)";
        readonly ja: "ギャラリーメニュー（更新 / 設定）";
        readonly tok: "nasin pi tomo sitelen";
    };
    readonly "gal.chrome.back": {
        readonly zh: "返回图库";
        readonly en: "Back to gallery";
        readonly ja: "ギャラリーに戻る";
        readonly tok: "tawa tomo sitelen";
    };
    readonly "gal.chrome.trashOps": {
        readonly zh: "回收站操作";
        readonly en: "Trash actions";
        readonly ja: "ゴミ箱の操作";
        readonly tok: "nasin pi poki jaki";
    };
    readonly "gal.chrome.emptyLocal": {
        readonly zh: "清空本地回收站";
        readonly en: "Empty local trash";
        readonly ja: "ローカルのゴミ箱を空に";
        readonly tok: "o moli e insa pi poki jaki (ilo ni)";
    };
    readonly "gal.chrome.emptyCloud": {
        readonly zh: "清空云端回收站";
        readonly en: "Empty cloud trash";
        readonly ja: "クラウドのゴミ箱を空に";
        readonly tok: "o moli e insa pi poki jaki (poki sewi)";
    };
    readonly "gal.menu.backupBox": {
        readonly zh: "备份箱";
        readonly en: "Backup box";
        readonly ja: "バックアップボックス";
        readonly tok: "poki awen";
    };
    readonly "gal.chrome.backupOps": {
        readonly zh: "备份箱操作";
        readonly en: "Backup box actions";
        readonly ja: "バックアップボックスの操作";
        readonly tok: "nasin pi poki awen";
    };
    readonly "gal.chrome.emptyBackupLocal": {
        readonly zh: "清空本地备份箱";
        readonly en: "Empty local backup box";
        readonly ja: "ローカルのバックアップボックスを空に";
        readonly tok: "o moli e insa pi poki awen (ilo ni)";
    };
    readonly "gal.chrome.emptyBackupCloud": {
        readonly zh: "清空云端备份箱";
        readonly en: "Empty cloud backup box";
        readonly ja: "クラウドのバックアップボックスを空に";
        readonly tok: "o moli e insa pi poki awen (poki sewi)";
    };
    readonly "gal.chrome.versionTip": {
        readonly zh: "当前 WeebPaint 版本";
        readonly en: "Current WeebPaint version";
        readonly ja: "現在の WeebPaint バージョン";
        readonly tok: "nanpa mi pi tenpo ni";
    };
    readonly "gal.menu.theme": {
        readonly zh: "主题…";
        readonly en: "Theme…";
        readonly ja: "テーマ…";
        readonly tok: "nasin kule…";
    };
    readonly "gal.menu.unlock": {
        readonly zh: "解锁加密作品…";
        readonly en: "Unlock encrypted artwork…";
        readonly ja: "暗号化作品のロック解除…";
        readonly tok: "o open e sitelen len…";
    };
    readonly "gal.menu.newDoc": {
        readonly zh: "新建作品…";
        readonly en: "New artwork…";
        readonly ja: "新規作品…";
        readonly tok: "sitelen sin…";
    };
    readonly "gal.menu.newFromImage": {
        readonly zh: "从图片新建…";
        readonly en: "New from image…";
        readonly ja: "画像から新規…";
        readonly tok: "sitelen sin tan sitelen ante…";
    };
    readonly "gal.menu.newFromClipboard": {
        readonly zh: "从剪切板新建";
        readonly en: "New from clipboard";
        readonly ja: "クリップボードから新規";
        readonly tok: "sitelen sin tan poki kipisi";
    };
    readonly "gal.imageFile": {
        readonly zh: "图片";
        readonly en: "Image";
        readonly ja: "画像";
        readonly tok: "sitelen";
    };
    readonly "gal.otherFile": {
        readonly zh: "文件（在 WeebPaint 外管理）";
        readonly en: "File (managed outside WeebPaint)";
        readonly ja: "ファイル（WeebPaint 外で管理）";
        readonly tok: "lipu (lawa lon ilo ante)";
    };
    readonly "gal.del.imageDetail": {
        readonly zh: "移到回收站（可恢复）。这是图片素材，不是画作。";
        readonly en: "Move to trash (recoverable). This is an image file, not an artwork.";
        readonly ja: "ゴミ箱へ移動（復元可）。これは画像ファイルで、作品ではありません。";
        readonly tok: "ni li tawa poki jaki (ken kama sin). ni li sitelen lipu taso.";
    };
    readonly "gal.menu.newFolder": {
        readonly zh: "新建文件夹…";
        readonly en: "New folder…";
        readonly ja: "新規フォルダ…";
        readonly tok: "poki sin…";
    };
    readonly "nd.title": {
        readonly zh: "新建作品";
        readonly en: "New artwork";
        readonly ja: "新規作品";
        readonly tok: "sitelen sin";
    };
    readonly "nd.untitled": {
        readonly zh: "未命名";
        readonly en: "Untitled";
        readonly ja: "無題";
        readonly tok: "nimi ala";
    };
    readonly "nd.custom": {
        readonly zh: "自定义…";
        readonly en: "Custom…";
        readonly ja: "カスタム…";
        readonly tok: "nasin sina…";
    };
    readonly "nd.size": {
        readonly zh: "尺寸";
        readonly en: "Size";
        readonly ja: "サイズ";
        readonly tok: "suli";
    };
    readonly "nd.create": {
        readonly zh: "创建";
        readonly en: "Create";
        readonly ja: "作成";
        readonly tok: "o pali";
    };
    readonly "fp.reference": {
        readonly zh: "参考";
        readonly en: "Reference";
        readonly ja: "参考";
        readonly tok: "sitelen lukin";
    };
    readonly "lp.foot.add": {
        readonly zh: "新建 / 导入";
        readonly en: "New / import";
        readonly ja: "新規 / インポート";
        readonly tok: "sin / kama jo";
    };
    readonly "lp.foot.up": {
        readonly zh: "上移图层";
        readonly en: "Move layer up";
        readonly ja: "レイヤーを上へ";
        readonly tok: "o tawa sewi e lipu";
    };
    readonly "lp.foot.down": {
        readonly zh: "下移图层";
        readonly en: "Move layer down";
        readonly ja: "レイヤーを下へ";
        readonly tok: "o tawa anpa e lipu";
    };
    readonly "lp.foot.del": {
        readonly zh: "删除当前图层";
        readonly en: "Delete current layer";
        readonly ja: "現在のレイヤーを削除";
        readonly tok: "o weka e lipu ni";
    };
    readonly "lp.foot.newGroup": {
        readonly zh: "新建图层组";
        readonly en: "New group";
        readonly ja: "新規グループ";
        readonly tok: "kulupu sin";
    };
    readonly "lp.foot.importPhoto": {
        readonly zh: "导入文件";
        readonly en: "Import file";
        readonly ja: "ファイルを読み込む";
        readonly tok: "o kama jo e sitelen";
    };
    readonly "lp.foot.importClipboard": {
        readonly zh: "导入剪贴板";
        readonly en: "Import from clipboard";
        readonly ja: "クリップボードから読み込む";
        readonly tok: "o kama jo tan poki kipisi";
    };
    readonly "lp.foot.importCloud": {
        readonly zh: "从云盘导入…";
        readonly en: "Import from cloud…";
        readonly ja: "クラウドから読み込む…";
        readonly tok: "o kama jo tan poki sewi…";
    };
    readonly "lp.foot.stampAll": {
        readonly zh: "合并全部为新层";
        readonly en: "Collapse all into new layer";
        readonly ja: "すべてを結合して新規レイヤーへ";
        readonly tok: "o wan e lipu ale tawa lipu sin";
    };
    readonly "ref.load": {
        readonly zh: "导入图片 / 视频…";
        readonly en: "Import image / video…";
        readonly ja: "画像 / 動画を読み込む…";
        readonly tok: "o kama jo e sitelen e sitelen tawa";
    };
    readonly "ref.live": {
        readonly zh: "画布镜像";
        readonly en: "Canvas mirror";
        readonly ja: "キャンバスミラー";
        readonly tok: "sama supa sitelen";
    };
    readonly "ref.cloud": {
        readonly zh: "从图库选图…";
        readonly en: "Pick from gallery…";
        readonly ja: "ギャラリーから選ぶ…";
        readonly tok: "o kama jo tan poki sitelen";
    };
    readonly "ref.paste": {
        readonly zh: "粘贴剪贴板";
        readonly en: "Paste clipboard";
        readonly ja: "クリップボードを貼り付け";
        readonly tok: "o pana e sitelen awen";
    };
    readonly "ref.delete": {
        readonly zh: "删除这张参考";
        readonly en: "Delete this reference";
        readonly ja: "この参考を削除";
        readonly tok: "o weka e sitelen lukin ni";
    };
    readonly "ref.deleteConfirm": {
        readonly zh: "再点一下确认删除";
        readonly en: "Tap again to confirm";
        readonly ja: "もう一度タップで確認";
        readonly tok: "o luka sin la weka";
    };
    readonly "ref.closeWin": {
        readonly zh: "关闭参考窗";
        readonly en: "Close reference window";
        readonly ja: "参考ウィンドウを閉じる";
        readonly tok: "o pini e lupa lukin";
    };
    readonly "ref.minimize": {
        readonly zh: "缩成小图标";
        readonly en: "Minimize to icon";
        readonly ja: "アイコンに縮小";
        readonly tok: "o lili e lupa";
    };
    readonly "ref.restore": {
        readonly zh: "点一下恢复，按住拖动挪位置";
        readonly en: "Tap to restore, drag to move";
        readonly ja: "タップで元に戻す・ドラッグで移動";
        readonly tok: "luka la lupa li kama sin";
    };
    readonly "ref.ram": {
        readonly zh: "只放内存（不存进画里）";
        readonly en: "Keep in memory only (not saved in the painting)";
        readonly ja: "メモリのみ（絵に保存しない）";
        readonly tok: "o awen ala e ni lon sitelen";
    };
    readonly "ref.ramMissing": {
        readonly zh: "只在内存里，没存进画里——把这个文件拖进来，或者点 ＋ 重新导入，就补回这里";
        readonly en: "Kept in memory only, not saved — drop the file in or re-import with ＋ to put it back here";
        readonly ja: "メモリのみで保存されていません — ファイルをドロップするか ＋ で読み込み直すと戻ります";
        readonly tok: "ni li awen ala lon sitelen. o pana sin e lipu ni";
    };
    readonly "ref.prevRef": {
        readonly zh: "上一张参考";
        readonly en: "Previous reference";
        readonly ja: "前の参考";
        readonly tok: "sitelen pi tenpo pini";
    };
    readonly "ref.nextRef": {
        readonly zh: "下一张参考";
        readonly en: "Next reference";
        readonly ja: "次の参考";
        readonly tok: "sitelen kama";
    };
    readonly "ref.menu": {
        readonly zh: "参考菜单";
        readonly en: "Reference menu";
        readonly ja: "参考メニュー";
        readonly tok: "lipu wile";
    };
    readonly "ref.move": {
        readonly zh: "点一下缩成小图标，按住拖动挪位置";
        readonly en: "Tap to minimize, drag to move";
        readonly ja: "タップで最小化、ドラッグで移動";
        readonly tok: "luka la o lili e lupa. luka awen la o tawa e lupa";
    };
    readonly "ref.oneToOne": {
        readonly zh: "1:1 像素";
        readonly en: "1:1 pixels";
        readonly ja: "1:1 ピクセル";
        readonly tok: "suli lon: wan sama wan";
    };
    readonly "ref.moveEarlier": {
        readonly zh: "往前挪一位";
        readonly en: "Move earlier";
        readonly ja: "前へ移動";
        readonly tok: "o tawa e ni tawa open";
    };
    readonly "ref.moveLater": {
        readonly zh: "往后挪一位";
        readonly en: "Move later";
        readonly ja: "後ろへ移動";
        readonly tok: "o tawa e ni tawa pini";
    };
    readonly "ref.jump": {
        readonly zh: "跳到某一张";
        readonly en: "Jump to a reference";
        readonly ja: "参考へジャンプ";
        readonly tok: "o tawa sitelen ante";
    };
    readonly "ref.kindImage": {
        readonly zh: "图片";
        readonly en: "Image";
        readonly ja: "画像";
        readonly tok: "sitelen";
    };
    readonly "ref.kindText": {
        readonly zh: "文字";
        readonly en: "Text";
        readonly ja: "テキスト";
        readonly tok: "nimi";
    };
    readonly "ref.carriedNoImport": {
        readonly zh: "参考清单是更新版本写的，这版读不了：原样留着，不能在这张画上加参考。请先「强制更新」";
        readonly en: "The reference list was written by a newer version this one can't read: kept untouched, so references can't be added to this painting here. Use Force update first";
        readonly ja: "参考リストは新しいバージョンで書かれていて、この版では読めません。そのまま残すため、この絵には参考を追加できません。先に「強制更新」してください";
        readonly tok: "ilo sin li pali e lipu ni. ilo ni li ken ala ante e ona. o sin wawa e ilo.";
    };
    readonly "ref.kindVideo": {
        readonly zh: "视频";
        readonly en: "Video";
        readonly ja: "動画";
        readonly tok: "sitelen tawa";
    };
    readonly "ref.play": {
        readonly zh: "播放";
        readonly en: "Play";
        readonly ja: "再生";
        readonly tok: "o open";
    };
    readonly "ref.pause": {
        readonly zh: "暂停";
        readonly en: "Pause";
        readonly ja: "一時停止";
        readonly tok: "o pini lili";
    };
    readonly "ref.loop": {
        readonly zh: "循环";
        readonly en: "Loop";
        readonly ja: "ループ";
        readonly tok: "o sin e ona";
    };
    readonly "ref.rate": {
        readonly zh: "速度";
        readonly en: "Speed";
        readonly ja: "速度";
        readonly tok: "tenpo";
    };
    readonly "ref.prevFrame": {
        readonly zh: "上一帧";
        readonly en: "Previous frame";
        readonly ja: "前のフレーム";
        readonly tok: "sitelen pini";
    };
    readonly "ref.nextFrame": {
        readonly zh: "下一帧";
        readonly en: "Next frame";
        readonly ja: "次のフレーム";
        readonly tok: "sitelen kama";
    };
    readonly "ref.videoAdded": {
        readonly zh: "已加视频参考「{name}」（只放内存，不存进画里；＋ 菜单能改）";
        readonly en: "Added video reference “{name}” (memory only, not saved in the painting; change it in the ＋ menu)";
        readonly ja: "動画の参考「{name}」を追加しました（メモリのみ・絵には保存しません。＋ メニューで変更できます）";
        readonly tok: "mi pana e sitelen tawa \"{name}\". ona li lon ilo ni taso. mi awen ala e ona lon sitelen. sina ken ante e ni lon nasin +.";
    };
    readonly "ref.linkMissing": {
        readonly zh: "这条参考的来源已不在";
        readonly en: "This reference's source is gone";
        readonly ja: "この参考の元がありません";
        readonly tok: "ijo pi sitelen ni li lon ala";
    };
    readonly "cp.title": {
        readonly zh: "从图库选图";
        readonly en: "Pick an image from the gallery";
        readonly ja: "ギャラリーから画像を選ぶ";
        readonly tok: "o kama jo e sitelen tan poki sitelen";
    };
    readonly "cp.root": {
        readonly zh: "根目录";
        readonly en: "Root";
        readonly ja: "ルート";
        readonly tok: "open";
    };
    readonly "cp.back": {
        readonly zh: "上一级";
        readonly en: "Up one level";
        readonly ja: "一つ上へ";
        readonly tok: "o tawa sewi";
    };
    readonly "cp.loading": {
        readonly zh: "正在列出图库图片…";
        readonly en: "Listing gallery images…";
        readonly ja: "ギャラリーの画像を一覧中…";
        readonly tok: "mi lukin e poki sitelen…";
    };
    readonly "cp.empty": {
        readonly zh: "此文件夹没有图片";
        readonly en: "No images in this folder";
        readonly ja: "このフォルダーに画像はありません";
        readonly tok: "poki ni la sitelen li lon ala";
    };
    readonly "cp.downloading": {
        readonly zh: "正在下载 {name}…";
        readonly en: "Downloading {name}…";
        readonly ja: "{name} をダウンロード中…";
        readonly tok: "mi kama jo e {name}…";
    };
    readonly "cp.downloadFailed": {
        readonly zh: "拿不到 {name}（离线且本地无缓存？）";
        readonly en: "Could not fetch {name} (offline with no local copy?)";
        readonly ja: "{name} を取得できません（オフラインでローカルコピーなし？）";
        readonly tok: "mi ken ala kama jo e {name}";
    };
    readonly "cp.importFailed": {
        readonly zh: "云盘导入失败：{err}";
        readonly en: "Cloud import failed: {err}";
        readonly ja: "クラウドからの読み込みに失敗：{err}";
        readonly tok: "kama jo tan poki sewi li pakala: {err}";
    };
    readonly "ref.resizeAria": {
        readonly zh: "拖动调整窗口大小";
        readonly en: "Drag to resize window";
        readonly ja: "ドラッグでウィンドウサイズ変更";
        readonly tok: "luka la suli li ante";
    };
    readonly "ref.resize": {
        readonly zh: "拖动调整大小";
        readonly en: "Drag to resize";
        readonly ja: "ドラッグでサイズ変更";
        readonly tok: "luka la suli li ante";
    };
    readonly "ref.picking": {
        readonly zh: "吸色（参考）";
        readonly en: "Picking color (reference)";
        readonly ja: "スポイト（参考）";
        readonly tok: "kama jo e kule (sitelen lukin)";
    };
    readonly "ref.pick": {
        readonly zh: "导入参考（图片 / 文字）";
        readonly en: "Import a reference (image / text)";
        readonly ja: "参考を読み込む（画像 / テキスト）";
        readonly tok: "o kama jo e ijo lukin (sitelen / nimi)";
    };
    readonly "ref.hintPlus": {
        readonly zh: "＋ 导入 / 更多操作 · 左上角点阵 = 拖动窗口";
        readonly en: "＋ import / more · top-left dots = drag window";
        readonly ja: "＋ 読み込み / その他 · 左上のドット = ウィンドウ移動";
        readonly tok: "＋: o kama jo · sike lili: o tawa e lupa";
    };
    readonly "ref.hintGesture": {
        readonly zh: "单指拖移 / 双指 pinch + 旋转 / 双击适应 / 长按吸色";
        readonly en: "Drag / pinch + rotate / double-tap to fit / long-press to pick color";
        readonly ja: "ドラッグ / ピンチ+回転 / ダブルタップでフィット / 長押しでスポイト";
        readonly tok: "luka wan: tawa · luka tu: suli / sike · luka pi tenpo tu: suli pona · o awen la kama jo e kule";
    };
    readonly "la.stack": {
        readonly zh: "套索 / 选区";
        readonly en: "Lasso / selection";
        readonly ja: "投げ縄 / 選択";
        readonly tok: "ilo pi ma wile";
    };
    readonly "la.freehand": {
        readonly zh: "自由套索";
        readonly en: "Freehand lasso";
        readonly ja: "フリーハンド投げ縄";
        readonly tok: "nasin luka";
    };
    readonly "la.rect": {
        readonly zh: "矩形选区";
        readonly en: "Rectangle";
        readonly ja: "長方形選択";
        readonly tok: "leko";
    };
    readonly "la.ellipse": {
        readonly zh: "椭圆选区";
        readonly en: "Ellipse";
        readonly ja: "楕円選択";
        readonly tok: "sike";
    };
    readonly "la.magic": {
        readonly zh: "魔术棒";
        readonly en: "Magic wand";
        readonly ja: "自動選択";
        readonly tok: "ilo pi ma sama";
    };
    readonly "la.algoSel": {
        readonly zh: "魔棒算法";
        readonly en: "Wand algorithm";
        readonly ja: "選択アルゴリズム";
        readonly tok: "nasin pi ilo wile";
    };
    readonly "la.algoCfg": {
        readonly zh: "算法设置";
        readonly en: "Algorithm settings";
        readonly ja: "アルゴリズム設定";
        readonly tok: "ken nasin";
    };
    readonly "la.closeDist": {
        readonly zh: "闭合距离";
        readonly en: "Gap closing distance";
        readonly ja: "隙間閉じ距離";
        readonly tok: "suli pi pini linja";
    };
    readonly "la.inkThreshold": {
        readonly zh: "墨线判定";
        readonly en: "Ink threshold";
        readonly ja: "線判定しきい値";
        readonly tok: "suli pi linja pimeja";
    };
    readonly "la.minRegion": {
        readonly zh: "碎区下限";
        readonly en: "Min region size";
        readonly ja: "最小領域";
        readonly tok: "suli anpa pi ma lili";
    };
    readonly "la.tipSens": {
        readonly zh: "端点灵敏度";
        readonly en: "Tip sensitivity";
        readonly ja: "端点感度";
        readonly tok: "ken pi pini linja";
    };
    readonly "la.lineartDebug": {
        readonly zh: "调试视图";
        readonly en: "Debug view";
        readonly ja: "デバッグ表示";
        readonly tok: "lukin sona";
    };
    readonly "la.underLine": {
        readonly zh: "填到线下";
        readonly en: "Under-line bleed";
        readonly ja: "線下への塗り込み";
        readonly tok: "kule anpa linja";
    };
    readonly "la.bleedAuto": {
        readonly zh: "自动";
        readonly en: "Auto";
        readonly ja: "自動";
        readonly tok: "nasin ilo";
    };
    readonly "la.inkAuto": {
        readonly zh: "动态";
        readonly en: "Auto";
        readonly ja: "自動";
        readonly tok: "nasin ilo";
    };
    readonly "la.algoClassic": {
        readonly zh: "像素精确";
        readonly en: "Pixel-perfect flood";
        readonly ja: "ピクセル精確";
        readonly tok: "nasin pi kule sama";
    };
    readonly "la.lineartAlgo": {
        readonly zh: "线稿闭合";
        readonly en: "Line-art closing";
        readonly ja: "線画クロージング";
        readonly tok: "nasin pi linja pini";
    };
    readonly "la.algoGap": {
        readonly zh: "容隙";
        readonly en: "Gap-tolerant";
        readonly ja: "隙間許容";
        readonly tok: "nasin pi pini lupa";
    };
    readonly "la.algoSimilar": {
        readonly zh: "全图同色";
        readonly en: "Similar color (global)";
        readonly ja: "全域同色";
        readonly tok: "nasin pi kule sama lon ale";
    };
    readonly "la.metric": {
        readonly zh: "色差";
        readonly en: "Color distance";
        readonly ja: "色差";
        readonly tok: "nasin pi ante kule";
    };
    readonly "la.fillGap": {
        readonly zh: "容隙";
        readonly en: "Close gaps";
        readonly ja: "隙間とじ";
        readonly tok: "pini lupa";
    };
    readonly "la.penSub": {
        readonly zh: "选区笔";
        readonly en: "Selection pen";
        readonly ja: "選択ペン";
        readonly tok: "ilo sitelen pi ma pini";
    };
    readonly "la.new": {
        readonly zh: "新建选区（替换当前）";
        readonly en: "New selection (replace)";
        readonly ja: "新規選択（置き換え）";
        readonly tok: "sin (ma pini li weka)";
    };
    readonly "la.union": {
        readonly zh: "添加到选区";
        readonly en: "Add to selection";
        readonly ja: "選択範囲に追加";
        readonly tok: "namako";
    };
    readonly "la.subtract": {
        readonly zh: "从选区减去";
        readonly en: "Subtract from selection";
        readonly ja: "選択範囲から削除";
        readonly tok: "weka";
    };
    readonly "la.selectAll": {
        readonly zh: "全选 (Ctrl+A)";
        readonly en: "Select all (Ctrl+A)";
        readonly ja: "すべて選択 (Ctrl+A)";
        readonly tok: "o wile e ale (Ctrl+A)";
    };
    readonly "la.invert": {
        readonly zh: "反选 (Ctrl+Shift+I)";
        readonly en: "Invert (Ctrl+Shift+I)";
        readonly ja: "選択を反転 (Ctrl+Shift+I)";
        readonly tok: "o wile e ante (Ctrl+Shift+I)";
    };
    readonly "la.selEdit": {
        readonly zh: "编辑选区：扩张 / 收缩";
        readonly en: "Edit selection: expand / shrink";
        readonly ja: "選択範囲を編集：拡張 / 縮小";
        readonly tok: "ante pi ma wile: suli / lili";
    };
    readonly "la.deselect": {
        readonly zh: "取消选区 (Ctrl+D)";
        readonly en: "Deselect (Ctrl+D)";
        readonly ja: "選択を解除 (Ctrl+D)";
        readonly tok: "o wile e ala (Ctrl+D)";
    };
    readonly "la.constrain": {
        readonly zh: "约束 1:1（正方 / 圆）";
        readonly en: "Constrain 1:1 (square / circle)";
        readonly ja: "1:1に固定（正方形 / 円）";
        readonly tok: "sama poka (leko / sike)";
    };
    readonly "la.sampleMode": {
        readonly zh: "采样模式";
        readonly en: "Sample mode";
        readonly ja: "サンプリングモード";
        readonly tok: "nasin lukin";
    };
    readonly "la.threshold": {
        readonly zh: "阈值";
        readonly en: "Threshold";
        readonly ja: "しきい値";
        readonly tok: "suli ante";
    };
    readonly "la.subSlot": {
        readonly zh: "选区方式（自由 / 矩形 / 椭圆 / 魔棒）";
        readonly en: "Selection mode (freehand / rect / ellipse / wand)";
        readonly ja: "選択方式（フリー / 矩形 / 楕円 / 自動）";
        readonly tok: "nasin pi ma wile";
    };
    readonly "la.setOpSlot": {
        readonly zh: "布尔模式（新建 / 添加 / 减去）";
        readonly en: "Boolean mode";
        readonly ja: "ブールモード";
        readonly tok: "nasin (sin / namako / weka)";
    };
    readonly "sb.stack": {
        readonly zh: "形状笔工具栏";
        readonly en: "Shape brush toolbar";
        readonly ja: "図形ブラシツールバー";
        readonly tok: "poki pi ilo selo";
    };
    readonly "sb.subSlot": {
        readonly zh: "形状（直线 / 矩形 / 圆·弧 / 格线）";
        readonly en: "Shape (line / rect / circle·arc / grid)";
        readonly ja: "図形（直線 / 矩形 / 円·弧 / グリッド）";
        readonly tok: "selo";
    };
    readonly "sb.line": {
        readonly zh: "直线";
        readonly en: "Line";
        readonly ja: "直線";
        readonly tok: "linja";
    };
    readonly "sb.rect": {
        readonly zh: "矩形（相对屏幕拉框，斜的转视口画）";
        readonly en: "Rectangle (screen-aligned; rotate view for tilted)";
        readonly ja: "矩形（画面基準、斜めはビュー回転で）";
        readonly tok: "leko";
    };
    readonly "sb.circle": {
        readonly zh: "圆 / 弧（徒手画一圈自动拟合，不满一圈出弧）";
        readonly en: "Circle / arc (freehand, auto-fit; partial sweep = arc)";
        readonly ja: "円 / 弧（手描きフィット、一周未満は弧）";
        readonly tok: "sike";
    };
    readonly "sb.grid": {
        readonly zh: "格线（头身比 / 构图格；默认 2×6）";
        readonly en: "Grid (proportions; default 2×6)";
        readonly ja: "グリッド（頭身 / 構図、既定 2×6）";
        readonly tok: "linja mute (2×6)";
    };
    readonly "sb.constrain": {
        readonly zh: "约束（直线 15° 吸附 / 正方 / 正圆；透视下吸向消失点·平面正形。按住 Shift 临时反转）";
        readonly en: "Constrain (15° snap / square / circle; toward VP · true shape on plane in perspective. Hold Shift to invert)";
        readonly ja: "拘束（15° スナップ / 正方 / 正円；パース時は消失点へ。Shift で一時反転）";
        readonly tok: "wawa selo (Shift)";
    };
    readonly "sb.varLineFree": {
        readonly zh: "自由线条";
        readonly en: "Free line";
        readonly ja: "自由な直線";
        readonly tok: "linja nasa";
    };
    readonly "sb.varLineSnap": {
        readonly zh: "吸附线条（15°/透视）";
        readonly en: "Snapped line (15° / perspective)";
        readonly ja: "スナップ直線";
        readonly tok: "linja pi nasin pona";
    };
    readonly "sb.varRect": {
        readonly zh: "长方形";
        readonly en: "Rectangle";
        readonly ja: "長方形";
        readonly tok: "leko suli";
    };
    readonly "sb.varSquare": {
        readonly zh: "正方形";
        readonly en: "Square";
        readonly ja: "正方形";
        readonly tok: "leko sama";
    };
    readonly "sb.varEllipse": {
        readonly zh: "椭圆";
        readonly en: "Ellipse";
        readonly ja: "楕円";
        readonly tok: "sike suli";
    };
    readonly "sb.varCircle": {
        readonly zh: "正圆";
        readonly en: "Circle";
        readonly ja: "正円";
        readonly tok: "sike sama";
    };
    readonly "sb.border": {
        readonly zh: "外框（默认关）";
        readonly en: "Outer border (default off)";
        readonly ja: "外枠（既定オフ）";
        readonly tok: "selo sinpin";
    };
    readonly "sb.rows": {
        readonly zh: "行";
        readonly en: "Rows";
        readonly ja: "行";
        readonly tok: "linja";
    };
    readonly "sb.cols": {
        readonly zh: "列";
        readonly en: "Cols";
        readonly ja: "列";
        readonly tok: "palisa";
    };
    readonly "sc.shapeBrush": {
        readonly zh: "形状笔";
        readonly en: "Shape brush";
        readonly ja: "シェイプブラシ";
        readonly tok: "ilo pi sitelen selo";
    };
    readonly "sb.perspModeSlot": {
        readonly zh: "透视模式（视口对齐 / 一点 / 二点 / 三点）";
        readonly en: "Perspective mode";
        readonly ja: "パースモード";
        readonly tok: "nasin lukin weka";
    };
    readonly "sb.showGizmo": {
        readonly zh: "作画时显示消失点与地平线";
        readonly en: "Show VPs & horizon while drawing";
        readonly ja: "描画中もVP/地平線を表示";
        readonly tok: "lukin e sike weka lon tenpo sitelen";
    };
    readonly "sb.modeViewport": {
        readonly zh: "视口对齐（关透视）";
        readonly en: "Viewport-aligned (perspective off)";
        readonly ja: "ビュー整列（パースオフ）";
        readonly tok: "nasin lukin ala";
    };
    readonly "sb.mode1p": {
        readonly zh: "一点透视";
        readonly en: "1-point perspective";
        readonly ja: "一点透視";
        readonly tok: "sike weka wan";
    };
    readonly "sb.mode2p": {
        readonly zh: "二点透视";
        readonly en: "2-point perspective";
        readonly ja: "二点透視";
        readonly tok: "sike weka tu";
    };
    readonly "sb.mode3p": {
        readonly zh: "三点透视";
        readonly en: "3-point perspective";
        readonly ja: "三点透視";
        readonly tok: "sike weka tu wan";
    };
    readonly "sb.modeIso": {
        readonly zh: "等轴测（2:1 像素惯例）";
        readonly en: "Isometric (2:1 pixel convention)";
        readonly ja: "アイソメトリック（2:1）";
        readonly tok: "nasin sitelen leko";
    };
    readonly "sb.modeViewportShort": {
        readonly zh: "视口";
        readonly en: "View";
        readonly ja: "ビュー";
        readonly tok: "lukin";
    };
    readonly "sb.mode1pShort": {
        readonly zh: "一点";
        readonly en: "1-pt";
        readonly ja: "一点";
        readonly tok: "wan";
    };
    readonly "sb.mode2pShort": {
        readonly zh: "二点";
        readonly en: "2-pt";
        readonly ja: "二点";
        readonly tok: "tu";
    };
    readonly "sb.mode3pShort": {
        readonly zh: "三点";
        readonly en: "3-pt";
        readonly ja: "三点";
        readonly tok: "tu wan";
    };
    readonly "sb.modeIsoShort": {
        readonly zh: "等轴";
        readonly en: "Iso";
        readonly ja: "等軸";
        readonly tok: "leko";
    };
    readonly "sb.planeGround": {
        readonly zh: "地板";
        readonly en: "Ground";
        readonly ja: "床";
        readonly tok: "ma anpa";
    };
    readonly "sb.planeWall": {
        readonly zh: "墙";
        readonly en: "Wall";
        readonly ja: "壁";
        readonly tok: "sinpin";
    };
    readonly "sb.planeWallL": {
        readonly zh: "左墙";
        readonly en: "Left wall";
        readonly ja: "左壁";
        readonly tok: "sinpin pi poka soto";
    };
    readonly "sb.planeWallR": {
        readonly zh: "右墙";
        readonly en: "Right wall";
        readonly ja: "右壁";
        readonly tok: "sinpin pi poka pona";
    };
    readonly "sb.vpEdit": {
        readonly zh: "编辑消失点…";
        readonly en: "Edit vanishing points…";
        readonly ja: "消失点を編集…";
        readonly tok: "ante e sike weka…";
    };
    readonly "pe.hint": {
        readonly zh: "消失点：拖点定位（可拖到画布外）";
        readonly en: "Vanishing points: drag to place (off-canvas OK)";
        readonly ja: "消失点：ドラッグで配置";
        readonly tok: "sike weka: tawa e ona";
    };
    readonly "pe.reset": {
        readonly zh: "重置默认";
        readonly en: "Reset defaults";
        readonly ja: "既定に戻す";
        readonly tok: "open sin";
    };
    readonly "pe.ref": {
        readonly zh: "参考点";
        readonly en: "Reference point";
        readonly ja: "参照点";
        readonly tok: "sike lukin";
    };
    readonly "pe.lock": {
        readonly zh: "锁地平线";
        readonly en: "Lock horizon";
        readonly ja: "地平線ロック";
        readonly tok: "awen e linja ma";
    };
    readonly "pe.done": {
        readonly zh: "完成（回到形状笔）";
        readonly en: "Done (back to shape brush)";
        readonly ja: "完了（図形ブラシへ戻る）";
        readonly tok: "pini";
    };
    readonly "la.resizeShort": {
        readonly zh: "扩张 / 收缩…";
        readonly en: "Expand / shrink…";
        readonly ja: "拡張 / 縮小…";
        readonly tok: "suli / lili…";
    };
    readonly "la.more": {
        readonly zh: "更多选区操作";
        readonly en: "More selection actions";
        readonly ja: "その他の選択操作";
        readonly tok: "ijo ante pi ma wile";
    };
    readonly "la.expandShort": {
        readonly zh: "扩张";
        readonly en: "Expand";
        readonly ja: "拡張";
        readonly tok: "suli";
    };
    readonly "la.selectAllShort": {
        readonly zh: "全选";
        readonly en: "Select all";
        readonly ja: "すべて選択";
        readonly tok: "wile ale";
    };
    readonly "la.invertShort": {
        readonly zh: "反选";
        readonly en: "Invert selection";
        readonly ja: "選択を反転";
        readonly tok: "wile ante";
    };
    readonly "la.clearPixels": {
        readonly zh: "清除选区内像素";
        readonly en: "Clear pixels in selection";
        readonly ja: "選択範囲のピクセルを消去";
        readonly tok: "o weka e kule lon ma wile";
    };
    readonly "fm.noTransform": {
        readonly zh: "填色模式没有变换——先回套索";
        readonly en: "No transform in fill mode — switch to lasso first";
        readonly ja: "塗りつぶしモードでは変形できません";
        readonly tok: "ilo pi kule ma la sina ken ala ante e ma";
    };
    readonly "la.antsToggle": {
        readonly zh: "蚂蚁线";
        readonly en: "Marching ants";
        readonly ja: "選択範囲の点線";
        readonly tok: "linja pi ma wile";
    };
    readonly "la.fromLayerShort": {
        readonly zh: "从图层建选区";
        readonly en: "Selection from layer";
        readonly ja: "レイヤーから選択範囲";
        readonly tok: "o pali e ma wile tan lipu ni";
    };
    readonly "la.fromLayerEmpty": {
        readonly zh: "当前图层是空的，没有可选像素";
        readonly en: "Active layer is empty — nothing to select";
        readonly ja: "現在のレイヤーは空です。選択できるピクセルがありません";
        readonly tok: "lipu ni li jo e ala. ma wile li ken ala";
    };
    readonly "la.polygon": {
        readonly zh: "多边形套索（逐点落顶点，点回起点闭合）";
        readonly en: "Polygon lasso (tap to add vertices, tap start to close)";
        readonly ja: "多角形選択（頂点をタップで追加、始点で閉じる）";
        readonly tok: "ma wile pi linja mute";
    };
    readonly "sc.polygonCancel": {
        readonly zh: "取消多边形";
        readonly en: "Cancel polygon";
        readonly ja: "多角形をキャンセル";
        readonly tok: "o pini ala e linja mute";
    };
    readonly "sc.polygonClose": {
        readonly zh: "闭合多边形";
        readonly en: "Close polygon";
        readonly ja: "多角形を閉じる";
        readonly tok: "o pini e linja mute";
    };
    readonly "la.duplicate": {
        readonly zh: "复制选区到新层";
        readonly en: "Duplicate selection to new layer";
        readonly ja: "選択範囲を新規レイヤーに複製";
        readonly tok: "o pali e sama pi ma wile lon lipu sin";
    };
    readonly "la.copyClip": {
        readonly zh: "复制到剪贴板";
        readonly en: "Copy to clipboard";
        readonly ja: "クリップボードにコピー";
        readonly tok: "pana tawa poki kipisi";
    };
    readonly "la.cutClip": {
        readonly zh: "剪切到剪贴板";
        readonly en: "Cut to clipboard";
        readonly ja: "クリップボードに切り取り";
        readonly tok: "kipisi tawa poki kipisi";
    };
    readonly "la.copyMerged": {
        readonly zh: "合并复制（合成图）";
        readonly en: "Copy merged (composite)";
        readonly ja: "結合コピー（合成画像）";
        readonly tok: "pana e sitelen wan tawa poki kipisi";
    };
    readonly "la.pasteClip": {
        readonly zh: "粘贴为新层";
        readonly en: "Paste as new layer";
        readonly ja: "新規レイヤーとして貼り付け";
        readonly tok: "kama jo tawa lipu sin";
    };
    readonly "la.moveToLayer": {
        readonly zh: "选区移动到新层";
        readonly en: "Move selection to new layer";
        readonly ja: "選択範囲を新規レイヤーへ移動";
        readonly tok: "o tawa e ma wile tawa lipu sin";
    };
    readonly "la.editSel": {
        readonly zh: "编辑选区";
        readonly en: "Edit selection";
        readonly ja: "選択範囲を編集";
        readonly tok: "ante pi ma wile";
    };
    readonly "la.expand": {
        readonly zh: "扩张…";
        readonly en: "Expand…";
        readonly ja: "拡張…";
        readonly tok: "suli…";
    };
    readonly "la.shrink": {
        readonly zh: "收缩…";
        readonly en: "Shrink…";
        readonly ja: "縮小…";
        readonly tok: "lili…";
    };
    readonly "la.expandShrink": {
        readonly zh: "扩张 / 收缩选区";
        readonly en: "Expand / shrink selection";
        readonly ja: "選択範囲の拡張 / 縮小";
        readonly tok: "ante suli pi ma wile";
    };
    readonly "la.pixelCount": {
        readonly zh: "像素数";
        readonly en: "Pixels";
        readonly ja: "ピクセル数";
        readonly tok: "nanpa leko";
    };
    readonly "pick.toolbar": {
        readonly zh: "吸色取样";
        readonly en: "Eyedropper sampling";
        readonly ja: "スポイトのサンプリング";
        readonly tok: "kama kule";
    };
    readonly "la.autoExpand": {
        readonly zh: "自动扩张";
        readonly en: "Auto expand";
        readonly ja: "自動拡張";
        readonly tok: "ilo li suli e ona";
    };
    readonly "la.flipH": {
        readonly zh: "水平翻转";
        readonly en: "Flip horizontal";
        readonly ja: "左右反転";
        readonly tok: "o jasima e poka";
    };
    readonly "mi.dropChoiceTitle": {
        readonly zh: "拖入的图片怎么用？";
        readonly en: "How to use the dropped image?";
        readonly ja: "ドロップした画像をどう使いますか？";
        readonly tok: "mi pali e seme kepeken sitelen ni?";
    };
    readonly "save.saving": {
        readonly zh: "「{name}」保存中…";
        readonly en: "Saving “{name}”…";
        readonly ja: "「{name}」を保存中…";
        readonly tok: "mi awen e “{name}”…";
    };
    readonly "mi.dropAsLayer": {
        readonly zh: "插入为新图层";
        readonly en: "Insert as new layer";
        readonly ja: "新しいレイヤーとして挿入";
        readonly tok: "o pana lon lipu sin";
    };
    readonly "mi.dropAsReference": {
        readonly zh: "设为参考图";
        readonly en: "Set as reference";
        readonly ja: "参考画像に設定";
        readonly tok: "o kama sitelen lukin";
    };
    readonly "la.rotate90": {
        readonly zh: "旋转 90°";
        readonly en: "Rotate 90°";
        readonly ja: "90° 回転";
        readonly tok: "o sike (90°)";
    };
    readonly "la.resetTransform": {
        readonly zh: "复位（原始大小·画布居中）";
        readonly en: "Reset (original size, center on canvas)";
        readonly ja: "リセット（元のサイズ・中央配置）";
        readonly tok: "o kama sin: suli open la, o lon insa";
    };
    readonly "pick.sampleLabel": {
        readonly zh: "取样";
        readonly en: "Sample";
        readonly ja: "サンプル";
        readonly tok: "kama jo";
    };
    readonly "pick.sampleTip": {
        readonly zh: "吸色取样：合并最终颜色 / 当前图层原色";
        readonly en: "Eyedropper: merged final color / active layer color";
        readonly ja: "スポイト：合成後の色 / アクティブ層の色";
        readonly tok: "kama kule: kule pini pi lipu ale / kule pi lipu ni";
    };
    readonly "pick.composite": {
        readonly zh: "合并颜色";
        readonly en: "Merged";
        readonly ja: "合成";
        readonly tok: "kule pi lipu ale";
    };
    readonly "pick.active": {
        readonly zh: "当前图层";
        readonly en: "Active layer";
        readonly ja: "アクティブ層";
        readonly tok: "lipu ni";
    };
    readonly "pick.compositeShort": {
        readonly zh: "合并";
        readonly en: "Merged";
        readonly ja: "合成";
    };
    readonly "pick.activeShort": {
        readonly zh: "当前层";
        readonly en: "Layer";
        readonly ja: "現在層";
    };
    readonly "palette.title": {
        readonly zh: "调色板";
        readonly en: "Palette";
        readonly ja: "パレット";
        readonly tok: "poki kule";
    };
    readonly "rack.sheet": {
        readonly zh: "笔架";
        readonly en: "Brush rack";
        readonly ja: "ブラシ棚";
        readonly tok: "poki pi ilo sitelen";
    };
    readonly "rack.importJson": {
        readonly zh: "导入笔架 JSON";
        readonly en: "Import rack JSON";
        readonly ja: "ブラシ棚JSONを読み込む";
        readonly tok: "o kama jo e poki tan lipu JSON";
    };
    readonly "rack.exportFolder": {
        readonly zh: "导出当前文件夹为 JSON";
        readonly en: "Export current folder as JSON";
        readonly ja: "現在のフォルダをJSONで書き出す";
        readonly tok: "o pana e poki ni tawa lipu JSON";
    };
    readonly "rack.refresh": {
        readonly zh: "刷新笔架（从图库重新拉取）";
        readonly en: "Refresh rack (re-pull from gallery)";
        readonly ja: "ブラシ棚を更新（ギャラリーから再取得）";
        readonly tok: "o kama sin e poki pi ilo sitelen";
    };
    readonly "rack.newBrush": {
        readonly zh: "新建笔刷";
        readonly en: "New brush";
        readonly ja: "新規ブラシ";
        readonly tok: "ilo sitelen sin";
    };
    readonly "bsv.title": {
        readonly zh: "笔刷设置";
        readonly en: "Brush settings";
        readonly ja: "ブラシ設定";
        readonly tok: "nasin pi ilo sitelen";
    };
    readonly "sg.checking": {
        readonly zh: "正在检查云端…";
        readonly en: "Checking cloud…";
        readonly ja: "クラウドを確認中…";
        readonly tok: "mi lukin e poki sewi…";
    };
    readonly "dim.width": {
        readonly zh: "宽 (px)";
        readonly en: "Width (px)";
        readonly ja: "幅 (px)";
        readonly tok: "suli poka (px)";
    };
    readonly "dim.height": {
        readonly zh: "高 (px)";
        readonly en: "Height (px)";
        readonly ja: "高さ (px)";
        readonly tok: "suli sewi (px)";
    };
    readonly "dim.interp": {
        readonly zh: "插值";
        readonly en: "Interpolation";
        readonly ja: "補間";
        readonly tok: "nasin ante";
    };
    readonly "interp.bicubic": {
        readonly zh: "双三次（默认 / 高质量）";
        readonly en: "Bicubic (default / high quality)";
        readonly ja: "バイキュービック（既定 / 高品質）";
        readonly tok: "pona mute (nasin open)";
    };
    readonly "interp.bilinear": {
        readonly zh: "双线性（软）";
        readonly en: "Bilinear (soft)";
        readonly ja: "バイリニア（柔らか）";
        readonly tok: "ko";
    };
    readonly "interp.nearest": {
        readonly zh: "最近邻（像素艺术 / 硬边）";
        readonly en: "Nearest (pixel art / hard edge)";
        readonly ja: "ニアレスト（ドット絵 / 硬いエッジ）";
        readonly tok: "kiwen (sitelen leko)";
    };
    readonly "ri.title": {
        readonly zh: "大图片导入";
        readonly en: "Import large image";
        readonly ja: "大きな画像の読み込み";
        readonly tok: "sitelen suli li kama";
    };
    readonly "ri.fit": {
        readonly zh: "适配护栏尺寸（默认）";
        readonly en: "Fit within guard size (default)";
        readonly ja: "ガードサイズに収める（既定）";
        readonly tok: "o lili tawa selo awen (nasin open)";
    };
    readonly "ri.keep": {
        readonly zh: "保持原尺寸（layer 超出画布，可后调）";
        readonly en: "Keep original size (layer exceeds canvas; adjust later)";
        readonly ja: "元のサイズを維持（レイヤーがはみ出す、後で調整可）";
        readonly tok: "o awen e suli. lipu li suli tan supa. sina ken ante e ona lon tenpo kama.";
    };
    readonly "rs2.title": {
        readonly zh: "画布重采样";
        readonly en: "Resize canvas";
        readonly ja: "キャンバスをリサイズ";
        readonly tok: "ante suli pi supa sitelen";
    };
    readonly "rs2.lock": {
        readonly zh: "锁比例";
        readonly en: "Lock ratio";
        readonly ja: "比率をロック";
        readonly tok: "awen selo";
    };
    readonly "off.title": {
        readonly zh: "偏移接缝（环绕）";
        readonly en: "Offset seam (wrap)";
        readonly ja: "シームをずらす（ラップ）";
        readonly tok: "tawa sike";
    };
    readonly "off.x": {
        readonly zh: "水平 (px)";
        readonly en: "Horizontal (px)";
        readonly ja: "水平 (px)";
        readonly tok: "nasin poka (px)";
    };
    readonly "off.y": {
        readonly zh: "垂直 (px)";
        readonly en: "Vertical (px)";
        readonly ja: "垂直 (px)";
        readonly tok: "nasin sewi (px)";
    };
    readonly "off.half": {
        readonly zh: "居中接缝（半幅 ½）";
        readonly en: "Center seam (half ½)";
        readonly ja: "シームを中央に（半分 ½）";
        readonly tok: "tawa pi kipisi tu (½)";
    };
    readonly "crop.hint": {
        readonly zh: "裁切：拖角 / 边 / 框内移动";
        readonly en: "Crop: drag corner / edge / inside to move";
        readonly ja: "切り抜き：角 / 辺 / 内側をドラッグで移動";
        readonly tok: "kipisi: sina luka e selo la suli li ante · sina luka e insa la ona li tawa";
    };
    readonly "crop.mode": {
        readonly zh: "裁切模式";
        readonly en: "Crop mode";
        readonly ja: "切り抜きモード";
        readonly tok: "nasin kipisi";
    };
    readonly "crop.modeFree": {
        readonly zh: "自由";
        readonly en: "Free";
        readonly ja: "自由";
        readonly tok: "nasin ale";
    };
    readonly "crop.modeTemplate": {
        readonly zh: "定尺寸";
        readonly en: "Fixed size";
        readonly ja: "サイズ指定";
        readonly tok: "suli pini";
    };
    readonly "crop.fitCover": {
        readonly zh: "填充";
        readonly en: "Fill";
        readonly ja: "フィル";
        readonly tok: "insa ale";
    };
    readonly "crop.fitContain": {
        readonly zh: "适应";
        readonly en: "Fit";
        readonly ja: "フィット";
        readonly tok: "jo ale";
    };
    readonly "crop.customTpl": {
        readonly zh: "自定义…";
        readonly en: "Custom…";
        readonly ja: "カスタム…";
        readonly tok: "sina wile…";
    };
    readonly "crop.resample": {
        readonly zh: "调整分辨率（关=模板只作比例参考）";
        readonly en: "Resample to target size (off = ratio reference only)";
        readonly ja: "解像度を変更（オフ＝比率の参考のみ）";
        readonly tok: "ante e suli sitelen (open ala la sitelen li awen)";
    };
    readonly "crop.apply": {
        readonly zh: "裁切";
        readonly en: "Crop";
        readonly ja: "切り抜き";
        readonly tok: "kipisi";
    };
    readonly "crop.templated": {
        readonly zh: "已裁剪并缩放到 {w}×{h}";
        readonly en: "Cropped & scaled to {w}×{h}";
        readonly ja: "{w}×{h} に切り抜き＆拡縮した";
        readonly tok: "kipisi pini: suli li {w}×{h}";
    };
    readonly "fb.title": {
        readonly zh: "滤镜笔刷";
        readonly en: "Filter brush";
        readonly ja: "フィルターブラシ";
        readonly tok: "ilo sitelen pi ante kule";
    };
    readonly "flt.smudge.title": {
        readonly zh: "手指 / 涂抹";
        readonly en: "Smudge";
        readonly ja: "指先 / 色混ぜ";
    };
    readonly "flt.smudge.smear": {
        readonly zh: "手指（拖）";
        readonly en: "Finger (smear)";
        readonly ja: "指先（引きずり）";
    };
    readonly "flt.smudge.dull": {
        readonly zh: "混色（揉）";
        readonly en: "Blend (dull)";
        readonly ja: "色混ぜ（なじませ）";
    };
    readonly "flt.smudge.paint": {
        readonly zh: "带颜料的手指";
        readonly en: "Wet finger (paint)";
        readonly ja: "絵の具つき指先";
    };
    readonly "flt.smudge.dullKnob": {
        readonly zh: "揉匀";
        readonly en: "Dull";
        readonly ja: "なじませ";
    };
    readonly "flt.smudge.dilution": {
        readonly zh: "稀释";
        readonly en: "Dilution";
        readonly ja: "希釈";
    };
    readonly "flt.smudge.memory": {
        readonly zh: "记忆";
        readonly en: "Memory";
        readonly ja: "記憶";
    };
    readonly "fb.variant": {
        readonly zh: "算法";
        readonly en: "Mode";
        readonly ja: "モード";
    };
    readonly "fb.sample": {
        readonly zh: "采样";
        readonly en: "Sampling";
        readonly ja: "サンプリング";
    };
    readonly "fb.mix": {
        readonly zh: "混色";
        readonly en: "Mixing";
        readonly ja: "混色";
    };
    readonly "fb.bleed": {
        readonly zh: "边界";
        readonly en: "Boundary";
        readonly ja: "境界";
    };
    readonly "flt.smudge.mix.srgb": {
        readonly zh: "直接混合";
        readonly en: "Plain mix";
        readonly ja: "そのまま混色";
    };
    readonly "flt.smudge.mix.oklab": {
        readonly zh: "保饱和度";
        readonly en: "Vivid mix";
        readonly ja: "鮮やか混色";
    };
    readonly "flt.smudge.mix.spectral": {
        readonly zh: "颜料谱";
        readonly en: "Pigment mix";
        readonly ja: "顔料混色";
    };
    readonly "flt.smudge.mix.srgbShort": {
        readonly zh: "直接";
        readonly en: "Plain";
        readonly ja: "そのまま";
    };
    readonly "flt.smudge.mix.oklabShort": {
        readonly zh: "饱和";
        readonly en: "Vivid";
        readonly ja: "鮮やか";
    };
    readonly "flt.smudge.mix.spectralShort": {
        readonly zh: "颜料";
        readonly en: "Pigment";
        readonly ja: "顔料";
    };
    readonly "color.title": {
        readonly zh: "颜色";
        readonly en: "Color";
        readonly ja: "カラー";
        readonly tok: "kule";
    };
    readonly "upd.available": {
        readonly zh: "有新版本";
        readonly en: "New version available";
        readonly ja: "新しいバージョンあり";
        readonly tok: "mi ken kama sin";
    };
    readonly "upd.reload": {
        readonly zh: "刷新";
        readonly en: "Reload";
        readonly ja: "再読み込み";
        readonly tok: "o open sin";
    };
    readonly "upd.dismiss": {
        readonly zh: "忽略";
        readonly en: "Dismiss";
        readonly ja: "閉じる";
        readonly tok: "weka";
    };
    readonly "pressure.toast.win": {
        readonly zh: "没有压感？请在数位板驱动里开启 Windows Ink";
        readonly en: "No pressure? Please enable Windows Ink in your tablet driver";
        readonly ja: "筆圧が効かない？タブレットドライバーで Windows Ink を有効にしてください";
    };
    readonly "pressure.toast.generic": {
        readonly zh: "没检测到笔压";
        readonly en: "No pen pressure detected";
        readonly ja: "筆圧が検出されません";
    };
    readonly "pressure.toast.more": {
        readonly zh: "详情";
        readonly en: "Details";
        readonly ja: "詳細";
        readonly tok: "sona";
    };
    readonly "readme.title": {
        readonly zh: "帮助";
        readonly en: "Help";
        readonly ja: "ヘルプ";
        readonly tok: "sona";
    };
    readonly "ss.saveCancelled": {
        readonly zh: "已取消保存";
        readonly en: "Save cancelled";
        readonly ja: "保存をキャンセルしました";
        readonly tok: "awen li weka";
    };
    readonly "lf.opened": {
        readonly zh: "已打开本地文件（不入库、不自动保存，Ctrl+S 写回）· {name}";
        readonly en: "Opened local file (not in gallery; no autosave — Ctrl+S writes back) · {name}";
        readonly ja: "ローカルファイルを開きました（ギャラリー外・自動保存なし、Ctrl+Sで書き戻し）· {name}";
        readonly tok: "lipu lon ilo ni li open. awen wawa li lon ala. o luka e Ctrl+S · {name}";
    };
    readonly "lf.saved": {
        readonly zh: "已保存到 {name}";
        readonly en: "Saved to {name}";
        readonly ja: "{name} に保存しました";
        readonly tok: "sitelen li awen lon {name}";
    };
    readonly "lf.saveFailed": {
        readonly zh: "写回本地文件失败：{error}";
        readonly en: "Failed to write back to local file: {error}";
        readonly ja: "ローカルファイルへの書き戻しに失敗：{error}";
        readonly tok: "awen tawa lipu ilo li pakala: {error}";
    };
    readonly "lf.staleTitle": {
        readonly zh: "文件已被外部修改";
        readonly en: "File changed outside WeebPaint";
        readonly ja: "ファイルが外部で変更されています";
        readonly tok: "lipu li ante tan ilo ante";
    };
    readonly "lf.staleMsg": {
        readonly zh: "{name} 在打开后被其他程序改过。继续保存会覆盖那些修改。";
        readonly en: "{name} was modified by another program after it was opened. Saving will overwrite those changes.";
        readonly ja: "{name} は開いた後に他のプログラムで変更されました。保存するとその変更を上書きします。";
        readonly tok: "ilo ante li ante e {name}. awen la ante ona li weka.";
    };
    readonly "lf.leaveTitle": {
        readonly zh: "本地文件有未保存修改";
        readonly en: "Local file has unsaved changes";
        readonly ja: "ローカルファイルに未保存の変更";
        readonly tok: "lipu ilo li jo e ante awen ala";
    };
    readonly "lf.leaveTransientTitle": {
        readonly zh: "这幅画还没保存成文件";
        readonly en: "This artwork hasn't been saved to a file yet";
        readonly ja: "この作品はまだファイルに保存されていません";
        readonly tok: "sitelen ni li awen ala lon lipu";
    };
    readonly "lf.leaveSave": {
        readonly zh: "保存并继续";
        readonly en: "Save and continue";
        readonly ja: "保存して続行";
        readonly tok: "o awen. o tawa.";
    };
    readonly "lf.leaveDiscard": {
        readonly zh: "丢弃修改";
        readonly en: "Discard changes";
        readonly ja: "変更を破棄";
        readonly tok: "o weka e ante";
    };
    readonly "lf.renameNotSupported": {
        readonly zh: "本地文件模式不支持重命名（可用「另存为」存入图库）";
        readonly en: "Rename is not supported in local-file mode (use Save As to add it to the gallery)";
        readonly ja: "ローカルファイルモードでは名前変更できません（「別名で保存」でギャラリーへ）";
        readonly tok: "nimi sin li ken ala lon nasin lipu ilo. o kepeken「awen sama nimi ante」";
    };
    readonly "ss.saved": {
        readonly zh: "已保存：{name}";
        readonly en: "Saved: {name}";
        readonly ja: "保存しました：{name}";
        readonly tok: "awen li pini: {name}";
    };
    readonly "ss.saveFailed": {
        readonly zh: "保存失败：{error}";
        readonly en: "Save failed: {error}";
        readonly ja: "保存に失敗しました：{error}";
        readonly tok: "awen li pakala: {error}";
    };
    readonly "ss.savePwMismatch": {
        readonly zh: "没有保存：现在的密码打不开这幅画原来那份。再按一次保存，输入这幅画的密码；改动还在";
        readonly en: "Not saved: the current password doesn't open the stored copy of this drawing. Save again and enter this drawing's password; your changes are still here";
        readonly ja: "保存していません：今のパスワードでは保存済みのこの絵を開けません。もう一度保存して、この絵のパスワードを入力してください。変更は残っています";
    };
    readonly "ss.noDocCannotSave": {
        readonly zh: "没打开作品，无法保存";
        readonly en: "No artwork open; cannot save";
        readonly ja: "作品が開かれていないため保存できません";
        readonly tok: "sitelen li open ala la awen li ken ala";
    };
    readonly "ss.blankNothingToSave": {
        readonly zh: "空白画布，还没有需要保存的内容";
        readonly en: "Blank canvas; nothing to save yet";
        readonly ja: "空白のキャンバスのため、まだ保存する内容がありません";
        readonly tok: "supa sitelen li ala. ijo awen li lon ala.";
    };
    readonly "ss.settleDownloaded": {
        readonly zh: "已开始下载 {name}（此浏览器不支持文件写回；下载文件由你保管，画布上的画仍未关联文件）";
        readonly en: "Download of {name} started (this browser can't write back to files; the download is in your hands — the canvas is still not linked to a file)";
        readonly ja: "{name} のダウンロードを開始しました（このブラウザはファイルへの書き戻しに未対応です。ダウンロードはお手元で管理してください。キャンバスはまだファイルに関連付けられていません）";
        readonly tok: "ilo li pana e {name} tawa sina. ilo ni li ken ala awen tawa lipu. o awen e ona.";
    };
    readonly "cb.crashFound": {
        readonly zh: "上次异常退出，有未保存的画：{name}";
        readonly en: "Unsaved artwork from an abnormal exit: {name}";
        readonly ja: "前回異常終了した際の未保存の作品があります：{name}";
        readonly tok: "ilo li moli la sitelen {name} li awen ala. ";
    };
    readonly "el.lockedText": {
        readonly zh: "这幅画锁着，现在只能看。要改先解锁：";
        readonly en: "This artwork is locked — view only. Unlock to edit:";
        readonly ja: "この作品はロック中です（閲覧のみ）。編集するにはロックを解除：";
        readonly tok: "sitelen ni li awen. sina ken lukin taso. o open e ona tawa ante:";
    };
    readonly "el.continue": {
        readonly zh: "接着改";
        readonly en: "Keep editing";
        readonly ja: "編集を続ける";
        readonly tok: "o ante";
    };
    readonly "el.versionThenEdit": {
        readonly zh: "存一版再改";
        readonly en: "Save a version first";
        readonly ja: "先に版を保存";
        readonly tok: "o awen e sin, o ante";
    };
    readonly "el.refused": {
        readonly zh: "这幅画锁着，没有改动（先解锁）";
        readonly en: "This artwork is locked — nothing was changed (unlock first)";
        readonly ja: "ロック中のため変更していません（先にロック解除）";
        readonly tok: "sitelen li awen. ala li ante. o open e ona";
    };
    readonly "menu.lockEdit": {
        readonly zh: "锁上（先不改了）";
        readonly en: "Lock (done editing for now)";
        readonly ja: "ロックする（編集を終える）";
        readonly tok: "o awen e sitelen (mi ante ala lon tenpo ni)";
    };
    readonly "el.lockedNow": {
        readonly zh: "已锁上：{name}";
        readonly en: "Locked: {name}";
        readonly ja: "ロックしました：{name}";
        readonly tok: "sitelen li awen: {name}";
    };
    readonly "el.lockNotSaved": {
        readonly zh: "改动没存成，所以先没锁（锁上之后就存不了了）。存好再锁。";
        readonly en: "Your changes could not be saved, so the artwork was NOT locked (it cannot be saved while locked). Save first, then lock.";
        readonly ja: "変更を保存できなかったため、ロックしていません（ロック中は保存できません）。保存してからロックしてください。";
        readonly tok: "ante sina li awen ala. mi awen ala e sitelen. o awen e ante, o awen e sitelen";
    };
    readonly "el.localSaveBlocked": {
        readonly zh: "这个文件锁着，没有写回去。先点「接着改」解锁；导出和另存为照常能用。";
        readonly en: "This file is locked — nothing was written back. Tap “Keep editing” to unlock; Export and Save As still work.";
        readonly ja: "このファイルはロック中のため書き戻していません。「編集を続ける」で解除できます。書き出し・別名保存は使えます。";
        readonly tok: "lipu ni li awen. mi sitelen ala lon ona. o open e ona. sina ken pana e sin";
    };
    readonly "el.saveBlocked": {
        readonly zh: "这幅画锁着，刚才的改动没有保存。解锁之后再存——改动还在。";
        readonly en: "This artwork is locked: your recent changes were NOT saved. Unlock it, then save — the changes are still here.";
        readonly ja: "ロック中のため、変更は保存されていません。ロックを解除してから保存してください（変更は残っています）。";
        readonly tok: "sitelen li awen: ante sina li awen ala lon lipu. o open e ona, o awen. ante li lon";
    };
    readonly "cb.recover": {
        readonly zh: "恢复";
        readonly en: "Recover";
        readonly ja: "復元";
        readonly tok: "kama sin";
    };
    readonly "cb.discard": {
        readonly zh: "丢弃";
        readonly en: "Discard";
        readonly ja: "破棄";
        readonly tok: "weka";
    };
    readonly "cb.discarded": {
        readonly zh: "已丢弃崩溃快照";
        readonly en: "Crash snapshot discarded";
        readonly ja: "クラッシュスナップショットを破棄しました";
        readonly tok: "mi weka e ona";
    };
    readonly "cb.alreadyAdopted": {
        readonly zh: "这份快照已在另一个窗口被恢复";
        readonly en: "This snapshot was already recovered in another window";
        readonly ja: "このスナップショットは別のウィンドウで既に復元されています";
        readonly tok: "lupa ante li kama sin e ona";
    };
    readonly "cb.recoveredSuffix": {
        readonly zh: "（恢复）";
        readonly en: " (recovered)";
        readonly ja: "（復元）";
        readonly tok: " (kama sin)";
    };
    readonly "cb.recoveringBusy": {
        readonly zh: "正在恢复 {name}…";
        readonly en: "Recovering {name}…";
        readonly ja: "{name} を復元しています…";
        readonly tok: "mi kama sin e {name}…";
    };
    readonly "cb.recovered": {
        readonly zh: "已恢复为新画：{name}（尚未保存，请检查后保存）";
        readonly en: "Recovered as new artwork: {name} (not yet saved — review, then save)";
        readonly ja: "新しい作品として復元しました：{name}（まだ保存されていません。確認して保存してください）";
        readonly tok: "sitelen sin {name} li kama. ona li awen ala. o lukin o awen.";
    };
    readonly "cb.recoveredTransient": {
        readonly zh: "已恢复：{name}（还没有家——点保存按钮存成文件）";
        readonly en: "Recovered: {name} (no home yet — click save to store it as a file)";
        readonly ja: "復元しました：{name}（まだ保存先がありません。保存ボタンでファイルに保存してください）";
        readonly tok: "sitelen {name} li kama sin. ona li jo ala e tomo. o awen e ona lon lipu.";
    };
    readonly "cb.recoverFailed": {
        readonly zh: "恢复失败：{err}（快照已放回，可重试）";
        readonly en: "Recovery failed: {err} (snapshot put back; you can retry)";
        readonly ja: "復元に失敗しました：{err}（スナップショットは戻したため再試行できます）";
        readonly tok: "kama sin li pakala: {err}. ona li awen. o sin.";
    };
    readonly "ss.savedLocalIdb": {
        readonly zh: "已存本地：{name}（还没到图库——图库接通后会自动补推）";
        readonly en: "Saved locally: {name} (not in the gallery yet; pushes when the gallery is reachable)";
        readonly ja: "ローカルに保存しました：{name}（ギャラリー未反映——接続時に自動送信）";
        readonly tok: "awen lon ilo ni: {name}. poki sitelen li kama la mi pana e ona.";
    };
    readonly "ss.synced": {
        readonly zh: "已同步到云端：{name}";
        readonly en: "Synced to cloud: {name}";
        readonly ja: "クラウドに同期しました：{name}";
        readonly tok: "pana tawa poki sewi li pini: {name}";
    };
    readonly "ss.refreshedFromCloud": {
        readonly zh: "已更新到云端最新版本：{name}";
        readonly en: "Updated to the latest cloud version: {name}";
        readonly ja: "クラウド最新バージョンに更新しました：{name}";
        readonly tok: "sitelen {name} li kama sin tan poki sewi";
    };
    readonly "ss.forkedFromRefresh": {
        readonly zh: "已另存为「{name}」继续画；原作品会保持云端最新";
        readonly en: "Saved as “{name}” to keep painting; the original will follow the cloud version";
        readonly ja: "「{name}」として保存して続行します。元の作品はクラウド版に従います";
        readonly tok: "sitelen sina li awen lon nimi sin \"{name}\". sitelen pi nimi pini li kama sama poki sewi";
    };
    readonly "ss.refreshReloadFailed": {
        readonly zh: "云端新版本已下载，但画布重载失败——请回图库重新打开「{name}」";
        readonly en: "The newer cloud version was downloaded but the canvas failed to reload — reopen “{name}” from the gallery";
        readonly ja: "クラウド新バージョンをダウンロードしましたが、キャンバスの再読み込みに失敗しました。ギャラリーから「{name}」を開き直してください";
        readonly tok: "sitelen sin li lon ilo ni, taso lipu sitelen li ken ala kama sin. o open sin e \"{name}\" tan lipu ale";
    };
    readonly "ss.savedNotPushed": {
        readonly zh: "已存本地，但没能上传到云端：{name}（稍后会重试）";
        readonly en: "Saved locally but the upload to cloud failed: {name} (will retry later)";
        readonly ja: "ローカルに保存しましたが、クラウドへの送信に失敗しました：{name}（後で再試行します）";
        readonly tok: "awen lon ilo ni: {name}. pana tawa poki sewi li pakala. mi pali sin lon tenpo kama.";
    };
    readonly "ss.pushFailed": {
        readonly zh: "推送失败：{error}";
        readonly en: "Push failed: {error}";
        readonly ja: "プッシュに失敗しました：{error}";
        readonly tok: "pana li pakala: {error}";
    };
    readonly "ss.encryptNeedsHome": {
        readonly zh: "先保存这张画（进图库或存成文件）再加密";
        readonly en: "Save this artwork first (into a gallery or as a file), then encrypt";
        readonly ja: "先に作品を保存（ギャラリーまたはファイル）してから暗号化してください";
        readonly tok: "o awen e sitelen lon poki anu lipu la sina ken len e ona";
    };
    readonly "ss.decryptFileHint": {
        readonly zh: "文件家的画要明文副本：用「导出与另存」另存一份 .ora 即可（当前加密文件不动）";
        readonly en: "For a plaintext copy of a file-home artwork, use Export & save a copy (.ora); the encrypted file stays as is";
        readonly ja: "平文コピーは「書き出しと別名保存」で .ora を保存してください（暗号化ファイルはそのまま）";
        readonly tok: "o kepeken nasin pana la sina ken jo e lipu open. lipu len li awen.";
    };
    readonly "lf.encSavedAs": {
        readonly zh: "已加密另存为「{name}」——此后保存都会写回加密容器。原来的明文文件还在磁盘上，请自行处置";
        readonly en: "Encrypted and saved as \"{name}\" — future saves write the encrypted container. The original plaintext file remains on disk; dispose of it yourself";
        readonly ja: "「{name}」として暗号化保存しました——以後の保存は暗号化コンテナに書き込みます。元の平文ファイルはディスクに残っています";
        readonly tok: "awen len lon \"{name}\". lipu open pi tenpo pini li awen lon ilo. o lawa e ona.";
    };
    readonly "lf.encDownloadedCopy": {
        readonly zh: "已下载加密副本「{name}」。注意：当前打开的仍是那个明文文件（此平台不支持原位换文件）";
        readonly en: "Encrypted copy \"{name}\" downloaded. Note: the file you have open is still the plaintext one (this platform can't switch files in place)";
        readonly ja: "暗号化コピー「{name}」をダウンロードしました。現在開いているのは平文ファイルのままです";
        readonly tok: "lipu len \"{name}\" li kama. lipu open li awen open.";
    };
    readonly "ss.renameNeedsHome": {
        readonly zh: "这张画还没安家——保存进图库后就能重命名";
        readonly en: "This artwork has no home yet — save it into a gallery to rename it";
        readonly ja: "この作品はまだ保存先がありません——ギャラリーへ保存すると名前を変更できます";
        readonly tok: "sitelen ni li jo ala e tomo. o awen e ona lon poki sitelen la sina ken ante e nimi.";
    };
    readonly "ss.openOrSaveBeforeEncrypt": {
        readonly zh: "先打开或保存一张画再加密";
        readonly en: "Open or save an artwork before encrypting";
        readonly ja: "暗号化する前に作品を開くか保存してください";
        readonly tok: "o open e sitelen lon tenpo open la sina ken len e ona";
    };
    readonly "ss.alreadyEncrypted": {
        readonly zh: "已是加密作品";
        readonly en: "Already an encrypted artwork";
        readonly ja: "すでに暗号化された作品です";
        readonly tok: "sitelen ni li len";
    };
    readonly "ss.cancelled": {
        readonly zh: "已取消";
        readonly en: "Cancelled";
        readonly ja: "キャンセルしました";
        readonly tok: "pali li weka";
    };
    readonly "ss.encryptingBusy": {
        readonly zh: "正在加密 {name}…";
        readonly en: "Encrypting {name}…";
        readonly ja: "{name} を暗号化しています…";
        readonly tok: "mi len e {name}…";
    };
    readonly "ss.encryptNeedsOnline": {
        readonly zh: "已同步过云端的作品需在线加密";
        readonly en: "Artworks already synced to the cloud must be encrypted online";
        readonly ja: "クラウドに同期済みの作品はオンラインで暗号化する必要があります";
        readonly tok: "sitelen li lon poki sewi kin. ilo li wile ken toki tawa poki sewi.";
    };
    readonly "ss.encryptedDeferred": {
        readonly zh: "已加密（本地完成；云端回线后推）：{name}";
        readonly en: "Encrypted (done locally; will push to cloud when back online): {name}";
        readonly ja: "暗号化しました（ローカルで完了。オンラインに戻ったらクラウドにプッシュ）：{name}";
        readonly tok: "len li pini (ilo ni taso. poki sewi li kama lon tenpo kama): {name}";
    };
    readonly "ss.encrypted": {
        readonly zh: "已加密：{name}（7-Zip 输此密码可恢复；忘记密码内容永久找不回）";
        readonly en: "Encrypted: {name} (recoverable with this password in 7-Zip; if you forget it the content is lost forever)";
        readonly ja: "暗号化しました：{name}（7-Zip でこのパスワードを入力すれば復元可能。パスワードを忘れると内容は永久に取り戻せません）";
        readonly tok: "len li lon: {name}. ilo \"7-Zip\" en nimi len ni li ken open e ona. sina weka e nimi len la sitelen li moli. sina ken ala open e ona lon tenpo ale.";
    };
    readonly "ss.encryptFailed": {
        readonly zh: "加密失败：{error}";
        readonly en: "Encryption failed: {error}";
        readonly ja: "暗号化に失敗しました：{error}";
        readonly tok: "len li pakala: {error}";
    };
    readonly "ss.noDocOpen": {
        readonly zh: "没打开作品";
        readonly en: "No artwork open";
        readonly ja: "作品が開かれていません";
        readonly tok: "sitelen li open ala";
    };
    readonly "ss.notEncrypted": {
        readonly zh: "这不是加密作品";
        readonly en: "This is not an encrypted artwork";
        readonly ja: "これは暗号化された作品ではありません";
        readonly tok: "sitelen ni li jo e len ala";
    };
    readonly "ss.decryptConfirmTitle": {
        readonly zh: "解除当前作品的加密？";
        readonly en: "Remove encryption from the current artwork?";
        readonly ja: "現在の作品の暗号化を解除しますか？";
        readonly tok: "sina wile ala wile weka e len tan sitelen ni?";
    };
    readonly "ss.decryptConfirmMsg": {
        readonly zh: "内容将以明文存放在本机与云端，任何能访问此设备或云账号的人都能查看。";
        readonly en: "The content will be stored in plain text locally and in the cloud; anyone with access to this device or cloud account can view it.";
        readonly ja: "内容はローカルとクラウドに平文で保存され、このデバイスやクラウドアカウントにアクセスできる人は誰でも閲覧できます。";
        readonly tok: "len li weka la sitelen li open tawa jan ale. ona li lon ilo ni li lon poki sewi. jan pi ken open li ken lukin e ona.";
    };
    readonly "ss.cancelledNeedPassword": {
        readonly zh: "已取消（需要密码）";
        readonly en: "Cancelled (password required)";
        readonly ja: "キャンセルしました（パスワードが必要です）";
        readonly tok: "pali li weka (nimi len li wile)";
    };
    readonly "ss.decryptingBusy": {
        readonly zh: "正在解除加密 {name}…";
        readonly en: "Removing encryption from {name}…";
        readonly ja: "{name} の暗号化を解除しています…";
        readonly tok: "mi weka e len tan {name}…";
    };
    readonly "ss.decryptNeedsOnline": {
        readonly zh: "已同步过云端的作品需在线解除加密";
        readonly en: "Artworks already synced to the cloud must be decrypted online";
        readonly ja: "クラウドに同期済みの作品はオンラインで暗号化を解除する必要があります";
        readonly tok: "sitelen li lon poki sewi kin. ilo li wile ken toki tawa poki sewi.";
    };
    readonly "ss.decrypted": {
        readonly zh: "已解除加密：{name}";
        readonly en: "Encryption removed: {name}";
        readonly ja: "暗号化を解除しました：{name}";
        readonly tok: "len li weka: {name}";
    };
    readonly "ss.decryptFailed": {
        readonly zh: "解除加密失败：{error}";
        readonly en: "Failed to remove encryption: {error}";
        readonly ja: "暗号化の解除に失敗しました：{error}";
        readonly tok: "weka len li pakala: {error}";
    };
    readonly "ss.renameTitleWith": {
        readonly zh: "重命名（{detail}）";
        readonly en: "Rename ({detail})";
        readonly ja: "名前を変更（{detail}）";
        readonly tok: "ante nimi ({detail})";
    };
    readonly "ss.renameTitle": {
        readonly zh: "重命名当前画作";
        readonly en: "Rename current artwork";
        readonly ja: "現在の作品の名前を変更";
        readonly tok: "ante nimi pi sitelen ni";
    };
    readonly "ss.artworkNamePlaceholder": {
        readonly zh: "作品名字";
        readonly en: "Artwork name";
        readonly ja: "作品名";
        readonly tok: "nimi sitelen";
    };
    readonly "ss.nameCannotBeEmpty": {
        readonly zh: "名字不能空";
        readonly en: "Name can't be empty";
        readonly ja: "名前は空にできません";
        readonly tok: "nimi li wile lon";
    };
    readonly "ss.renamingBusy": {
        readonly zh: "正在重命名 {oldName} → {newName}…";
        readonly en: "Renaming {oldName} → {newName}…";
        readonly ja: "{oldName} → {newName} に名前を変更しています…";
        readonly tok: "mi ante e nimi: {oldName} → {newName}…";
    };
    readonly "ss.renamedWithCloud": {
        readonly zh: "已重命名（含云端）：{oldName} → {newName}";
        readonly en: "Renamed (including cloud): {oldName} → {newName}";
        readonly ja: "名前を変更しました（クラウドを含む）：{oldName} → {newName}";
        readonly tok: "nimi li ante (lon poki sewi kin): {oldName} → {newName}";
    };
    readonly "ss.renamedOldKept": {
        readonly zh: "已另存为「{newName}」。云端的「{oldName}」原样留着（本地这份的来历不明，没敢动它）";
        readonly en: "Saved as \"{newName}\". The cloud copy \"{oldName}\" was left untouched (this local copy's lineage is unknown).";
        readonly ja: "「{newName}」として保存しました。クラウドの「{oldName}」はそのまま残しています（このローカル版の由来が不明なため）";
        readonly tok: "mi awen e ona kepeken nimi sin \"{newName}\". sitelen \"{oldName}\" pi poki sewi li awen sama. mi sona pona ala e tan ona la mi ante ala e ona.";
    };
    readonly "ss.renamedOldUnknown": {
        readonly zh: "已另存为「{newName}」。云端的「{oldName}」没能查到状态（离线？），所以没有动它——请稍后自行确认";
        readonly en: "Saved as \"{newName}\". Couldn't reach the cloud to check \"{oldName}\", so it was left alone — please verify later.";
        readonly ja: "「{newName}」として保存しました。クラウドの「{oldName}」の状態を確認できなかったため（オフライン？）、触れていません。後でご確認ください";
        readonly tok: "mi awen e ona kepeken nimi sin \"{newName}\". mi ken ala lukin e \"{oldName}\" lon poki sewi. mi ante ala e ona. o lukin lon tenpo kama.";
    };
    readonly "ss.renamedLocalOnly": {
        readonly zh: "已重命名为「{newName}」，但云端没推成功——目前只在本地，稍后会重试";
        readonly en: "Renamed to \"{newName}\", but the cloud push failed — it's local-only for now and will retry later.";
        readonly ja: "「{newName}」に名前を変更しましたが、クラウドへの送信に失敗しました。現在はローカルのみで、後で再試行します";
        readonly tok: "nimi sin li lon: \"{newName}\". taso pana tawa poki sewi li pakala. ona li lon ilo ni taso. mi pali sin lon tenpo kama.";
    };
    readonly "ss.renamedOldOrphan": {
        readonly zh: "已重命名为「{newName}」，但云端的「{oldName}」没能移进回收站，仍留在原处";
        readonly en: "Renamed to \"{newName}\", but the cloud copy \"{oldName}\" couldn't be moved to the recycle bin and remains in place.";
        readonly ja: "「{newName}」に名前を変更しましたが、クラウドの「{oldName}」をごみ箱に移動できず、元の場所に残っています";
        readonly tok: "nimi sin li lon: \"{newName}\". taso \"{oldName}\" pi poki sewi li ken ala tawa poki jaki. ona li awen lon ma ona.";
    };
    readonly "ss.renameFailed": {
        readonly zh: "重命名失败：{error}";
        readonly en: "Rename failed: {error}";
        readonly ja: "名前の変更に失敗しました：{error}";
        readonly tok: "ante nimi li pakala: {error}";
    };
    readonly "ss.localNameTakenStatus": {
        readonly zh: "本地已有同名 \"{name}\"，换一个";
        readonly en: "\"{name}\" already exists locally; choose another";
        readonly ja: "ローカルに同名の「{name}」がすでにあります。別の名前にしてください";
        readonly tok: "nimi sama \"{name}\" li lon ilo ni. o ante.";
    };
    readonly "ss.nameTakenNote": {
        readonly zh: "已有同名 \"{name}\"，换一个";
        readonly en: "\"{name}\" already exists; choose another";
        readonly ja: "同名の「{name}」がすでにあります。別の名前にしてください";
        readonly tok: "nimi sama \"{name}\" li lon. o ante.";
    };
    readonly "ss.savingBusy": {
        readonly zh: "正在保存 {name}…";
        readonly en: "Saving {name}…";
        readonly ja: "{name} を保存しています…";
        readonly tok: "mi awen e {name}…";
    };
    readonly "ss.creatingDocBusy": {
        readonly zh: "正在新建 {name}…";
        readonly en: "Creating {name}…";
        readonly ja: "{name} を作成中…";
        readonly tok: "mi pali e {name}…";
    };
    readonly "ss.localSaveIncompleteTitle": {
        readonly zh: "本地保存未完成";
        readonly en: "Local save incomplete";
        readonly ja: "ローカル保存が完了していません";
        readonly tok: "awen li pini ala";
    };
    readonly "ss.localSaveIncompleteMsg": {
        readonly zh: "「{name}」的修改还没写进本地存储（保存失败或被取消）。直接退出会丢这些修改。";
        readonly en: "Changes to \"{name}\" haven't been written to local storage (save failed or was cancelled). Exiting now will lose these changes.";
        readonly ja: "「{name}」の変更はまだローカルストレージに書き込まれていません（保存に失敗またはキャンセルされました）。このまま終了すると変更が失われます。";
        readonly tok: "ante pi sitelen \"{name}\" li awen ala lon ilo ni (awen li pakala anu weka). sina tawa weka la ante ni li moli.";
    };
    readonly "ss.retrySave": {
        readonly zh: "重试保存";
        readonly en: "Retry save";
        readonly ja: "保存を再試行";
        readonly tok: "o awen sin";
    };
    readonly "ss.exitDiscard": {
        readonly zh: "仍要退出（丢弃本次修改）";
        readonly en: "Exit anyway (discard these changes)";
        readonly ja: "それでも終了する（この変更を破棄）";
        readonly tok: "weka (ante li moli)";
    };
    readonly "ss.docNewerMinor": {
        readonly zh: "这张画是更新版本的 WeebPaint 写的：这版没有的功能保存时不会丢，只是看不到";
        readonly en: "This painting was written by a newer WeebPaint: features this version lacks are kept when you save, just not shown";
        readonly ja: "この絵は新しい WeebPaint で書かれています。このバージョンにない機能は保存しても失われませんが、表示されません";
        readonly tok: "ilo WeebPaint sin li pali e sitelen ni. ilo ni li sona ala e ijo lili. sina awen e ona la ijo ni li moli ala. sina lukin ala e ona taso.";
    };
    readonly "ss.docUnreadableLayers": {
        readonly zh: "这张画里有 {n} 个图层这个版本读不了：不显示，也不参与合成。保存时它们原样留在文件里；图层面板里各有一行，可以在那里删掉";
        readonly en: "{n} layer(s) in this painting can't be read by this version: they are not shown and not composited. Saving keeps them in the file as they are; each has a row in the layers panel, where it can be deleted";
        readonly ja: "この絵には、このバージョンで読めないレイヤーが {n} 個あります。表示も合成もされません。保存時はそのままファイルに残します。レイヤーパネルにそれぞれの行があり、そこで削除できます";
        readonly tok: "lipu lili {n} pi sitelen ni la ilo ni li ken ala lukin e ona. ona li lon ala sitelen. sina awen e sitelen la ona li awen lon lipu. ona li lon poki pi lipu lili. sina ken weka e ona lon ni.";
    };
    readonly "lp.background": {
        readonly zh: "背景";
        readonly en: "Background";
        readonly ja: "背景";
        readonly tok: "monsi";
    };
    readonly "lp.backgroundTip": {
        readonly zh: "这幅画的背景：一个颜色，跟着文件走。显示着 = 画布、保存的合成图和导出的图都垫这个颜色；不显示 = 透明的地方是透明的";
        readonly en: "This artwork's background: one color, stored in the file. Shown = the canvas, the saved composite and exported images have this color underneath; hidden = transparent areas stay transparent";
        readonly ja: "この作品の背景：ファイルに記録される 1 色。表示中はキャンバス・保存される合成画像・書き出し画像の下にこの色が敷かれます。非表示なら透明部分は透明のままです";
        readonly tok: "monsi pi sitelen ni: kule wan li lon lipu. ona li lon la, kule ni li lon anpa. ona li lon ala la, ala li awen ala.";
    };
    readonly "lp.backgroundColor": {
        readonly zh: "背景色（点了用取色面板改；再点一次就不改了）";
        readonly en: "Background color (click to edit it in the color panel; click again to stop)";
        readonly ja: "背景色（クリックでカラーパネルで変更、もう一度クリックで終了）";
        readonly tok: "kule monsi (o luka la sina ante e ona lon poki kule. o luka sin la pini)";
    };
    readonly "lp.backgroundShown": {
        readonly zh: "背景显示着（点了不显示）";
        readonly en: "Background shown (click to hide)";
        readonly ja: "背景を表示中（クリックで非表示）";
        readonly tok: "monsi li lon (o luka la ona li weka)";
    };
    readonly "lp.backgroundHidden": {
        readonly zh: "背景不显示（点了显示）";
        readonly en: "Background hidden (click to show)";
        readonly ja: "背景は非表示（クリックで表示）";
        readonly tok: "monsi li lon ala (o luka la ona li lon)";
    };
    readonly "lp.unreadable": {
        readonly zh: "这个版本读不了";
        readonly en: "This version can't read this";
        readonly ja: "このバージョンでは読めません";
        readonly tok: "ilo ni li ken ala lukin e ni";
    };
    readonly "lp.unreadableTip": {
        readonly zh: "这一层是别的版本或者别的程序写的，这个版本读不了：不显示、不能画、不能改。保存时原样留在文件里";
        readonly en: "Written by another version or another program; this version can't read it: not shown, can't be painted on or changed. Saving keeps it in the file as it is";
        readonly ja: "別のバージョンまたは別のソフトが書いたレイヤーで、このバージョンでは読めません。表示・描画・変更はできません。保存時はそのままファイルに残します";
        readonly tok: "ilo ante li pali e lipu ni. ilo ni li ken ala lukin e ona. sina ken ala sitelen lon ona. sina awen e sitelen la ona li awen lon lipu.";
    };
    readonly "lp.delUnreadable": {
        readonly zh: "从文件里删掉（可以撤销）";
        readonly en: "Delete from the file (can be undone)";
        readonly ja: "ファイルから削除（元に戻せます）";
        readonly tok: "o weka tan lipu (sina ken weka e weka ni)";
    };
    readonly "lp.st.deletedUnreadable": {
        readonly zh: "已删掉一个这个版本读不了的图层";
        readonly en: "Deleted a layer this version can't read";
        readonly ja: "このバージョンで読めないレイヤーを削除";
        readonly tok: "lipu pi ken ala lukin li weka";
    };
    readonly "lp.st.restoredUnreadable": {
        readonly zh: "已恢复一个这个版本读不了的图层";
        readonly en: "Restored a layer this version can't read";
        readonly ja: "このバージョンで読めないレイヤーを復元";
        readonly tok: "lipu pi ken ala lukin li kama sin";
    };
    readonly "menu.notRead": {
        readonly zh: "不认识或者读不了的数据…";
        readonly en: "Data this version can't read…";
        readonly ja: "読めないデータ…";
        readonly tok: "ijo pi ken ala lukin…";
    };
    readonly "nr.hint": {
        readonly zh: "这些在文件里，这个版本没有读，保存时原样写回。点一行 = 从文件里清掉：图层可以撤销；文件在关掉这幅画之前再点一下就放回去。";
        readonly en: "These are in the file. This version did not read them; saving writes them back as they are. Click a row to remove it from the file: layers can be undone; files can be put back by clicking again until you close this artwork.";
        readonly ja: "ファイルに入っていて、このバージョンが読んでいないものです。保存時はそのまま書き戻します。行をクリックするとファイルから取り除きます。レイヤーは元に戻せます。ファイルは、この作品を閉じるまではもう一度クリックすれば戻せます。";
        readonly tok: "ijo ni li lon lipu. ilo ni li lukin ala e ona. sina awen la ona li awen sama. o luka e linja la ona li weka tan lipu. sina pini ala e sitelen la sina ken kama sin e ona.";
    };
    readonly "nr.empty": {
        readonly zh: "没有了：文件里的东西这个版本都读了。";
        readonly en: "Nothing left: this version has read everything in the file.";
        readonly ja: "残っていません。ファイルの内容はすべて読み込まれています。";
        readonly tok: "ala li awen. ilo ni li lukin e ijo ale lipu.";
    };
    readonly "nr.layer": {
        readonly zh: "图层，内容不是 PNG · {path} · {size}";
        readonly en: "Layer whose content is not a PNG · {path} · {size}";
        readonly ja: "中身が PNG ではないレイヤー · {path} · {size}";
        readonly tok: "lipu lili, ona li PNG ala · {path} · {size}";
    };
    readonly "nr.element": {
        readonly zh: "图层栈里不认识的元素 <{tag}> · {size}";
        readonly en: "Unknown element <{tag}> in the layer stack · {size}";
        readonly ja: "レイヤースタック内の不明な要素 <{tag}> · {size}";
        readonly tok: "ijo pi sona ala <{tag}> lon kulupu lipu · {size}";
    };
    readonly "nr.entry": {
        readonly zh: "不认识的文件 · {size}";
        readonly en: "Unknown file · {size}";
        readonly ja: "不明なファイル · {size}";
        readonly tok: "lipu pi sona ala · {size}";
    };
    readonly "nr.entryMentioned": {
        readonly zh: "不认识的文件，<{tag}> 里写着它的路径 · {size}";
        readonly en: "Unknown file, its path appears in <{tag}> · {size}";
        readonly ja: "不明なファイル（<{tag}> にこのパスの記述あり） · {size}";
        readonly tok: "lipu pi sona ala, nimi ona li lon <{tag}> · {size}";
    };
    readonly "nr.cleared": {
        readonly zh: "清掉了，存出去的文件里没有它；点一下放回去 · {size}";
        readonly en: "Removed: saved files will not contain it. Click to put it back · {size}";
        readonly ja: "取り除きました（保存するファイルには入りません）。クリックで戻します · {size}";
        readonly tok: "ona li weka. o luka la ona li kama sin · {size}";
    };
    readonly "nr.clear": {
        readonly zh: "从文件里清掉（关掉这幅画之前放得回去）";
        readonly en: "Remove from the file (can be put back until you close this artwork)";
        readonly ja: "ファイルから取り除く（この作品を閉じるまで戻せます）";
        readonly tok: "o weka tan lipu (sina pini ala e sitelen la ona li ken kama sin)";
    };
    readonly "nr.putBack": {
        readonly zh: "放回文件里";
        readonly en: "Put back into the file";
        readonly ja: "ファイルに戻す";
        readonly tok: "o kama sin lon lipu";
    };
    readonly "nr.st.cleared": {
        readonly zh: "清掉了 {path}，下次保存时从文件里拿掉";
        readonly en: "Removed {path}: it will be gone from the file at the next save";
        readonly ja: "{path} を取り除きました。次の保存でファイルから消えます";
        readonly tok: "{path} li weka. sina awen e sitelen la ona li lon ala lipu";
    };
    readonly "nr.st.restored": {
        readonly zh: "放回去了：{path}";
        readonly en: "Put back: {path}";
        readonly ja: "戻しました：{path}";
        readonly tok: "{path} li kama sin";
    };
    readonly "ss.docDuplicateGuids": {
        readonly zh: "这张画的文件里有 {n} 个图层或图层组的 GUID 和别的重复：这些已经换成新的 GUID，画面不受影响";
        readonly en: "{n} layer(s) or group(s) in this painting's file had a GUID that another one already has: they were given new GUIDs. The picture is not affected";
        readonly ja: "この絵のファイルには、GUID がほかと重複しているレイヤーまたはグループが {n} 個ありました。それらには新しい GUID を割り当てました。絵の見た目は変わりません";
        readonly tok: "lipu lili {n} pi sitelen ni li jo e nimi GUID sama. ilo li pana e nimi GUID sin tawa ona. sitelen li ante ala.";
    };
    readonly "ss.docUnreadBackground": {
        readonly zh: "这张画的背景颜色或者显示开关这个版本读不了：先按不显示背景来显示。保存时原来的写法留着；你在图层面板最下面「背景」那一行改了，就存成你改的";
        readonly en: "This version can't read this painting's background color or its show/hide setting: the background is treated as hidden for now. Saving keeps the original values; if you change them in the Background row at the bottom of the layers panel, your change is saved instead";
        readonly ja: "この絵の背景色または表示設定は、このバージョンでは読めません。いまは背景を非表示として扱います。保存時は元の値をそのまま残します。レイヤーパネルの一番下の「背景」で変更した場合は、変更後のものが保存されます";
        readonly tok: "ilo ni li ken ala sona e kule monsi anu lukin monsi pi sitelen ni. tenpo ni la monsi li lon ala. sina awen e sitelen la nasin sin li awen. sina ante e ona lon lipu \"monsi\" la ante sina li awen.";
    };
    readonly "ss.docUnknownBlend": {
        readonly zh: "这张画里有图层用了这版不认识的混合模式：这些图层先按「正常」显示。保存时原来的混合模式留着；你给这样的图层换了混合模式，就存成你换的";
        readonly en: "Some layers in this painting use a blend mode this version doesn't know: they are shown as Normal for now. Saving keeps the original blend mode; if you change the blend mode of such a layer, your choice is saved instead";
        readonly ja: "この絵には、このバージョンが知らない合成モードを使うレイヤーがあります。いまは「通常」で表示します。保存時は元の合成モードをそのまま残します。そのレイヤーの合成モードを変更した場合は、変更後のものが保存されます";
        readonly tok: "lipu lili pi sitelen ni li kepeken nasin wan pi ilo sin. ilo ni li sona ala e nasin ni. ona li lukin sama lipu pi nasin ala. sina awen e sitelen la nasin sin li awen. sina ante e nasin la ante sina li awen.";
    };
    readonly "ss.docTooNew": {
        readonly zh: "这张画是更新版本的 WeebPaint 写的（格式 {file}，这版只认到 {app}）：这版打不开，也没有改动它。请先「强制更新」再打开";
        readonly en: "This painting was written by a newer WeebPaint (format {file}; this version reads up to {app}): it can't be opened here and was left untouched. Use Force update first";
        readonly ja: "この絵は新しい WeebPaint で書かれています（形式 {file}、この版は {app} まで）。この版では開けず、ファイルも変更していません。先に「強制更新」してください";
        readonly tok: "ilo WeebPaint sin li pali e sitelen ni. ilo ni li ken ala open e ona li ante ala e ona. o sin wawa e ilo.";
    };
    readonly "ss.docPartTooNew": {
        readonly zh: "这张画的工作台设置（面板位置、笔刷档位、透视框、导出设置等）是更新版本写的，这版读不懂：先按默认显示。保存时那一份原样留着——你在这张画上对这些设置的改动，这版存不下来；画的内容照常保存";
        readonly en: "This painting's workspace settings (panel positions, brush dials, perspective frame, export options) were written by a newer version this one can't read: shown with defaults for now. Saving keeps that original as-is — changes you make to those settings on this painting won't be saved by this version; the artwork itself saves normally";
        readonly ja: "この絵のワークスペース設定（パネル位置、ブラシのダイヤル、パース枠、書き出し設定など）は新しいバージョンで書かれていて、この版では読めません。いまは既定値で表示します。保存時はその元の設定をそのまま残します——この絵でこれらの設定に加えた変更は、この版では保存されません。絵そのものは通常どおり保存されます";
        readonly tok: "ilo sin li pali e ijo lili pi sitelen ni. ilo ni li sona ala e ona. sina ante e ijo lili ni la ilo ni li ken ala awen e ante ni. sitelen li awen pona.";
    };
    readonly "ss.notOpenedNeedPasswordCancelled": {
        readonly zh: "未打开：需要密码解锁（已取消）";
        readonly en: "Not opened: password required to unlock (cancelled)";
        readonly ja: "開いていません：ロック解除にパスワードが必要です（キャンセルしました）";
        readonly tok: "open ala: nimi len li wile (pali li weka)";
    };
    readonly "ss.opened": {
        readonly zh: "已打开：{name}";
        readonly en: "Opened: {name}";
        readonly ja: "開きました：{name}";
        readonly tok: "open li pini: {name}";
    };
    readonly "ss.openFailed": {
        readonly zh: "打开失败：{error}";
        readonly en: "Open failed: {error}";
        readonly ja: "開くのに失敗しました：{error}";
        readonly tok: "open li pakala: {error}";
    };
    readonly "ss.fillPendingTitle": {
        readonly zh: "有未应用的填色";
        readonly en: "Unapplied fill";
        readonly ja: "未適用の塗りつぶしがあります";
        readonly tok: "kule sin li awen ala";
    };
    readonly "ss.fillPendingMsg": {
        readonly zh: "填色还只是预览，换文档会丢掉它。";
        readonly en: "The fill is still a preview — switching documents will discard it.";
        readonly ja: "塗りつぶしはまだプレビューです。ドキュメントを切り替えると失われます。";
        readonly tok: "kule sin li lukin taso. sina ante e lipu la ona li weka.";
    };
    readonly "ss.fillPendingApply": {
        readonly zh: "应用并继续";
        readonly en: "Apply and continue";
        readonly ja: "適用して続行";
        readonly tok: "o kule. o tawa.";
    };
    readonly "ss.fillPendingDiscard": {
        readonly zh: "丢弃并继续";
        readonly en: "Discard and continue";
        readonly ja: "破棄して続行";
        readonly tok: "o weka e kule. o tawa.";
    };
    readonly "ss.docLockedElsewhereTitle": {
        readonly zh: "这幅画已在其他窗口打开";
        readonly en: "Already open in another window";
        readonly ja: "別のウィンドウで開いています";
        readonly tok: "sitelen ni li open lon lupa ante";
    };
    readonly "ss.docLockedElsewhereMsg": {
        readonly zh: "「{name}」正在另一个窗口中编辑，同时编辑会相互覆盖。仍要打开？";
        readonly en: "\"{name}\" is being edited in another window; editing in both will overwrite each other. Open anyway?";
        readonly ja: "「{name}」は別のウィンドウで編集中です。同時に編集するとお互いの変更を上書きしてしまいます。それでも開きますか？";
        readonly tok: "sitelen \"{name}\" li open lon lupa ante. lupa tu li ante e ona la ante li moli e ante. sina wile open ala open?";
    };
    readonly "ss.unloadingBusy": {
        readonly zh: "正在卸载本地 {name}…";
        readonly en: "Unloading local {name}…";
        readonly ja: "ローカルの {name} をアンロードしています…";
        readonly tok: "mi weka e {name} tan ilo ni…";
    };
    readonly "ss.unloaded": {
        readonly zh: "已卸载本地：{name}（修改在本地回收站，云端保留）";
        readonly en: "Unloaded local: {name} (changes are in the local trash; the cloud is kept)";
        readonly ja: "ローカルをアンロードしました：{name}（変更はローカルのゴミ箱にあり、クラウドは保持されます）";
        readonly tok: "weka tan ilo ni li pini: {name}. ante li lon poki jaki pi ilo ni. poki sewi li awen jo.";
    };
    readonly "ss.unloadFailed": {
        readonly zh: "卸载失败：{error}";
        readonly en: "Unload failed: {error}";
        readonly ja: "アンロードに失敗しました：{error}";
        readonly tok: "weka li pakala: {error}";
    };
    readonly "tm.hubTitle": {
        readonly zh: "导出与另存";
        readonly en: "Export & save a copy";
        readonly ja: "書き出しと別名保存";
        readonly tok: "pana en awen";
    };
    readonly "tm.hubExportImage": {
        readonly zh: "导出图片（{cfg}）";
        readonly en: "Export image ({cfg})";
        readonly ja: "画像を書き出す（{cfg}）";
        readonly tok: "o pana e sitelen ({cfg})";
    };
    readonly "tm.hubSaveLocalOra": {
        readonly zh: "存为本地 .ora 文件";
        readonly en: "Save a local .ora file";
        readonly ja: "ローカル .ora ファイルに保存";
        readonly tok: "o awen e lipu .ora lon ilo ni";
    };
    readonly "tm.hubSaveLocalOraPlain": {
        readonly zh: "存为本地 .ora 文件（这份是明文、没有加密）";
        readonly en: "Save a local .ora file (plaintext, not encrypted)";
        readonly ja: "ローカル .ora ファイルに保存（平文、暗号化なし）";
        readonly tok: "o awen e lipu .ora lon ilo ni (len ala)";
    };
    readonly "tm.hubSaveLocalOraEnc": {
        readonly zh: "存为本地加密文件（.ora.zip，原口令才能打开）";
        readonly en: "Save an encrypted local file (.ora.zip; opens with the same password)";
        readonly ja: "暗号化したローカルファイルに保存（.ora.zip、同じパスワードで開けます）";
        readonly tok: "o awen e lipu len lon ilo ni (.ora.zip)";
    };
    readonly "tm.hubExportImagePlain": {
        readonly zh: "导出图片（{cfg}；这份是明文、没有加密）";
        readonly en: "Export image ({cfg}; plaintext, not encrypted)";
        readonly ja: "画像を書き出す（{cfg}、平文、暗号化なし）";
        readonly tok: "o pana e sitelen ({cfg}; len ala)";
    };
    readonly "tm.localOraSavedEnc": {
        readonly zh: "已存为加密文件：{name}（原口令才能打开）";
        readonly en: "Saved encrypted file: {name} (opens with the same password)";
        readonly ja: "暗号化ファイルに保存しました：{name}（同じパスワードで開けます）";
        readonly tok: "mi awen e lipu len {name}";
    };
    readonly "tm.hubCopyToGallery": {
        readonly zh: "复制一份到图库";
        readonly en: "Save a copy to the gallery";
        readonly ja: "ギャラリーに複製を保存";
        readonly tok: "o awen e sitelen sama tawa tomo sitelen";
    };
    readonly "tm.hubEncryptedPlainNote": {
        readonly zh: "这幅画是加密的。工程文件默认给加密的；图片这类给别的软件的格式只能是明文。";
        readonly en: "This artwork is encrypted. Project files stay encrypted by default; images and other formats for other software can only be plaintext.";
        readonly ja: "この作品は暗号化されています。作品ファイルは既定で暗号化のまま、画像など他のソフト向けの形式は平文になります。";
        readonly tok: "sitelen ni li len. lipu pali li awen len. sitelen pi ilo ante li ken ala len.";
    };
    readonly "tm.localOraSaved": {
        readonly zh: "已存为本地文件：{name}";
        readonly en: "Saved local file: {name}";
        readonly ja: "ローカルファイルに保存しました：{name}";
        readonly tok: "mi awen e lipu {name} lon ilo ni";
    };
    readonly "tm.localOraSaveFailed": {
        readonly zh: "本地保存失败：{err}";
        readonly en: "Local save failed: {err}";
        readonly ja: "ローカル保存に失敗しました：{err}";
        readonly tok: "awen li pakala: {err}";
    };
    readonly "tm.saveAs": {
        readonly zh: "另存为";
        readonly en: "Save As";
        readonly ja: "名前を付けて保存";
        readonly tok: "awen kepeken nimi sin";
    };
    readonly "tm.newArtworkNamePlaceholder": {
        readonly zh: "新作品名字";
        readonly en: "New artwork name";
        readonly ja: "新しい作品名";
        readonly tok: "nimi pi sitelen sin";
    };
    readonly "tm.nameEmpty": {
        readonly zh: "名字不能空";
        readonly en: "Name can't be empty";
        readonly ja: "名前を空にできません";
        readonly tok: "nimi li wile lon";
    };
    readonly "tm.nameSameAsCurrent": {
        readonly zh: "名字和当前一样，换一个";
        readonly en: "Same as current name, choose another";
        readonly ja: "現在の名前と同じです。別の名前にしてください";
        readonly tok: "nimi li ante ala. o pana e nimi ante.";
    };
    readonly "tm.cloudNameExists": {
        readonly zh: "云端已有同名 \"{name}\"，换一个";
        readonly en: "A cloud file named \"{name}\" already exists, choose another";
        readonly ja: "クラウドに同名 \"{name}\" が既にあります。別の名前にしてください";
        readonly tok: "nimi \"{name}\" li lon poki sewi. o pana e nimi ante.";
    };
    readonly "tm.nameExists": {
        readonly zh: "已有同名 \"{name}\"（本地或云端），换一个";
        readonly en: "A file named \"{name}\" already exists (local or cloud), choose another";
        readonly ja: "同名 \"{name}\" が既にあります（ローカルまたはクラウド）。別の名前にしてください";
        readonly tok: "nimi \"{name}\" li lon (ilo ni anu poki sewi). o pana e nimi ante.";
    };
    readonly "tm.savedAsWithCloud": {
        readonly zh: "已另存为（含云端）：{name}";
        readonly en: "Saved as (incl. cloud): {name}";
        readonly ja: "名前を付けて保存しました（クラウド含む）：{name}";
        readonly tok: "mi awen e ona kepeken nimi sin (lon poki sewi kin): {name}";
    };
    readonly "tm.saveAsFailed": {
        readonly zh: "另存为失败：{err}";
        readonly en: "Save As failed: {err}";
        readonly ja: "名前を付けて保存に失敗しました：{err}";
        readonly tok: "awen li pakala: {err}";
    };
    readonly "tm.noActiveSession": {
        readonly zh: "没活动 session";
        readonly en: "No active session";
        readonly ja: "アクティブなセッションがありません";
        readonly tok: "sitelen li open ala";
    };
    readonly "tm.noOpenSnapshot": {
        readonly zh: "没找到本次打开时的快照";
        readonly en: "No snapshot from when this was opened";
        readonly ja: "開いた時点のスナップショットが見つかりません";
        readonly tok: "sitelen pi tenpo open li lon ala";
    };
    readonly "tm.revertTitle": {
        readonly zh: "撤销修改";
        readonly en: "Revert changes";
        readonly ja: "変更を元に戻す";
        readonly tok: "kama sin tawa tenpo pini";
    };
    readonly "tm.revertListMsg": {
        readonly zh: "选择要回到的时间点（之后的修改将丢失；回滚前会自动留一档「回滚前」可反悔）";
        readonly en: "Pick a point to revert to (later changes will be lost; a \"before revert\" snapshot is kept so you can undo)";
        readonly ja: "戻る時点を選んでください（それ以降の変更は失われます。「戻す前」のスナップショットが自動保存されるため取り消せます）";
        readonly tok: "o wile e tenpo. ante pi tenpo kama li weka. taso mi awen e tenpo ni la sina ken kama sin.";
    };
    readonly "tm.revertEntry": {
        readonly zh: "回到 {when}（{trig}）";
        readonly en: "Back to {when} ({trig})";
        readonly ja: "{when} に戻す（{trig}）";
        readonly tok: "tawa {when} ({trig})";
    };
    readonly "ckpt.today": {
        readonly zh: "今天 {time}";
        readonly en: "today {time}";
        readonly ja: "今日 {time}";
        readonly tok: "tenpo suno ni {time}";
    };
    readonly "ckpt.yesterday": {
        readonly zh: "昨天 {time}";
        readonly en: "yesterday {time}";
        readonly ja: "昨日 {time}";
        readonly tok: "tenpo suno pini {time}";
    };
    readonly "ckpt.date": {
        readonly zh: "{date} {time}";
        readonly en: "{date} {time}";
        readonly ja: "{date} {time}";
        readonly tok: "{date} {time}";
    };
    readonly "ckpt.trig.open": {
        readonly zh: "打开时";
        readonly en: "when opened";
        readonly ja: "開いた時";
        readonly tok: "tenpo open";
    };
    readonly "ckpt.trig.newDoc": {
        readonly zh: "新建时";
        readonly en: "when created";
        readonly ja: "作成時";
        readonly tok: "tenpo pali";
    };
    readonly "ckpt.trig.saveAs": {
        readonly zh: "另存为时";
        readonly en: "when saved as";
        readonly ja: "別名保存時";
        readonly tok: "tenpo awen sin";
    };
    readonly "ckpt.trig.cloudRefresh": {
        readonly zh: "云端更新时";
        readonly en: "at cloud update";
        readonly ja: "クラウド更新時";
        readonly tok: "tenpo pi kama sewi";
    };
    readonly "ckpt.trig.sitting": {
        readonly zh: "上次坐下";
        readonly en: "previous session";
        readonly ja: "前回の作業";
        readonly tok: "tenpo pali pini";
    };
    readonly "ckpt.trig.preRevert": {
        readonly zh: "回滚前";
        readonly en: "before revert";
        readonly ja: "戻す前";
        readonly tok: "tenpo pi kama sin ala";
    };
    readonly "tm.revertMessage": {
        readonly zh: "回到约 {min} 分钟前的快照（本次打开或上次保存时的版本）。\n之后所有修改将丢失。";
        readonly en: "Revert to the snapshot from about {min} minutes ago (when opened or last saved). All changes after that will be lost.";
        readonly ja: "約 {min} 分前のスナップショット（開いた時または最後に保存した時の状態）に戻ります。\nそれ以降の変更はすべて失われます。";
        readonly tok: "sitelen li kama sama tenpo pini ({min} tenpo lili). ante ale pi tenpo ni li weka. sina ken ala weka e pali ni.";
    };
    readonly "tm.cancel": {
        readonly zh: "取消";
        readonly en: "Cancel";
        readonly ja: "キャンセル";
        readonly tok: "weka";
    };
    readonly "tm.revert": {
        readonly zh: "撤销";
        readonly en: "Revert";
        readonly ja: "元に戻す";
        readonly tok: "o kama sin";
    };
    readonly "tm.revertFailedNeedPassword": {
        readonly zh: "恢复失败：需要密码解锁";
        readonly en: "Restore failed: password required to unlock";
        readonly ja: "復元に失敗しました：ロック解除にパスワードが必要です";
        readonly tok: "kama sin li pakala: nimi len li wile";
    };
    readonly "tm.revertedToOpen": {
        readonly zh: "已恢复到本次打开时（{min} 分钟前）";
        readonly en: "Restored to when opened ({min} minutes ago)";
        readonly ja: "開いた時点に復元しました（{min} 分前）";
        readonly tok: "mi kama sin e sitelen pi tenpo open ({min} tenpo lili pini)";
    };
    readonly "tm.revertFailed": {
        readonly zh: "恢复失败：{err}";
        readonly en: "Restore failed: {err}";
        readonly ja: "復元に失敗しました：{err}";
        readonly tok: "kama sin li pakala: {err}";
    };
    readonly "tm.viewportReset": {
        readonly zh: "视口已复位";
        readonly en: "Viewport reset";
        readonly ja: "ビューをリセットしました";
        readonly tok: "lukin li kama sin";
    };
    readonly "tm.forceResetTitle": {
        readonly zh: "强制清缓存重启？";
        readonly en: "Force-clear cache and restart?";
        readonly ja: "キャッシュを強制的にクリアして再起動しますか？";
        readonly tok: "o weka e poki tenpo o open sin";
    };
    readonly "tm.forceResetBody": {
        readonly zh: "会清掉 SW + Cache Storage，强制重新拉所有 JS / CSS。你的画 / 笔架（IDB / OneDrive）不会动。\n用途：PWA 卡老版本，点更新还是老的时候用。";
        readonly en: "Clears the SW + Cache Storage and force-refetches all JS / CSS. Your artwork / brush rack (IDB / OneDrive) is untouched.\nUse when the PWA is stuck on an old version and Update doesn't help.";
        readonly ja: "SW と Cache Storage を消去し、すべての JS / CSS を強制的に再取得します。作品 / ブラシラック（IDB / OneDrive）はそのままです。\n用途：PWA が古いバージョンで固まり、更新を押しても変わらない時に使います。";
        readonly tok: "mi weka e poki tenpo. mi kama jo sin e ijo ale mi. sitelen sina en poki pi ilo sitelen li awen pona. mi awen lon nanpa pini la o kepeken e ni.";
    };
    readonly "tm.cacheClearedReloading": {
        readonly zh: "已清缓存，正在硬重载…";
        readonly en: "Cache cleared, hard-reloading…";
        readonly ja: "キャッシュを消去しました。強制再読み込み中…";
        readonly tok: "poki tenpo li weka. mi open sin…";
    };
    readonly "tm.cacheClearFailed": {
        readonly zh: "清缓存失败：{err}";
        readonly en: "Failed to clear cache: {err}";
        readonly ja: "キャッシュの消去に失敗しました：{err}";
        readonly tok: "weka li pakala: {err}";
    };
    readonly "tm.resetRackTitle": {
        readonly zh: "还原内置笔刷？";
        readonly en: "Restore built-in brushes?";
        readonly ja: "内蔵ブラシを復元しますか？";
        readonly tok: "sina wile ala wile kama sin e ilo pi tan open?";
    };
    readonly "tm.resetRackBody": {
        readonly zh: "把内置笔刷恢复成出厂设置，并排到各分组最前。你自己新建或导入的笔刷不会被删除；只有内置笔上的改动会被覆盖。";
        readonly en: "Restores the built-in brushes to their factory settings and moves them to the top of each folder. Your own brushes are not deleted — only edits made to built-in brushes are overwritten.";
        readonly ja: "内蔵ブラシを工場出荷時の設定に戻し、各フォルダーの先頭に並べ替えます。自作・読み込んだブラシは削除されません。内蔵ブラシへの変更のみ上書きされます。";
        readonly tok: "ilo pi tan open li kama sama open. ona li tawa sewi poki. ilo pi pali sina li weka ala. taso, sina ante e ilo pi tan open la ante ni li weka.";
    };
    readonly "tm.rackRestored": {
        readonly zh: "已还原 {count} 支内置笔刷";
        readonly en: "Restored {count} built-in brushes";
        readonly ja: "内蔵ブラシ {count} 本を復元しました";
        readonly tok: "mi kama sin e ilo pi tan open ({count})";
    };
    readonly "tm.rotationResetForCrop": {
        readonly zh: "已复位画布旋转以进入自由裁切";
        readonly en: "Canvas rotation reset to enter free crop";
        readonly ja: "自由トリミングに入るためキャンバスの回転をリセットしました";
        readonly tok: "sike supa li kama sin. kipisi li open.";
    };
    readonly "tm.noSelectionDrawLasso": {
        readonly zh: "没选区——画一个 lasso 选区先";
        readonly en: "No selection — draw a lasso selection first";
        readonly ja: "選択範囲がありません——先に投げ縄で選択してください";
        readonly tok: "ma wile li lon ala. o sitelen e ma wile kepeken ilo pi ma wile.";
    };
    readonly "tm.selectionTooSmall": {
        readonly zh: "选区太小或在画布外";
        readonly en: "Selection too small or outside the canvas";
        readonly ja: "選択範囲が小さすぎるか、キャンバスの外です";
        readonly tok: "ma wile li lili ike. ken la ona li lon ala supa.";
    };
    readonly "tm.croppedToSelection": {
        readonly zh: "已裁到选区：{w}×{h}";
        readonly en: "Cropped to selection: {w}×{h}";
        readonly ja: "選択範囲でトリミングしました：{w}×{h}";
        readonly tok: "mi kipisi tawa ma wile: {w}×{h}";
    };
    readonly "tm.flippedHorizontal": {
        readonly zh: "已水平翻转";
        readonly en: "Flipped horizontally";
        readonly ja: "左右反転しました";
        readonly tok: "mi jasima e poka sitelen";
    };
    readonly "tm.rotated90CCW": {
        readonly zh: "已逆时针旋转 90°";
        readonly en: "Rotated 90° counter-clockwise";
        readonly ja: "反時計回りに 90° 回転しました";
        readonly tok: "mi sike e sitelen (90°)";
    };
    readonly "tm.cropped": {
        readonly zh: "已裁切：{w}×{h}";
        readonly en: "Cropped: {w}×{h}";
        readonly ja: "トリミングしました：{w}×{h}";
        readonly tok: "mi kipisi: {w}×{h}";
    };
    readonly "tm.sizeOutOfRange": {
        readonly zh: "尺寸超出 [1, 8192]";
        readonly en: "Size out of range [1, 8192]";
        readonly ja: "サイズが範囲外です [1, 8192]";
        readonly tok: "suli li lon ala poki nanpa [1, 8192]";
    };
    readonly "tm.resampled": {
        readonly zh: "已重采样到 {w}×{h}（{mode}）";
        readonly en: "Resampled to {w}×{h} ({mode})";
        readonly ja: "{w}×{h} にリサンプリングしました（{mode}）";
        readonly tok: "mi ante e suli: {w}×{h} ({mode})";
    };
    readonly "tm.offset": {
        readonly zh: "已偏移 {dx},{dy}（环绕）";
        readonly en: "Offset {dx},{dy} (wrap)";
        readonly ja: "{dx},{dy} オフセットしました（ラップ）";
        readonly tok: "mi tawa sike e sitelen: {dx},{dy}";
    };
    readonly "tm.dotExtDownloaded": {
        readonly zh: ".{ext} 已下载";
        readonly en: ".{ext} downloaded";
        readonly ja: ".{ext} をダウンロードしました";
        readonly tok: "lipu .{ext} li kama lon ilo sina";
    };
    readonly "tm.exportFailed": {
        readonly zh: "导出失败：{err}";
        readonly en: "Export failed: {err}";
        readonly ja: "エクスポートに失敗しました：{err}";
        readonly tok: "pana li pakala: {err}";
    };
    readonly "tm.exportNoCipher": {
        readonly zh: "取不到加密字节（本地无副本？），导出已取消。";
        readonly en: "Could not read the encrypted bytes (no local copy?); export cancelled.";
        readonly ja: "暗号化されたバイトを取得できませんでした（ローカルにコピーがない？）。エクスポートを中止しました。";
        readonly tok: "mi ken ala jo e ijo len (ilo ni li jo ala e ona). pana li pini.";
    };
    readonly "tm.copiedPngToClipboard": {
        readonly zh: "已复制 PNG 到剪贴板（{scope}）";
        readonly en: "Copied PNG to clipboard ({scope})";
        readonly ja: "PNG をクリップボードにコピーしました（{scope}）";
        readonly tok: "mi pana e sitelen PNG tawa poki kipisi ({scope})";
    };
    readonly "tm.scopeActiveLayer": {
        readonly zh: "当前层";
        readonly en: "active layer";
        readonly ja: "現在のレイヤー";
        readonly tok: "lipu ni";
    };
    readonly "tm.scopeMerged": {
        readonly zh: "合并";
        readonly en: "merged";
        readonly ja: "統合";
        readonly tok: "wan pi lipu ale";
    };
    readonly "tm.printOpenedNewTab": {
        readonly zh: "已在新标签页打开打印";
        readonly en: "Opened print in a new tab";
        readonly ja: "新しいタブで印刷を開きました";
        readonly tok: "ilo lipu li open lon lupa sin";
    };
    readonly "tm.popupBlockedInlinePrint": {
        readonly zh: "弹窗被拦，改用页内打印——若丢图请在 Safari 允许本站弹窗后重试";
        readonly en: "Popup blocked, using inline print — if the image is missing, allow popups for this site in Safari and retry";
        readonly ja: "ポップアップがブロックされたためページ内印刷を使用します——画像が欠ける場合は Safari でこのサイトのポップアップを許可して再試行してください";
        readonly tok: "lupa sin li ken ala open. mi kepeken e nasin ante. sitelen li weka la o ken e lupa sin lon ilo \"Safari\". o pali sin.";
    };
    readonly "tm.sharePanelOpened": {
        readonly zh: "分享面板已开";
        readonly en: "Share panel opened";
        readonly ja: "共有パネルを開きました";
        readonly tok: "lupa pana li open";
    };
    readonly "tm.shareCancelled": {
        readonly zh: "取消分享";
        readonly en: "Share cancelled";
        readonly ja: "共有をキャンセルしました";
        readonly tok: "pana li weka";
    };
    readonly "tm.extDownloadedUpper": {
        readonly zh: "{ext} 已下载";
        readonly en: "{ext} downloaded";
        readonly ja: "{ext} をダウンロードしました";
        readonly tok: "lipu {ext} li kama lon ilo sina";
    };
    readonly "tm.clipboardNoImage": {
        readonly zh: "剪贴板里没有图片";
        readonly en: "No image in the clipboard";
        readonly ja: "クリップボードに画像がありません";
        readonly tok: "sitelen li lon ala poki kipisi";
    };
    readonly "tm.clipboardPasteFailed": {
        readonly zh: "从剪贴板粘贴失败：{err}";
        readonly en: "Paste from clipboard failed: {err}";
        readonly ja: "クリップボードからの貼り付けに失敗しました：{err}";
        readonly tok: "kama jo tan poki kipisi li pakala: {err}";
    };
    readonly "tm.configFormat": {
        readonly zh: "格式";
        readonly en: "Format";
        readonly ja: "形式";
        readonly tok: "nasin lipu";
    };
    readonly "tm.configScope": {
        readonly zh: "图层";
        readonly en: "Layers";
        readonly ja: "レイヤー";
        readonly tok: "lipu";
    };
    readonly "tm.scopeAllLayers": {
        readonly zh: "所有图层（含隐藏）";
        readonly en: "All layers (incl. hidden)";
        readonly ja: "すべてのレイヤー（非表示含む）";
        readonly tok: "lipu ale (lipu pi lukin ala kin)";
    };
    readonly "tm.mergeAllVisible": {
        readonly zh: "合并所有可见层";
        readonly en: "Merge all visible layers";
        readonly ja: "表示中の全レイヤーを統合";
        readonly tok: "wan pi lipu lukin ale";
    };
    readonly "tm.onlyActiveLayer": {
        readonly zh: "仅当前层";
        readonly en: "Active layer only";
        readonly ja: "現在のレイヤーのみ";
        readonly tok: "lipu ni taso";
    };
    readonly "tm.configTarget": {
        readonly zh: "去向";
        readonly en: "Destination";
        readonly ja: "出力先";
        readonly tok: "tawa";
    };
    readonly "tm.targetFile": {
        readonly zh: "文件";
        readonly en: "File";
        readonly ja: "ファイル";
        readonly tok: "lipu";
    };
    readonly "tm.targetClipboard": {
        readonly zh: "剪切板";
        readonly en: "Clipboard";
        readonly ja: "クリップボード";
        readonly tok: "poki kipisi";
    };
    readonly "tm.targetPrint": {
        readonly zh: "打印";
        readonly en: "Print";
        readonly ja: "印刷";
        readonly tok: "ilo lipu";
    };
    readonly "tm.targetCloud": {
        readonly zh: "图库（画所在文件夹）";
        readonly en: "Gallery (artwork's folder)";
        readonly ja: "ギャラリー（作品のフォルダー）";
        readonly tok: "poki sitelen";
    };
    readonly "tm.exportedCloud": {
        readonly zh: "已导出到云盘：{name}";
        readonly en: "Exported to cloud: {name}";
        readonly ja: "クラウドへエクスポートしました：{name}";
        readonly tok: "mi pana e {name} tawa poki sewi";
    };
    readonly "tm.exportedCloudLocal": {
        readonly zh: "已存本地：{name}（联网后自动上云）";
        readonly en: "Saved locally: {name} (will upload when online)";
        readonly ja: "ローカルに保存：{name}（オンライン時に自動アップロード）";
        readonly tok: "mi awen e {name} lon ilo ni. ilo li kama lon poki sewi la ona li tawa.";
    };
    readonly "tm.exportEncryptedNoCloud": {
        readonly zh: "加密作品不导出明文到云盘——请用「文件」下载";
        readonly en: "Encrypted artwork won't export plaintext to cloud — use \"File\" download instead";
        readonly ja: "暗号化作品は平文をクラウドへ出力しません——「ファイル」でダウンロードしてください";
        readonly tok: "sitelen len li pana ala e open tawa poki sewi. o kepeken nasin lipu.";
    };
    readonly "tm.exportingCloud": {
        readonly zh: "正在导出到云盘…";
        readonly en: "Exporting to cloud…";
        readonly ja: "クラウドへエクスポート中…";
        readonly tok: "mi pana tawa poki sewi…";
    };
    readonly "tm.exportNoGallery": {
        readonly zh: "未连接图库——云盘去向需要先连接图库（文件菜单「连接图库…」）";
        readonly en: "No gallery connected — the cloud destination needs a gallery (File menu → Connect gallery…)";
        readonly ja: "ギャラリー未接続——クラウドへの書き出しには先にギャラリー接続が必要です";
        readonly tok: "poki sitelen li lon ala. o wan e poki sitelen lon lipu nasin.";
    };
    readonly "tm.exportLocalDocNoCloud": {
        readonly zh: "本地文件模式没有云端身份，不导出到云盘——请用「文件」下载";
        readonly en: "Local-file mode has no cloud identity; won't export to cloud — use \"File\" download instead";
        readonly ja: "ローカルファイルモードにはクラウド ID がないため、クラウドへ出力しません——「ファイル」でダウンロードしてください";
        readonly tok: "lipu ni li lon ilo taso. ona li ken ala tawa poki sewi. o kepeken nasin lipu.";
    };
    readonly "tm.configSource": {
        readonly zh: "来源";
        readonly en: "Source";
        readonly ja: "ソース";
        readonly tok: "tan";
    };
    readonly "bl.connected": {
        readonly zh: "已连接";
        readonly en: "Connected";
        readonly ja: "接続済み";
        readonly tok: "toki li lon";
    };
    readonly "bl.connecting": {
        readonly zh: "连接中…";
        readonly en: "Connecting…";
        readonly ja: "接続中…";
        readonly tok: "mi open e toki…";
    };
    readonly "bl.connectBlender": {
        readonly zh: "连接 Blender";
        readonly en: "Connect Blender";
        readonly ja: "Blender に接続";
        readonly tok: "o toki tawa ilo \"Blender\"";
    };
    readonly "bl.localMachine": {
        readonly zh: "本机";
        readonly en: "Local";
        readonly ja: "ローカル";
        readonly tok: "ilo ni";
    };
    readonly "bl.connectedHost": {
        readonly zh: "已连接 {host}";
        readonly en: "Connected {host}";
        readonly ja: "接続済み {host}";
        readonly tok: "toki li lon: {host}";
    };
    readonly "bl.connectedLocal": {
        readonly zh: "已连接 Blender（本机）";
        readonly en: "Connected to Blender (local)";
        readonly ja: "Blender に接続済み（ローカル）";
        readonly tok: "toki li lon: ilo \"Blender\" (ilo ni)";
    };
    readonly "bl.cannotConnectHost": {
        readonly zh: "连不上 {host} —— 确认 Blender 已开端口、该地址可达（如 tailscale serve）";
        readonly en: "Cannot connect to {host} — make sure Blender's port is open and the address is reachable (e.g. tailscale serve)";
        readonly ja: "{host} に接続できません —— Blender がポートを開いていて、そのアドレスに到達可能か確認してください（例：tailscale serve）";
        readonly tok: "mi ken ala toki tawa {host}. o open e lupa toki lon ilo \"Blender\". o lukin e ni: nasin li ken kama.";
    };
    readonly "bl.cannotConnectLocal": {
        readonly zh: "连不上本机 Blender —— 先在 Blender 的 BTP 面板里开启端口";
        readonly en: "Cannot connect to local Blender — open the port in Blender's BTP panel first";
        readonly ja: "ローカルの Blender に接続できません —— まず Blender の BTP パネルでポートを開いてください";
        readonly tok: "mi ken ala toki tawa ilo \"Blender\". o open e lupa toki lon lupa BTP lon tenpo open.";
    };
    readonly "bl.textureListFailed": {
        readonly zh: "拉取贴图列表失败：{error}";
        readonly en: "Failed to fetch texture list: {error}";
        readonly ja: "テクスチャ一覧の取得に失敗：{error}";
        readonly tok: "kama jo pi nimi sitelen li pakala: {error}";
    };
    readonly "bl.connectFirst": {
        readonly zh: "请先连接 Blender";
        readonly en: "Connect to Blender first";
        readonly ja: "先に Blender へ接続してください";
        readonly tok: "o toki tawa ilo \"Blender\" lon tenpo open";
    };
    readonly "bl.usedSelectedTexture": {
        readonly zh: "已用 Blender 选中贴图：{name}";
        readonly en: "Using texture selected in Blender: {name}";
        readonly ja: "Blender で選択中のテクスチャを使用：{name}";
        readonly tok: "mi kepeken e sitelen wile pi ilo \"Blender\": {name}";
    };
    readonly "bl.noSelectedTexture": {
        readonly zh: "Blender 里没有选中贴图";
        readonly en: "No texture selected in Blender";
        readonly ja: "Blender でテクスチャが選択されていません";
        readonly tok: "sitelen wile li lon ala ilo \"Blender\"";
    };
    readonly "bl.readSelectionFailed": {
        readonly zh: "读取选中失败：{error}";
        readonly en: "Failed to read selection: {error}";
        readonly ja: "選択の読み取りに失敗：{error}";
        readonly tok: "lukin pi sitelen wile li pakala: {error}";
    };
    readonly "bl.enterTextureName": {
        readonly zh: "请填贴图名";
        readonly en: "Enter a texture name";
        readonly ja: "テクスチャ名を入力してください";
        readonly tok: "o pana e nimi sitelen";
    };
    readonly "bl.pushing": {
        readonly zh: "正在推送到 Blender…";
        readonly en: "Pushing to Blender…";
        readonly ja: "Blender へ送信中…";
        readonly tok: "mi pana tawa ilo \"Blender\"…";
    };
    readonly "bl.pushed": {
        readonly zh: "已推送「{name}」到 Blender";
        readonly en: "Pushed \"{name}\" to Blender";
        readonly ja: "「{name}」を Blender へ送信しました";
        readonly tok: "pana li pini: \"{name}\" li lon ilo \"Blender\"";
    };
    readonly "bl.withReference": {
        readonly zh: "（含参考图）";
        readonly en: " (with reference)";
        readonly ja: "（参考画像を含む）";
        readonly tok: " (sitelen lukin kin)";
    };
    readonly "bl.pushFailed": {
        readonly zh: "推送失败：{error}";
        readonly en: "Push failed: {error}";
        readonly ja: "送信に失敗：{error}";
        readonly tok: "pana li pakala: {error}";
    };
    readonly "bl.layerLimit": {
        readonly zh: "图层已达上限（{max}）";
        readonly en: "Layer limit reached ({max})";
        readonly ja: "レイヤー数が上限に達しました（{max}）";
        readonly tok: "lipu li mute sewi ({max})";
    };
    readonly "bl.pulling": {
        readonly zh: "正在从 Blender 拉取…";
        readonly en: "Pulling from Blender…";
        readonly ja: "Blender から取得中…";
        readonly tok: "mi kama jo tan ilo \"Blender\"…";
    };
    readonly "bl.pulled": {
        readonly zh: "已拉取「{name}」→ {target}";
        readonly en: "Pulled \"{name}\" → {target}";
        readonly ja: "「{name}」を{target}へ取得しました";
        readonly tok: "kama jo li pini: \"{name}\" → {target}";
    };
    readonly "bl.newLayer": {
        readonly zh: "新图层";
        readonly en: "New layer";
        readonly ja: "新規レイヤー";
        readonly tok: "lipu sin";
    };
    readonly "bl.currentLayer": {
        readonly zh: "当前图层";
        readonly en: "Current layer";
        readonly ja: "現在のレイヤー";
        readonly tok: "lipu ni";
    };
    readonly "bl.pullFailed": {
        readonly zh: "拉取失败：{error}";
        readonly en: "Pull failed: {error}";
        readonly ja: "取得に失敗：{error}";
        readonly tok: "kama jo li pakala: {error}";
    };
    readonly "bl.overwriteCurrent": {
        readonly zh: "覆盖当前";
        readonly en: "Overwrite current";
        readonly ja: "現在を上書き";
        readonly tok: "lipu ni (insa pini li weka)";
    };
    readonly "bl.mergedCanvas": {
        readonly zh: "合并画布";
        readonly en: "Merged canvas";
        readonly ja: "統合キャンバス";
        readonly tok: "wan pi lipu ale";
    };
    readonly "bl.activeLayerGroup": {
        readonly zh: "当前图层组";
        readonly en: "Current layer group";
        readonly ja: "現在のレイヤーグループ";
        readonly tok: "kulupu ni";
    };
    readonly "bl.plusRef": {
        readonly zh: " · +参考";
        readonly en: " · +ref";
        readonly ja: " · +参考";
        readonly tok: " · sitelen lukin kin";
    };
    readonly "bl.panelTitle": {
        readonly zh: "Blender 同步";
        readonly en: "Blender Sync";
        readonly ja: "Blender 同期";
        readonly tok: "kama sama pi ilo \"Blender\"";
    };
    readonly "bl.close": {
        readonly zh: "关闭";
        readonly en: "Close";
        readonly ja: "閉じる";
        readonly tok: "pini";
    };
    readonly "bl.remoteUrlPlaceholder": {
        readonly zh: "远程地址（留空 = 本机 127.0.0.1）";
        readonly en: "Remote address (blank = local 127.0.0.1)";
        readonly ja: "リモートアドレス（空欄 = ローカル 127.0.0.1）";
        readonly tok: "nasin pi ilo ante (ala = ilo ni)";
    };
    readonly "bl.remoteUrlTitle": {
        readonly zh: "另一台设备：填能连到 Blender 的 HTTPS 地址，例如 tailscale serve 的 https://pc.tailnet.ts.net";
        readonly en: "Another device: enter an HTTPS address that reaches Blender, e.g. tailscale serve's https://pc.tailnet.ts.net";
        readonly ja: "別のデバイス：Blender に到達できる HTTPS アドレスを入力（例：tailscale serve の https://pc.tailnet.ts.net）";
        readonly tok: "sina kepeken e ilo ante la o pana e nasin HTTPS. ona li wile ken kama tawa ilo \"Blender\".";
    };
    readonly "bl.textureNameLabel": {
        readonly zh: "贴图名（= 标识）";
        readonly en: "Texture name (= identifier)";
        readonly ja: "テクスチャ名（= 識別子）";
        readonly tok: "nimi sitelen";
    };
    readonly "bl.imageNamePlaceholder": {
        readonly zh: "image 名字";
        readonly en: "image name";
        readonly ja: "image 名";
        readonly tok: "nimi \"image\"";
    };
    readonly "bl.useSelBtn": {
        readonly zh: "选中";
        readonly en: "Selected";
        readonly ja: "選択中";
        readonly tok: "sitelen wile";
    };
    readonly "bl.useSelTitle": {
        readonly zh: "用 Blender 当前选中";
        readonly en: "Use Blender's current selection";
        readonly ja: "Blender の現在の選択を使用";
        readonly tok: "o kepeken e sitelen wile pi ilo \"Blender\"";
    };
    readonly "bl.refreshBtn": {
        readonly zh: "刷新";
        readonly en: "Refresh";
        readonly ja: "更新";
        readonly tok: "o lukin sin";
    };
    readonly "bl.refreshTitle": {
        readonly zh: "刷新贴图列表";
        readonly en: "Refresh texture list";
        readonly ja: "テクスチャ一覧を更新";
        readonly tok: "o lukin sin e nimi sitelen ale";
    };
    readonly "bl.pullTextureLabel": {
        readonly zh: "拉取贴图";
        readonly en: "Pull texture";
        readonly ja: "テクスチャを取得";
        readonly tok: "o kama jo e sitelen";
    };
    readonly "bl.pullSettingsTitle": {
        readonly zh: "拉取设置";
        readonly en: "Pull settings";
        readonly ja: "取得設定";
        readonly tok: "nasin pi kama jo";
    };
    readonly "bl.pullToTitle": {
        readonly zh: "拉到";
        readonly en: "Pull to";
        readonly ja: "取得先";
        readonly tok: "tawa";
    };
    readonly "bl.newLayerRadio": {
        readonly zh: "新建图层";
        readonly en: "Create new layer";
        readonly ja: "新規レイヤーを作成";
        readonly tok: "lipu sin";
    };
    readonly "bl.overwriteCurrentLayer": {
        readonly zh: "覆盖当前图层";
        readonly en: "Overwrite current layer";
        readonly ja: "現在のレイヤーを上書き";
        readonly tok: "lipu ni (insa pini li weka)";
    };
    readonly "bl.pushTextureLabel": {
        readonly zh: "推送贴图";
        readonly en: "Push texture";
        readonly ja: "テクスチャを送信";
        readonly tok: "o pana e sitelen";
    };
    readonly "bl.pushSettingsTitle": {
        readonly zh: "推送设置";
        readonly en: "Push settings";
        readonly ja: "送信設定";
        readonly tok: "nasin pana";
    };
    readonly "bl.pushSourceTitle": {
        readonly zh: "推送来源";
        readonly en: "Push source";
        readonly ja: "送信元";
        readonly tok: "tan";
    };
    readonly "bl.activeLayerOrGroup": {
        readonly zh: "当前图层 / 组";
        readonly en: "Current layer / group";
        readonly ja: "現在のレイヤー / グループ";
        readonly tok: "lipu ni / kulupu ni";
    };
    readonly "bl.buildRefAfterPush": {
        readonly zh: "推送后建/更新参考图";
        readonly en: "Create/update reference after push";
        readonly ja: "送信後に参考画像を作成/更新";
        readonly tok: "pana la sitelen lukin li kama sin";
    };
    readonly "bl.sizeLabel": {
        readonly zh: "尺寸（拉伸贴合，空 = doc 尺寸）";
        readonly en: "Size (stretch to fit, blank = doc size)";
        readonly ja: "サイズ（引き伸ばして合わせる、空欄 = doc サイズ）";
        readonly tok: "suli (ala = suli supa)";
    };
    readonly "bl.widthPlaceholder": {
        readonly zh: "宽";
        readonly en: "W";
        readonly ja: "幅";
        readonly tok: "poka";
    };
    readonly "bl.heightPlaceholder": {
        readonly zh: "高";
        readonly en: "H";
        readonly ja: "高さ";
        readonly tok: "sewi";
    };
    readonly "bl.sizePresetAria": {
        readonly zh: "尺寸预设";
        readonly en: "Size preset";
        readonly ja: "サイズプリセット";
        readonly tok: "suli open";
    };
    readonly "bl.presetPlaceholder": {
        readonly zh: "预设…";
        readonly en: "Preset…";
        readonly ja: "プリセット…";
        readonly tok: "suli open…";
    };
    readonly "bl.presetDocSize": {
        readonly zh: "原尺寸";
        readonly en: "Original size";
        readonly ja: "元のサイズ";
        readonly tok: "suli supa";
    };
    readonly "bl.presetFit512": {
        readonly zh: "比例 ≤512";
        readonly en: "Ratio ≤512";
        readonly ja: "比率 ≤512";
        readonly tok: "sama supa · ≤512";
    };
    readonly "bl.presetFit1024": {
        readonly zh: "比例 ≤1024";
        readonly en: "Ratio ≤1024";
        readonly ja: "比率 ≤1024";
        readonly tok: "sama supa · ≤1024";
    };
    readonly "bl.presetFit2048": {
        readonly zh: "比例 ≤2048";
        readonly en: "Ratio ≤2048";
        readonly ja: "比率 ≤2048";
        readonly tok: "sama supa · ≤2048";
    };
    readonly "bl.presetSquare256": {
        readonly zh: "方 256²";
        readonly en: "Square 256²";
        readonly ja: "正方 256²";
        readonly tok: "leko 256²";
    };
    readonly "bl.presetSquare512": {
        readonly zh: "方 512²";
        readonly en: "Square 512²";
        readonly ja: "正方 512²";
        readonly tok: "leko 512²";
    };
    readonly "bl.presetSquare1024": {
        readonly zh: "方 1024²";
        readonly en: "Square 1024²";
        readonly ja: "正方 1024²";
        readonly tok: "leko 1024²";
    };
    readonly "bl.presetSquare2048": {
        readonly zh: "方 2048²";
        readonly en: "Square 2048²";
        readonly ja: "正方 2048²";
        readonly tok: "leko 2048²";
    };
    readonly "gs.footUsage": {
        readonly zh: "作品占用：{size}（{count} 件）";
        readonly en: "Artwork usage: {size} ({count} items)";
        readonly ja: "作品の使用量：{size}（{count} 件）";
        readonly tok: "suli awen: {size} ({count} sitelen)";
    };
    readonly "gs.footUsageTitle": {
        readonly zh: "浏览器分配上限约 {size}；当前 {pct}% 已用（含 SW 缓存等）";
        readonly en: "Browser allocation cap ~{size}; {pct}% used now (incl. SW cache, etc.)";
        readonly ja: "ブラウザ割り当て上限は約 {size}；現在 {pct}% 使用中（SW キャッシュ等を含む）";
        readonly tok: "ilo lukin li pana e poki pi suli {size}. {pct}% li kepeken.";
    };
    readonly "gs.usedSuffix": {
        readonly zh: " · 已用 {pct}%";
        readonly en: " · {pct}% used";
        readonly ja: " · {pct}% 使用";
        readonly tok: " · {pct}% li kepeken";
    };
    readonly "gs.usageUnknown": {
        readonly zh: "占用：未知";
        readonly en: "Usage: unknown";
        readonly ja: "使用量：不明";
        readonly tok: "suli awen: mi sona ala";
    };
    readonly "gm.connectEntry": {
        readonly zh: "连接图库…";
        readonly en: "Connect gallery…";
        readonly ja: "ギャラリーを接続…";
        readonly tok: "o wan e poki sitelen…";
    };
    readonly "gm.disconnectEntry": {
        readonly zh: "断开连接";
        readonly en: "Disconnect";
        readonly ja: "接続を解除";
        readonly tok: "o weka e wan";
    };
    readonly "gm.switchEntry": {
        readonly zh: "切换图库…";
        readonly en: "Switch gallery…";
        readonly ja: "ギャラリーを切り替え…";
        readonly tok: "o ante e poki sitelen…";
    };
    readonly "gm.chooseSource": {
        readonly zh: "选择要连接的来源";
        readonly en: "Choose a source to connect";
        readonly ja: "接続先を選んでください";
        readonly tok: "o wan e poki seme?";
    };
    readonly "gm.connectOneDrive": {
        readonly zh: "连接 OneDrive…";
        readonly en: "Connect OneDrive…";
        readonly ja: "OneDrive を接続…";
        readonly tok: "o wan e OneDrive…";
    };
    readonly "gm.connectFolder": {
        readonly zh: "连接本地文件夹…";
        readonly en: "Connect local folder…";
        readonly ja: "ローカルフォルダーを接続…";
        readonly tok: "o wan e poki lipu lon ilo ni…";
    };
    readonly "gm.connectTitle": {
        readonly zh: "连接图库";
        readonly en: "Connect a gallery";
        readonly ja: "ギャラリーを接続";
        readonly tok: "o wan e poki sitelen";
    };
    readonly "gm.srcOneDrive": {
        readonly zh: "OneDrive";
        readonly en: "OneDrive";
        readonly ja: "OneDrive";
        readonly tok: "OneDrive";
    };
    readonly "gm.historyCaption": {
        readonly zh: "最近连接过的：";
        readonly en: "Recently connected:";
        readonly ja: "最近接続したもの：";
        readonly tok: "poki pi tenpo poka:";
    };
    readonly "gm.forgetTitle": {
        readonly zh: "忘记「{label}」？";
        readonly en: "Forget \"{label}\"?";
        readonly ja: "「{label}」を一覧から削除しますか？";
        readonly tok: "o weka e \"{label}\" tan lipu?";
    };
    readonly "gm.forgetMsg": {
        readonly zh: "只从这台设备的名册移除，不动图库本身的文件。";
        readonly en: "Removes it from this device's list only; gallery files are untouched.";
        readonly ja: "この端末の一覧から削除するだけで、ギャラリーのファイルには触れません。";
        readonly tok: "ni li weka e nimi taso. lipu li awen pona";
    };
    readonly "gm.forgotten": {
        readonly zh: "已忘记 {label}";
        readonly en: "Forgot {label}";
        readonly ja: "{label} を一覧から削除しました";
        readonly tok: "mi weka e {label} tan lipu";
    };
    readonly "gm.forgetHint": {
        readonly zh: "忘记（不动文件）";
        readonly en: "Forget (files untouched)";
        readonly ja: "一覧から削除（ファイルはそのまま）";
        readonly tok: "o weka e nimi taso";
    };
    readonly "gm.forgetDirtyWarn": {
        readonly zh: "⚠ 该图库还有 {n} 张画未上云（缓存留在本机，重新连接后可继续上传）。";
        readonly en: "⚠ {n} paintings in that gallery are not yet uploaded (cache stays on this device; reconnect later to resume uploading).";
        readonly ja: "⚠ そのギャラリーには未アップロードの絵が {n} 枚あります（キャッシュは端末に残り、再接続で再開できます）。";
        readonly tok: "⚠ sitelen {n} li lon poki sewi ala. ona li awen lon ilo ni";
    };
    readonly "gm.fileProtoCloudHelp": {
        readonly zh: "单文件直接双击打开（file://）时，微软登录用不了——需要一个本地 http 环境。逃生舱：在这个文件所在的文件夹打开命令行，运行\n\n    python -m http.server 8000\n\n然后用浏览器打开 http://localhost:8000/{file} 再连接 OneDrive。（本地文件夹图库不受影响，可以直接用。）";
        readonly en: "Opened directly from disk (file://), Microsoft sign-in cannot work — it needs a local http origin. Escape hatch: open a terminal in this file's folder and run\n\n    python -m http.server 8000\n\nthen open http://localhost:8000/{file} in your browser and connect OneDrive there. (Local folder galleries are unaffected.)";
        readonly ja: "ファイルを直接開いた状態（file://）では Microsoft サインインは使えません——ローカル http 環境が必要です。このファイルのフォルダーでターミナルを開き、\n\n    python -m http.server 8000\n\nを実行し、ブラウザで http://localhost:8000/{file} を開いてから OneDrive に接続してください。（ローカルフォルダーのギャラリーはそのまま使えます。）";
        readonly tok: "lipu li open tan ilo la sina ken ala kepeken OneDrive. o open e ilo toki lon poki pi lipu ni. o kepeken: python -m http.server 8000. o open e http://localhost:8000/{file}. poki lipu li ken awen.";
    };
    readonly "rn.title": {
        readonly zh: "「{name}」云端那份和这台的对不上";
        readonly en: "“{name}”: the cloud copy does not match this device";
        readonly ja: "「{name}」：クラウドの版がこの端末と合いません";
        readonly tok: "{name}: lipu lon kon li sama ala lipu lon ilo ni";
    };
    readonly "rn.body.diverged": {
        readonly zh: "你要把「{from}」改名成「{to}」，但云端的「{from}」被别的设备改过、这台的改动还没传上去。新名字「{to}」会传上去；云端那份旧的要搬进回收站（能恢复），还是留着（两份都在）？";
        readonly en: "You are renaming “{from}” to “{to}”, but the cloud copy of “{from}” was changed on another device and this device's edits are not uploaded. “{to}” will be uploaded; should the old cloud copy go to the trash (recoverable) or stay (both kept)?";
        readonly ja: "「{from}」を「{to}」に改名しますが、クラウドの「{from}」は別の端末で変更されており、この端末の変更は未送信です。「{to}」は送信します。クラウドの旧版はゴミ箱へ（復元可）、それとも残しますか（両方残る）？";
        readonly tok: "sina ante e nimi {from} tawa {to}. taso ilo ante li ante e {from} lon kon, en ilo ni li pana ala e ante sina. mi pana e {to}. lipu majuna lon kon li tawa poki weka (sina ken kama jo sin e ona) anu awen (lipu tu li lon)?";
    };
    readonly "rn.body.unknown": {
        readonly zh: "你要把「{from}」改名成「{to}」，但这台不知道自己这份是从云端哪一版改出来的。新名字「{to}」会传上去；云端那份旧的要搬进回收站（能恢复），还是留着（两份都在）？";
        readonly en: "You are renaming “{from}” to “{to}”, but this device cannot tell which cloud version its copy came from. “{to}” will be uploaded; should the old cloud copy go to the trash (recoverable) or stay (both kept)?";
        readonly ja: "「{from}」を「{to}」に改名しますが、この端末の版がクラウドのどの版から来たのか分かりません。「{to}」は送信します。クラウドの旧版はゴミ箱へ（復元可）、それとも残しますか（両方残る）？";
        readonly tok: "sina ante e nimi {from} tawa {to}. taso ilo ni li sona ala e ni: lipu ni li kama tan lipu seme lon kon. mi pana e {to}. lipu majuna lon kon li tawa poki weka (sina ken kama jo sin e ona) anu awen (lipu tu li lon)?";
    };
    readonly "rn.note": {
        readonly zh: "搬进回收站不是删除，随时能恢复。取消 = 不改名，什么都不动。";
        readonly en: "Trash is not delete; it can be restored any time. Cancel = no rename, nothing changes.";
        readonly ja: "ゴミ箱は削除ではなく、いつでも復元できます。キャンセル＝改名せず何も変えません。";
        readonly tok: "poki weka li weka ala: sina ken kama jo sin e ona. o pini = nimi li ante ala, ala li ante.";
    };
    readonly "rn.act.trash": {
        readonly zh: "搬走旧的（进回收站）";
        readonly en: "Move the old one to trash";
        readonly ja: "旧版をゴミ箱へ";
        readonly tok: "o pana e lipu majuna tawa poki weka";
    };
    readonly "rn.act.keep": {
        readonly zh: "留着旧的";
        readonly en: "Keep the old one";
        readonly ja: "旧版を残す";
        readonly tok: "o awen e lipu majuna";
    };
    readonly "gm.cloudOnSiteSub": {
        readonly zh: "去官网 {site}";
        readonly en: "Use it at {site}";
        readonly ja: "{site} で使えます";
        readonly tok: "o kepeken lon {site}";
    };
    readonly "gm.cloudOnSiteHelp": {
        readonly zh: "这一份连不了 OneDrive（微软登录回不到这里）。要用网盘，去官网 {site}。";
        readonly en: "This copy can't connect OneDrive (Microsoft sign-in can't come back here). For cloud drives, use {site}.";
        readonly ja: "このコピーは OneDrive に接続できません（Microsoft のサインインがここに戻れません）。クラウドを使うには {site} へ。";
        readonly tok: "lipu ni li ken ala kepeken OneDrive. sina wile e ni la o tawa {site}.";
    };
    readonly "boot.siteHintNoFolder": {
        readonly zh: "这一份连不了网盘：作品存成下载的文件，开作品就选文件。完整版在 {site}。";
        readonly en: "This copy can't use cloud drives: works save as downloaded files, and you open them by picking a file. The full version is at {site}.";
        readonly ja: "このコピーはクラウドを使えません。作品はダウンロードしたファイルとして保存し、開くときはファイルを選びます。完全版は {site}。";
        readonly tok: "lipu ni li ken ala kepeken poki kon. sitelen sina li awen lon lipu pi ilo sina. ilo ale li lon {site}.";
    };
    readonly "boot.siteHintFolder": {
        readonly zh: "这一份连不了网盘：作品可以放在本地文件夹图库，或存成下载的文件。完整版在 {site}。";
        readonly en: "This copy can't use cloud drives: keep works in a local folder gallery or save them as downloaded files. The full version is at {site}.";
        readonly ja: "このコピーはクラウドを使えません。作品はローカルフォルダーのギャラリーか、ダウンロードしたファイルに保存できます。完全版は {site}。";
        readonly tok: "lipu ni li ken ala kepeken poki kon. sitelen sina li ken awen lon poki lipu pi ilo sina. ilo ale li lon {site}.";
    };
    readonly "boot.storageBlocked": {
        readonly zh: "这个浏览器我们没测过：在这里存不住设置和崩溃备份（关页就没了），作品记得存成文件。遇到问题请到 {issues} 告诉我们。";
        readonly en: "We haven't tested this browser: it can't keep settings or crash backups here (they're gone when you close the page), so save your work as files. Please report problems at {issues}.";
        readonly ja: "このブラウザは未検証です。ここでは設定とクラッシュ時のバックアップを保存できません（ページを閉じると消えます）。作品はファイルとして保存してください。問題は {issues} へお知らせください。";
        readonly tok: "mi lukin ala e ilo lukin ni. lon ni la ona li ken ala awen e nasin sina e lipu pi pakala (sina pini e lipu la ona li weka). o awen e sitelen sina lon lipu. ike li lon la o toki tawa mi lon {issues}.";
    };
    readonly "boot.reportIssue": {
        readonly zh: "去报告";
        readonly en: "Report";
        readonly ja: "報告する";
        readonly tok: "o toki";
    };
    readonly "gm.srcFolder": {
        readonly zh: "本地文件夹";
        readonly en: "Local folder";
        readonly ja: "ローカルフォルダー";
        readonly tok: "poki lipu lon ilo ni";
    };
    readonly "gm.current": {
        readonly zh: "当前图库：{label}（{src}）";
        readonly en: "Current gallery: {label} ({src})";
        readonly ja: "現在のギャラリー：{label}（{src}）";
        readonly tok: "poki sitelen lon tenpo ni: {label} ({src})";
    };
    readonly "gm.offlineSuffix": {
        readonly zh: " · 已离线";
        readonly en: " · offline";
        readonly ja: " · オフライン";
        readonly tok: " · weka";
    };
    readonly "gm.closeDocFirst": {
        readonly zh: "先关闭当前画，再切换或卸下图库";
        readonly en: "Close the current painting before switching or detaching the gallery";
        readonly ja: "ギャラリーを切り替える前に、現在の絵を閉じてください";
        readonly tok: "o pini e sitelen ni. o ante e poki sitelen lon tenpo kama";
    };
    readonly "pushAll.askOnly": {
        readonly zh: "有 {a} 份只在这台设备，现在传上去？";
        readonly en: "{a} only on this device. Upload now?";
        readonly ja: "{a} 件はこの端末にしかありません。今アップロードしますか？";
        readonly tok: "sitelen {a} li lon ilo ni taso. o pana ala pana?";
    };
    readonly "pushAll.askMixed": {
        readonly zh: "有 {a} 份只在这台设备，还有 {c} 份改过没传。现在全传？";
        readonly en: "{a} only on this device, and {c} changed but not uploaded. Upload all now?";
        readonly ja: "{a} 件はこの端末にしかなく、ほかに {c} 件は変更後未アップロードです。今すべてアップロードしますか？";
        readonly tok: "sitelen {a} li lon ilo ni taso. sitelen {c} li ante li tawa ala. o pana ale ala pana?";
    };
    readonly "pushAll.askNote": {
        readonly zh: "别的设备改过的不会被盖掉，会留给你选。";
        readonly en: "Anything changed on another device won't be overwritten; you get to choose.";
        readonly ja: "ほかの端末で変更されたものは上書きされません。あとで選べます。";
        readonly tok: "ilo ante li ante e ijo la mi weka ala e ona. sina ken wile.";
    };
    readonly "pushAll.now": {
        readonly zh: "现在传";
        readonly en: "Upload now";
        readonly ja: "今アップロード";
        readonly tok: "o pana";
    };
    readonly "pushAll.later": {
        readonly zh: "稍后";
        readonly en: "Later";
        readonly ja: "あとで";
        readonly tok: "tenpo kama";
    };
    readonly "pushAll.stillLocal": {
        readonly zh: "{n} 份改过的还只在这台设备上{names}";
        readonly en: "{n} edited, still only on this device{names}";
        readonly ja: "変更した {n} 件はまだこの端末にしかありません{names}";
        readonly tok: "sitelen {n} li lon ilo ni taso{names}";
    };
    readonly "pushAll.stillLocalOpenToo": {
        readonly zh: "；传的话连正在画的这份一起";
        readonly en: "; uploading also includes the one you're drawing";
        readonly ja: "。アップロードすると、いま描いているものも一緒に送ります";
        readonly tok: ". sina pana la sitelen ni kin li tawa";
    };
    readonly "pushAll.upload": {
        readonly zh: "传上去";
        readonly en: "Upload";
        readonly ja: "アップロード";
        readonly tok: "o pana";
    };
    readonly "pushAll.notNow": {
        readonly zh: "以后再说";
        readonly en: "Not now";
        readonly ja: "あとで";
        readonly tok: "tenpo kama";
    };
    readonly "pushAll.kept": {
        readonly zh: "{n} 份留在这台设备上，图库「要处理」里看得见";
        readonly en: "{n} stay on this device, in the gallery's to-handle list";
        readonly ja: "{n} 件はこの端末に残ります。ギャラリーの「対応が必要」で確認できます";
        readonly tok: "sitelen {n} li awen lon ilo ni. ona li lon lipu pali";
    };
    readonly "pushAll.allDone": {
        readonly zh: "{n} 份都传上去了";
        readonly en: "All {n} uploaded";
        readonly ja: "{n} 件すべてアップロードしました";
        readonly tok: "sitelen {n} ale li tawa poki sewi";
    };
    readonly "pushAll.partial": {
        readonly zh: "传上去 {pushed} 份，还有 {left} 份没传成{names}：别的设备改过的要你选，网络问题的之后再试。";
        readonly en: "Uploaded {pushed}; {left} not uploaded{names}. Ones changed on another device need your choice; network problems retry later.";
        readonly ja: "{pushed} 件アップロード、{left} 件は未完了{names}。ほかの端末で変更されたものは選んでください。通信の問題はあとで再試行します。";
        readonly tok: "mi pana e {pushed}. {left} li tawa ala{names}.";
    };
    readonly "pushAll.ok": {
        readonly zh: "去处理";
        readonly en: "Resolve them";
        readonly ja: "対応する";
        readonly tok: "o pona e ona";
    };
    readonly "pushAll.done": {
        readonly zh: "已传上 {n} 张";
        readonly en: "Uploaded {n}";
        readonly ja: "{n} 枚を送信しました";
        readonly tok: "sitelen {n} li lon poki sewi";
    };
    readonly "pushAll.failed": {
        readonly zh: "{n} 张没传上（离线或撞名），在图库里「处理…」";
        readonly en: "{n} not uploaded (offline or name clash) — use “Resolve…” in the gallery";
        readonly ja: "{n} 枚は送信できませんでした（オフラインまたは同名）。ギャラリーの「処理…」で対応してください";
        readonly tok: "sitelen {n} li lon ala poki sewi. o pona e ona lon tomo sitelen.";
    };
    readonly "gm.dirtyTitle": {
        readonly zh: "有 {n} 张画未上云";
        readonly en: "{n} paintings not yet uploaded";
        readonly ja: "未アップロードの絵が {n} 枚あります";
        readonly tok: "sitelen {n} li lon poki sewi ala";
    };
    readonly "gm.dirtyMsg": {
        readonly zh: "切换后它们留在本机缓存，回到此图库时继续上传。注意：浏览器可能清除本机缓存，缓存不是保险箱——建议先下载备份。";
        readonly en: "They stay in this device's cache and upload when you return. Note: the browser may evict local cache — it is not a safe. Consider downloading backups first.";
        readonly ja: "この端末のキャッシュに残り、戻ったときにアップロードされます。注意：ブラウザはキャッシュを削除することがあります。先にバックアップのダウンロードをおすすめします。";
        readonly tok: "ona li awen lon ilo ni. taso ilo li ken weka e ona. o kama jo e ona lon lipu awen";
    };
    readonly "gm.dirtyBackup": {
        readonly zh: "下载备份";
        readonly en: "Download backups";
        readonly ja: "バックアップをダウンロード";
        readonly tok: "o kama jo e lipu awen";
    };
    readonly "gm.dirtyForce": {
        readonly zh: "仍要切换";
        readonly en: "Switch anyway";
        readonly ja: "それでも切り替える";
        readonly tok: "o ante kin";
    };
    readonly "gm.dirtyAllPushed": {
        readonly zh: "已全部上传，继续切换";
        readonly en: "All uploaded — continuing";
        readonly ja: "すべてアップロードしました。続行します";
        readonly tok: "ale li lon poki sewi. mi awen pali";
    };
    readonly "gm.backupDone": {
        readonly zh: "已下载 {n} 份备份";
        readonly en: "Downloaded {n} backups";
        readonly ja: "バックアップを {n} 件ダウンロードしました";
        readonly tok: "mi kama jo e lipu awen {n}";
    };
    readonly "gm.seedTitle": {
        readonly zh: "新图库的笔刷与设置";
        readonly en: "Brushes & settings for the new gallery";
        readonly ja: "新しいギャラリーのブラシと設定";
        readonly tok: "ilo sitelen pi poki sin";
    };
    readonly "gm.seedMsg": {
        readonly zh: "「继承」拷贝一份当前笔刷与设置，此后各自独立；「出厂全新」从内置默认起步。";
        readonly en: "\"Inherit\" copies your current brushes & settings (independent afterwards); \"factory fresh\" starts from built-in defaults.";
        readonly ja: "「引き継ぐ」は現在のブラシと設定をコピー（以後は独立）。「新規」は内蔵デフォルトから始めます。";
        readonly tok: "\"kama jo\" li pali e kopi. \"sin\" li open tan lawa open";
    };
    readonly "gm.seedInherit": {
        readonly zh: "继承当前笔刷与设置";
        readonly en: "Inherit current brushes & settings";
        readonly ja: "現在のブラシと設定を引き継ぐ";
        readonly tok: "o kama jo e ilo sitelen ni";
    };
    readonly "gm.seedFresh": {
        readonly zh: "出厂全新";
        readonly en: "Factory fresh";
        readonly ja: "新規（デフォルト）";
        readonly tok: "sin";
    };
    readonly "gm.alreadyCurrent": {
        readonly zh: "已经是当前图库";
        readonly en: "Already the current gallery";
        readonly ja: "すでに現在のギャラリーです";
        readonly tok: "ni li poki sitelen lon tenpo ni";
    };
    readonly "gm.switched": {
        readonly zh: "已切换到 {label}";
        readonly en: "Switched to {label}";
        readonly ja: "{label} に切り替えました";
        readonly tok: "mi ante tawa {label}";
    };
    readonly "gm.disconnected": {
        readonly zh: "已断开图库连接（画布与图库文件不受影响）";
        readonly en: "Gallery disconnected (canvas and gallery files untouched)";
        readonly ja: "ギャラリーの接続を解除しました（キャンバスとファイルはそのまま）";
        readonly tok: "wan pi poki sitelen li weka. sitelen li awen pona";
    };
    readonly "fr.menuItem": {
        readonly zh: "还原出厂设置…";
        readonly en: "Factory reset…";
        readonly ja: "出荷時設定にリセット…";
        readonly tok: "o sin e ilo ni…";
    };
    readonly "fr.introTitle": {
        readonly zh: "还原出厂设置";
        readonly en: "Factory reset";
        readonly ja: "出荷時設定にリセット";
        readonly tok: "o sin e ilo ni";
    };
    readonly "fr.introMsg": {
        readonly zh: "删除这台设备上的全部本地数据：图库缓存、设置、崩溃快照、恢复档。云端与磁盘上的作品文件不受影响。";
        readonly en: "Deletes all local data on this device: gallery caches, settings, crash snapshots, revert history. Files in the cloud or on disk are untouched.";
        readonly ja: "この端末のローカルデータ（ギャラリーキャッシュ・設定・クラッシュスナップショット・復元履歴）をすべて削除します。クラウドやディスク上の作品ファイルは影響を受けません。";
        readonly tok: "ni li weka e sona ale lon ilo ni. sitelen lon poki sewi anu lon lipu ilo li awen pona.";
    };
    readonly "fr.introDirty": {
        readonly zh: "有 {n} 份作品还没传上云端，会一起删掉，不会留逃生副本。";
        readonly en: "{n} artwork(s) are not uploaded yet; they will be deleted too, with no escape copy.";
        readonly ja: "{n} 件の作品がまだクラウドに送信されていません。これらも一緒に削除され、退避コピーは作りません。";
        readonly tok: "sitelen {n} li lon ala poki sewi. ona li moli kin. mi pali ala e sitelen awen.";
    };
    readonly "fr.introNoDirty": {
        readonly zh: "没有还没传上云端的作品。";
        readonly en: "No artwork is waiting to be uploaded.";
        readonly ja: "未送信の作品はありません。";
        readonly tok: "sitelen ale li lon poki sewi.";
    };
    readonly "fr.introOpenUnsaved": {
        readonly zh: "当前画作还没保存的改动也会丢。";
        readonly en: "Unsaved changes in the open artwork will be lost as well.";
        readonly ja: "開いている作品の未保存の変更も失われます。";
        readonly tok: "ante pi awen ala pi sitelen ni li moli kin.";
    };
    readonly "fr.consentPhrase": {
        readonly zh: "删除全部本地数据";
        readonly en: "DELETE ALL LOCAL DATA";
        readonly ja: "ローカルデータをすべて削除";
        readonly tok: "o weka e sona ale";
    };
    readonly "fr.consentPrompt": {
        readonly zh: "输入「{phrase}」以确认（逐字）";
        readonly en: "Type \"{phrase}\" to confirm (exactly)";
        readonly ja: "「{phrase}」と入力して確認（一字一句）";
        readonly tok: "o sitelen e \"{phrase}\" tawa ken";
    };
    readonly "fr.mismatch": {
        readonly zh: "输入不匹配，已取消";
        readonly en: "Input didn't match — cancelled";
        readonly ja: "入力が一致しません。キャンセルしました";
        readonly tok: "sitelen li sama ala. mi pini";
    };
    readonly "fr.blocked": {
        readonly zh: "有 {n} 个库被其他标签页占用——关闭其他 WeebPaint 标签页后重试";
        readonly en: "{n} database(s) are held open by another tab — close other WeebPaint tabs and retry";
        readonly ja: "{n} 個のデータベースが他のタブに使用されています。他の WeebPaint タブを閉じて再試行してください";
        readonly tok: "lupa ante li kepeken e poki {n}. o pini e lupa ante. o sin e ni";
    };
    readonly "fr.doneClean": {
        readonly zh: "已清空并验证归零（删除 {db} 个库 / {ls} 个键）。即将重新加载。";
        readonly en: "Wiped and verified zero residue ({db} databases / {ls} keys removed). Reloading.";
        readonly ja: "削除してゼロを確認しました（データベース {db} 件 / キー {ls} 件）。再読み込みします。";
        readonly tok: "mi weka e ale ({db} poki / {ls} nimi). mi open sin.";
    };
    readonly "fr.residue": {
        readonly zh: "清理完成但扫到残留（库 {db} / 键 {ls}）——重新加载后可重跑一次";
        readonly en: "Wiped, but residue remains ({db} databases / {ls} keys) — reload and run again";
        readonly ja: "削除しましたが残留があります（データベース {db} / キー {ls}）。再読み込み後にもう一度実行してください";
        readonly tok: "ijo lili li awen ({db} poki / {ls} nimi). o open sin. o sin e ni";
    };
    readonly "br.resetPhrase": {
        readonly zh: "还原笔刷";
        readonly en: "RESET BRUSHES";
        readonly ja: "ブラシをリセット";
        readonly tok: "o sin e ilo sitelen";
    };
    readonly "br.resetConsentPrompt": {
        readonly zh: "这会用内置笔刷覆盖同名笔刷。输入「{phrase}」以确认。";
        readonly en: "This overwrites same-named brushes with the built-ins. Type \"{phrase}\" to confirm.";
        readonly ja: "同名のブラシを内蔵ブラシで上書きします。「{phrase}」と入力して確認してください。";
        readonly tok: "ni li ante e ilo sitelen sama. o sitelen e \"{phrase}\" tawa ken.";
    };
    readonly "gs.createdTransient": {
        readonly zh: "已新建画布 {w}×{h}（未保存·无家——保存时选择去处）";
        readonly en: "New canvas {w}×{h} (unsaved, no home — choose where to save it later)";
        readonly ja: "新しいキャンバス {w}×{h}（未保存・保存時に保存先を選択）";
        readonly tok: "sitelen sin {w}×{h} (awen ala — o awen e ona kepeken tomo la)";
    };
    readonly "gm.transientAdopted": {
        readonly zh: "已连接图库，这幅画已自动保存为「{name}」";
        readonly en: "Gallery connected — this artwork was saved as \"{name}\"";
        readonly ja: "ギャラリーに接続しました。この作品は「{name}」として保存されました";
        readonly tok: "poki sitelen li wan. sitelen ni li awen kepeken nimi \"{name}\"";
    };
    readonly "gm.offlineBanner": {
        readonly zh: "图库「{label}」已离线——画照常，同步暂停";
        readonly en: "Gallery \"{label}\" is offline — keep painting, sync paused";
        readonly ja: "ギャラリー「{label}」はオフライン——描画は通常どおり、同期は一時停止";
        readonly tok: "poki sitelen \"{label}\" li weka. o sitelen kin. awen sewi li lape";
    };
    readonly "bk.menuItem": {
        readonly zh: "下载全库备份…";
        readonly en: "Download full backup…";
        readonly ja: "ライブラリ全体をバックアップ…";
        readonly tok: "o kama jo e lipu awen ale…";
    };
    readonly "bk.title": {
        readonly zh: "下载全库备份";
        readonly en: "Download full backup";
        readonly ja: "ライブラリ全体をバックアップ";
        readonly tok: "o kama jo e lipu awen ale";
    };
    readonly "bk.msg": {
        readonly zh: "把这个图库里的全部文件打包成一个 zip 下载到本机。只读取，不改动图库。加密作品保持密文原样（备份里没有明文）。超过 {size} 的部分改为逐件下载。";
        readonly en: "Packs every file in this gallery into one zip and downloads it. Read-only — the gallery is not modified. Encrypted artworks stay as ciphertext (no plaintext in the backup). Anything beyond {size} is downloaded file by file instead.";
        readonly ja: "このギャラリーの全ファイルを 1 つの zip にまとめてダウンロードします。読み取りのみで、ギャラリーは変更しません。暗号化された作品は暗号文のまま（バックアップに平文は入りません）。{size} を超えた分は 1 ファイルずつダウンロードします。";
        readonly tok: "ni li pana e lipu ale tawa poki wan. ni li ante ala e poki sitelen. lipu len li awen len. lipu suli mute la ona li kama jo wan wan.";
    };
    readonly "bk.scanning": {
        readonly zh: "正在清点图库…";
        readonly en: "Scanning the gallery…";
        readonly ja: "ギャラリーを確認中…";
        readonly tok: "mi lukin e poki sitelen…";
    };
    readonly "bk.scanningFolders": {
        readonly zh: "正在清点图库…（已扫 {n} 个文件夹）";
        readonly en: "Scanning the gallery… ({n} folders)";
        readonly ja: "ギャラリーを確認中…（{n} フォルダー）";
        readonly tok: "mi lukin e poki sitelen… (poki {n})";
    };
    readonly "bk.packing": {
        readonly zh: "正在备份…（{done} / {total}）";
        readonly en: "Backing up… ({done} / {total})";
        readonly ja: "バックアップ中…（{done} / {total}）";
        readonly tok: "mi pali e lipu awen… ({done} / {total})";
    };
    readonly "bk.empty": {
        readonly zh: "图库里没有可备份的文件";
        readonly en: "Nothing in this gallery to back up";
        readonly ja: "バックアップできるファイルがありません";
        readonly tok: "lipu ala li lon poki sitelen";
    };
    readonly "bk.done": {
        readonly zh: "已下载备份 {name}（{n} 件）";
        readonly en: "Backup downloaded: {name} ({n} files)";
        readonly ja: "バックアップをダウンロードしました：{name}（{n} 件）";
        readonly tok: "lipu awen {name} li kama ({n})";
    };
    readonly "bk.spilled": {
        readonly zh: "库太大，另有 {n} 件改为逐件下载";
        readonly en: "Library too large — {n} more files downloaded individually";
        readonly ja: "ライブラリが大きいため、他の {n} 件は個別にダウンロードしました";
        readonly tok: "poki li suli mute la lipu {n} li kama jo wan wan";
    };
    readonly "bk.failedN": {
        readonly zh: "{n} 件未能取到（纯云端且离线？稍后重试）";
        readonly en: "{n} files could not be read (cloud-only while offline? try again later)";
        readonly ja: "{n} 件を取得できませんでした（クラウドのみ・オフライン？後で再試行してください）";
        readonly tok: "lipu {n} li kama ala. o sin e ni lon tenpo kama";
    };
    readonly "bk.andMore": {
        readonly zh: "……等 {n} 件（全量名单在包内 backup-manifest.txt）";
        readonly en: "…and {n} more (full list in backup-manifest.txt inside the zip)";
        readonly ja: "…ほか {n} 件（全リストは zip 内の backup-manifest.txt）";
        readonly tok: "…en ijo {n} (nimi ale li lon lipu backup-manifest.txt)";
    };
    readonly "bk.spilledDetail": {
        readonly zh: "超出 zip 预算、已改为逐件下载的 {n} 件（一件不丢，注意浏览器多文件下载确认）：";
        readonly en: "{n} file(s) over the zip budget were delivered as individual downloads (nothing dropped — watch for the browser multi-download prompt):";
        readonly ja: "zip 予算超過のため個別ダウンロードになった {n} 件（欠落なし。ブラウザの複数ダウンロード確認に注意）：";
        readonly tok: "ijo {n} li kama lipu wan wan (ala li weka):";
    };
    readonly "bk.failedDetail": {
        readonly zh: "取不到、不在本次备份里的 {n} 件（离线的纯云端件/锁定的加密件等）：";
        readonly en: "{n} file(s) could NOT be read and are NOT in this backup (cloud-only while offline, locked encrypted, …):";
        readonly ja: "取得できず今回のバックアップに含まれない {n} 件（オフラインのクラウド専用・ロック中の暗号化など）：";
        readonly tok: "ijo {n} li ken ala kama la ona li lon ala poki ni:";
    };
    readonly "bk.partialN": {
        readonly zh: "{n} 个文件夹未能完整列举，备份可能不全";
        readonly en: "{n} folders could not be listed in full — the backup may be incomplete";
        readonly ja: "{n} 個のフォルダーを完全に一覧できませんでした。バックアップが不完全な可能性があります";
        readonly tok: "poki {n} li lukin pona ala. lipu awen li ken pini ala";
    };
    readonly "bk.truncated": {
        readonly zh: "文件夹太多，只扫到前 {n} 个，备份不全";
        readonly en: "Too many folders — only the first {n} were scanned; the backup is incomplete";
        readonly ja: "フォルダーが多すぎます。最初の {n} 個のみを走査しました。バックアップは不完全です";
        readonly tok: "poki mute a. mi lukin e poki {n} taso. lipu awen li pini ala";
    };
    readonly "bk.failed": {
        readonly zh: "备份失败：{err}";
        readonly en: "Backup failed: {err}";
        readonly ja: "バックアップに失敗しました：{err}";
        readonly tok: "lipu awen li pakala: {err}";
    };
    readonly "gm.reconnect": {
        readonly zh: "重新连接";
        readonly en: "Reconnect";
        readonly ja: "再接続";
        readonly tok: "o wan sin";
    };
    readonly "gm.reconnected": {
        readonly zh: "已重新连接";
        readonly en: "Reconnected";
        readonly ja: "再接続しました";
        readonly tok: "wan sin li pona";
    };
    readonly "gm.dismiss": {
        readonly zh: "关闭";
        readonly en: "Dismiss";
        readonly ja: "閉じる";
        readonly tok: "o pini";
    };
    readonly "gm.currentLegacy": {
        readonly zh: "当前图库：OneDrive（本机既有）";
        readonly en: "Current gallery: OneDrive (this device's existing library)";
        readonly ja: "現在のギャラリー：OneDrive（この端末の既存ライブラリ）";
        readonly tok: "poki sitelen lon tenpo ni: OneDrive";
    };
    readonly "gm.noneConnected": {
        readonly zh: "未连接图库（在文件菜单「连接图库…」接入）";
        readonly en: "No gallery connected (use “Connect gallery…” in the file menu)";
        readonly ja: "ギャラリー未接続（ファイルメニューの「ギャラリーに接続…」から）";
        readonly tok: "poki sitelen ala. o kepeken nimi “o wan e poki sitelen” lon lipu nasin";
    };
    readonly "gs.cloudDisabledNoGallery": {
        readonly zh: "云端功能已停用，图库不可用（可在设置里重新开启）";
        readonly en: "Cloud features are disabled; the gallery is unavailable (re-enable in settings)";
        readonly ja: "クラウド機能が無効のため、ギャラリーは利用できません（設定で再度有効化できます）";
        readonly tok: "ilo sewi li lape la, poki sitelen li ken ala. (o open e ona lon lawa)";
    };
    readonly "gs.quotaCritical": {
        readonly zh: "本地存储 {pct}% 已满 — 立即去图库卸载不常用的作品";
        readonly en: "Local storage {pct}% full — go to the gallery now and offload works you rarely use";
        readonly ja: "ローカルストレージが {pct}% 使用済み — 今すぐギャラリーで使わない作品を退避してください";
        readonly tok: "poki pi ilo ni li kama ale ({pct}%)! o tawa tomo sitelen. o weka e sitelen pi kepeken ala tan ilo ni.";
    };
    readonly "gs.quotaWarn": {
        readonly zh: "本地存储 {pct}% 已用 — 建议在图库整理";
        readonly en: "Local storage {pct}% used — consider tidying up in the gallery";
        readonly ja: "ローカルストレージが {pct}% 使用済み — ギャラリーで整理することをおすすめします";
        readonly tok: "poki pi ilo ni li kama mute ({pct}%). o lukin e tomo sitelen.";
    };
    readonly "gs.lockLabel": {
        readonly zh: "锁定加密作品（忘掉密码）";
        readonly en: "Lock encrypted works (forget password)";
        readonly ja: "暗号化作品をロック（パスワードを破棄）";
        readonly tok: "o pini e sitelen len (mi weka e nimi len tan lawa mi)";
    };
    readonly "gs.unlockLabel": {
        readonly zh: "解锁加密作品…";
        readonly en: "Unlock encrypted works…";
        readonly ja: "暗号化作品のロック解除…";
        readonly tok: "o open e sitelen len…";
    };
    readonly "gs.locked": {
        readonly zh: "已锁定加密作品（密码已从内存清除）";
        readonly en: "Encrypted works locked (password cleared from memory)";
        readonly ja: "暗号化作品をロックしました（パスワードをメモリから消去）";
        readonly tok: "sitelen len li pini. nimi len li weka tan lawa mi.";
    };
    readonly "enc.rememberDevice": {
        readonly zh: "在这台设备上记住 30 天（能解锁这台设备的人就能打开你的加密作品）";
        readonly en: "Remember on this device for 30 days (anyone who can unlock this device can open your encrypted works)";
        readonly ja: "この端末で30日間記憶する（この端末のロックを解除できる人は暗号化作品を開けます）";
        readonly tok: "o awen e nimi len lon ilo ni lon tenpo mun wan. jan li ken open e ilo ni la ona li ken lukin e sitelen len sina.";
    };
    readonly "enc.rememberDeviceSharedBucket": {
        readonly zh: "在这台设备上记住 30 天（能解锁这台设备的人就能打开你的加密作品；这台电脑上双击打开的别的网页也拿得到这把钥匙）";
        readonly en: "Remember on this device for 30 days (anyone who can unlock this device can open your encrypted works; other web pages you open by double-clicking on this computer can also get this key)";
        readonly ja: "この端末で30日間記憶する（この端末のロックを解除できる人は暗号化作品を開けます。このパソコンでダブルクリックして開いた他のウェブページもこの鍵を取得できます）";
        readonly tok: "o awen e nimi len lon ilo ni lon tenpo mun wan. jan li ken open e ilo ni la ona li ken lukin e sitelen len sina. lipu ante pi ilo ni li ken kama jo e ona.";
    };
    readonly "enc.rememberedToast": {
        readonly zh: "这台设备会记住密码到 {date}（图库菜单里能忘记）";
        readonly en: "This device remembers the password until {date} (forget it from the gallery menu)";
        readonly ja: "この端末は {date} までパスワードを記憶します（ギャラリーメニューで消せます）";
        readonly tok: "ilo ni li awen e nimi len. ona li weka lon tenpo {date}. sina ken weka e ona lon lipu pi poki sitelen.";
    };
    readonly "enc.rememberedStale": {
        readonly zh: "这台设备记着的密码对不上（别的设备改过？），已经忘掉；要用时再输一次";
        readonly en: "The password remembered on this device no longer matches (changed on another device?) and was forgotten; enter it again when needed";
        readonly ja: "この端末が記憶していたパスワードが一致しません（別の端末で変更？）。記憶を消しました。必要なときにもう一度入力してください";
        readonly tok: "nimi len awen li pona ala. ilo ante li ante e ona anu seme? mi weka e ona. o pana sin e ona.";
    };
    readonly "gs.lockedForgot": {
        readonly zh: "已锁定加密作品，这台设备也不再记着密码";
        readonly en: "Encrypted works locked; this device no longer remembers the password";
        readonly ja: "暗号化作品をロックしました。この端末もパスワードを記憶しなくなりました";
        readonly tok: "sitelen len li pini. ilo ni li awen ala e nimi len.";
    };
    readonly "gs.forgetRememberedShort": {
        readonly zh: "忘记这台设备记着的密码";
        readonly en: "Forget the password remembered on this device";
        readonly ja: "この端末が記憶したパスワードを消す";
        readonly tok: "o weka e nimi len awen lon ilo ni";
    };
    readonly "gs.forgetRememberedLabel": {
        readonly zh: "忘记这台设备记着的密码（{date} 到期）";
        readonly en: "Forget the password remembered on this device (expires {date})";
        readonly ja: "この端末が記憶したパスワードを消す（{date} まで）";
        readonly tok: "o weka e nimi len awen lon ilo ni (ona li weka lon tenpo {date})";
    };
    readonly "gs.forgotRemembered": {
        readonly zh: "这台设备不再记着密码（这次仍解锁，关页后要重输）";
        readonly en: "This device no longer remembers the password (still unlocked for now; enter it again next time)";
        readonly ja: "この端末はパスワードを記憶しなくなりました（今はロック解除のまま。次回は再入力）";
        readonly tok: "ilo ni li awen ala e nimi len. tenpo ni la sitelen len li open. tenpo kama la o pana sin e ona.";
    };
    readonly "gs.unlocked": {
        readonly zh: "已解锁加密作品（密码只在内存，关页即忘）";
        readonly en: "Encrypted works unlocked (password stays in memory only, forgotten on page close)";
        readonly ja: "暗号化作品のロックを解除しました（パスワードはメモリのみ、ページを閉じると消去）";
        readonly tok: "sitelen len li open. nimi len li awen lon tenpo ni taso. sina pini e ilo la mi weka e ona.";
    };
    readonly "gs.unlockedOne": {
        readonly zh: "已解开这幅画（这个图库自己还没设过密码）";
        readonly en: "Unlocked this drawing (the gallery itself has no password yet)";
        readonly ja: "この絵のロックを解除しました（ギャラリー自体にはまだパスワードがありません）";
    };
    readonly "gs.unlockTitle": {
        readonly zh: "解锁加密作品";
        readonly en: "Unlock encrypted works";
        readonly ja: "暗号化作品のロック解除";
        readonly tok: "o open e sitelen len";
    };
    readonly "gs.unlockVerifierMsg": {
        readonly zh: "输入图库密码（跟账号走）。忘记 = 内容永久找不回，没有后门";
        readonly en: "Enter the gallery password (tied to your account). If forgotten, content is unrecoverable — there is no backdoor";
        readonly ja: "ギャラリーのパスワードを入力（アカウントに紐づく）。忘れた場合、内容は復元できません";
        readonly tok: "o pana e nimi len pi tomo sitelen. ona li tawa jan pi poki sewi. sina weka e ona la sitelen len li moli. sina ken ala open e ona lon tenpo ale. nasin len ala li lon.";
    };
    readonly "gs.pwWrongRetry": {
        readonly zh: "密码不对，再试一次";
        readonly en: "Wrong password, try again";
        readonly ja: "パスワードが違います。もう一度";
        readonly tok: "nimi len li sama ala. o pali sin.";
    };
    readonly "gs.resetPwTitle": {
        readonly zh: "重置图库密码？";
        readonly en: "Reset gallery password?";
        readonly ja: "ギャラリーパスワードをリセット？";
        readonly tok: "sina wile ala wile open sin e nimi len?";
    };
    readonly "gs.resetPwMsg": {
        readonly zh: "重置后下次加密可设新密码；但已有加密作品仍是旧密码，无法用新密码解锁。确定重置？";
        readonly en: "After reset you can set a new password for future encryption; existing encrypted works keep the old password and cannot be unlocked with the new one. Reset?";
        readonly ja: "リセット後は新しいパスワードを設定できますが、既存の暗号化作品は旧パスワードのままです。リセットしますか？";
        readonly tok: "tenpo kama la sina len e sitelen sin la sina ken pana e nimi len sin. taso sitelen len pi tenpo pini li kepeken nimi len pini. nimi len sin li ken ala open e ona.";
    };
    readonly "gs.pwResetDone": {
        readonly zh: "已重置。下次加密时设置新密码";
        readonly en: "Reset done. Set a new password next time you encrypt";
        readonly ja: "リセットしました。次回の暗号化時に新パスワードを設定します";
        readonly tok: "open sin li pini. tenpo kama la sina len e sitelen la o pana e nimi len sin.";
    };
    readonly "gs.changePwLabel": {
        readonly zh: "更改图库密码…";
        readonly en: "Change gallery password…";
        readonly ja: "ギャラリーのパスワードを変更…";
        readonly tok: "o ante e nimi awen pi poki sitelen…";
    };
    readonly "gs.changePwNoVerifier": {
        readonly zh: "还没设过图库密码；第一次加密作品时会设置。";
        readonly en: "No gallery password yet — you set it when you first encrypt an artwork.";
        readonly ja: "まだギャラリーのパスワードがありません。作品を初めて暗号化するときに設定します。";
        readonly tok: "nimi awen li lon ala. sina len e sitelen nanpa wan la sina pana e ona.";
    };
    readonly "gs.changePwOldTitle": {
        readonly zh: "输入当前密码";
        readonly en: "Enter current password";
        readonly ja: "現在のパスワードを入力";
        readonly tok: "o pana e nimi awen pi tenpo ni";
    };
    readonly "gs.changePwOldMsg": {
        readonly zh: "先验证当前的图库密码。";
        readonly en: "Verify the current gallery password first.";
        readonly ja: "まず現在のギャラリーのパスワードを確認します。";
        readonly tok: "o pana e nimi awen pi tenpo ni.";
    };
    readonly "gs.changePwNewMsg": {
        readonly zh: "输入新密码。本机有字节的加密作品会逐件用新密码重封，不经明文。";
        readonly en: "Enter the new password. Encrypted artworks cached on this device are re-sealed one by one, never through plaintext.";
        readonly ja: "新しいパスワードを入力。この端末にある暗号化作品を、平文を経ずに順に再封印します。";
        readonly tok: "o pana e nimi awen sin. sitelen len lon ilo ni li kama jo e len sin.";
    };
    readonly "gs.changePwSame": {
        readonly zh: "新密码与当前密码相同，没有更改。";
        readonly en: "Same as the current password — nothing changed.";
        readonly ja: "現在のパスワードと同じです。変更はありません。";
        readonly tok: "nimi awen sin li sama nimi awen pi tenpo ni. ala li ante.";
    };
    readonly "gs.changePwConfirmTitle": {
        readonly zh: "更改密码？";
        readonly en: "Change password?";
        readonly ja: "パスワードを変更しますか？";
        readonly tok: "o ante e nimi awen?";
    };
    readonly "gs.changePwConfirmMsg": {
        readonly zh: "本机有字节的加密作品会用新密码重封（云端只见密文）。云端未缓存、离线或失败的作品仍用旧密码，打开时会单独问。";
        readonly en: "Encrypted artworks cached here are re-sealed with the new password (the cloud only ever sees ciphertext). Artworks not cached, offline, or failing stay on the old password and will ask for it when opened.";
        readonly ja: "この端末にある暗号化作品を新しいパスワードで再封印します（クラウドには暗号文しか渡りません）。未キャッシュ・オフライン・失敗した作品は旧パスワードのままで、開くときに聞かれます。";
        readonly tok: "sitelen len lon ilo ni li kama jo e nimi awen sin (poki sewi li lukin e len taso). sitelen ante li awen e nimi awen pi tenpo pini.";
    };
    readonly "gs.changePwScanning": {
        readonly zh: "正在清点加密作品…";
        readonly en: "Listing encrypted artworks…";
        readonly ja: "暗号化作品を確認中…";
        readonly tok: "mi lukin e sitelen len…";
    };
    readonly "gs.changePwBusy": {
        readonly zh: "正在更改密码 {n}/{total}…";
        readonly en: "Changing password {n}/{total}…";
        readonly ja: "パスワード変更中 {n}/{total}…";
        readonly tok: "mi ante e nimi awen {n}/{total}…";
    };
    readonly "gs.changePwDone": {
        readonly zh: "密码已更改：{n} 件已用新密码重封";
        readonly en: "Password changed: {n} re-sealed";
        readonly ja: "パスワードを変更しました：{n} 件を再封印";
        readonly tok: "nimi awen li ante: sitelen {n} li jo e len sin";
    };
    readonly "gs.changePwDoneKept": {
        readonly zh: "密码已更改：{n} 件已重封，{m} 件仍用旧密码（{k} 个文件夹清单不完整）";
        readonly en: "Password changed: {n} re-sealed, {m} still on the old password ({k} folders listed incompletely)";
        readonly ja: "パスワードを変更：{n} 件を再封印、{m} 件は旧パスワードのまま（{k} フォルダは一覧が不完全）";
        readonly tok: "nimi awen li ante: sitelen {n} li jo e len sin, sitelen {m} li awen e nimi awen pi tenpo pini (poki {k} li lukin ala pini)";
    };
    readonly "gs.changePwOwn": {
        readonly zh: "；另有 {n} 件用自己的密码，没有动";
        readonly en: "; {n} more use their own password and were left alone";
        readonly ja: "。ほかに {n} 件は専用のパスワードのため変更していません";
    };
    readonly "gc.redirectReadyMsg": {
        readonly zh: "已保存到本机。接下来会跳到微软登录页，登录后自动回来。";
        readonly en: "Saved on this device. Next you'll go to the Microsoft sign-in page and come back automatically.";
        readonly ja: "この端末に保存しました。次に Microsoft のサインインページへ移動し、サインイン後に自動で戻ります。";
        readonly tok: "sitelen li awen lon ilo ni. tenpo kama la sina tawa lipu Microsoft, sina kama lon la sina kama sin.";
    };
    readonly "gs.clipboardNoImage": {
        readonly zh: "剪贴板里没有图片";
        readonly en: "No image in the clipboard";
        readonly ja: "クリップボードに画像がありません";
        readonly tok: "sitelen li lon ala poki kipisi";
    };
    readonly "gs.clipboardNewFailed": {
        readonly zh: "从剪切板新建失败：{err}";
        readonly en: "Failed to create from clipboard: {err}";
        readonly ja: "クリップボードからの新規作成に失敗しました：{err}";
        readonly tok: "pali tan poki kipisi li pakala: {err}";
    };
    readonly "gs.untitled": {
        readonly zh: "未命名";
        readonly en: "Untitled";
        readonly ja: "名称未設定";
        readonly tok: "nimi ala";
    };
    readonly "gs.created": {
        readonly zh: "新建：{name}（{w}×{h}）";
        readonly en: "Created: {name} ({w}×{h})";
        readonly ja: "新規作成：{name}（{w}×{h}）";
        readonly tok: "sitelen sin li lon: {name} ({w}×{h})";
    };
    readonly "gs.folderNeedSignin": {
        readonly zh: "图库离线（未登录或权限失效），无法新建文件夹";
        readonly en: "Gallery is offline (not signed in / permission lost) — can't create a folder";
        readonly ja: "ギャラリーがオフライン（未ログイン／権限切れ）のためフォルダを作成できません";
        readonly tok: "poki sitelen li weka la mi ken ala pali e poki sin";
    };
    readonly "gs.newFolderTitle": {
        readonly zh: "新建文件夹";
        readonly en: "New folder";
        readonly ja: "新しいフォルダ";
        readonly tok: "poki sin";
    };
    readonly "gs.newFolderDefault": {
        readonly zh: "新文件夹";
        readonly en: "New folder";
        readonly ja: "新しいフォルダ";
        readonly tok: "poki sin";
    };
    readonly "gs.folderNamePlaceholder": {
        readonly zh: "文件夹名";
        readonly en: "Folder name";
        readonly ja: "フォルダ名";
        readonly tok: "nimi poki";
    };
    readonly "gs.folderNameEmpty": {
        readonly zh: "文件夹名不能空";
        readonly en: "Folder name cannot be empty";
        readonly ja: "フォルダ名を空にできません";
        readonly tok: "nimi poki li wile lon";
    };
    readonly "gs.folderNameNoSlash": {
        readonly zh: "文件夹名不能含 /（要建嵌套请进对应文件夹再点新建）";
        readonly en: "Folder name cannot contain / (to nest, enter the target folder first, then create)";
        readonly ja: "フォルダ名に / を含められません（入れ子を作るには対象フォルダに入ってから作成してください）";
        readonly tok: "sitelen \"/\" li ken ala lon nimi poki. sina wile e poki insa la o open e poki mama lon tenpo open.";
    };
    readonly "gs.creatingFolder": {
        readonly zh: "正在创建文件夹 {name}…";
        readonly en: "Creating folder {name}…";
        readonly ja: "フォルダ {name} を作成中…";
        readonly tok: "mi pali e poki {name}…";
    };
    readonly "gs.folderExists": {
        readonly zh: "文件夹 \"{name}\" 已存在";
        readonly en: "Folder \"{name}\" already exists";
        readonly ja: "フォルダ「{name}」は既に存在します";
        readonly tok: "poki \"{name}\" li lon";
    };
    readonly "gs.folderCreated": {
        readonly zh: "已建文件夹：{name}";
        readonly en: "Folder created: {name}";
        readonly ja: "フォルダを作成しました：{name}";
        readonly tok: "poki sin li lon: {name}";
    };
    readonly "gs.folderCreateFailed": {
        readonly zh: "建文件夹失败：{err}";
        readonly en: "Failed to create folder: {err}";
        readonly ja: "フォルダの作成に失敗しました：{err}";
        readonly tok: "pali poki li pakala: {err}";
    };
    readonly "cf.signedIn": {
        readonly zh: "已登录";
        readonly en: "Signed in";
        readonly ja: "ログイン済み";
        readonly tok: "poki sewi li sona e sina";
    };
    readonly "cf.signInFailed": {
        readonly zh: "登录失败：{err}";
        readonly en: "Sign-in failed: {err}";
        readonly ja: "ログイン失敗：{err}";
        readonly tok: "kama sona li pakala: {err}";
    };
    readonly "cf.checkingCloud": {
        readonly zh: "检查云端";
        readonly en: "Checking cloud";
        readonly ja: "クラウドを確認中";
        readonly tok: "mi lukin e poki sewi";
    };
    readonly "cf.skipToOffline": {
        readonly zh: "跳过到离线";
        readonly en: "Skip to offline";
        readonly ja: "スキップしてオフライン";
        readonly tok: "o open kepeken ilo ni taso";
    };
    readonly "gate.checking": {
        readonly zh: "正在核对网盘上的版本…";
        readonly en: "Checking the version on your cloud drive…";
        readonly ja: "クラウドのバージョンを確認しています…";
        readonly tok: "mi lukin e sitelen lon poki sewi…";
    };
    readonly "gate.escape": {
        readonly zh: "先离线用";
        readonly en: "Use offline for now";
        readonly ja: "ひとまずオフラインで使う";
        readonly tok: "o kepeken ilo ni taso";
    };
    readonly "gate.blockedTitle": {
        readonly zh: "网盘没连上";
        readonly en: "Not connected to your cloud drive";
        readonly ja: "クラウドにつながっていません";
        readonly tok: "linja tawa poki sewi li lon ala";
    };
    readonly "gate.reason.expired": {
        readonly zh: "登录过期了";
        readonly en: "Your sign-in has expired";
        readonly ja: "ログインの期限が切れました";
        readonly tok: "tenpo pi kama sona li pini";
    };
    readonly "gate.reason.noNetwork": {
        readonly zh: "现在没有网络";
        readonly en: "There is no network right now";
        readonly ja: "今はネットワークがありません";
        readonly tok: "tenpo ni la linja li lon ala";
    };
    readonly "gate.reason.noResponse": {
        readonly zh: "网盘没有回应";
        readonly en: "Your cloud drive isn't responding";
        readonly ja: "クラウドから応答がありません";
        readonly tok: "poki sewi li toki ala";
    };
    readonly "gate.signIn": {
        readonly zh: "重新登录";
        readonly en: "Sign in again";
        readonly ja: "もう一度ログイン";
        readonly tok: "o kama sona sin";
    };
    readonly "gate.offline": {
        readonly zh: "离线继续";
        readonly en: "Continue offline";
        readonly ja: "オフラインで続ける";
        readonly tok: "o awen kepeken ilo ni taso";
    };
    readonly "gate.bar": {
        readonly zh: "离线";
        readonly en: "Offline";
        readonly ja: "オフライン";
        readonly tok: "linja ala";
    };
    readonly "gate.barN": {
        readonly zh: "离线 · 还有 {n} 份没传上去";
        readonly en: "Offline · {n} not uploaded yet";
        readonly ja: "オフライン · 未アップロード {n} 件";
        readonly tok: "linja ala · sitelen {n} li tawa ala poki sewi";
    };
    readonly "gate.barReconnecting": {
        readonly zh: "已连上网盘";
        readonly en: "Connected to your cloud drive";
        readonly ja: "クラウドにつながりました";
        readonly tok: "linja tawa poki sewi li pona";
    };
    readonly "gate.barList": {
        readonly zh: "看列表";
        readonly en: "See list";
        readonly ja: "一覧を見る";
        readonly tok: "o lukin e lipu";
    };
    readonly "upd.unsavedTitle": {
        readonly zh: "「{name}」改过还没传上去";
        readonly en: "“{name}” has changes that aren't uploaded";
        readonly ja: "「{name}」に未アップロードの変更があります";
        readonly tok: "ante pi {name} li tawa ala poki sewi";
    };
    readonly "upd.unsavedMsg": {
        readonly zh: "刷新之后这些改动还在这台设备上。";
        readonly en: "Your changes stay on this device after reloading.";
        readonly ja: "再読み込みしても、変更はこの端末に残ります。";
        readonly tok: "ante li awen lon ilo ni.";
    };
    readonly "upd.saveAndReload": {
        readonly zh: "存好再刷新";
        readonly en: "Save, then reload";
        readonly ja: "保存してから再読み込み";
        readonly tok: "o awen. o open sin.";
    };
    readonly "upd.reloadOnly": {
        readonly zh: "先不传，刷新";
        readonly en: "Reload without uploading";
        readonly ja: "アップロードせず再読み込み";
        readonly tok: "o tawa ala. o open sin.";
    };
    readonly "ss.encNoFork": {
        readonly zh: "「{name}」是加密的，分叉会留下明文，所以先放下了：它还在后台更新，好了到图库里打开";
        readonly en: "“{name}” is encrypted and a fork would leave an unencrypted copy, so it was set aside. It is still updating; open it from the gallery when it's done.";
        readonly ja: "「{name}」は暗号化されていて、分岐すると平文が残るため閉じました。更新が終わったらギャラリーから開いてください。";
        readonly tok: "{name} li len. sitelen sin li len ala la mi pini e ona. o open e ona lon tomo sitelen.";
    };
    readonly "ss.saveAsLockedEnc": {
        readonly zh: "这幅画是加密的、现在锁着：先解锁再另存（不存明文）";
        readonly en: "This artwork is encrypted and locked: unlock it before saving a copy (no plaintext copies)";
        readonly ja: "この作品は暗号化されロック中です。複製する前に解除してください（平文では保存しません）";
        readonly tok: "sitelen ni li len li pini. o open e ona.";
    };
    readonly "enc.plainNote": {
        readonly zh: "这份是明文、没有加密";
        readonly en: "This copy is plaintext, not encrypted";
        readonly ja: "このファイルは平文で、暗号化されていません";
        readonly tok: "lipu ni li len ala";
    };
    readonly "enc.plainVideoMsg": {
        readonly zh: "录像给别的软件用，只能是明文：拿到文件的人都能看。";
        readonly en: "Videos are for other software and can only be plaintext: anyone with the file can watch it.";
        readonly ja: "動画は他のソフト向けで平文になります。ファイルを持つ人は誰でも見られます。";
        readonly tok: "sitelen tawa li ken ala len. jan ale li ken lukin.";
    };
    readonly "cf.cloudNewerTitle": {
        readonly zh: "云端有新版本";
        readonly en: "A newer version exists in the cloud";
        readonly ja: "クラウドに新しいバージョンがあります";
        readonly tok: "sitelen sin li lon poki sewi";
    };
    readonly "cf.body.push": {
        readonly zh: "「{name}」在云端和本机各有一版新改动。";
        readonly en: "“{name}” has new changes both in the cloud and on this device.";
        readonly ja: "「{name}」はクラウドとこの端末の両方に新しい変更があります。";
        readonly tok: "sitelen \"{name}\" li jo e ante sin lon poki sewi lon ilo ni kin.";
    };
    readonly "cf.body.open": {
        readonly zh: "「{name}」本机还有未上传的改动。";
        readonly en: "“{name}” has changes on this device that were not uploaded yet.";
        readonly ja: "「{name}」にはまだアップロードしていない変更がこの端末にあります。";
        readonly tok: "ilo ni li jo e ante pi pana ala pi sitelen \"{name}\".";
    };
    readonly "cf.cloudGoneTitle": {
        readonly zh: "云端没有这份";
        readonly en: "Not in the cloud";
        readonly ja: "クラウドにありません";
        readonly tok: "poki sewi li jo ala e sitelen ni";
    };
    readonly "cf.body.absent": {
        readonly zh: "「{name}」在云端已经不在了（别的设备删了，或移进了回收站），本机还有一份没上传的。云端覆盖本地 = 跟着云端，本机这份移到回收站；本地覆盖云端 = 把本机的传回去。";
        readonly en: "“{name}” is no longer in the cloud (deleted or trashed on another device); this device still has an un-uploaded copy. Cloud overwrites local = follow the cloud, this copy goes to the trash; Local overwrites cloud = upload it back.";
        readonly ja: "「{name}」はクラウドから消えています（別の端末で削除またはごみ箱へ）。この端末には未アップロードの版があります。クラウドでローカルを上書き = クラウドに合わせてごみ箱へ；ローカルでクラウドを上書き = 再アップロード。";
        readonly tok: "sitelen \"{name}\" li lon ala poki sewi (ilo ante li weka e ona). ilo ni li jo e sitelen pi pana ala. sina kepeken e sitelen pi poki sewi la sitelen pi ilo ni li tawa poki jaki. sina pana e sitelen pi ilo ni la mi pana sin e ona.";
    };
    readonly "cf.body.never": {
        readonly zh: "「{name}」从没传到云端过。本地覆盖云端 = 第一次上传；云端覆盖本地 = 云端没有这份，本机这份移到回收站。";
        readonly en: "“{name}” has never been uploaded. Local overwrites cloud = upload it for the first time; Cloud overwrites local = the cloud has none, so this copy goes to the trash.";
        readonly ja: "「{name}」は一度もアップロードされていません。ローカルでクラウドを上書き = 初回アップロード；クラウドでローカルを上書き = クラウドに無いのでごみ箱へ。";
        readonly tok: "sitelen \"{name}\" li lon ala poki sewi lon tenpo ale. sina pana e sitelen pi ilo ni la pana nanpa wan li kama. sina kepeken e sitelen pi poki sewi la sitelen pi ilo ni li tawa poki jaki.";
    };
    readonly "cf.body.unchanged": {
        readonly zh: "「{name}」云端还是上次同步的那一版，本机有新改动没上传。";
        readonly en: "“{name}” in the cloud is still the last synced version; this device has new changes not uploaded yet.";
        readonly ja: "「{name}」のクラウド版は前回同期のまま、この端末に未アップロードの変更があります。";
        readonly tok: "sitelen \"{name}\" pi poki sewi li ante ala. ilo ni li jo e ante sin pi pana ala.";
    };
    readonly "cf.body.pulling": {
        readonly zh: "正在取回「{name}」的云端新版本…";
        readonly en: "Fetching the newer cloud version of “{name}”…";
        readonly ja: "「{name}」のクラウド新バージョンを取得中…";
        readonly tok: "mi kama jo e sitelen sin \"{name}\" tan poki sewi";
    };
    readonly "cf.act.forkContinue": {
        readonly zh: "先继续画（另存新画）";
        readonly en: "Keep painting (save as a new painting)";
        readonly ja: "描き続ける（新しい作品として保存）";
        readonly tok: "o sitelen awen (sitelen sin li kama)";
    };
    readonly "cf.act.localWins": {
        readonly zh: "本地覆盖云端";
        readonly en: "Local overwrites cloud";
        readonly ja: "ローカルでクラウドを上書き";
        readonly tok: "o pana e sitelen pi ilo ni tawa poki sewi";
    };
    readonly "cf.act.cloudWins": {
        readonly zh: "云端覆盖本地";
        readonly en: "Cloud overwrites local";
        readonly ja: "クラウドでローカルを上書き";
        readonly tok: "o kepeken e sitelen pi poki sewi";
    };
    readonly "cf.act.openLocal": {
        readonly zh: "打开本地";
        readonly en: "Open local";
        readonly ja: "ローカルを開く";
        readonly tok: "o open e sitelen pi ilo ni";
    };
    readonly "cf.note.keptSafe": {
        readonly zh: "被替换的版本会自动留底，不会丢失";
        readonly en: "The replaced version is kept automatically — nothing is lost";
        readonly ja: "置き換えられたバージョンは自動的に保管され、失われません";
        readonly tok: "sitelen weka li awen lon poki awen. ona li moli ala";
    };
    readonly "cf.cloudAccountOfflineTitle": {
        readonly zh: "云端：{who}（离线，无法推 / 拉）";
        readonly en: "Cloud: {who} (offline, cannot push / pull)";
        readonly ja: "クラウド：{who}（オフライン、push / pull 不可）";
        readonly tok: "poki sewi: {who} (toki li ken ala. pana en kama li ken ala.)";
    };
    readonly "cf.cloudAccountTitle": {
        readonly zh: "云端：{who}（点开账号菜单）";
        readonly en: "Cloud: {who} (tap to open account menu)";
        readonly ja: "クラウド：{who}（アカウントメニューを開く）";
        readonly tok: "poki sewi: {who} (o luka la nasin jan li open)";
    };
    readonly "cf.cloudAccountOfflineInfo": {
        readonly zh: "云端：{who}（离线）";
        readonly en: "Cloud: {who} (offline)";
        readonly ja: "クラウド：{who}（オフライン）";
        readonly tok: "poki sewi: {who} (toki li ken ala)";
    };
    readonly "cf.cloudAccountInfo": {
        readonly zh: "云端：{who}";
        readonly en: "Cloud: {who}";
        readonly ja: "クラウド：{who}";
        readonly tok: "poki sewi: {who}";
    };
    readonly "cf.cloudOfflineTitle": {
        readonly zh: "云端：离线（无法登录 / 同步；本地图库正常）";
        readonly en: "Cloud: offline (cannot sign in / sync; local gallery works normally)";
        readonly ja: "クラウド：オフライン（ログイン / 同期不可；ローカルギャラリーは正常）";
        readonly tok: "poki sewi: toki li ken ala. kama sona en pana li ken ala. tomo sitelen pi ilo ni li pali pona.";
    };
    readonly "cf.cloudOffline": {
        readonly zh: "云端：离线";
        readonly en: "Cloud: offline";
        readonly ja: "クラウド：オフライン";
        readonly tok: "poki sewi: toki li ken ala";
    };
    readonly "cf.cloudNotSignedInTitle": {
        readonly zh: "云端：未登录（点开登录）";
        readonly en: "Cloud: not signed in (tap to sign in)";
        readonly ja: "クラウド：未ログイン（タップしてログイン）";
        readonly tok: "poki sewi li sona ala e sina (o luka)";
    };
    readonly "cf.cloudNotSignedIn": {
        readonly zh: "云端：未登录";
        readonly en: "Cloud: not signed in";
        readonly ja: "クラウド：未ログイン";
        readonly tok: "poki sewi li sona ala e sina";
    };
    readonly "cf.cloudNotConfigured": {
        readonly zh: "云端：未配置";
        readonly en: "Cloud: not configured";
        readonly ja: "クラウド：未設定";
        readonly tok: "poki sewi: nasin li lon ala";
    };
    readonly "cf.notConfiguredClient": {
        readonly zh: "尚未配置 OneDrive 客户端";
        readonly en: "OneDrive client not configured yet";
        readonly ja: "OneDrive クライアントが未設定です";
        readonly tok: "nasin pi ilo \"OneDrive\" li lon ala";
    };
    readonly "st.syncPushing": {
        readonly zh: "正在同步…";
        readonly en: "Syncing…";
        readonly ja: "同期中…";
        readonly tok: "mi pana tawa poki sewi…";
    };
    readonly "st.fileRenaming": {
        readonly zh: "重命名…";
        readonly en: "Renaming…";
        readonly ja: "名前変更中…";
        readonly tok: "mi ante e nimi…";
    };
    readonly "st.fileUploading": {
        readonly zh: "正在上传…";
        readonly en: "Uploading…";
        readonly ja: "アップロード中…";
        readonly tok: "mi pana…";
    };
    readonly "st.filePulling": {
        readonly zh: "拉取中…";
        readonly en: "Pulling…";
        readonly ja: "取得中…";
        readonly tok: "mi kama jo…";
    };
    readonly "st.cloudChecking": {
        readonly zh: "检查云端…";
        readonly en: "Checking cloud…";
        readonly ja: "クラウドを確認中…";
        readonly tok: "mi lukin e poki sewi…";
    };
    readonly "st.fileDeleting": {
        readonly zh: "删除中…";
        readonly en: "Deleting…";
        readonly ja: "削除中…";
        readonly tok: "mi weka…";
    };
    readonly "st.trashRestoring": {
        readonly zh: "恢复中…";
        readonly en: "Restoring…";
        readonly ja: "復元中…";
        readonly tok: "mi kama sin…";
    };
    readonly "st.trashPurging": {
        readonly zh: "彻底删除…";
        readonly en: "Deleting permanently…";
        readonly ja: "完全に削除中…";
        readonly tok: "mi moli…";
    };
    readonly "st.trashEmptyTrash": {
        readonly zh: "清空回收站…";
        readonly en: "Emptying trash…";
        readonly ja: "ゴミ箱を空にしています…";
        readonly tok: "mi weka e ale pi poki jaki…";
    };
    readonly "st.trashEmptyBackups": {
        readonly zh: "清空备份箱…";
        readonly en: "Emptying backup box…";
        readonly ja: "バックアップボックスを空にしています…";
        readonly tok: "mi weka e ale pi poki awen…";
    };
    readonly "st.fileEncrypting": {
        readonly zh: "正在加密 {name}…";
        readonly en: "Encrypting {name}…";
        readonly ja: "暗号化中 {name}…";
        readonly tok: "mi len e {name}…";
    };
    readonly "st.fileDecrypting": {
        readonly zh: "正在解除加密 {name}…";
        readonly en: "Decrypting {name}…";
        readonly ja: "暗号化解除中 {name}…";
        readonly tok: "mi weka e len pi {name}…";
    };
    readonly "st.fileRekeying": {
        readonly zh: "正在换密码重封 {name}…";
        readonly en: "Re-keying {name}…";
        readonly ja: "パスワード変更中 {name}…";
        readonly tok: "mi ante e len pi {name}…";
    };
    readonly "st.fileReuploading": {
        readonly zh: "重新上传…";
        readonly en: "Re-uploading…";
        readonly ja: "再アップロード中…";
        readonly tok: "mi pana sin…";
    };
    readonly "st.folderCreating": {
        readonly zh: "新建文件夹…";
        readonly en: "Creating folder…";
        readonly ja: "フォルダ作成中…";
        readonly tok: "mi pali e poki sin…";
    };
    readonly "st.folderDeleting": {
        readonly zh: "删除文件夹…";
        readonly en: "Deleting folder…";
        readonly ja: "フォルダ削除中…";
        readonly tok: "mi weka e poki…";
    };
    readonly "br.formatNewerMinor": {
        readonly zh: "笔架里有更新版本写的笔：这版没有的设置保存时不会丢，只是看不到";
        readonly en: "Some brushes were written by a newer version: settings this version lacks are kept when saved, just not shown";
        readonly ja: "新しいバージョンで書かれたブラシがあります。この版にない設定は保存しても失われませんが、表示されません";
        readonly tok: "ilo sin li pali e ilo sitelen lili. ilo ni li sona ala e ijo lili ona. taso ona li moli ala.";
    };
    readonly "br.formatTooNew": {
        readonly zh: "笔架里有几支笔是更新版本写的，这版读不了：先不显示，也不会改动它们";
        readonly en: "A few brushes were written by a newer version this one can't read: they're hidden here and left untouched";
        readonly ja: "この版では読めない新しいバージョンのブラシがあります。ここでは表示せず、変更もしません";
        readonly tok: "ilo sin li pali e ilo sitelen lili. ilo ni li ken ala lukin e ona li ante ala e ona.";
    };
    readonly "br.toolBrush": {
        readonly zh: "笔刷";
        readonly en: "Brush";
        readonly ja: "ブラシ";
        readonly tok: "ilo sitelen";
    };
    readonly "br.toolEraser": {
        readonly zh: "橡皮";
        readonly en: "Eraser";
        readonly ja: "消しゴム";
        readonly tok: "ilo weka";
    };
    readonly "br.rackTitle": {
        readonly zh: "笔架 · {tool}";
        readonly en: "Brush Rack · {tool}";
        readonly ja: "ブラシラック · {tool}";
        readonly tok: "poki pi ilo sitelen · {tool}";
    };
    readonly "br.saved": {
        readonly zh: "已保存：{name}";
        readonly en: "Saved: {name}";
        readonly ja: "保存しました：{name}";
        readonly tok: "awen li pini: {name}";
    };
    readonly "br.deleteBrushTitle": {
        readonly zh: "删除这支笔？";
        readonly en: "Delete this brush?";
        readonly ja: "このブラシを削除しますか？";
        readonly tok: "sina wile ala wile moli e ilo ni?";
    };
    readonly "br.deleteBrushMsg": {
        readonly zh: "「{name}」（不可撤销）";
        readonly en: "“{name}” (cannot be undone)";
        readonly ja: "「{name}」（取り消せません）";
        readonly tok: "\"{name}\" li moli. sina ken ala weka e pali ni.";
    };
    readonly "br.deleted": {
        readonly zh: "已删除";
        readonly en: "Deleted";
        readonly ja: "削除しました";
        readonly tok: "moli li pini";
    };
    readonly "br.rackRestored": {
        readonly zh: "已还原 {n} 支内置笔刷";
        readonly en: "Restored {n} built-in brushes";
        readonly ja: "内蔵ブラシ {n} 本を復元しました";
        readonly tok: "mi kama sin e ilo pi tan open ({n})";
    };
    readonly "br.rackRestoreFailed": {
        readonly zh: "内置笔刷数据没加载到，还原已取消（检查网络后重试）";
        readonly en: "Built-in brush data unavailable — restore cancelled (check your connection and retry).";
        readonly ja: "内蔵ブラシのデータを読み込めず、復元を中止しました（通信を確認して再試行）";
        readonly tok: "sona ilo pi tan open li kama ala. kama sin li weka. o lukin e ken toki. o pali sin.";
    };
    readonly "br.folderExported": {
        readonly zh: "已导出文件夹「{folder}」（{n} 笔）";
        readonly en: "Exported folder “{folder}” ({n} brushes)";
        readonly ja: "フォルダ「{folder}」をエクスポートしました（{n} 本）";
        readonly tok: "pana li pini: poki \"{folder}\" (ilo {n})";
    };
    readonly "br.folderEmpty": {
        readonly zh: "本文件夹是空的";
        readonly en: "This folder is empty";
        readonly ja: "このフォルダは空です";
        readonly tok: "poki ni li jo e ala";
    };
    readonly "br.refreshed": {
        readonly zh: "笔架已与云端同步";
        readonly en: "Brush rack synced with cloud";
        readonly ja: "ブラシラックをクラウドと同期しました";
        readonly tok: "poki pi ilo sitelen li sama poki sewi";
    };
    readonly "br.refreshLocalOnly": {
        readonly zh: "本机笔架（未挂图库，无云可刷）";
        readonly en: "Local brush rack (no gallery attached — nothing to refresh from the cloud)";
        readonly ja: "ローカルブラシラック（ギャラリー未接続のためクラウド更新なし）";
        readonly tok: "ilo sitelen lon ilo ni taso (poki sitelen ala)";
    };
    readonly "br.refreshFailed": {
        readonly zh: "笔架刷新未完成（{status}）";
        readonly en: "Brush rack refresh incomplete ({status})";
        readonly ja: "ブラシラックの更新が完了しませんでした（{status}）";
        readonly tok: "kama sama li pini ala ({status})";
    };
    readonly "br.refreshing": {
        readonly zh: "正在从云端刷新笔架…";
        readonly en: "Refreshing rack from cloud…";
        readonly ja: "クラウドからブラシラックを更新中…";
        readonly tok: "mi kama sama poki sewi…";
    };
    readonly "br.resetRackTitle": {
        readonly zh: "还原内置笔刷？";
        readonly en: "Restore built-in brushes?";
        readonly ja: "内蔵ブラシを復元しますか？";
        readonly tok: "sina wile ala wile kama sin e ilo pi tan open?";
    };
    readonly "br.resetRackMsg": {
        readonly zh: "把内置笔刷恢复成出厂设置，并排到各分组最前。你自己新建或导入的笔刷不会被删除。";
        readonly en: "Restores the built-in brushes to their factory settings and moves them to the top of each folder. Your own brushes are not deleted.";
        readonly ja: "内蔵ブラシを工場出荷時の設定に戻し、各フォルダーの先頭に並べ替えます。自作・読み込んだブラシは削除されません。";
        readonly tok: "ilo pi tan open li kama sama open. ona li tawa sewi poki. ilo pi pali sina li weka ala.";
    };
    readonly "br.codeExported": {
        readonly zh: "已导出 {n} 笔的代码文件";
        readonly en: "Exported code file for {n} brushes";
        readonly ja: "{n} 本のブラシのコードファイルをエクスポートしました";
        readonly tok: "pana li pini: lipu nasin (ilo {n})";
    };
    readonly "br.imported": {
        readonly zh: "已导入：{name}";
        readonly en: "Imported: {name}";
        readonly ja: "インポートしました：{name}";
        readonly tok: "kama jo li pini: {name}";
    };
    readonly "br.importFailed": {
        readonly zh: "导入失败：{error}";
        readonly en: "Import failed: {error}";
        readonly ja: "インポート失敗：{error}";
        readonly tok: "kama jo li pakala: {error}";
    };
    readonly "se.noSelection": {
        readonly zh: "没选区";
        readonly en: "No selection";
        readonly ja: "選択範囲がありません";
        readonly tok: "ma wile li lon ala";
    };
    readonly "se.maxLayersReached": {
        readonly zh: "图层数已达上限 {max}";
        readonly en: "Layer count reached the limit {max}";
        readonly ja: "レイヤー数が上限 {max} に達しました";
        readonly tok: "lipu li mute sewi ({max})";
    };
    readonly "se.selectLayerFirstGroup": {
        readonly zh: "请先选择一个图层（组不能这样操作）";
        readonly en: "Please select a layer first (groups can't do this)";
        readonly ja: "先にレイヤーを選択してください（グループはこの操作ができません）";
        readonly tok: "o wile e lipu lon tenpo open (kulupu li ken ala ni)";
    };
    readonly "se.movedToNewLayer": {
        readonly zh: "已移到新层";
        readonly en: "Moved to new layer";
        readonly ja: "新規レイヤーへ移動しました";
        readonly tok: "tawa lipu sin li pini";
    };
    readonly "se.copiedToNewLayer": {
        readonly zh: "已复制到新层";
        readonly en: "Copied to new layer";
        readonly ja: "新規レイヤーへ複製しました";
        readonly tok: "sama li lon lipu sin";
    };
    readonly "se.selectionOutsideLayer": {
        readonly zh: "选区在图层外，无内容可复制";
        readonly en: "Selection is outside the layer, nothing to copy";
        readonly ja: "選択範囲がレイヤーの外にあり、コピーできる内容がありません";
        readonly tok: "ma wile li lon selo lipu. mi ken jo e ala.";
    };
    readonly "se.layerEmpty": {
        readonly zh: "当前图层为空";
        readonly en: "Current layer is empty";
        readonly ja: "現在のレイヤーは空です";
        readonly tok: "lipu ni li jo e ala";
    };
    readonly "se.copiedSelectionToClipboard": {
        readonly zh: "已复制选区到剪贴板";
        readonly en: "Copied selection to clipboard";
        readonly ja: "選択範囲をクリップボードにコピーしました";
        readonly tok: "ma wile li tawa poki kipisi";
    };
    readonly "se.copiedLayerToClipboard": {
        readonly zh: "已复制当前图层到剪贴板";
        readonly en: "Copied current layer to clipboard";
        readonly ja: "現在のレイヤーをクリップボードにコピーしました";
        readonly tok: "lipu ni li tawa poki kipisi";
    };
    readonly "se.copiedMergedToClipboard": {
        readonly zh: "已复制合成图到剪贴板";
        readonly en: "Copied merged image to clipboard";
        readonly ja: "合成画像をクリップボードにコピーしました";
        readonly tok: "sitelen wan li tawa poki kipisi";
    };
    readonly "se.copiedMergedSelectionToClipboard": {
        readonly zh: "已复制选区合成图到剪贴板";
        readonly en: "Copied merged selection to clipboard";
        readonly ja: "選択範囲の合成画像をクリップボードにコピーしました";
        readonly tok: "sitelen wan pi ma wile li tawa poki kipisi";
    };
    readonly "sc.deleteSel": {
        readonly zh: "删除选区内容";
        readonly en: "Delete selection contents";
        readonly ja: "選択範囲の内容を削除";
        readonly tok: "o weka e ijo pi wan sitelen";
    };
    readonly "se.noSelectionToDelete": {
        readonly zh: "无选区（不清空图层；删除图层请在图层面板操作）";
        readonly en: "No selection (layer not cleared; delete layers from the layer panel)";
        readonly ja: "選択範囲がありません（レイヤーは消去しません。削除はレイヤーパネルから）";
        readonly tok: "wan sitelen li lon ala";
    };
    readonly "se.deletedSelection": {
        readonly zh: "已删除选区内容";
        readonly en: "Selection contents deleted";
        readonly ja: "選択範囲の内容を削除しました";
        readonly tok: "ijo pi wan sitelen li weka";
    };
    readonly "se.cutSelectionToClipboard": {
        readonly zh: "已剪切选区到剪贴板";
        readonly en: "Cut selection to clipboard";
        readonly ja: "選択範囲をクリップボードに切り取りました";
        readonly tok: "ma wile li kipisi tawa poki kipisi";
    };
    readonly "se.cutLayerToClipboard": {
        readonly zh: "已剪切当前图层到剪贴板";
        readonly en: "Cut current layer to clipboard";
        readonly ja: "現在のレイヤーをクリップボードに切り取りました";
        readonly tok: "lipu ni li kipisi tawa poki kipisi";
    };
    readonly "se.floatBeforeClipboard": {
        readonly zh: "浮层未落地：Enter 应用或 Esc 取消后再进行此操作";
        readonly en: "Floating transform pending: press Enter to apply or Esc to cancel first";
        readonly ja: "浮遊変形が未確定です：Enterで適用、Escで取消してから";
        readonly tok: "lipu sewi li awen ala. o luka e Enter anu Esc lon tenpo open.";
    };
    readonly "se.copiedFloatToClipboard": {
        readonly zh: "已复制浮层到剪贴板";
        readonly en: "Copied floating layer to clipboard";
        readonly ja: "浮遊レイヤーをクリップボードにコピーしました";
        readonly tok: "lipu sewi li tawa poki kipisi";
    };
    readonly "se.floatCopyUnavailable": {
        readonly zh: "浮层复制暂不可用（需要 WebGL）";
        readonly en: "Copying the floating layer is unavailable (WebGL required)";
        readonly ja: "浮遊レイヤーのコピーは現在利用できません（WebGL が必要）";
        readonly tok: "pana pi lipu sewi li ken ala lon tenpo ni";
    };
    readonly "se.copyFailed": {
        readonly zh: "复制失败：{error}";
        readonly en: "Copy failed: {error}";
        readonly ja: "コピーに失敗しました：{error}";
        readonly tok: "pali sama li pakala: {error}";
    };
    readonly "se.clipboardReadFailed": {
        readonly zh: "读取剪贴板失败：{error}";
        readonly en: "Failed to read clipboard: {error}";
        readonly ja: "クリップボードの読み取りに失敗しました：{error}";
        readonly tok: "lukin pi poki kipisi li pakala: {error}";
    };
    readonly "se.clipboardNoImage": {
        readonly zh: "剪贴板里没有图片";
        readonly en: "No image in the clipboard";
        readonly ja: "クリップボードに画像がありません";
        readonly tok: "sitelen li lon ala poki kipisi";
    };
    readonly "se.selectBeforeDuplicateFloat": {
        readonly zh: "先框选再 Ctrl+D 复制为浮层";
        readonly en: "Make a selection first, then Ctrl+D to duplicate as a floating layer";
        readonly ja: "先に範囲を選択してから Ctrl+D でフローティングに複製してください";
        readonly tok: "o pali e ma wile lon tenpo open. o kepeken e nena Ctrl+D la lipu sewi li kama.";
    };
    readonly "se.duplicatedAsFloat": {
        readonly zh: "已复制选区为浮层（拖动定位 → 应用 / 取消）";
        readonly en: "Duplicated selection as a floating layer (drag to position → apply / cancel)";
        readonly ja: "選択範囲をフローティングに複製しました（ドラッグで配置 → 適用 / キャンセル）";
        readonly tok: "ma wile li kama lipu sewi (o tawa e ona → o pini / o weka)";
    };
    readonly "se.undoCreateLayer": {
        readonly zh: "已撤销创建图层「{name}」";
        readonly en: "Undid creating layer \"{name}\"";
        readonly ja: "レイヤー「{name}」の作成を取り消しました";
        readonly tok: "pali pi lipu \"{name}\" li weka";
    };
    readonly "se.restoredLayer": {
        readonly zh: "已恢复图层「{name}」";
        readonly en: "Restored layer \"{name}\"";
        readonly ja: "レイヤー「{name}」を復元しました";
        readonly tok: "lipu \"{name}\" li kama sin";
    };
    readonly "se.deletedLayer": {
        readonly zh: "已删除图层「{name}」";
        readonly en: "Deleted layer \"{name}\"";
        readonly ja: "レイヤー「{name}」を削除しました";
        readonly tok: "lipu \"{name}\" li weka";
    };
    readonly "se.undoMergeRestore": {
        readonly zh: "已撤销合并 · 恢复「{name}」";
        readonly en: "Undid merge · restored \"{name}\"";
        readonly ja: "結合を取り消し ·「{name}」を復元しました";
        readonly tok: "wan li weka · lipu \"{name}\" li kama sin";
    };
    readonly "se.mergedDown": {
        readonly zh: "已向下合并";
        readonly en: "Merged down";
        readonly ja: "下のレイヤーと結合しました";
        readonly tok: "wan anpa li pini";
    };
    readonly "se.layerMovedBack": {
        readonly zh: "图层「{name}」移回原位";
        readonly en: "Layer \"{name}\" moved back to its original position";
        readonly ja: "レイヤー「{name}」を元の位置に戻しました";
        readonly tok: "lipu \"{name}\" li kama sin lon ma ona";
    };
    readonly "se.layerMoved": {
        readonly zh: "图层「{name}」已移动";
        readonly en: "Layer \"{name}\" moved";
        readonly ja: "レイヤー「{name}」を移動しました";
        readonly tok: "lipu \"{name}\" li tawa";
    };
    readonly "se.layerNameRestored": {
        readonly zh: "图层名还原「{name}」";
        readonly en: "Layer name restored to \"{name}\"";
        readonly ja: "レイヤー名を「{name}」に戻しました";
        readonly tok: "nimi lipu li kama sin: \"{name}\"";
    };
    readonly "se.layerRenamed": {
        readonly zh: "图层重命名「{name}」";
        readonly en: "Layer renamed to \"{name}\"";
        readonly ja: "レイヤー名を「{name}」に変更しました";
        readonly tok: "nimi lipu li ante: \"{name}\"";
    };
    readonly "se.propVisible": {
        readonly zh: "可见";
        readonly en: "Visibility";
        readonly ja: "表示";
        readonly tok: "lukin";
    };
    readonly "se.propOpacity": {
        readonly zh: "不透明度";
        readonly en: "Opacity";
        readonly ja: "不透明度";
        readonly tok: "wawa kule";
    };
    readonly "se.propMode": {
        readonly zh: "混合";
        readonly en: "Blend";
        readonly ja: "ブレンド";
        readonly tok: "nasin pi wan anpa";
    };
    readonly "se.propClipping": {
        readonly zh: "剪裁";
        readonly en: "Clipping";
        readonly ja: "クリッピング";
        readonly tok: "insa anpa";
    };
    readonly "se.propLockAlpha": {
        readonly zh: "锁定不透明度";
        readonly en: "Lock opacity";
        readonly ja: "アルファロック";
        readonly tok: "ma sitelen taso";
    };
    readonly "se.propRestored": {
        readonly zh: "「{name}」{prop} 已还原";
        readonly en: "\"{name}\" {prop} restored";
        readonly ja: "「{name}」の{prop}を元に戻しました";
        readonly tok: "{prop} pi lipu \"{name}\" li kama sin";
    };
    readonly "se.propUpdated": {
        readonly zh: "「{name}」{prop} 已更新";
        readonly en: "\"{name}\" {prop} updated";
        readonly ja: "「{name}」の{prop}を更新しました";
        readonly tok: "{prop} pi lipu \"{name}\" li ante";
    };
    readonly "se.expandSelection": {
        readonly zh: "扩张选区";
        readonly en: "Expand selection";
        readonly ja: "選択範囲を拡張";
        readonly tok: "o suli e ma wile";
    };
    readonly "se.shrinkSelection": {
        readonly zh: "收缩选区";
        readonly en: "Shrink selection";
        readonly ja: "選択範囲を収縮";
        readonly tok: "o lili e ma wile";
    };
    readonly "se.selectionExpanded": {
        readonly zh: "选区已扩张";
        readonly en: "Selection expanded";
        readonly ja: "選択範囲を拡張しました";
        readonly tok: "ma wile li kama suli";
    };
    readonly "se.selectionShrunk": {
        readonly zh: "选区已收缩";
        readonly en: "Selection shrunk";
        readonly ja: "選択範囲を収縮しました";
        readonly tok: "ma wile li kama lili";
    };
    readonly "se.noPixelsToTransform": {
        readonly zh: "选区里没有可变换的像素，已取消选区";
        readonly en: "No transformable pixels in the selection; selection cleared";
        readonly ja: "選択範囲に変形できるピクセルがないため、選択を解除しました";
        readonly tok: "kule li lon ala ma wile la ante selo li ken ala. ma wile li weka.";
    };
    readonly "se.layerEmptyNoTransform": {
        readonly zh: "图层是空的，没东西可变换";
        readonly en: "The layer is empty, nothing to transform";
        readonly ja: "レイヤーが空で、変形するものがありません";
        readonly tok: "lipu li jo e ala la ante selo li ken ala";
    };
    readonly "se.hiddenNoTransform": {
        readonly zh: "当前图层已隐藏，不能变换";
        readonly en: "The current layer is hidden and cannot be transformed";
        readonly ja: "現在のレイヤーは非表示のため変形できません";
        readonly tok: "lipu ni li lukin ala la ante selo li ken ala";
    };
    readonly "se.filled": {
        readonly zh: "已填色：{color}";
        readonly en: "Filled: {color}";
        readonly ja: "塗りつぶしました：{color}";
        readonly tok: "kule li lon: {color}";
    };
    readonly "se.clearedSelection": {
        readonly zh: "已清除选区内像素";
        readonly en: "Cleared pixels within the selection";
        readonly ja: "選択範囲内のピクセルを消去しました";
        readonly tok: "kule lon ma wile li weka";
    };
    readonly "se.stamped": {
        readonly zh: "已盖印";
        readonly en: "Stamped";
        readonly ja: "スタンプしました";
        readonly tok: "mi jaki e lipu ni kepeken kule ale";
    };
    readonly "se.lassoFloatingBusy": {
        readonly zh: "套索浮层进行中，双击切换暂停（点应用 / 取消 / 返回工具栏）";
        readonly en: "Lasso floating in progress; double-tap switching paused (apply / cancel / back to toolbar)";
        readonly ja: "投げ縄フローティング中です。ダブルタップ切り替えは一時停止中（適用 / キャンセル / ツールバーに戻る）";
        readonly tok: "lipu sewi li open la ante ilo li lape (o pini / o weka / o kama sin tawa ilo)";
    };
    readonly "se.doubleTapEraser": {
        readonly zh: "双击 · 橡皮";
        readonly en: "Double-tap · Eraser";
        readonly ja: "ダブルタップ · 消しゴム";
        readonly tok: "luka pi tenpo tu · ilo weka";
    };
    readonly "se.doubleTapBrush": {
        readonly zh: "双击 · 笔刷";
        readonly en: "Double-tap · Brush";
        readonly ja: "ダブルタップ · ブラシ";
        readonly tok: "luka pi tenpo tu · ilo sitelen";
    };
    readonly "mi.defaultImportName": {
        readonly zh: "导入";
        readonly en: "Import";
        readonly ja: "インポート";
        readonly tok: "kama jo";
    };
    readonly "mi.defaultImageName": {
        readonly zh: "图像";
        readonly en: "Image";
        readonly ja: "画像";
        readonly tok: "sitelen";
    };
    readonly "mi.newFromPhoto": {
        readonly zh: "新建（照片）：{name}（{w}×{h}）";
        readonly en: "New (photo): {name} ({w}×{h})";
        readonly ja: "新規（写真）：{name}（{w}×{h}）";
        readonly tok: "sin tan sitelen: {name} ({w}×{h})";
    };
    readonly "mi.bigImportInfo": {
        readonly zh: "图片 {ow}×{oh} · 画布 {docW}×{docH} · 护栏 {limit}px";
        readonly en: "Image {ow}×{oh} · Canvas {docW}×{docH} · Guard {limit}px";
        readonly ja: "画像 {ow}×{oh} · キャンバス {docW}×{docH} · ガード {limit}px";
        readonly tok: "sitelen {ow}×{oh} · supa {docW}×{docH} · selo awen {limit}px";
    };
    readonly "mi.layerLimitImport": {
        readonly zh: "图层已达上限 ({max})，无法导入";
        readonly en: "Layer limit reached ({max}); can't import";
        readonly ja: "レイヤー数が上限（{max}）に達したため、インポートできません";
        readonly tok: "lipu li mute sewi ({max}) la kama jo li ken ala";
    };
    readonly "mi.importedTransform": {
        readonly zh: "已导入：{name}（拖角变换 → 应用 / 取消）";
        readonly en: "Imported: {name} (drag corners to transform → apply / cancel)";
        readonly ja: "インポート済み：{name}（角をドラッグで変形 → 適用 / キャンセル）";
        readonly tok: "kama jo li pini: {name} (o luka e selo la ante → o pini / o weka)";
    };
    readonly "mi.importedAsLayer": {
        readonly zh: "已导入为新图层：{name}";
        readonly en: "Imported as new layer: {name}";
        readonly ja: "新規レイヤーとしてインポート：{name}";
        readonly tok: "kama jo tawa lipu sin li pini: {name}";
    };
    readonly "mi.importCancelledNeedPw": {
        readonly zh: "已取消导入（需要密码）";
        readonly en: "Import cancelled (password required)";
        readonly ja: "インポートをキャンセルしました（パスワードが必要）";
        readonly tok: "kama jo li weka (nimi len li wile)";
    };
    readonly "mi.openedNoGallery": {
        readonly zh: "已打开：{name}（没有连接图库，改动不会自动保存——点保存按钮存成文件）";
        readonly en: "Opened: {name} (no gallery connected, so changes aren't saved automatically — click save to store it as a file)";
        readonly ja: "開きました：{name}（ギャラリー未接続のため、変更は自動保存されません。保存ボタンでファイルに保存してください）";
        readonly tok: "sitelen {name} li open. tomo sitelen li lon ala la ilo li awen ala e ante. o awen e ona lon lipu.";
    };
    readonly "mi.imported": {
        readonly zh: "已导入：{name}";
        readonly en: "Imported: {name}";
        readonly ja: "インポート済み：{name}";
        readonly tok: "kama jo li pini: {name}";
    };
    readonly "mi.importingBusy": {
        readonly zh: "正在导入 {name}…";
        readonly en: "Importing {name}…";
        readonly ja: "{name} をインポート中…";
        readonly tok: "mi kama jo e {name}…";
    };
    readonly "mi.unsupportedFileType": {
        readonly zh: "不支持的文件类型：{type}";
        readonly en: "Unsupported file type: {type}";
        readonly ja: "対応していないファイル形式：{type}";
        readonly tok: "mi sona ala e nasin lipu ni: {type}";
    };
    readonly "mi.importFailed": {
        readonly zh: "导入失败：{err}";
        readonly en: "Import failed: {err}";
        readonly ja: "インポート失敗：{err}";
        readonly tok: "kama jo li pakala: {err}";
    };
    readonly "mi.exitGalleryBeforeDrop": {
        readonly zh: "退出图库后再拖入图片";
        readonly en: "Exit the gallery before dropping in an image";
        readonly ja: "ギャラリーを閉じてから画像をドロップしてください";
        readonly tok: "o pini e tomo sitelen lon tenpo open la sina ken pana e sitelen";
    };
    readonly "mi.dropFailed": {
        readonly zh: "拖入失败：{err}";
        readonly en: "Drop failed: {err}";
        readonly ja: "ドロップ失敗：{err}";
        readonly tok: "pana li pakala: {err}";
    };
    readonly "mi.unknownFilter": {
        readonly zh: "未知 filter：{id}";
        readonly en: "Unknown filter: {id}";
        readonly ja: "不明なフィルター：{id}";
        readonly tok: "mi sona ala e ilo ni: {id}";
    };
    readonly "mi.activeLayerEmpty": {
        readonly zh: "活动图层是空的";
        readonly en: "The active layer is empty";
        readonly ja: "アクティブなレイヤーが空です";
        readonly tok: "lipu ni li jo e ala";
    };
    readonly "mi.artFilters": {
        readonly zh: "艺术滤镜";
        readonly en: "Art filters";
        readonly ja: "アートフィルター";
        readonly tok: "ante musi";
    };
    readonly "mi.chooseFilter": {
        readonly zh: "选滤镜";
        readonly en: "Choose filter";
        readonly ja: "フィルターを選択";
        readonly tok: "o wile e ante";
    };
    readonly "mi.filterApplied": {
        readonly zh: "{title} 已应用：{name}";
        readonly en: "{title} applied: {name}";
        readonly ja: "{title} を適用しました：{name}";
        readonly tok: "{title} li pini: {name}";
    };
    readonly "mi.noArtFilters": {
        readonly zh: "没有艺术滤镜";
        readonly en: "No art filters";
        readonly ja: "アートフィルターがありません";
        readonly tok: "ante musi li lon ala";
    };
    readonly "mi.filterBrushMode": {
        readonly zh: "{title}（笔刷）";
        readonly en: "{title} (brush)";
        readonly ja: "{title}（ブラシ）";
        readonly tok: "{title} (ilo sitelen)";
    };
    readonly "mi.exitedFilterBrush": {
        readonly zh: "已退出 filter brush";
        readonly en: "Exited filter brush";
        readonly ja: "フィルターブラシを終了しました";
        readonly tok: "ilo sitelen pi ante kule li pini";
    };
    readonly "mi.switchedTo": {
        readonly zh: "已切 {title}";
        readonly en: "Switched to {title}";
        readonly ja: "{title} に切り替えました";
        readonly tok: "ilo li kama: {title}";
    };
    readonly "mi.boundaryTooltip": {
        readonly zh: "选区边界：位移源落到选区外怎么办";
        readonly en: "Selection boundary: what to do when the displacement source falls outside the selection";
        readonly ja: "選択範囲の境界：変位元が選択範囲外に出た場合の扱い";
        readonly tok: "selo pi ma wile: ijo li tan selo la mi kepeken e nasin seme?";
    };
    readonly "mi.boundary": {
        readonly zh: "边界：{mode}";
        readonly en: "Boundary: {mode}";
        readonly ja: "境界：{mode}";
        readonly tok: "selo: {mode}";
    };
    readonly "mi.referenceLoaded": {
        readonly zh: "参考：{name}{scaled}（会跟当前画一起保存）";
        readonly en: "Reference: {name}{scaled} (saved together with the current artwork)";
        readonly ja: "参考：{name}{scaled}（現在の作品と一緒に保存されます）";
        readonly tok: "sitelen lukin: {name}{scaled} (mi awen e ona lon insa pi sitelen ni)";
    };
    readonly "mi.referenceScaled": {
        readonly zh: "（已缩到 {w}×{h}）";
        readonly en: " (scaled to {w}×{h})";
        readonly ja: "（{w}×{h} に縮小）";
        readonly tok: " (lili tawa {w}×{h})";
    };
    readonly "mi.referenceCompressed": {
        readonly zh: "（已压缩 {from} → {to}）";
        readonly en: " (compressed {from} → {to})";
        readonly ja: "（{from} → {to} に圧縮）";
        readonly tok: " (lili tan {from} tawa {to})";
    };
    readonly "mi.referenceLoadFailed": {
        readonly zh: "参考图载入失败：{err}";
        readonly en: "Failed to load reference image: {err}";
        readonly ja: "参考画像の読み込みに失敗：{err}";
        readonly tok: "sitelen lukin li ken ala kama: {err}";
    };
    readonly "mi.referenceLive": {
        readonly zh: "参考小窗：实时镜像主画布";
        readonly en: "Reference window: live-mirroring the main canvas";
        readonly ja: "参考ウィンドウ：メインキャンバスをリアルタイムミラー";
        readonly tok: "lupa lukin: sama supa sitelen lon tenpo ale";
    };
    readonly "mi.referenceLiveExit": {
        readonly zh: "参考小窗：已退出实时模式";
        readonly en: "Reference window: exited live mode";
        readonly ja: "参考ウィンドウ：リアルタイムモードを終了";
        readonly tok: "lupa lukin: nasin pi tenpo ale li pini";
    };
    readonly "mi.rackPersistFailed": {
        readonly zh: "笔架持久化失败（可能私密浏览）：本次 session 可用，重启会重置";
        readonly en: "Brush rack persistence failed (private browsing?): usable this session, resets on restart";
        readonly ja: "ブラシラックの保存に失敗（プライベートブラウズの可能性）：今回のセッションは使えますが、再起動でリセットされます";
        readonly tok: "poki pi ilo sitelen li ken ala awen (ken la ilo lukin li lon nasin len). tenpo ni la ona li pali. taso open sin la ona li kama sama open.";
    };
    readonly "mi.lastNotFound": {
        readonly zh: "找不到上次画作 \"{name}\"，先选一个或新建";
        readonly en: "Last artwork \"{name}\" not found; pick one or create a new one";
        readonly ja: "前回の作品「{name}」が見つかりません。選ぶか新規作成してください";
        readonly tok: "sitelen pini \"{name}\" li lon ala. o wile e sitelen ante (anu: o pali e sin).";
    };
    readonly "mi.restoreLockedElsewhere": {
        readonly zh: "上次的画 \"{name}\" 正在另一个窗口打开，这里没有自动打开";
        readonly en: "Your last artwork \"{name}\" is open in another window, so it wasn't auto-opened here";
        readonly ja: "前回の作品「{name}」は別のウィンドウで開いているため、ここでは自動で開きませんでした";
        readonly tok: "sitelen pini \"{name}\" li open lon lupa ante. tan ni la mi open ala e ona lon ni.";
    };
    readonly "mi.restoreCrashLoop": {
        readonly zh: "上次打开 \"{name}\" 时应用意外退出（可能内存不足），已暂停自动打开；可从图库手动打开它";
        readonly en: "The app crashed last time while opening \"{name}\" (possibly out of memory); auto-open is paused — you can still open it from the gallery";
        readonly ja: "前回「{name}」を開く途中でアプリが落ちました（メモリ不足の可能性）。自動で開くのを一時停止しました。ギャラリーから手動で開けます";
        readonly tok: "open pini la ilo li moli lon open pi sitelen \"{name}\" (ken la sona awen li lili). open kama li pini. sina ken open e ona lon lipu sitelen.";
    };
    readonly "mi.enterPassword": {
        readonly zh: "输入密码";
        readonly en: "Enter password";
        readonly ja: "パスワードを入力";
        readonly tok: "o pana e nimi len";
    };
    readonly "mi.galleryPassword": {
        readonly zh: "图库密码";
        readonly en: "Gallery password";
        readonly ja: "ギャラリーのパスワード";
        readonly tok: "nimi len pi tomo sitelen";
    };
    readonly "flt.hsb.title": {
        readonly zh: "色相 / 饱和度 / 亮度";
        readonly en: "Hue / Saturation / Brightness";
        readonly ja: "色相 / 彩度 / 明度";
    };
    readonly "flt.hsb.brightness": {
        readonly zh: "亮度";
        readonly en: "Brightness";
        readonly ja: "明度";
    };
    readonly "flt.hsb.contrast": {
        readonly zh: "对比";
        readonly en: "Contrast";
        readonly ja: "コントラスト";
    };
    readonly "flt.hsb.saturation": {
        readonly zh: "饱和";
        readonly en: "Saturation";
        readonly ja: "彩度";
    };
    readonly "flt.hsb.satMode": {
        readonly zh: "模式";
        readonly en: "Mode";
        readonly ja: "モード";
    };
    readonly "flt.hsb.satNatural": {
        readonly zh: "自然";
        readonly en: "Vibrance";
        readonly ja: "自然な彩度";
    };
    readonly "flt.hsb.satLinear": {
        readonly zh: "线性";
        readonly en: "Linear";
        readonly ja: "リニア";
    };
    readonly "flt.hsb.hue": {
        readonly zh: "色相";
        readonly en: "Hue";
        readonly ja: "色相";
    };
    readonly "flt.cb.title": {
        readonly zh: "色彩平衡";
        readonly en: "Color balance";
        readonly ja: "カラーバランス";
    };
    readonly "flt.cb.cyanRed": {
        readonly zh: "青 ⟷ 红";
        readonly en: "C ⟷ R";
        readonly ja: "C ⟷ R";
    };
    readonly "flt.cb.magentaGreen": {
        readonly zh: "品 ⟷ 绿";
        readonly en: "M ⟷ G";
        readonly ja: "M ⟷ G";
    };
    readonly "flt.cb.yellowBlue": {
        readonly zh: "黄 ⟷ 蓝";
        readonly en: "Y ⟷ B";
        readonly ja: "Y ⟷ B";
    };
    readonly "flt.cb.shadows": {
        readonly zh: "阴影";
        readonly en: "Shadows";
        readonly ja: "シャドウ";
    };
    readonly "flt.cb.midtones": {
        readonly zh: "中间调";
        readonly en: "Midtones";
        readonly ja: "中間調";
    };
    readonly "flt.cb.highlights": {
        readonly zh: "高光";
        readonly en: "Highlights";
        readonly ja: "ハイライト";
    };
    readonly "flt.curves.title": {
        readonly zh: "曲线";
        readonly en: "Curves";
        readonly ja: "トーンカーブ";
    };
    readonly "flt.curves.all": {
        readonly zh: "全部";
        readonly en: "All";
        readonly ja: "すべて";
    };
    readonly "curve.tangent": {
        readonly zh: "切线";
        readonly en: "Tangent";
        readonly ja: "接線";
    };
    readonly "curve.mode.clampedAuto": {
        readonly zh: "自动（不过冲）";
        readonly en: "Clamped auto";
        readonly ja: "自動（クランプ）";
    };
    readonly "curve.mode.auto": {
        readonly zh: "自动";
        readonly en: "Auto";
        readonly ja: "自動";
    };
    readonly "curve.mode.free": {
        readonly zh: "自由";
        readonly en: "Free";
        readonly ja: "自由";
    };
    readonly "curve.mode.flat": {
        readonly zh: "水平";
        readonly en: "Flat";
        readonly ja: "水平";
    };
    readonly "curve.mode.linear": {
        readonly zh: "直线";
        readonly en: "Linear";
        readonly ja: "直線";
    };
    readonly "curve.mode.constant": {
        readonly zh: "阶跃";
        readonly en: "Constant";
        readonly ja: "階段";
    };
    readonly "curve.broken": {
        readonly zh: "断开";
        readonly en: "Broken";
        readonly ja: "分離";
    };
    readonly "curve.weighted": {
        readonly zh: "加权";
        readonly en: "Weighted";
        readonly ja: "重み付き";
    };
    readonly "curve.reset": {
        readonly zh: "复位";
        readonly en: "Reset curve";
        readonly ja: "リセット";
    };
    readonly "curve.addKey": {
        readonly zh: "加点";
        readonly en: "Add key";
        readonly ja: "キーを追加";
    };
    readonly "curve.removeKey": {
        readonly zh: "删点";
        readonly en: "Delete key";
        readonly ja: "キーを削除";
    };
    readonly "flt.gm.title": {
        readonly zh: "渐变映射";
        readonly en: "Gradient map";
        readonly ja: "グラデーションマップ";
    };
    readonly "ramp.interp": {
        readonly zh: "插值";
        readonly en: "Interpolation";
        readonly ja: "補間";
    };
    readonly "ramp.interp.linear": {
        readonly zh: "线性";
        readonly en: "Linear";
        readonly ja: "リニア";
    };
    readonly "ramp.interp.constant": {
        readonly zh: "阶跃";
        readonly en: "Constant";
        readonly ja: "一定";
    };
    readonly "ramp.interp.ease": {
        readonly zh: "缓和";
        readonly en: "Ease";
        readonly ja: "イーズ";
    };
    readonly "ramp.space": {
        readonly zh: "色彩空间";
        readonly en: "Color space";
        readonly ja: "色空間";
    };
    readonly "ramp.flip": {
        readonly zh: "翻转";
        readonly en: "Flip";
        readonly ja: "反転";
    };
    readonly "ramp.addStop": {
        readonly zh: "加色标";
        readonly en: "Add stop";
        readonly ja: "ストップを追加";
    };
    readonly "ramp.removeStop": {
        readonly zh: "删色标";
        readonly en: "Delete stop";
        readonly ja: "ストップを削除";
    };
    readonly "ramp.pos": {
        readonly zh: "位置";
        readonly en: "Position";
        readonly ja: "位置";
    };
    readonly "flt.liq.title": {
        readonly zh: "液化";
        readonly en: "Liquify";
        readonly ja: "ゆがみ";
    };
    readonly "flt.liq.push": {
        readonly zh: "推";
        readonly en: "Push";
        readonly ja: "押す";
    };
    readonly "flt.liq.pinch": {
        readonly zh: "收";
        readonly en: "Pinch";
        readonly ja: "つまむ";
    };
    readonly "flt.liq.bloat": {
        readonly zh: "胀";
        readonly en: "Bloat";
        readonly ja: "膨張";
    };
    readonly "flt.liq.twirlL": {
        readonly zh: "左旋";
        readonly en: "Twirl left";
        readonly ja: "左回転";
    };
    readonly "flt.liq.twirlR": {
        readonly zh: "右旋";
        readonly en: "Twirl right";
        readonly ja: "右回転";
    };
    readonly "flt.liq.bleedEdge": {
        readonly zh: "边缘拉伸";
        readonly en: "Stretch edge";
        readonly ja: "境界を伸ばす";
    };
    readonly "flt.liq.bleedClip": {
        readonly zh: "不拉边界外";
        readonly en: "Wall at boundary";
        readonly ja: "境界の外を使わない";
    };
    readonly "flt.liq.bleedImport": {
        readonly zh: "拉边界外";
        readonly en: "Pull from outside";
        readonly ja: "境界の外から引き込む";
    };
    readonly "flt.liq.twirlLShort": {
        readonly zh: "左旋";
        readonly en: "Twirl L";
        readonly ja: "左回転";
    };
    readonly "flt.liq.twirlRShort": {
        readonly zh: "右旋";
        readonly en: "Twirl R";
        readonly ja: "右回転";
    };
    readonly "flt.liq.bleedEdgeShort": {
        readonly zh: "拉伸";
        readonly en: "Stretch";
        readonly ja: "伸ばす";
    };
    readonly "flt.liq.bleedClipShort": {
        readonly zh: "设墙";
        readonly en: "Wall";
        readonly ja: "壁";
    };
    readonly "flt.liq.bleedImportShort": {
        readonly zh: "拉入";
        readonly en: "Pull";
        readonly ja: "引込";
    };
    readonly "flt.sb.title": {
        readonly zh: "锐化 / 模糊";
        readonly en: "Sharpen / Blur";
        readonly ja: "シャープ / ぼかし";
    };
    readonly "flt.sb.blurBrush": {
        readonly zh: "模糊（笔刷）";
        readonly en: "Blur (brush)";
        readonly ja: "ぼかし（ブラシ）";
    };
    readonly "flt.sb.sharpBrush": {
        readonly zh: "锐化（笔刷）";
        readonly en: "Sharpen (brush)";
        readonly ja: "シャープ（ブラシ）";
    };
    readonly "flt.sb.slider": {
        readonly zh: "模糊 ⟷ 锐化";
        readonly en: "Blur⟷Sharp";
        readonly ja: "ボケ ⟷ 鮮鋭";
    };
    readonly "flt.mos.title": {
        readonly zh: "马赛克";
        readonly en: "Mosaic";
        readonly ja: "モザイク";
    };
    readonly "flt.mos.cellSize": {
        readonly zh: "块大小";
        readonly en: "Cell size";
        readonly ja: "サイズ";
    };
    readonly "flt.ht.title": {
        readonly zh: "半调网点";
        readonly en: "Halftone";
        readonly ja: "ハーフトーン";
    };
    readonly "flt.ht.cellSize": {
        readonly zh: "间距";
        readonly en: "Pitch";
        readonly ja: "間隔";
    };
    readonly "flt.ht.dotScale": {
        readonly zh: "缩放";
        readonly en: "Scale";
        readonly ja: "スケール";
    };
    readonly "flt.ht.mode": {
        readonly zh: "模式";
        readonly en: "Mode";
        readonly ja: "モード";
    };
    readonly "flt.ht.blackOnWhite": {
        readonly zh: "黑点 on 白";
        readonly en: "Black on white";
        readonly ja: "白地に黒";
    };
    readonly "flt.ht.whiteOnBlack": {
        readonly zh: "白点 on 黑";
        readonly en: "White on black";
        readonly ja: "黒地に白";
    };
    readonly "flt.sg.title": {
        readonly zh: "教堂彩窗";
        readonly en: "Stained glass";
        readonly ja: "ステンドグラス";
    };
    readonly "flt.sg.cellSize": {
        readonly zh: "块大小";
        readonly en: "Cell size";
        readonly ja: "サイズ";
    };
    readonly "flt.sg.leadWidth": {
        readonly zh: "铅条粗细";
        readonly en: "Lead width";
        readonly ja: "鉛線の太さ";
    };
    readonly "rsm.bicubic": {
        readonly zh: "双三次（高质量）";
        readonly en: "Bicubic (high quality)";
        readonly ja: "バイキュービック（高品質）";
    };
    readonly "rsm.rotsprite": {
        readonly zh: "像素完美（像素画）";
        readonly en: "Pixel-perfect (pixel art)";
        readonly ja: "ピクセルパーフェクト（ドット絵）";
    };
    readonly "rsm.spline": {
        readonly zh: "样条（多次变换）";
        readonly en: "Spline (repeated transforms)";
        readonly ja: "スプライン（多重変形）";
    };
    readonly "rsm.sharper": {
        readonly zh: "缩小优化（清晰）";
        readonly en: "Downscale-optimized (crisp)";
        readonly ja: "縮小最適化（くっきり）";
    };
    readonly "rsm.bilinear": {
        readonly zh: "双线性（软）";
        readonly en: "Bilinear (soft)";
        readonly ja: "バイリニア（ソフト）";
    };
    readonly "rsm.nearest": {
        readonly zh: "最近邻（像素画）";
        readonly en: "Nearest (pixel art)";
        readonly ja: "ニアレスト（ドット絵）";
    };
    readonly "rsm.bicubicShort": {
        readonly zh: "双三次";
        readonly en: "Bicubic";
        readonly ja: "3次";
    };
    readonly "rsm.rotspriteShort": {
        readonly zh: "像素完美";
        readonly en: "Pixel";
        readonly ja: "ドット絵";
    };
    readonly "rsm.splineShort": {
        readonly zh: "样条";
        readonly en: "Spline";
        readonly ja: "スプライン";
    };
    readonly "rsm.sharperShort": {
        readonly zh: "缩小优化";
        readonly en: "Crisp";
        readonly ja: "縮小用";
    };
    readonly "rsm.bilinearShort": {
        readonly zh: "双线性";
        readonly en: "Bilinear";
        readonly ja: "線形";
    };
    readonly "rsm.nearestShort": {
        readonly zh: "最近邻";
        readonly en: "Nearest";
        readonly ja: "最近傍";
    };
    readonly "gv.badge.ghost": {
        readonly zh: "云端副本已被移动或删除，本地有未推送的修改 —— 可「重命名留存」或「丢弃」";
        readonly en: "Cloud copy was moved or deleted while local has unpushed edits — “rename & keep” or “discard”";
        readonly ja: "クラウド側が移動/削除され、ローカルに未プッシュの変更があります——「改名して保持」か「破棄」を";
    };
    readonly "gv.badge.pendingGone": {
        readonly zh: "云端那份没了，这台还留着一份干净的副本 —— 「处理…」里选：云端覆盖本地（这份进回收站）或本地覆盖云端（传回去）；宽限期后自动移入回收站";
        readonly en: "Cloud copy is gone; this device still holds a clean copy — use “Resolve…”: cloud overwrites local (to trash) or local overwrites cloud (upload again); auto-trashed after the grace period";
        readonly ja: "クラウド側は消え、この端末にクリーンな複製が残っています——「処理…」で：クラウドでローカルを上書き（ゴミ箱へ）／ローカルでクラウドを上書き（再アップロード）。猶予期間後は自動でゴミ箱へ";
        readonly tok: "poki sewi li jo ala e ona. ilo ni li jo e sitelen pona. o pona e ni: sina kepeken e sitelen pi poki sewi la ona li tawa poki jaki. sina pana e sitelen pi ilo ni la mi pana sin e ona. tenpo li pini la ona li tawa poki jaki.";
    };
    readonly "gv.badge.dirtyBoth": {
        readonly zh: "本地+云端 · 本地有未推改动";
        readonly en: "Local+cloud · unpushed local edits";
        readonly ja: "ローカル+クラウド · 未プッシュの変更あり";
    };
    readonly "gv.badge.newerOnCloud": {
        readonly zh: "云端有新版本 —— 打开会自动更新到云端版";
        readonly en: "A newer version exists in the cloud — opening will update to it";
        readonly ja: "クラウドに新しいバージョンがあります——開くと自動的に更新されます";
    };
    readonly "gv.badge.conflictBoth": {
        readonly zh: "云端与本机各有新改动 —— 打开或推送时会请你裁决";
        readonly en: "New changes both in the cloud and on this device — you'll be asked to resolve on open or push";
        readonly ja: "クラウドとこの端末の両方に新しい変更があります——開くかプッシュ時に選択を求められます";
    };
    readonly "gv.badge.syncedBoth": {
        readonly zh: "本地+云端（已同步）";
        readonly en: "Local+cloud (synced)";
        readonly ja: "ローカル+クラウド（同期済み）";
    };
    readonly "gv.badge.cloudOnly": {
        readonly zh: "纯云端（未拉到本地）";
        readonly en: "Cloud only (not downloaded)";
        readonly ja: "クラウドのみ（未ダウンロード）";
    };
    readonly "gv.badge.localOnly": {
        readonly zh: "仅本地（未上传云端）";
        readonly en: "Local only (not uploaded)";
        readonly ja: "ローカルのみ（未アップロード）";
    };
    readonly "gv.badge.float": {
        readonly zh: "仅本地 · 有未上传的改动（从未同步）";
        readonly en: "Local only · unsynced edits (never uploaded)";
        readonly ja: "ローカルのみ · 未アップロードの変更あり（一度も同期していません）";
        readonly tok: "sitelen li lon ilo ni taso. ante li lon. ona li lon ala poki sewi lon tenpo ale.";
    };
    readonly "gv.badge.localPlain": {
        readonly zh: "本地";
        readonly en: "Local";
        readonly ja: "ローカル";
    };
    readonly "gv.rootDir": {
        readonly zh: "/ 根目录";
        readonly en: "/ Root";
        readonly ja: "/ ルート";
    };
    readonly "gv.time.unknown": {
        readonly zh: "未知";
        readonly en: "Unknown";
        readonly ja: "不明";
    };
    readonly "gv.time.justNow": {
        readonly zh: "刚刚";
        readonly en: "Just now";
        readonly ja: "たった今";
    };
    readonly "gv.time.minAgo": {
        readonly zh: "{n} 分钟前";
        readonly en: "{n} min ago";
        readonly ja: "{n} 分前";
    };
    readonly "gv.time.hourAgo": {
        readonly zh: "{n} 小时前";
        readonly en: "{n} h ago";
        readonly ja: "{n} 時間前";
    };
    readonly "gv.time.dayAgo": {
        readonly zh: "{n} 天前";
        readonly en: "{n} d ago";
        readonly ja: "{n} 日前";
    };
    readonly "gv.src.both": {
        readonly zh: "本地+云端";
        readonly en: "Local+cloud";
        readonly ja: "ローカル+クラウド";
    };
    readonly "gv.src.local": {
        readonly zh: "本地";
        readonly en: "Local";
        readonly ja: "ローカル";
    };
    readonly "gv.src.cloud": {
        readonly zh: "云端";
        readonly en: "Cloud";
        readonly ja: "クラウド";
    };
    readonly "gv.src.cloudStillAlive": {
        readonly zh: "{base}（云端仍在）";
        readonly en: "{base} (still in cloud)";
        readonly ja: "{base}（クラウドに残存）";
    };
    readonly "gs.usageCalculating": {
        readonly zh: "本地占用：计算中…";
        readonly en: "Local usage: calculating…";
        readonly ja: "ローカル使用量：計算中…";
    };
    readonly "name.copySuffix": {
        readonly zh: "副本";
        readonly en: "copy";
        readonly ja: "コピー";
    };
    readonly "name.newBrushN": {
        readonly zh: "新笔 {n}";
        readonly en: "New brush {n}";
        readonly ja: "新規ブラシ {n}";
    };
    readonly "name.brushBase": {
        readonly zh: "新笔";
        readonly en: "New brush";
        readonly ja: "新規ブラシ";
    };
    readonly "name.defaultBrush": {
        readonly zh: "默认笔";
        readonly en: "Default brush";
        readonly ja: "デフォルトブラシ";
    };
    readonly "name.groupN": {
        readonly zh: "组 {n}";
        readonly en: "Group {n}";
        readonly ja: "グループ {n}";
    };
    readonly "name.moveToNewLayer": {
        readonly zh: "移到新层";
        readonly en: "Moved to new layer";
        readonly ja: "新規レイヤーへ移動";
    };
    readonly "name.copyLayer": {
        readonly zh: "复制层";
        readonly en: "Copied layer";
        readonly ja: "コピーレイヤー";
    };
    readonly "bn.folderDefault": {
        readonly zh: "我的常用";
        readonly en: "Favorites";
        readonly ja: "よく使う";
    };
    readonly "st.groupNoDraw": {
        readonly zh: "当前选中的是图层组，请选择一个图层再绘制";
        readonly en: "A layer group is selected — pick a layer to draw";
        readonly ja: "グループが選択されています。描くにはレイヤーを選んでください";
    };
    readonly "st.hiddenNoDraw": {
        readonly zh: "当前图层已隐藏，无法绘制";
        readonly en: "The current layer is hidden — cannot draw";
        readonly ja: "現在のレイヤーは非表示のため描けません";
    };
    readonly "st.pickerHold": {
        readonly zh: "吸色（长按）";
        readonly en: "Eyedropper (long-press)";
        readonly ja: "スポイト（長押し）";
    };
    readonly "st.picked": {
        readonly zh: "吸色 {hex}";
        readonly en: "Picked {hex}";
        readonly ja: "スポイト {hex}";
    };
    readonly "st.twoFingerUndo": {
        readonly zh: "双指 · 撤销";
        readonly en: "Two fingers · Undo";
        readonly ja: "2本指 · 元に戻す";
    };
    readonly "st.threeFingerRedo": {
        readonly zh: "三指 · 重做";
        readonly en: "Three fingers · Redo";
        readonly ja: "3本指 · やり直す";
    };
    readonly "st.magicWandErr": {
        readonly zh: "魔术棒出错：{msg}";
        readonly en: "Magic wand error: {msg}";
        readonly ja: "自動選択エラー：{msg}";
    };
    readonly "st.selOpErr": {
        readonly zh: "选区操作出错：{msg}";
        readonly en: "Selection op error: {msg}";
        readonly ja: "選択操作エラー：{msg}";
    };
    readonly "st.filterBrushErr": {
        readonly zh: "filter brush 出错：{msg}";
        readonly en: "Filter brush error: {msg}";
        readonly ja: "フィルターブラシエラー：{msg}";
    };
    readonly "st.regionUnsupported": {
        readonly zh: "此设备不支持手指 / 模糊 / 锐化（GPU 缺浮点渲染目标）";
        readonly en: "Finger / blur / sharpen unavailable on this device (no float render target)";
        readonly ja: "この端末では指先 / ぼかし / シャープが使えません（GPU に浮動小数点レンダーターゲットがありません）";
    };
    readonly "st.selPenNeedLayer": {
        readonly zh: "请先选中一个图层（选区笔预览需要锚点）";
        readonly en: "Select a layer first (the selection pen preview needs an anchor)";
        readonly ja: "先にレイヤーを選んでください（選択ペンのプレビューに必要）";
    };
    readonly "st.selAllOutside": {
        readonly zh: "选区全在画布外，已取消";
        readonly en: "Selection is entirely outside the canvas — cancelled";
        readonly ja: "選択範囲が全てキャンバス外のため取り消しました";
    };
    readonly "st.magicWandMiss": {
        readonly zh: "魔术棒：tap 在线 / 边界上，没选到";
        readonly en: "Magic wand: tapped on a line/border — nothing selected";
        readonly ja: "自動選択：線・境界上のため選択できません";
    };
    readonly "st.lineartDenseSrc": {
        readonly zh: "参考层不像线稿（大面积填色/白底）——线稿闭合按明暗划区，建议改用像素精确算法";
        readonly en: "Source layer doesn't look like line art (large fills / opaque background) — line-art closing splits by darkness; consider the pixel-perfect algorithm";
        readonly ja: "参照レイヤーが線画ではないようです（大面積の塗り/白背景）——線画クロージングは明暗で分割します。ピクセル精確アルゴリズムをお勧めします";
    };
    readonly "st.selCancelled": {
        readonly zh: "已取消选区";
        readonly en: "Selection cancelled";
        readonly ja: "選択を解除しました";
    };
    readonly "st.polyInvalid": {
        readonly zh: "多边形选区无效（不足三点 / 全在画布外），已取消";
        readonly en: "Polygon selection invalid (fewer than 3 points / all outside) — cancelled";
        readonly ja: "多角形選択が無効（3点未満 / 全て外側）のため取り消しました";
    };
    readonly "el.none": {
        readonly zh: "没有活动图层";
        readonly en: "No active layer";
        readonly ja: "アクティブレイヤーがありません";
    };
    readonly "el.group": {
        readonly zh: "当前选中的是图层组，请选择一个图层";
        readonly en: "A layer group is selected — pick a layer";
        readonly ja: "グループが選択されています。レイヤーを選んでください";
    };
    readonly "el.hidden": {
        readonly zh: "当前图层已隐藏";
        readonly en: "The current layer is hidden";
        readonly ja: "現在のレイヤーは非表示です";
    };
    readonly "enc.unlockTitle": {
        readonly zh: "解锁加密作品";
        readonly en: "Unlock encrypted artwork";
        readonly ja: "暗号化作品のロック解除";
    };
    readonly "enc.wrongRetry": {
        readonly zh: "密码不对，再试一次";
        readonly en: "Wrong password — try again";
        readonly ja: "パスワードが違います。もう一度";
    };
    readonly "enc.unlockEither": {
        readonly zh: "输入图库密码。这幅画要是有自己的密码，就输它自己的。密码只存在内存里，关页即忘。";
        readonly en: "Enter the gallery password — or this drawing's own password if it has one. Passwords live only in memory and are forgotten when the page closes.";
        readonly ja: "ギャラリーのパスワードを入力。この絵に専用のパスワードがある場合はそちらを。メモリにのみ保持され、ページを閉じると消えます。";
    };
    readonly "enc.rememberGalleryOnly": {
        readonly zh: "「记住」只记图库密码。";
        readonly en: " “Remember” only applies to the gallery password.";
        readonly ja: "「記憶する」はギャラリーのパスワードだけが対象です。";
    };
    readonly "enc.unlockOwn": {
        readonly zh: "图库密码打不开这幅画，它有自己的密码。输入这幅画的密码（只管这一幅，关页即忘）。";
        readonly en: "The gallery password doesn't open this drawing; it has its own. Enter this drawing's password (used for this drawing only, forgotten when the page closes).";
        readonly ja: "ギャラリーのパスワードではこの絵を開けません。専用のパスワードを入力してください（この絵だけに使い、ページを閉じると消えます）。";
    };
    readonly "enc.unlockUnsalted": {
        readonly zh: "这个图库还没设过密码。输入这幅画自己的密码（只管这一幅，关页即忘）。";
        readonly en: "This gallery has no password yet. Enter this drawing's own password (used for this drawing only, forgotten when the page closes).";
        readonly ja: "このギャラリーにはまだパスワードがありません。この絵のパスワードを入力してください（この絵だけに使い、ページを閉じると消えます）。";
    };
    readonly "enc.alsoGallery": {
        readonly zh: "也设成这个图库的密码（以后在这里加密的画都用它）";
        readonly en: "Also make it this gallery's password (used for everything you encrypt here from now on)";
        readonly ja: "このギャラリーのパスワードにもする（今後ここで暗号化する絵はすべてこれを使います）";
    };
    readonly "enc.drawingPassword": {
        readonly zh: "这幅画的密码";
        readonly en: "This drawing's password";
        readonly ja: "この絵のパスワード";
    };
    readonly "enc.importMismatch": {
        readonly zh: "写进图库的「{name}」和原文件对不上，没有打开它；原文件没动";
        readonly en: "“{name}” written to the gallery does not match the original file, so it was not opened; the original file is untouched";
        readonly ja: "ギャラリーに書き込んだ「{name}」が元のファイルと一致しないため、開きませんでした。元のファイルはそのままです";
    };
    readonly "enc.unlockImportTitle": {
        readonly zh: "解锁导入的加密文件";
        readonly en: "Unlock imported encrypted file";
        readonly ja: "インポートした暗号化ファイルのロック解除";
    };
    readonly "enc.importPrompt": {
        readonly zh: "这是加密文件。输入它的密码。";
        readonly en: "This file is encrypted. Enter its password.";
        readonly ja: "これは暗号化ファイルです。パスワードを入力してください。";
    };
    readonly "enc.enterPwTitle": {
        readonly zh: "输入图库密码";
        readonly en: "Enter gallery password";
        readonly ja: "ギャラリーパスワードを入力";
    };
    readonly "enc.enterPwMsg": {
        readonly zh: "图库已设过密码（跟账号走）。输入原密码；忘记 = 内容永久找不回。";
        readonly en: "This gallery already has a password (tied to your account). Enter it — if forgotten, the content is permanently unrecoverable.";
        readonly ja: "ギャラリーには既にパスワードが設定されています（アカウントに紐付き）。忘れた場合、内容は永久に復元できません。";
    };
    readonly "enc.setPwTitle": {
        readonly zh: "设置图库密码";
        readonly en: "Set gallery password";
        readonly ja: "ギャラリーパスワードを設定";
    };
    readonly "enc.setPwMismatch": {
        readonly zh: "两次输入不一致，重新设置";
        readonly en: "Entries don't match — try again";
        readonly ja: "入力が一致しません。やり直してください";
    };
    readonly "enc.setPwMsg": {
        readonly zh: "整个图库共用这一个密码。忘记 = 内容永久找不回（没有任何后门）；太短的密码可被暴力破解。加密文件用 7-Zip 输此密码也能打开。";
        readonly en: "One password for the whole gallery. If forgotten, content is permanently unrecoverable (there is no backdoor); short passwords can be brute-forced. Encrypted files also open in 7-Zip with this password.";
        readonly ja: "ギャラリー全体で1つのパスワードを共有します。忘れると内容は永久に復元できません（バックドアなし）。短いパスワードは総当たりに弱いです。暗号化ファイルは 7-Zip でも同じパスワードで開けます。";
    };
    readonly "enc.confirmTitle": {
        readonly zh: "再输一遍确认";
        readonly en: "Confirm password";
        readonly ja: "もう一度入力して確認";
    };
    readonly "enc.confirmMsg": {
        readonly zh: "两次输入需一致";
        readonly en: "Both entries must match";
        readonly ja: "同じものを入力してください";
    };
    readonly "exp.oraLabel": {
        readonly zh: ".ora（推荐 / 开源）";
        readonly en: ".ora (recommended / open format)";
        readonly ja: ".ora（推奨 / オープン形式）";
    };
    readonly "exp.psdBusy": {
        readonly zh: "PSD 编码中…";
        readonly en: "Encoding PSD…";
        readonly ja: "PSD エンコード中…";
    };
    readonly "print.title": {
        readonly zh: "打印";
        readonly en: "Print";
        readonly ja: "印刷";
    };
    readonly "err.unknown": {
        readonly zh: "未知错误";
        readonly en: "Unknown error";
        readonly ja: "不明なエラー";
    };
    readonly "err.cloudNetwork": {
        readonly zh: "网络不通：暂时连不上云端。你的画都还在本地，稍后可重试。";
        readonly en: "Network unreachable: could not reach the cloud. Your work is safe locally — try again later.";
        readonly ja: "ネットワークに接続できません。作品はローカルに保存されています。後で再試行してください。";
    };
    readonly "err.dismissHint": {
        readonly zh: "点击关闭";
        readonly en: "tap to dismiss";
        readonly ja: "タップで閉じる";
    };
    readonly "busy.working": {
        readonly zh: "处理中…";
        readonly en: "Working…";
        readonly ja: "処理中…";
    };
    readonly "board.noWebgl2a": {
        readonly zh: "此设备不支持 WebGL2 —— 无法运行画布";
        readonly en: "This device has no WebGL2 — the canvas cannot run";
        readonly ja: "この端末は WebGL2 非対応のためキャンバスを実行できません";
    };
    readonly "board.noWebgl2b": {
        readonly zh: "请用支持 WebGL2 的浏览器/设备打开";
        readonly en: "Please open in a WebGL2-capable browser/device";
        readonly ja: "WebGL2 対応のブラウザ/端末で開いてください";
    };
    readonly "rack.shareTitle": {
        readonly zh: "笔架代码";
        readonly en: "Brush rack data";
        readonly ja: "ブラシ棚データ";
    };
    readonly "pal.brush": {
        readonly zh: "刷（用当前色）";
        readonly en: "Paint (with current color)";
        readonly ja: "塗る（現在の色）";
    };
    readonly "pal.mix": {
        readonly zh: "混色";
        readonly en: "Mix";
        readonly ja: "混色";
    };
    readonly "pal.pick": {
        readonly zh: "吸到主画";
        readonly en: "Pick to main canvas";
        readonly ja: "メインへスポイト";
    };
    readonly "pal.clear": {
        readonly zh: "清空";
        readonly en: "Clear";
        readonly ja: "クリア";
    };
    readonly "la.transformMove": {
        readonly zh: "变换 / 移动";
        readonly en: "Transform / Move";
        readonly ja: "変形 / 移動";
    };
    readonly "la.tfFree": {
        readonly zh: "自由变换";
        readonly en: "Free transform";
        readonly ja: "自由変形";
    };
    readonly "la.tfUniform": {
        readonly zh: "等比缩放";
        readonly en: "Uniform scale";
        readonly ja: "等倍スケール";
    };
    readonly "la.tfDistort": {
        readonly zh: "透视变换";
        readonly en: "Perspective transform";
        readonly ja: "遠近変形";
    };
    readonly "la.stampTip": {
        readonly zh: "盖印（写入但保留浮层，可连击多次叠加）";
        readonly en: "Stamp (writes but keeps the floating layer; tap repeatedly to stack)";
        readonly ja: "スタンプ（書き込み後もフロートを保持、連打で重ねられます）";
    };
    readonly "la.applyTf": {
        readonly zh: "应用变换";
        readonly en: "Apply transform";
        readonly ja: "変形を適用";
        readonly tok: "pini pi ante selo";
    };
    readonly "la.cancelTf": {
        readonly zh: "取消变换";
        readonly en: "Cancel transform";
        readonly ja: "変形をキャンセル";
        readonly tok: "weka pi ante selo";
    };
    readonly "crop.widthPh": {
        readonly zh: "宽px";
        readonly en: "W px";
        readonly ja: "幅px";
    };
    readonly "crop.heightPh": {
        readonly zh: "高px";
        readonly en: "H px";
        readonly ja: "高px";
    };
    readonly "save.signInPromptTitle": {
        readonly zh: "已保存到本机";
        readonly en: "Saved on this device";
        readonly ja: "この端末に保存しました";
        readonly tok: "sitelen li awen lon ilo ni";
    };
    readonly "save.signInPromptMsg": {
        readonly zh: "云端未登录，现在登录同步？";
        readonly en: "Not signed in to the cloud. Sign in now to sync?";
        readonly ja: "クラウドに未ログインです。今すぐログインして同期しますか？";
        readonly tok: "sina lon ala poki sewi. sina wile kama lon poki sewi lon tenpo ni anu seme?";
    };
    readonly "save.signInNow": {
        readonly zh: "登录";
        readonly en: "Sign in";
        readonly ja: "ログイン";
        readonly tok: "o kama lon poki sewi";
    };
    readonly "save.signInLater": {
        readonly zh: "暂不";
        readonly en: "Not now";
        readonly ja: "今はしない";
        readonly tok: "tenpo ni la mi wile ala";
    };
    readonly "save.savedLocalGalleryOffline": {
        readonly zh: "已存本地。图库已离线（文件夹权限失效）——顶部横幅或图库页可重新连接";
        readonly en: "Saved locally. Gallery is offline (folder permission lost) — reconnect from the banner or gallery page";
        readonly ja: "ローカルに保存しました。ギャラリーはオフラインです（フォルダ権限切れ）。バナーかギャラリーページから再接続してください";
        readonly tok: "awen lon ilo ni. poki sitelen li weka (ken poki li weka). o wan sin kepeken lipu sewi";
    };
    readonly "save.savedLocalNotSignedIn": {
        readonly zh: "已存本地 · 未登录";
        readonly en: "Saved locally · not signed in";
        readonly ja: "ローカル保存済み · 未ログイン";
        readonly tok: "awen lon ilo ni · sina lon ala poki sewi";
    };
    readonly "save.cloudOff": {
        readonly zh: "已存本地（云端功能已关闭） · {name}";
        readonly en: "Saved locally (cloud features are off) · {name}";
        readonly ja: "ローカル保存済み（クラウド機能オフ） · {name}";
        readonly tok: "awen lon ilo ni (poki sewi li pini) · {name}";
    };
    readonly "menu.scopeDoc": {
        readonly zh: "这幅画";
        readonly en: "This artwork";
        readonly ja: "この作品";
        readonly tok: "sitelen ni";
    };
    readonly "menu.scopeDevice": {
        readonly zh: "这台设备";
        readonly en: "This device";
        readonly ja: "このデバイス";
        readonly tok: "ilo ni";
    };
    readonly "menu.scopeGallery": {
        readonly zh: "这个图库";
        readonly en: "This gallery";
        readonly ja: "このギャラリー";
        readonly tok: "poki sitelen ni";
    };
    readonly "menu.scopeDocTip": {
        readonly zh: "跟这幅画走，保存在作品文件里";
        readonly en: "Follows this artwork; saved inside the artwork file";
        readonly ja: "この作品に紐づき、作品ファイル内に保存されます";
        readonly tok: "ni li tawa sitelen ni. ona li awen lon lipu sitelen.";
    };
    readonly "menu.scopeDeviceTip": {
        readonly zh: "跟这台设备走，不同步";
        readonly en: "Follows this device; not synced";
        readonly ja: "このデバイスに紐づき、同期されません";
        readonly tok: "ni li tawa ilo ni taso.";
    };
    readonly "menu.scopeGalleryTip": {
        readonly zh: "跟这个图库走（打开同一图库处处一致）";
        readonly en: "Follows this gallery (consistent wherever you open it)";
        readonly ja: "このギャラリーに紐づき、同じギャラリーを開けばどこでも同じ設定になります";
        readonly tok: "ni li tawa poki sitelen ni. poki sama la ijo sama.";
    };
    readonly "menu.cloudEnabled": {
        readonly zh: "启用云端功能";
        readonly en: "Enable cloud features";
        readonly ja: "クラウド機能を有効化";
        readonly tok: "o ken e poki sewi";
    };
    readonly "menu.cloudUnavailableTitle": {
        readonly zh: "此环境未配置云端，无法启用";
        readonly en: "Cloud is not configured in this build";
        readonly ja: "この環境ではクラウドが設定されていません";
        readonly tok: "ilo ni li ken ala e poki sewi";
    };
    readonly "status.cloudEnabled": {
        readonly zh: "云端功能：{s}";
        readonly en: "Cloud features: {s}";
        readonly ja: "クラウド機能：{s}";
        readonly tok: "poki sewi: {s}";
    };
    readonly "status.cloudOffFlushFailed": {
        readonly zh: "当前画作尚未保存/推送成功，云端功能未关闭";
        readonly en: "Current artwork not fully saved/pushed — cloud features stay on";
        readonly ja: "現在の作品の保存/アップロードが未完了のため、クラウド機能はオフになっていません";
        readonly tok: "sitelen ni li awen ala lon poki sewi. tan ni la poki sewi li pini ala";
    };
    readonly "mi.bootCloudOff": {
        readonly zh: "云端功能已关闭：未自动打开上次画作";
        readonly en: "Cloud features are off — last artwork was not reopened";
        readonly ja: "クラウド機能オフのため、前回の作品は自動で開きません";
        readonly tok: "poki sewi li pini. tan ni la sitelen pini li open ala";
    };
};
