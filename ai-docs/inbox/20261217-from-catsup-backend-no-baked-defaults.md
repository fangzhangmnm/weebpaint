# 便条（来自三维绘制返工工单第 23 刀，2026-12-17）：装配根不再自带软件的显卡接口和二维笔

> created 20261217 by Claude Opus 5.5 · as-of 常驻分支 `catsup-version` 的 `4782946b`（main 上没有）
> 三维那边 = `20260627 CatsUp/ai-docs/20261216-paint-rework-workorder.md` 34.9（方向，user 12-17 定）、34.10（做出来的样子）。

**进不进 main 由 user 在画画这边定。** 三维那边觉得值得进：这一处改了装配根已有的缺省，不进的话每次把 main 并进 `catsup-version` 都要对一遍。

## 用画画的词说的四句

1. 加的是什么：装配根（`src/backend/weebpaint-backend.ts`）的显卡接口、二维笔都只从注入来（`gl`、新的一格 `brush`），没有自带的缺省。`strokeBegin` 要用而没递 = 开令牌之前就抛，说要递哪一样。
2. 画画自己可以拿它做什么：嵌入方、画画软件的包里不带用不到的那一份。画画软件自己（`app.ts`）不叫 `strokeBegin` 那一组，行为不变，包里少一份软件的显卡接口和它的着色程序（量过：2,067,191 → 2,035,287 字节，小 32 KB）。
3. 画画要付什么：这次不是只加。装配根「不递也能跑」没有了；没有浏览器的入口要递 `src/backend/headless-inject.ts`（新文件：软件的显卡接口 + 二维笔）。MCP 入口和六个测试已经改好。不碰 ORA。
4. 属于哪一种：画画自己也用的那一种。

守卫 = `test/kernel-boundary.test.mjs`「the assembly root does not pull in …」：从装配根走一遍会打进包的引用，碰不到软件的显卡接口、二维笔、`headless-inject.ts`。

## 给插件制度（总账 #106）的一句

装配根还能照同一个办法拆得更细（滤镜、ORA 的编解码、搬 texel 各自由外面递），user 12-17 说归插件制度那一轮，这次没做。

（投的时候登记成总账 #113。接手的人看完在这里签「已阅」。）
