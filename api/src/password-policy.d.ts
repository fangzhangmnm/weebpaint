/** pw 已经验过能打开 identifier → 记到它该在的地方。 */
export declare function filePassword(identifier: string, pw: string, alsoGallery?: boolean): Promise<"gallery" | "drawing">;
/** 问的时候怎么说：图库没设过口令 / 图库口令在手里但解不开这一幅 / 图库锁着，两种都可能。 */
export declare function unlockKind(): Promise<"unsalted" | "own" | "either">;
/** 确保 identifier 的口令在内存里、而且真解得开它。**必须在 withBusy 之外调**（要弹面板）。返回 false = 人取消了。
 *  先试记着的（这一幅自己的，没有就图库的），再试图库的（这一幅后来换成了图库口令），都不行才问。 */
export declare function unlockDrawing(identifier: string, verify: (pw: string) => Promise<boolean>): Promise<boolean>;
