/** 是不是这一版认的 GUID 写法。 */
export declare const isGuid: (v: unknown) => v is string;
/**
 * 换掉 GUID 的来源（null = 换回随机的）。给要逐字节比对的测试和冻样本的工具用：注入一个按先后数数的来源，同一份输入两次跑出来的 GUID 一样。
 * 注入的来源交出来的必须是 isGuid 认的写法（newGuid 每次都查，不是 = 抛）。
 */
export declare function setGuidSource(fn: (() => string) | null): void;
/** 发一个新的 GUID。 */
export declare function newGuid(): string;
/** 按先后数数的来源（测试用）：00000000-0000-4000-8000-000000000001、…002、… */
export declare function countingGuidSource(start?: number): () => string;
