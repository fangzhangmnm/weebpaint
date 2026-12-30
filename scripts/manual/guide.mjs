// GPT-6（小版本、变体未知）· Codex · 2026-12-29
// Drawing sequence adapted from ai-docs/20260527-artist-priorities.md and 588de133.
export const chapters = [
  ['draw', 'Sketch the big shapes', '先画个大概', [
    ['Try a face turned slightly to one side. With [pencil|Brush], sketch the head, a center line and two marks for the eyes. Leave the extra lines in. Which way does the face seem to be looking?',
     '试着画一张微微侧过去的脸。用 [pencil|笔刷] 圈个头形，划一条中线，点两笔当眼睛。多余的线先留着。退远一点看，这张脸朝哪边转？'],
    ['For a reference beside the canvas, open [layers-stack|Layers] → [picture-in-picture|Reference window] or press **R**. To draw over a photo instead, use [new|New / import] → **Import file** in Layers. Add a **New layer** above it for your sketch.',
     '想边看边画，打开 [layers-stack|图层] → [picture-in-picture|参考小窗]，也可以按 **R**。想把照片垫在下面，就在图层面板点 [new|新建 / 导入] → **导入文件**，再在照片上面建一个 **新图层** 起稿。'],
    ['On a touchscreen, enable **One-finger drawing** in [menu|Menu] → **Settings** if you need it. Move, rotate or zoom with two fingers. Tap with two fingers to undo and three to redo.',
     '用手指画时，在 [menu|菜单] → **设置** 打开 **单指绘画**。用两根手指移动、旋转或缩放画布。双指轻点撤销，三指轻点重做。']
  ]],
  ['move', 'Try different proportions', '用套索和液化改比例', [
    ['**Flip early and often.** As soon as the eyes are in, try [menu|Menu] → **Canvas** → [flip-horizontal|Flip horizontal]. Look at the face again. Does one eye suddenly sit too high? Is the chin still on the center line? Flip again after a big change. This flips every layer together, so repeat the command to return to the original orientation.',
     '**多翻几次。** 刚点完眼睛就可以试试 [menu|菜单] → **画布** → [flip-horizontal|水平翻转]。换个方向看，有没有一只眼睛突然显得太高？下巴还落在中线上吗？每次大改完，再翻过来看一眼。这个操作会翻转所有图层，想回到原来的朝向就再翻一次。'],
    ['If the face looks straight ahead, try moving the far eye closer to the outline. On the sketch layer, choose [lasso|Lasso], select **Freehand lasso** and circle the whole eye, eyebrow included.',
     '明明想画侧脸，看起来却像正脸？试试把远处那只眼睛往脸的轮廓挪。在草稿层选 [lasso|套索]，用 **自由套索** 连眉毛带眼睛一起圈起来。'],
    ['Choose [free-transform|Transform / Move] (**T**). Move the eye toward the outline, then choose **Perspective transform**. Drag one corner inward to narrow the outer end of the eye. Adjust the other corners to follow the turn of the face. Apply it and zoom out. Use [arrow-undo|Undo] to compare the two versions.',
     '点 [free-transform|变换 / 移动]（**T**）。先把眼睛挪过去，再选 **透视变换**。把靠近外眼角的一个角点往里拖，让眼尾窄一点。再微调另外几个角点，让眼睛顺着脸的转向走。确认后缩小画布看整张脸，再点 [arrow-undo|撤销] 比较前后。'],
    ['If the whole cheek needs to move, clear the selection and tap the [finger|Finger] tool. Open the first dropdown on its toolbar, choose **Liquify** and set the mode to **Push**. Use a broad brush to move the cheek and jaw together. Follow the new contour with a few fresh strokes. Repeat until the turn of the head reads clearly.',
     '如果整边脸颊都得跟着动，取消选区，点 [finger|手指]。打开工具条上第一个下拉菜单，选 **液化**，把模式调到 **推**。把笔头调大，连脸颊带下巴一起推。顺着新轮廓补几笔。再看眼睛的位置，来回改几次，直到看得出头转过去了。']
  ]],
  ['redraw', 'Redraw over the sketch', '把草稿调淡，另起一层重描', [
    ['When the lines get tangled, tap the sketch layer’s **N** badge and lower its opacity. Keep just enough of the drawing to see where the eye and cheek landed. Choose [new|New / import] → **New layer** above it.',
     '线越改越乱了，就点草稿层的 **N**，把不透明度调低，淡到还能看出眉眼和脸颊的位置就够了。点 [new|新建 / 导入] → **新图层**，在上面重新画。'],
    ['Keep the eye where you moved it and draw a fresh jawline. Hide the old sketch to check the silhouette. If the proportions still feel off, go back to the lasso or Liquify and redraw again. When the shapes work, ink the lines you want to keep on a clean layer.',
     '眼睛沿用刚挪好的位置，下巴那条线重新走一遍。藏起旧稿看看轮廓。比例还别扭，就再套索、液化、重描。等形体站住了，再开一层，把决定留下的线勾干净。'],
    ['Tap the active [pencil|Brush] again to choose a pen. Rotate the canvas for a comfortable stroke. On Windows, if line width stays constant, try a pressure-sensitive pen preset and check **Windows Ink** in your tablet driver.',
     '再点一下选中的 [pencil|笔刷] 挑笔。转动画布，让手腕顺着舒服的方向走线。Windows 上画出来的线如果一样粗，先试一支有压感的笔刷，再检查数位板驱动里的 **Windows Ink**。']
  ]],
  ['layers', 'Fill, shade and highlight', '铺底色，画阴影和高光', [
    ['Hide the rough layers. In the line art’s **Layer menu**, turn on **Reference layer**. Make a new layer and use [chevron-down|Move layer down] to place it under the lines. Start with one area, such as the hair.',
     '隐藏草稿。在线稿的 **图层菜单** 里打开 **参考层**。新建一层，点 [chevron-down|下移图层] 把它放到线稿下面。先画一块，比如头发。'],
    ['**A gap in the bangs?** Try the smart fill before you draw a line across it. Pick a color (**C**), then choose [lasso|Lasso] → [paint-bucket|Paint bucket] (**G**). In wand mode, choose **Line-art closing** and tap inside the hair. The bucket can bridge small gaps without adding a stroke to your drawing.',
     '**刘海的线没接上？先别补。** 试试智能油漆桶。点色块（**C**）挑底色，选 [lasso|套索] → [paint-bucket|油漆桶]（**G**）。在魔棒模式下选 **线稿闭合**，点一下头发里面。油漆桶能跨过一些小缺口，线稿上那段刻意留的空白还在。'],
    ['If color spills onto the face, open [wrench|Algorithm settings] and increase **Gap closing distance** a little. If two strands get separated where they should join, lower it. For a pale rim along the ink, try **Under-line bleed** on **Auto**. Check the preview, then switch to [pencil|Brush] to apply. Give the skin its own base layer.',
     '如果底色漏到脸上，点 [wrench|算法设置]，把 **闭合距离** 调大一点。两绺本该连通的头发被隔开了，就调小一点。线边露白时，试试把 **填到线下** 设成 **自动**。看好预览，切回 [pencil|笔刷] 确认填色。皮肤的底色另放一层。'],
    ['Add a layer directly above the hair color and turn on **Clip** in its layer menu. Paint a hard shadow across the hair. Use the **Airbrush** for a soft gradient on another clipped layer, then add highlights. The base color sets the boundary, and you can hide each pass to compare.',
     '在头发底色正上方加一层，从这一层的菜单打开 **剪贴蒙版**。先画一块边缘清楚的阴影，再加一层剪贴，用 **喷枪** 扫渐变，最后加高光。底色决定边界，每一步都能单独藏起来看效果。']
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
