#!/usr/bin/env python3
# ai-docs/golden/文件契约.gen.py —— 生成 文件契约.svg
# created 2026-12-14 by Claude Fable 5.2（家族根开的设计会话）
#
# WeebPaint 文件契约的大局图。画的是 ORA 4 的样子。2026-12-15：工单第 1–5 刀做完，分支 ora4 上程序写的号已经是 4.0.0（还没合回 main）；
# 背景的界面、desk 两个键停止写（第 6 刀）和带着没读的东西的单子（第 7 刀）还没做（工单 = ai-docs/20261214-ora4-workorder.md）。
# 实线框 = user 定了的；虚线框 = 还没定、或者不在这一版。做完一刀，把那一刀讲的东西对一遍。
# 讨论的经过和原话 = ai-docs/talks/20261214-file-contract-long-horizon.md。画法照三维仓 ai-docs/golden/文件契约.gen.py。
# 改图 = 改这个脚本再跑：python3 ai-docs/golden/文件契约.gen.py
import os
from xml.sax.saxutils import escape

W = 1640
INK, SUB, BG = "#1f2328", "#57606a", "#ffffff"
MONO = "'JetBrains Mono','Noto Sans Mono CJK SC','DejaVu Sans Mono',monospace"
GRAY = ("#6e7781", "#f6f8fa")
BLUE = ("#0969da", "#eef5fe")
GREEN = ("#1a7f37", "#eefaf1")
PURPLE = ("#8250df", "#f6f1fe")
ORANGE = ("#bc4c00", "#fff4e8")
RED = ("#cf222e", "#ffefef")
YELLOW = ("#9a6700", "#fff8c5")

out = []


def width_of(ch):
    return 1.0 if ord(ch) > 0x2E7F else 0.56


def text_w(s, size):
    return sum(width_of(c) for c in s) * size


def wrap(text, units):
    toks, i = [], 0
    while i < len(text):
        ch = text[i]
        if ch.isascii() and (ch.isalnum() or ch in "._/-<>:#="):
            j = i
            while j < len(text) and text[j].isascii() and (text[j].isalnum() or text[j] in "._/-<>:#="):
                j += 1
            toks.append(text[i:j]); i = j
        else:
            toks.append(ch); i += 1
    glued = []
    for t in toks:
        if glued and glued[-1][-1] in "「（【":
            glued[-1] += t
        else:
            glued.append(t)
    lines, cur, w = [], "", 0.0
    for t in glued:
        tw = sum(width_of(c) for c in t)
        hang = t in "，。、；：！？」）】…"
        if w + tw > units and cur and not hang:
            lines.append(cur.rstrip()); cur, w = "", 0.0
            if t == " ":
                continue
        cur += t; w += tw
    if cur:
        lines.append(cur)
    return lines


def T(x, y, s, size=14, weight=400, fill=INK, anchor="start", mono=False):
    fam = f' font-family="{MONO}" xml:space="preserve"' if mono else ""
    out.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{fam}>{escape(s)}</text>')


def R(x, y, w, h, tone, sw=1.4, rx=10, dash=None, fill=None):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    out.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill or tone[1]}" stroke="{tone[0]}" stroke-width="{sw}"{d}/>')


def pill(x, y, s, tone, size=13):
    w = int(text_w(s, size) + 18)
    out.append(f'<rect x="{x}" y="{y-size-3}" width="{w}" height="{size+9}" rx="{(size+9)//2}" fill="{tone[0]}"/>')
    T(x + w / 2, y, s, size, 700, "#ffffff", "middle", mono=True)
    return x + w


def para(x, y, text, width, size=14, fill=INK, weight=400, lh=None):
    lh = lh or int(size * 1.55)
    for ln in wrap(text, width / size):
        T(x, y, ln, size, weight, fill)
        y += lh
    return y


def bullets(x, y, items, width, size=14, fill=INK, gap=4):
    for it in items:
        T(x, y, "·", size, 700, fill)
        y = para(x + 16, y, it, width - 16, size, fill) + gap
    return y


