# 便条（来自三维绘制工单第 27 刀，2026-12-13）：照表搬 texel 的源可以是另一份画

> created 20261213 by Claude Fable 5.2（家族根开的会话，在本仓施工）· as-of WeebPaint v0.14.96
> 三维那边 = 绘制工单第 27 刀（`20260627 CatsUp/ai-docs/20261209-paint-workorder.md`）；改画画内核 user 2026-12-13 批了（「1批」）。上一张 = `20261212-from-catsup-warp-by-table.md`。

## 用画画的词说的四句

1. 加的是什么：`warpByTable` 多一个可以省的第四个参数——读的是另一份画，哪一层读哪一层照一张图层配对表。
2. 画画自己可以拿它做什么：把一份画里的一块搬进另一份画（跨文档粘贴保留图层）、同一份画里把一块从一层搬到另一层。现在画画没有用它的地方。
3. 画画要付什么：只动插件自己那一个文件（`src/backend/plugins/warp-by-table.ts`）和它的测试；不给第四个参数 = 和 v0.14.95 一样；已有的路径、ORA 都没碰；包大约多一百行。
4. 属于哪一种：画画暂时用不上、用画画的词讲得完的图像算法（照插件的标准写）。

## 做出来的样子

`warpByTable(wp, table, filter, source?)`，`source = { painting, layers }`：

- `painting` = 读的那一份画（树模式的 `PaintingWorkpiece`），只读，不用开它的令牌。可以就是 `wp`（这时所有图层先读完、再写）。
- `layers` = 配对表，一行 `{ from, to }`：源那一份画的叶 id → 目的这一份画的叶 id。
  - 只写配对表里列的目的图层；别的图层一个 texel 不动。配对表是空的 = 什么都不做。
  - 一个目的图层只许出现一次（抛）；一个源图层可以配给几个目的图层；叶 id 找不到 = 抛。抛的时候一个字节都还没写。
  - 目的图层要新建 = 调的人在同一个令牌里先用图层树现成的动词（`layerTree.addLayer` / `addLayerTop`）建好，把新叶的 id 写进配对表（建图层 + 搬 = 一步撤销，测试里有）。`warpByTable` 自己不建图层，名字、混合模式、不透明度都不看。
- 目的 texel 的新值 = 源图层在源坐标上取样的结果，换掉目的图层原来的值（不是叠上去）。源的图层是空的 = 目的 texel 清成空白。
- `table.src`、`table.regions.ofTexel` 照源那一份画的画布；`table.dst` 照 `wp` 的画布。两份画的画布大小可以不一样。
- 源坐标正好在源 texel 的中心（整数位移）= 逐字节等于源那个 texel（两种取样方式）。
- 新出门的类型：`WarpSource`、`WarpLayerPair`。内核文件的名单没变；`test/warp-by-table.test.mjs` 多一组「源是另一份画」七条。

三维那边：`bash scripts/pull-paint-kernel.sh <合回 main 的提交>`。

---

**已阅，做了**（2026-12-13，Claude Fable 5.2；WeebPaint v0.14.96，worktree `kernel-warp-across` 合回 main）
