// GPT-6（小版本、变体未知）· Codex · 2026-12-29
export const chapters = [
  ['draw', 'Make your first mark', '画下第一笔', [
    ['On a fresh canvas, draw a small circle with your pen or mouse. Try giving it ears. To change a line, tap [arrow-undo|Undo] or use [eraser|Eraser]. Tap [pencil|Brush] to draw again.',
     '在空白画布上用笔或鼠标画个小圆，试着给它添一对耳朵。哪一笔不满意，就点 [arrow-undo|撤销]，或者拿 [eraser|橡皮] 擦掉一小段。点 [pencil|笔刷] 继续画。'],
    ['Drawing with a finger? Turn on **One-finger drawing** in [menu|Menu] → **Settings**. Use two fingers to move, rotate or zoom the canvas. Tap with two fingers to undo and three to redo.',
     '想直接用手指画？在 [menu|菜单] → **设置** 里打开 **单指绘画**。用两根手指移动、旋转或缩放画布。双指轻点撤销，三指轻点重做。'],
    ['If an earlier drawing opens, save it before starting a new one. Choose [menu|Menu] → **New / Open…** → **New artwork…** to pick a canvas size.',
     '如果打开的是上次的画，先保存。要换一张纸，从 [menu|菜单] → **新建 / 打开…** → **新建作品…** 选择画布大小。']
  ]],
  ['brush', 'Choose a brush and a color', '挑笔和选色', [
    ['With [pencil|Brush] active, tap it again to see the brushes. Try a thin stroke and a broad one. The size slider changes the width. Lower the opacity slider to let more of the color underneath show through.',
     '选中 [pencil|笔刷] 后再点一下，就能挑笔。试试先画一条细线，再画一条粗线。用笔粗滑杆调宽度，把不透明度调低，底下的颜色就能透出来。'],
    ['Tap the color swatch or press **C** to choose a color. To pick one already on the canvas, use the eyedropper (**I**). Press **B** to return to the brush.',
     '点色块或按 **C** 选颜色。想用画面里已有的颜色，用吸管（**I**）取色，再按 **B** 回到笔刷。'],
    ['On Windows, if every stroke is the same width, first try a pressure-sensitive brush. Enable **Windows Ink** in your pen tablet driver, close all browser windows and reopen WeebPaint.',
     '在 Windows 上如果每一笔都一样粗，先换一支有压感的笔刷试试。到数位板驱动里启用 **Windows Ink**，关闭所有浏览器窗口，再打开 WeebPaint。']
  ]],
  ['layers', 'Color under the lines', '在线稿下面填色', [
    ['Close any gaps in your circle. Open [layers-stack|Layers] and use the line layer’s **Layer menu** to switch on **Reference layer**. The paint bucket can now read the outline even when you work on another layer.',
     '把小圆的缺口补上。打开 [layers-stack|图层]，在线稿那一行的 **图层菜单** 里打开 **参考层**。这样切到别的层上色时，油漆桶也能读到这圈线。'],
    ['Choose [new|New / import] → **New layer**. With that new layer selected, tap [chevron-down|Move layer down] once so that the linework sits above it.',
     '点 [new|新建 / 导入] → **新图层**。选中新层，点一下 [chevron-down|下移图层]，让线稿留在上面。'],
    ['Choose a color. Select [lasso|Lasso], then [paint-bucket|Paint bucket] or press **G**. In wand mode, tap inside the circle. Switch back to [pencil|Brush] to apply the fill. Hide the color layer to check that the outline is still there.',
     '挑个颜色。点 [lasso|套索]，再选 [paint-bucket|油漆桶]，或直接按 **G**。在魔棒模式下点圆里面，切回 [pencil|笔刷] 确认填色。试着隐藏颜色层，看看线稿是不是还在。']
  ]],
  ['move', 'Move just one detail', '只挪动一小块', [
    ['Select the layer with the detail you want to move. Press **L** or choose [lasso|Lasso]. Use the rectangle selection to enclose it, then press **T** to transform it.',
     '先选中细节所在的图层，按 **L** 或点 [lasso|套索]，用矩形选区框住那一块。按 **T** 进入变换。'],
    ['Drag to reposition the selection. For pixel art, use an arrow key to nudge it by one pixel. **Shift** plus an arrow moves it ten pixels. Press **Enter** to apply or **Esc** to cancel the transform.',
     '拖动选中的部分调整位置。画像素画时，按方向键能精确移动一个像素。按住 **Shift** 再按方向键，一次移动十个像素。按 **回车** 确认变换，按 **Esc** 取消。']
  ]],
  ['save', 'Save layers or share an image', '保存工程和分享图片', [
    ['**Keep the layers.** Tap the save button at the top or press **Ctrl+S**. If the drawing has no location yet, save it to a file. For a separate, editable copy, choose [menu|Menu] → **Export & save…** → **Save a local .ora file**.',
     '**留下图层。** 点顶栏的保存按钮或按 **Ctrl+S**。还没选过保存位置的画可以存成文件。想单独留一份能接着改的副本，用 [menu|菜单] → **导出与另存…** → **存为本地 .ora 文件**。'],
    ['**Continue on another device.** Open the same OpenRaster (**.ora**) file via **New / Open…** → **Open local file…**. If you use a OneDrive gallery, wait for sync to finish before opening the artwork on the other device.',
     '**换台设备接着画。** 在另一台设备上，用 **新建 / 打开…** → **打开本地文件…** 打开同一份 OpenRaster（**.ora**）工程。如果用 OneDrive 图库，等同步完成后再去另一台设备打开这张画。'],
    ['**If you see “Save failed” after opening a file**, keep the tab open. Without a connected gallery, browsers that can’t write back to the original file may show the layers even though edits are unsaved. Use **Export & save…** → **Save a local .ora file**. Check that the new copy has downloaded before closing the tab.',
     '**如果打开文件后提示保存失败，请先别关页面。** 在不能写回原文件的浏览器里，没连图库时即使看见了图层，改动也可能还没保存。用 **导出与另存…** → **存为本地 .ora 文件**，确认新副本已下载，再关闭页面。'],
    ['**Share a PNG.** Choose [menu|Menu] → **Export & save…** → **Export image**. Check the format and layer settings first. For a single picture, choose **PNG** and **Merged** using the wrench beside the export command. Keep the .ora file for later edits.',
     '**分享 PNG。** 打开 [menu|菜单]，先用 **导出与另存…** 旁边的扳手检查格式和图层设置。要发一张合好的图，选 **PNG** 和 **合并**，再到 **导出与另存…** 里点 **导出图片**。以后想改画，记得留下 .ora 文件。']
  ]]
]