def head(y, num, title, sub):
    out.append(f'<circle cx="{58}" cy="{y-8}" r="19" fill="{INK}"/>')
    T(58, y - 1, str(num), 20, 700, "#ffffff", "middle")
    T(90, y, title, 24, 700)
    T(90 + text_w(title, 24) + 18, y, sub, 15, fill=SUB)
    return y + 26


def table(x, y, cols, rows, size=13, head_tone=GRAY, row_h=None, mono_cols=()):
    """cols = [(标题, 宽)]；rows = [[格…]]。格里的字自己折行。交回下面的 y。"""
    total = sum(w for _, w in cols)
    R(x, y, total, 30, head_tone, rx=6, fill=head_tone[1])
    cx = x
    for title, w in cols:
        T(cx + 10, y + 20, title, size, 700)
        cx += w
    y += 30
    for row in rows:
        cells = []
        for (title, w), cell in zip(cols, row):
            cells.append(wrap(cell, (w - 20) / size))
        h = max(len(c) for c in cells) * int(size * 1.5) + 12
        out.append(f'<rect x="{x}" y="{y}" width="{total}" height="{h}" fill="#ffffff" stroke="{GRAY[0]}" stroke-width="0.8"/>')
        cx = x
        for ci, ((title, w), lines) in enumerate(zip(cols, cells)):
            yy = y + size + 7
            for ln in lines:
                T(cx + 10, yy, ln, size, mono=(ci in mono_cols))
                yy += int(size * 1.5)
            cx += w
        y += h
    return y


# ───────────────────────── 最上面 ─────────────────────────
def top():
    T(40, 56, "WeebPaint 文件契约", 34, 700)
    T(40, 86, "2026-12-15 · 画的是 ORA 4 · 工单第 1–5 刀做完：分支 ora4 上程序写的号是 4.0.0，还没合回 main；第 6、7 刀（背景的界面、单子）没做（工单 = ai-docs/20261214-ora4-workorder.md）", 15, fill=SUB)
    # 图例
    R(1180, 34, 150, 30, GRAY, fill="#ffffff"); T(1255, 54, "实线 = user 定了的", 13, anchor="middle")
    R(1344, 34, 256, 30, GRAY, fill="#ffffff", dash="6 4"); T(1472, 54, "虚线 = 还没定，或者不在这一版", 13, anchor="middle")
    y = 112
    R(40, y, W - 80, 118, BLUE, sw=1.8)
    T(60, y + 30, "三句话", 17, 700, BLUE[0])
    lines = [
        ("分界线是「是不是画」", "画本身（workpiece）在根目录：stack.xml 和 data/。不是画的东西在 .weebpaint/。把 .weebpaint/ 整个删掉，画不变。"),
        ("不认识的都带着", "这个程序不认识的属性、子元素、文件，读进来原样收着，存的时候原样写回。读不了的只拒读那一样，不拒整份。"),
        ("号 = 读这份内容最低需要哪一版", "加东西是 minor。只有老程序照常用会把人画的东西弄坏的时候才是 major，major 要 user 批。"),
    ]
    yy = y + 30
    for k, v in lines:
        T(140, yy, k, 15, 700)
        T(140 + 250, yy, v, 14)
        yy += 28
    return y + 118 + 46


