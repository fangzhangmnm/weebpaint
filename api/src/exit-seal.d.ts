export interface ExitSealPorts {
    pack(o: {
        dataBytes: Uint8Array;
        fileName: string;
        ext: string;
        peek: Uint8Array | null;
        password: string;
    }): Promise<Blob>;
    isContainer(b: Blob): Promise<boolean>;
    /** 用口令解开（解不开 = null）。 */
    open(b: Blob, password: string): Promise<Blob | null>;
}
/** 明文工程字节 → 容器。password 为空（锁着）或打出来不是容器：抛 `lockedError()`，调用方什么都不写。
 *  交出去之前用同一把口令当场解一遍、和原来的字节对大小（2026-12-29，user 批「写完当场解一遍，解得开才算成功」）：解不开 / 对不上 = 抛，同样什么都不写。 */
export declare function sealForSaveAs(bytes: Blob, peek: Blob | null, fileName: string, password: string | null, ports: ExitSealPorts, lockedError: () => Error): Promise<Blob>;
