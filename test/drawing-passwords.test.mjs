// test/drawing-passwords.test.mjs —— 图库里可以有不同口令的画（user 2026-12-29）：一把验过的口令归谁（password-policy）、存盘前核对（seal-guard）。
// created 2026-12-29 by Claude Code
//   校验值用真的 PBKDF2 / AES-GCM；文件用假的（记着「现在是哪把口令封的」）。真容器 + 真库在 test/probes/probe-drawing-passwords.mjs。
import { describe, it, eq, assert } from "./runner.mjs";
const { setPassword, getPassword, getFilePassword, setFilePassword, setLocalDocPassword, getLocalDocPassword, lock, setPasswordPrompt } = await import("../src/crypto-state.ts");
const { filePassword, unlockDrawing } = await import("../src/password-policy.ts");
const { guardFile, guardStore, DrawingPasswordError } = await import("../src/seal-guard.ts");
const { createVerifier, clearVerifier, hasVerifier, checkVerifier } = await import("../src/password-verifier.ts");
const { wireAppState } = await import("../src/app-state.ts");
const { setRememberChoice, rememberChoice } = await import("../src/remember-password.ts");

const A = "gallery pw", B = "drawing pw", ID = "夜.ora";
/** 图库设过口令 salted（给口令）/ 没设过（null）；asks = 面板依次交回的东西。 */
async function setup(salted, asks = []) {
  const m = new Map();
  wireAppState({ getItem: (k, d) => (m.has(k) ? m.get(k) : d), setItem: (k, v) => { m.set(k, v); }, flushLocal: async () => ({ ok: true }) });
  lock(); setRememberChoice(false);
  if (salted) await createVerifier(salted); else clearVerifier();
  const seen = [];
  setPasswordPrompt(async (o) => { seen.push(o); const a = asks.shift(); if (a == null) return null; if (typeof a === "string") return a; o.onAlsoGallery?.(!!a.also); return a.pw; });
  return seen;
}
const sealedWith = (pw) => async (x) => x === pw;

describe("一把验过的口令归谁：只看图库的校验值", () => {
  it("过得了校验值 = 图库口令；过不了 = 只归这一幅，图库口令仍空着", async () => {
    await setup(A);
    eq(await filePassword(ID, B), "drawing");
    eq(getPassword(null), null, "外来的画的口令不许变成图库口令"); eq(getPassword(ID), B); eq(getPassword("别的.ora"), null);
    eq(await filePassword("别的.ora", A), "gallery");
    eq(getPassword(null), A); eq(getPassword(ID), B); eq(getPassword("别的.ora"), A);
  });
  it("图库没设过口令：默认只归这一幅、不顺手建校验值；人勾了才设成图库的", async () => {
    await setup(null);
    eq(await filePassword(ID, B), "drawing"); eq(getPassword(null), null); assert(!hasVerifier());
    eq(await filePassword(ID, B, true), "gallery"); eq(getPassword(null), B); eq(await checkVerifier(B), "ok"); eq(getFilePassword(ID), null);
  });
  it("图库设过口令时，勾不勾都改不了图库口令", async () => {
    await setup(A); eq(await filePassword(ID, B, true), "drawing"); eq(await checkVerifier(A), "ok");
  });
  it("单幅的口令不带走「在这台设备上记住」的勾", async () => { await setup(A); setRememberChoice(true); await filePassword(ID, B); eq(rememberChoice(), false); });
  it("锁定 = 图库的、单幅的、打开着那幅的，全忘", async () => {
    await setup(A); setPassword(A); setFilePassword(ID, B); setLocalDocPassword("c"); lock();
    eq(getPassword(null), null); eq(getPassword(ID), null); eq(getLocalDocPassword(), null);
  });
});

describe("解锁一幅画：先试图库口令，不行再问", () => {
  it("图库口令开得了 → 不问", async () => { const seen = await setup(A); setPassword(A); assert(await unlockDrawing(ID, sealedWith(A))); eq(seen.length, 0); });
  it("图库口令在手里但开不了 → 问这幅画自己的；库按同一个身份取得到它", async () => {
    const seen = await setup(A, ["typo", B]); setPassword(A);
    assert(await unlockDrawing(ID, sealedWith(B)));
    eq(seen.length, 2); eq(seen[0].forDrawing, ID); assert(!seen[0].offerRemember && !seen[0].onAlsoGallery);
    eq(getPassword(ID), B); eq(getPassword(null), A);
    assert(await unlockDrawing(ID, sealedWith(B))); eq(seen.length, 2, "记着了，不再问");
  });
  it("图库锁着 → 两种都收：输图库的 = 解锁图库；输画自己的 = 只归它", async () => {
    let seen = await setup(A, [A]); assert(await unlockDrawing(ID, sealedWith(A))); eq(getPassword(null), A); eq(seen[0].offerRemember, true); eq(seen[0].forDrawing, undefined);
    seen = await setup(A, [B]); assert(await unlockDrawing(ID, sealedWith(B))); eq(getPassword(null), null); eq(getPassword(ID), B);
  });
  it("图库没设过口令 → 面板给「也设成图库的」；不勾只归这一幅，勾了设成图库的", async () => {
    let seen = await setup(null, [{ pw: B, also: false }]); assert(await unlockDrawing(ID, sealedWith(B))); assert(seen[0].onAlsoGallery && !seen[0].offerRemember); assert(!hasVerifier()); eq(getPassword(null), null);
    seen = await setup(null, [{ pw: B, also: true }]); assert(await unlockDrawing(ID, sealedWith(B))); eq(await checkVerifier(B), "ok"); eq(getPassword(null), B);
  });
  it("内存里那把其实不是这个图库的（换过图库）→ 不说成「图库口令开不了」，按图库锁着问", async () => {
    const seen = await setup(A, [A]); setPassword("别的图库的"); assert(await unlockDrawing(ID, sealedWith(A))); eq(seen[0].offerRemember, true); eq(getPassword(null), A);
  });
  it("这一幅后来换成了图库口令 → 旧的单幅登记作废，不问", async () => {
    const seen = await setup(A); setPassword(A); setFilePassword(ID, B); assert(await unlockDrawing(ID, sealedWith(A))); eq(seen.length, 0); eq(getFilePassword(ID), null);
  });
  it("取消 → false，什么都不记", async () => { await setup(A, [null]); assert(!(await unlockDrawing(ID, sealedWith(B)))); eq(getPassword(ID), null); });
});