# ───────────────────────── 一、结构 ─────────────────────────
def structure(Y):
    Y = head(Y, 1, "结构", "一幅画 = 一个 zip，扩展名 .ora。照 OpenRaster 的规范，自己加的东西带 weebpaint: 前缀。")
    X, Wd = 40, 1010
    top_y = Y
    H = 760
    R(X, Y, Wd, H, GRAY, sw=2.2, rx=14)
    T(X + 20, Y + 32, "某幅画.ora", 19, 700, mono=True)
    pill(X + 150, Y + 31, "4.0.0", GRAY)
    T(X + 222, Y + 31, "号写在 stack.xml 的 <image> 上；这是离不了的那一家：它拒读 = 整份不开", 13, fill=SUB)

    # workpiece
    y = Y + 52
    R(X + 20, y, Wd - 40, 372, GREEN, sw=1.8)
    T(X + 36, y + 28, "workpiece：画本身", 17, 700, GREEN[0])
    T(X + 206, y + 28, "根目录。规范里有的照规范写；WeebPaint 私有的挂在它所属的那样东西上。", 13, fill=SUB)
    # stack.xml
    bx, by, bw = X + 36, y + 44, 610
    R(bx, by, bw, 312, GREEN, fill="#ffffff")
    T(bx + 14, by + 24, "stack.xml", 15, 700, mono=True)
    T(bx + 110, by + 24, "图层栈。每个节点自己的属性写在自己身上。", 12, fill=SUB)
    code = [
        ('<image w h xres yres', INK),
        ('       weebpaint:format="4" -minor="0" -patch="0"', INK),
        ('       weebpaint:background-color="#ffffff"', BLUE[0]),
        ('       weebpaint:background-visibility="visible">', BLUE[0]),
        ('  <stack name="root">', INK),
        ('    <stack name opacity visibility composite-op isolation', INK),
        ('           weebpaint:guid="…" weebpaint:clipping -active>', PURPLE[0]),
        ('      <layer name src="data/<guid>.png" x y', INK),
        ('             opacity visibility composite-op', INK),
        ('             weebpaint:guid="…" -clipping -lock-alpha', PURPLE[0]),
        ('             -active -reference />', PURPLE[0]),
        ('    </stack>', INK),
        ('  </stack>', INK),
        ('</image>', INK),
    ]
    yy = by + 48
    for ln, col in code:
        T(bx + 14, yy, ln, 12.5, fill=col, mono=True)
        yy += 18
    T(bx + 14, yy + 6, "蓝 = 背景（整幅画的，挂 <image>）　紫 = 节点的身份和私有属性", 12, fill=SUB)
    # data/
    dx, dw = bx + bw + 16, Wd - 40 - bw - 48
    R(dx, by, dw, 118, GREEN, fill="#ffffff")
    T(dx + 14, by + 24, "data/<guid>.png", 15, 700, mono=True)
    para(dx + 14, by + 46, "每个图层一张 PNG：只存有像素的最小矩形，位置在 stack.xml 的 x、y。文件名照节点的 GUID。", dw - 28, 13)
    R(dx, by + 130, dw, 182, YELLOW, fill="#ffffff")
    T(dx + 14, by + 154, "带着的", 15, 700, YELLOW[0])
    bullets(dx + 14, by + 178, [
        "不认识的属性：收在那个节点身上，跟着节点复制、移动、删除。",
        "不认识的子元素：原位置写回。",
        "读不了的图层和它指着的文件：整个原样。",
    ], dw - 28, 13)

    # 派生数据
    y2 = y + 372 + 14
    R(X + 20, y2, Wd - 40, 92, GRAY, sw=1.6, fill="#ffffff")
    T(X + 36, y2 + 28, "派生数据", 17, 700)
    T(X + 122, y2 + 28, "每次存的时候重新算，不是真相。", 13, fill=SUB)
    T(X + 36, y2 + 54, "mergedimage.png", 13.5, mono=True)
    T(X + 216, y2 + 54, "整张合成图 = 眼前看到的画。背景显示时带背景色。给不认识全部内容的程序看。", 13)
    T(X + 36, y2 + 76, "Thumbnails/thumbnail.png", 13.5, mono=True)
    T(X + 276, y2 + 76, "缩略图。zip 里最后一个：图库只拉文件尾巴就拿得到。", 13)

    # .weebpaint/
    y3 = y2 + 92 + 14
    R(X + 20, y3, Wd - 40, 172, ORANGE, sw=1.8)
    T(X + 36, y3 + 28, ".weebpaint/", 17, 700, ORANGE[0], mono=True)
    T(X + 170, y3 + 28, "不是画的东西。一家一个文件夹，各管各的号。加一家要 user 批。", 13, fill=SUB)
    fw = (Wd - 40 - 32 - 24) / 3
    fams = [
        ("workbench/", "desk：视图和编辑器的状态（面板、视口、工具参数、导出设置）。乱一点没关系。号在它自己的 JSON 里。", "editor-state.json"),
        ("timelapse/", "录像：直接能播的 mp4 和录制状态。", "timelapse.mp4 · timelapse.json"),
        ("references/", "参考窗：格式和号归参考窗的库管，这里只把字节原样交给它。", "manifest.json · r<i>.<ext>"),
    ]
    for i, (name, desc, files) in enumerate(fams):
        fx = X + 36 + i * (fw + 12)
        R(fx, y3 + 42, fw, 116, ORANGE, fill="#ffffff")
        T(fx + 12, y3 + 64, name, 14.5, 700, mono=True)
        yy = para(fx + 12, y3 + 86, desc, fw - 24, 12.5)
        T(fx + 12, y3 + 148, files, 11.5, fill=SUB, mono=True)

    T(X + 20, Y + H - 14, "没人认领的文件（哪个目录都算）：原样带着，原样写回，排在缩略图之前。", 13, fill=SUB)

    # 右边：规矩
    RX, RW = X + Wd + 24, W - 40 - (X + Wd + 24)
    y = top_y
    R(RX, y, RW, 196, GREEN, sw=1.6, fill="#ffffff")
    T(RX + 16, y + 28, "私有的 workpiece 东西住哪", 16, 700, GREEN[0])
    yy = bullets(RX + 16, y + 54, [
        "写在 stack.xml 里，带 weebpaint: 前缀，挂在它所属的那样东西上：整幅画的挂 <image>，某个图层的挂那个 <layer> 或 <stack>。",
        "要单独成文件的放 data/，由 stack.xml 指过去。",
        "不进 .weebpaint/。",
    ], RW - 32, 13.5)
    para(RX + 16, yy + 4, "为什么挂在所属的东西上：不认识它的版本复制、移动、删除一个图层时，它跟着图层走，不用另外对账。", RW - 32, 12.5, fill=SUB)

    y += 210
    R(RX, y, RW, 164, ORANGE, sw=1.6, fill="#ffffff")
    T(RX + 16, y + 28, "workpiece 和 workbench", 16, 700, ORANGE[0])
    bullets(RX + 16, y + 54, [
        "workpiece：人画的东西。改它 = 开写令牌、进撤销、要保存。",
        "workbench：怎么看、怎么摆。改它不算改过这幅画。",
        "看法（图层的眼睛、背景的眼睛）写在 workpiece 里，但是锁着的时候也能点，锁着期间不写文件。",
    ], RW - 32, 13.5)

    y += 178
    R(RX, y, RW, 200, GRAY, sw=1.6, fill="#ffffff")
    T(RX + 16, y + 28, "和别的 ORA 程序", 16, 700)
    bullets(RX + 16, y + 54, [
        "只有像素图层的画，Krita、GIMP、MyPaint 照常打开。",
        "它们不认识的东西，它们不显示；mergedimage.png 是给这种情况准备的。",
        "它们存一次，带 weebpaint: 前缀的东西（背景、GUID）就没了。再用 WeebPaint 打开：背景 = 不显示，每个节点拿新的 GUID。这一条 WeebPaint 管不到。",
        "读它们写的文件：它们的属性一样带着。",
    ], RW - 32, 13.5)
    return top_y + H + 54


