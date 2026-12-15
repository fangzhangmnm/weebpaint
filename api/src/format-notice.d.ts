export type FormatNoticeKind = "newer-minor" | "part-too-new" | "unknown-blend" | "unreadable-layers" | "duplicate-guids" | "unread-background";
export declare function configureFormatNotice(sink: (kind: FormatNoticeKind, msg: string, part: string) => void, message: (kind: FormatNoticeKind, part: string) => string): void;
/** 开一张画（任何来源：图库 / 本地文件 / 导入 / 崩溃恢复）之前调：这张画还没说过。 */
export declare function beginFormatNotice(): void;
/** 某个子结构读到 minor 比本版新：这张画第一次 = 通知条说一句；之后只记黑匣子。 */
export declare function noteNewerMinor(part: string, fileStamp: string, appStamp: string): void;
/** 这张画里有图层用了这一版不认识的混合模式（stack.xml 的 composite-op）：那些图层显示成正常，原文带着存回。这张画第一次 = 说一句。 */
export declare function noteUnknownBlendModes(ops: readonly string[]): void;
/** 这张画的图层栈里有这一版读不了的节点（ORA 4 工单第 2 刀）：不显示、不参与合成，整个元素和它指着的文件原样带着存回。这张画第一次 = 说一句（part = 个数）。 */
export declare function noteUnreadableLayers(nodes: readonly {
    why: string;
    tag: string;
    name: string;
}[]): void;
/** 这张画的文件里有节点的 GUID 和前面的节点重复（ORA 4 工单第 3 刀）：后面的那些换了新的 GUID。这张画第一次 = 说一句（part = 个数）。
 *  文件里没有 GUID 的节点（老画、别的程序存的画）发新的不在这里说：那是每一幅老画都有的事。 */
export declare function noteDuplicateGuids(n: number): void;
/** 这张画的背景（stack.xml 的 <image> 上）有这一版读不了的值（ORA 4 工单第 4 刀读进来、第 6 刀接上这一句）：颜色读不了 = 当没有颜色，
 *  眼睛读不了 = 当不显示；原文带着存回，人在图层面板里改了那一样就存成改的。这张画第一次 = 说一句。 */
export declare function noteUnreadBackground(unread: {
    color?: string;
    visibility?: string;
}): void;
/** 某个子结构的 major 比本版新（desk / 录像 / 参考清单）：那部分按默认显示、原字节带着存回。这张画第一次 = 说一句。 */
export declare function noteTooNewPart(part: string, fileStamp: string, appStamp: string): void;