/** 假文件：照库的 sealForWrite —— 原来是容器就用内存里现在的口令重新封，不核对。 */
function fakeFile(id, box) {
  return {
    isEncrypted: async () => box.pw != null, verifyPassword: async (pw) => pw === box.pw,
    save: async (b) => { box.saves++; const v = await b.text(); if (v.startsWith("7z:")) { box.pw = v.slice(3); return { pushed: false }; } if (box.pw != null) box.pw = getPassword(id); box.body = v; return { pushed: false }; },
    encrypt: async () => { box.pw = getPassword(id); return { status: "swapped" }; },
    tryMove: async () => box.move ?? { ok: true },
    open: async () => "same",
  };
}
const isContainer = async (b) => (await b.text()).startsWith("7z:");
const guarded = (box) => guardFile(ID, fakeFile(ID, box), isContainer);
const refused = async (p) => { try { await p; return null; } catch (e) { return e; } };

describe("存盘前核对口令：存完之后，原来的口令还能打开", () => {
  it("内存里换成了别的口令 → 不存，一个字节都不写", async () => {
    await setup(A); setPassword(A); const box = { pw: B, saves: 0 };
    const e = await refused(guarded(box).save(new Blob(["x"]))); assert(e instanceof DrawingPasswordError); eq(box.saves, 0); eq(box.pw, B);
  });
  it("没口令 → 同样不存", async () => { await setup(A); const box = { pw: B, saves: 0 }; assert((await refused(guarded(box).save(new Blob(["x"])))) instanceof DrawingPasswordError); eq(box.saves, 0); });
  it("口令对 → 照存，仍是那把；明文的画、搬运容器都照旧放行", async () => {
    await setup(A); setPassword(A); setFilePassword(ID, B);
    const box = { pw: B, saves: 0 }; await guarded(box).save(new Blob(["x"])); eq(box.pw, B); eq(box.saves, 1);
    lock(); const plain = { pw: null, saves: 0 }; await guarded(plain).save(new Blob(["y"])); eq(plain.saves, 1); eq(plain.pw, null);
    const moved = { pw: B, saves: 0 }; await guarded(moved).save(new Blob(["7z:" + B])); eq(moved.saves, 1); eq(moved.pw, B);
  });
  it("加密一幅明文的画：同名旧画留下的单幅口令不许顶掉图库口令", async () => {
    await setup(A); setPassword(A); setFilePassword(ID, B); const box = { pw: null, saves: 0 }; await guarded(box).encrypt(); eq(box.pw, A); eq(getFilePassword(ID), null);
  });
  it("改名：单幅口令跟着走；旧名留着的（oldKept）两边都有；没改成不动", async () => {
    await setup(A); setFilePassword(ID, B); await guarded({ pw: B }).tryMove("新.ora"); eq(getPassword("新.ora"), B); eq(getFilePassword(ID), null);
    setFilePassword(ID, B); await guarded({ pw: B, move: { ok: true, oldKept: true } }).tryMove("另.ora"); eq(getPassword("另.ora"), B); eq(getFilePassword(ID), B);
    await guarded({ pw: B, move: { ok: false } }).tryMove("占.ora"); eq(getFilePassword("占.ora"), null); eq(getFilePassword(ID), B);
  });
  it("store 的面：file / zip 都带守卫，别的原样，方法绑回原来的 store", async () => {
    await setup(A); setPassword(A); const box = { pw: B, saves: 0 };
    const store = { tag: 1, file(id) { eq(this, store); return fakeFile(id, box); }, zip(id) { eq(this, store); return { ...fakeFile(id, box), getPeek: () => "peek" }; }, files: { a: 1 } };
    const face = guardStore(store, isContainer);
    for (const f of [face.file(ID, {}), face.zip(ID, {})]) assert((await refused(f.save(new Blob(["x"])))) instanceof DrawingPasswordError);
    eq(face.zip(ID, {}).getPeek(), "peek"); eq(await face.file(ID, {}).open(), "same"); eq(face.files, store.files); eq(face.tag, 1);
  });
});