# ───────────────────────── 二、号 ─────────────────────────
def numbers(Y):
    Y = head(Y, 2, "号", "三个数：major . minor . patch。量的是号对不上时人要不要知道、要不要有人动手，和工作量无关。")
    X = 40
    y = table(X, Y, [("", 90), ("老程序照常用下去会怎样", 520), ("老程序怎么办", 200), ("对人", 180)], [
        ["patch", "无伤大雅的 bug，或者影响不大的行为变化。", "照常用", "不说"],
        ["minor", "有东西看不见、用不了，或者和人在意的预期不一样。带着的东西不会丢。", "照常用", "提示一句"],
        ["major", "会把人画的东西弄坏、弄丢。", "拒读，一个字节不动", "提示要更新"],
    ])
    y += 18
    y = table(X, y, [("", 250), ("文件比程序老", 380), ("文件比程序新", 360)], [
        ["minor 不一样（major 相同）", "读。没写的按现在的默认补。不说话。", "读看得懂的；看不懂的带着。提示一句。"],
        ["major 不一样：stack.xml（离不了）", "0–3 的老画一直读得上来：照原样读，不转换、不弹框。存的时候写成 4 的样子。", "整份不开，提示要更新，什么都不写。"],
        ["major 不一样：.weebpaint/ 里的一家", "照那一家自己的规矩读。", "那一家拒读：按默认显示，原字节带着存回。画照常开。"],
    ])
    # 右边
    RX, RW = X + 1010 + 24, W - 40 - (X + 1010 + 24)
    R(RX, Y, RW, 128, RED, sw=1.6, fill="#ffffff")
    T(RX + 16, Y + 28, "3 → 4 这一次", 16, 700, RED[0])
    bullets(RX + 16, Y + 54, [
        "4 = 「stack.xml 会带着」的那一代。v0.14.96 及以前不带着，所以要一条线。",
        "老版本（正式版 v0.14.94 及以前）遇到 4 的画：拒开。itch 和备用版的下载件要重新下。",
    ], RW - 32, 13.5)
    y2 = Y + 142
    R(RX, y2, RW, 150, GRAY, sw=1.6, fill="#ffffff")
    T(RX + 16, y2 + 28, "号什么时候动、谁来批", 16, 700)
    bullets(RX + 16, y2 + 54, [
        "推到开发版就算出过门（user 自己的画就存在开发版里）。",
        "从 4 起：往 stack.xml 加属性、加子元素、加一种图层 = minor。",
        "major：只由 user 批。文件格式里每一家都一样。",
        "意思要变就换一个新名字，不改老名字的意思。",
    ], RW - 32, 13.5)
    return max(y, y2 + 150) + 54


