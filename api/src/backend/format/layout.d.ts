export type EntryMap = Record<string, Uint8Array>;
export declare const REFERENCES_DIR = ".weebpaint/references";
export declare const REFERENCES_MANIFEST = ".weebpaint/references/manifest.json";
/** `.weebpaint/` 下这一版自己写的三个文件的路径（format 4；路径只在这里写一次，ora.ts 的读和写都用它）。 */
export declare const DESK_PATH = ".weebpaint/workbench/editor-state.json";
export declare const TIMELAPSE_MP4_PATH = ".weebpaint/timelapse/timelapse.mp4";
export declare const TIMELAPSE_JSON_PATH = ".weebpaint/timelapse/timelapse.json";
export interface NormalizedLayout {
    files: EntryMap;
    /** 做了哪些搬动（人话，给日志）。空 = 文件本来就是当前布局。 */
    migrated: string[];
}
export declare function normalizeLayout(input: EntryMap): NormalizedLayout;
