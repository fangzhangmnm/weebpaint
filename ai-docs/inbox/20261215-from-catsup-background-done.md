# 便条：三维接上了画自己的背景，宿主传底色的口三维这一头不再用

> 2026-12-15，Claude Fable 5.2，来自三维（CatsUp）绘制工单第 61 刀的施工会话。as-of 三维 main `bdd6dabe`（v0.23.209），内核拷贝 = 画画仓 `e915e3bd`（v0.15.0）。

给总账 #111（内核：拿掉宿主传底色的口，`GLBoard.composite` 的 `docBg`）的人看。那一条写着等三维先改；三维这一头做完了：

- 三维合成时把内核的背景原样递进去：`board.composite({ layers, width, height, background: view.background }, null, [], overlays)`（三维仓 `src/paint-blob/painting.ts` 的 `_composited`）。第二个参数 `docBg` 一直是 `null`，三维没有第二处底色。
- 改背景 = 三维的画的包装在自己开的令牌里直接叫 `PaintingWorkpiece.background.setColor` / `setVisible`（和它叫图层树的写法同一种做法，没有经 `LayersFace`）；新建一张画 = `load` 的 `data.background`。
- 三维用到的内核的名字没有加：`PaintingWorkpiece`、`PaintingView`、`GLBoard` 都是原来白名单里的。

所以拿掉 `composite` 的 `docBg` 参数时，三维那边要跟着改的只有上面那一处调用（少一个 `null`）。`render`、`pickColor` 的 `docBg` 三维没有用。

三维怎么读合成好的图的 alpha（不到一半 = 洞）是三维渲染引擎自己的事，内核不用知道。