# ───────────────────────── 三、不认识的、读不了的 ─────────────────────────
def unknowns(Y):
    Y = head(Y, 3, "不认识的、读不了的", "不知道的事 = 带着。知道是坏了 = 照实报。都不替人修、不猜。")
    X = 40
    cw = (W - 80 - 36) / 4
    cards = [
        (YELLOW, "不认识的属性、子元素", "stack.xml 里这一版不读的。",
         ["原样收着、原位置写回。", "画照常开、照常改。", "文件的 minor 比程序新时提示一句。"]),
        (YELLOW, "不认识的混合模式", "composite-op 的词这一版没有。",
         ["那个词原样写回。", "合成时当正常，打开时说一句。", "人换了混合模式之后写新的。"]),
        (ORANGE, "读不了的图层", "源不是 PNG；或者图层栈里一个不认识的元素。",
         ["只拒读这一层：整个原样带着。", "图层面板里有一行「这个版本读不了」。", "不参与合成，不能画，能删。", "整幅画照常开。"]),
        (RED, "坏了的", "PNG 的签名对、解不开；stack.xml 解析不了。",
         ["照实报错，说是哪一层。", "不带着、不自己修。"]),
    ]
    for i, (tone, title, what, items) in enumerate(cards):
        cx = X + i * (cw + 12)
        R(cx, Y, cw, 186, tone, sw=1.6, fill="#ffffff")
        T(cx + 14, Y + 28, title, 16, 700, tone[0])
        yy = para(cx + 14, Y + 52, what, cw - 28, 13, fill=SUB)
        bullets(cx + 14, yy + 6, items, cw - 28, 13.5)
    y = Y + 186 + 14
    R(X, y, W - 80, 44, GRAY, fill="#ffffff", dash="6 4")
    T(X + 16, y + 28, "☰ 里一张单子「文件里这个程序不认识或者读不了的数据…」：读不了的图层、没人认领的文件，每行写是什么、多大，可以清掉。（工单第 7 刀）", 13.5)
    return y + 44 + 54


