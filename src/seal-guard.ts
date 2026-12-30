// src/seal-guard.ts —— 图库里每一份文件的口令守卫：app 拿到的 store 面都先过这里（app-store 的 _swapStoreForGallery 套上）。
// created 2026-12-29 by Claude Code（user 2026-12-29：「我担心的是丢数据，特别是你输入了和图库不一样的密码的时候」「我们是要包容不同口令的画」）
//
// 要保证的一句话：**一幅加密的画，存完之后，原来能打开它的口令还能打开它**（换口令只有 rekey 一条路，那条要人点）。
//   库的 save 对「原来是容器」的文件用内存里现在的口令重新封，不核对它是不是原来那一把（internal-store works/seal.ts sealForWrite）；
//   内存里换成了别的口令 = 存一次就悄悄换了锁。所以在这里先拿现在的口令去解原来那份（只解预览那一小块，不碰 7z），解不开就不存。
//   · save：原来那份是容器、要存的是明文 → 没口令 / 口令解不开 = 抛 DrawingPasswordError，一个字节都不写；要存的本身就是容器（搬运）= 原样放行。
//   · encrypt：明文变密文用的是图库口令 → 先忘掉这个名字下记着的单幅口令（同名的旧画留下的），不然封上去的是旧画的口令。
//   · tryMove：改名 / 移动 → 单幅口令跟着走。
import { getPassword, setFilePassword, forgetFilePassword, getFilePassword } from "./crypto-state.ts";

export class DrawingPasswordError extends Error {
  readonly code = "DRAWING_PASSWORD_MISMATCH";
  readonly identifier: string;
  constructor(identifier: string, why: "missing" | "mismatch") {
    super(`[seal-guard] "${identifier}" not saved: ${why === "missing" ? "no password in memory" : "the password in memory does not open the stored container"} (in-memory changes are kept)`);
    this.name = "DrawingPasswordError"; this.identifier = identifier;
  }
}

interface GuardedFile {
  save(bytes: Blob, opts?: unknown): Promise<unknown>;
  isEncrypted(): Promise<boolean>;
  verifyPassword(pw: string): Promise<boolean>;
  encrypt(opts?: unknown): Promise<unknown>;
  tryMove(newName: string): Promise<{ ok: boolean; oldKept?: boolean }>;
}

/** 一份文件的面套上守卫。isContainer = 便宜的看头字节（encryption 器官）。 */
export function guardFile<F>(identifier: string, file: F, isContainer: (b: Blob) => Promise<boolean>): F {
  const f = file as unknown as GuardedFile;
  const guarded: GuardedFile = {
    ...f,
    async save(bytes, opts) {
      if (await f.isEncrypted() && !(await isContainer(bytes))) {
        const pw = getPassword(identifier);
        if (!pw) throw new DrawingPasswordError(identifier, "missing");
        if (!(await f.verifyPassword(pw))) throw new DrawingPasswordError(identifier, "mismatch");
      }
      return f.save(bytes, opts);
    },
    encrypt(opts) { forgetFilePassword(identifier); return f.encrypt(opts); },
    async tryMove(newName) {
      const own = getFilePassword(identifier);
      const r = await f.tryMove(newName);
      if (r.ok && own != null) { setFilePassword(newName, own); if (!r.oldKept && newName !== identifier) forgetFilePassword(identifier); }
      return r;
    },
  };
  return guarded as unknown as F;
}

/** store 的面套上守卫：file / zip 交出去的每一份都带着；别的（files / collection / identifiers…）原样。 */
export function guardStore<S extends { file: (id: string, o: never) => unknown; zip: (id: string, o: never) => unknown }>(store: S, isContainer: (b: Blob) => Promise<boolean>): S {
  const face = Object.create(store) as S;
  const wrap = (make: (id: string, o: never) => unknown) => (id: string, o: never) => guardFile(id, make(id, o), isContainer);
  Object.defineProperties(face, {
    file: { value: wrap(store.file.bind(store)), enumerable: true },
    zip: { value: wrap(store.zip.bind(store)), enumerable: true },
  });
  return face;
}
