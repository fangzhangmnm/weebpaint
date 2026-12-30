export declare class DrawingPasswordError extends Error {
    readonly code = "DRAWING_PASSWORD_MISMATCH";
    readonly identifier: string;
    constructor(identifier: string, why: "missing" | "mismatch");
}
/** 一份文件的面套上守卫。isContainer = 便宜的看头字节（encryption 器官）。 */
export declare function guardFile<F>(identifier: string, file: F, isContainer: (b: Blob) => Promise<boolean>): F;
/** store 的面套上守卫：file / zip 交出去的每一份都带着；别的（files / collection / identifiers…）原样。 */
export declare function guardStore<S extends {
    file: (id: string, o: never) => unknown;
    zip: (id: string, o: never) => unknown;
}>(store: S, isContainer: (b: Blob) => Promise<boolean>): S;