# ───────────────────────── 四、身份  五、背景 ─────────────────────────
def identity_and_background(Y):
    X = 40
    half = (W - 80 - 24) / 2
    y0 = head(Y, 4, "身份", "每个图层、图层组有 GUID。")
    R(X, y0, half, 296, PURPLE, sw=1.6, fill="#ffffff")
    yy = bullets(X + 16, y0 + 30, [
        "文件里的身份只有 GUID（weebpaint:guid）。名字只是显示，能改、能重名。",
        "整数 id 只是内存里的句柄，不写进文件。",
        "以后文件里指着图层的地方（别的文件指进来也一样），一律用 GUID。",
    ], half - 32, 14)
    t_y = table(X + 16, yy + 6, [("发新的 GUID", (half - 32) / 2), ("GUID 不变", (half - 32) / 2)], [
        ["新建、复制、粘贴、导入出来的节点", "改名、移动、改属性、改像素"],
        ["文件里没有 GUID 的节点（老画、别的程序存过的画），打开时", "向下合并留下的那个节点"],
        ["文件里和前面重复的那一个（说一句）", "撤销删除回来的节点"],
        ["按颜色拆分出来的每一张；组烤成的那一张图层", ""],
    ])

    # 背景：标题画在右半边
    bx = X + half + 24
    out.append(f'<circle cx="{bx+18}" cy="{Y-8}" r="19" fill="{INK}"/>')
    T(bx + 18, Y - 1, "5", 20, 700, "#ffffff", "middle")
    T(bx + 50, Y, "背景", 24, 700)
    T(bx + 50 + 66, Y, "一个颜色、一个眼睛。不是图层，是整幅画的。", 15, fill=SUB)
    R(bx, y0, half, 296, BLUE, sw=1.6, fill="#ffffff")
    # 小示意：图层面板
    px, py, pw = bx + 16, y0 + 18, 250
    R(px, py, pw, 150, GRAY, fill=GRAY[1], rx=8)
    T(px + 12, py + 22, "图层面板", 12.5, 700, SUB)
    rows = [("◉", "线稿", None), ("◉", "上色", None), ("◉", "背景", "#ffffff")]
    for i, (eye, name, sw) in enumerate(rows):
        ry = py + 34 + i * 36
        last = i == len(rows) - 1
        R(px + 10, ry, pw - 20, 30, BLUE if last else GRAY, fill="#ffffff", rx=6, sw=1.6 if last else 1)
        T(px + 22, ry + 20, eye, 14, fill=BLUE[0] if last else SUB)
        T(px + 48, ry + 20, name, 13.5, 700 if last else 400)
        if sw:
            out.append(f'<rect x="{px+pw-52}" y="{ry+6}" width="30" height="18" rx="3" fill="{sw}" stroke="{SUB}" stroke-width="1"/>')
    bullets(px + pw + 18, y0 + 34, [
        "眼睛开着：画不透明，橡皮擦到底露出背景色。",
        "眼睛关着：没有像素的地方是透明的；屏幕上垫主题底色。",
        "显示、合成图、缩略图、导出 = 同一张图。",
    ], half - pw - 50, 13.5)
    bullets(bx + 16, y0 + 196, [
        "新建的画：一层空的图层，背景显示、白色。",
        "文件里没有背景的老画 = 背景不显示。不猜、不补白。",
        "眼睛归看法：锁着也能点。颜色是内容：要解锁。",
        "退役：「透明显示」开关、导出底色的设置。JPG 装不了透明，背景不显示时垫白。",
    ], half - 32, 13.5)
    return y0 + 296 + 54


