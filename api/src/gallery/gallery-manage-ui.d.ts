import type { AppContext } from "../app-context.ts";
/** redirect 回程续办（app.ts wp:auth-changed 接线；2026-08-28 iPad「点两次」修）：
 *  跳转前落的「待续连接」标记还新鲜 + 已登录 → 续走 mint+switchFlow，把连接一次办完。
 *  幂等：标记清了就不会重入。
 *  ⚠ 不设「已挂库就退」早退（0830 修）：换库场景（folder 库在挂、点连 OneDrive）redirect 回程
 *  boot 会先把旧库挂回去——此时必须继续 switchFlow 完成切换；同库目标由 switchFlow 的
 *  「已是当前图库」自己短路，异库走绿灯门（boot restore 开了画会被收口 gate 挡下，属预期）。 */
export declare function resumePendingOneDriveConnect(): Promise<void>;
export declare function renderGalleryManage(): void;
/** 连接选项 = 子菜单（2026-12-11 user：「其实关键这个应该是connect gallery的子菜单吧，就是选择connect哪个的」「我们确实是手机和ipad」→ 原地展开）：
 *  在开着的菜单 host 里原地翻到「‹ 选择要连接的来源」，下面是 OneDrive / 本地文件夹 / 最近连过的。三条杠的「连接图库…」和云图标的「切换图库…」共用。 */
export declare function openConnectPage(host: HTMLElement): void;
export declare function initGalleryManageUI(ctx: AppContext): void;