# ───────────────────────── 六、以后的东西住哪 ─────────────────────────
def later(Y):
    Y = head(Y, 6, "以后的东西住哪", "只画位置。都不在这一版；虚线 = 还没定。")
    X = 40
    cw = (W - 80 - 36) / 4
    cards = [
        ("文字和矢量图层", "方向定了", ["源就是一个 SVG 文件，放 data/，不另存一份像素。", "不认识它的版本：读不了的图层那一条。", "长什么样等做文字工具时设计。"]),
        ("flipbook（表情、像素动画）", "没定", ["留在画的文件里。", "画这边只是像素和 flipbook 的仓库，没有时长。", "形状下一轮谈。"]),
        ("clip（时间）", "方向定了，照谁的格式没定", ["随时间变的 curve = 指着谁 + 一串 key + 插值方式。", "只有一套；flipbook 换帧、bone、parameter 都用它。", "不在画的契约里。"]),
        ("rig（绑定）", "方向定了", ["bone、mesh、deformer、parameter。", "独立的文件，按 GUID 引用画，不改画。", "那边可以 tentative。"]),
    ]
    for i, (title, state, items) in enumerate(cards):
        cx = X + i * (cw + 12)
        R(cx, Y, cw, 150, GRAY, sw=1.4, fill="#ffffff", dash="6 4")
        T(cx + 14, Y + 28, title, 15.5, 700)
        T(cx + 14, Y + 48, state, 12, fill=SUB)
        bullets(cx + 14, Y + 72, items, cw - 28, 13)
    y = Y + 150 + 12
    T(X, y + 16, "它们对这一版的约束只有三条：节点有 GUID；不认识的都带着；源的类型不认识的图层只拒读这一层。", 14, 700)
    return y + 16 + 54


# ───────────────────────── 七、目录表 ─────────────────────────
def listing(Y):
    Y = head(Y, 7, "存出来的目录表", "一幅画解开来有哪些文件：3（现在）和 4。")
    X = 40
    y = table(X, Y, [("3（现在）", 470), ("4", 470), ("说明", W - 80 - 940)], [
        ["mimetype", "mimetype", "不动。规范要求第一个。"],
        ["stack.xml", "stack.xml", "多 GUID、背景、带着的属性和子元素；不再写 weebpaint:id。"],
        ["mergedimage.png", "mergedimage.png", "背景显示时带背景色。"],
        ["data/layer<id>.png × N", "data/<guid>.png × N", "改名。"],
        ["—", "读不了的图层指着的文件、没人认领的文件", "原路径，原样带着。"],
        [".weebpaint/timelapse.mp4 · timelapse.json", ".weebpaint/timelapse/timelapse.mp4 · timelapse.json", "搬进文件夹。读认老名字，写只写新名字。"],
        [".weebpaint/references/…", ".weebpaint/references/…", "不动。"],
        [".weebpaint/editor-state.json", ".weebpaint/workbench/editor-state.json", "搬进文件夹；checkboard、export.bg 两个键停止写。"],
        ["Thumbnails/thumbnail.png", "Thumbnails/thumbnail.png", "不动，还是最后一个。背景显示时带背景色。"],
    ], mono_cols=(0, 1))
    return y + 40


Y = top()
Y = structure(Y)
Y = numbers(Y)
Y = unknowns(Y)
Y = identity_and_background(Y)
Y = later(Y)
Y = listing(Y)
T(40, Y, "生成 = 同名 .gen.py。Claude Fable 5.2，2026-12-14。讨论的经过 = ai-docs/talks/20261214-file-contract-long-horizon.md。", 12.5, fill=SUB)
H = Y + 30

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
       f'font-family="\'Noto Sans CJK SC\',\'Noto Sans SC\',\'PingFang SC\',\'Microsoft YaHei\',sans-serif">'
       f'<rect width="{W}" height="{H}" fill="{BG}"/>' + "".join(out) + "</svg>")
dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), "文件契约.svg")
with open(dst, "w", encoding="utf-8") as f:
    f.write(svg)
print("wrote", dst, W, H)
