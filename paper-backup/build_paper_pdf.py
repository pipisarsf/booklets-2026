#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build printable paper-backup PDF of all digital Math quizzes.

- Exponents via reportlab <super> (readable)
- Fractions as classic stacked a/b (horizontal bar), mixed numbers 2 4/5
- Charts from the same data as Google Forms, placed next to the matching questions
"""
from __future__ import annotations

import pathlib
import re

import matplotlib

matplotlib.use('Agg')
import matplotlib.pyplot as plt  # noqa: E402
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import cm, mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    Flowable,
    HRFlowable,
    Image,
    KeepTogether,
    PageBreak,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
)

FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
FONT_B = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
pdfmetrics.registerFont(TTFont('BodyFont', FONT))
pdfmetrics.registerFont(TTFont('BodyFont-Bold', FONT_B))

ROOT = pathlib.Path('/agent/repos/booklets-2026/google-form')
CHART_DIR = pathlib.Path('/agent/repos/booklets-2026/paper-backup/charts')
OUT = pathlib.Path('/opt/cursor/artifacts/Math_Evaluations_Paper_Backup.pdf')
OUT2 = pathlib.Path('/agent/repos/booklets-2026/paper-backup/Math_Evaluations_Paper_Backup.pdf')

SUPER_MAP = {
    '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
    '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-',
}
SUB_MAP = {
    '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4',
    '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9', '₋': '-',
}
FRAC_SLASH = '⁄'


class StackedFraction(Flowable):
    """Draw numerator over denominator with a horizontal bar (school style)."""

    def __init__(self, num: str, den: str, font_size: float = 11):
        super().__init__()
        self.num = str(num)
        self.den = str(den)
        self.font_size = font_size
        self._w = 0
        self._h = 0

    def wrap(self, availWidth, availHeight):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        nw = stringWidth(self.num, 'BodyFont', self.font_size)
        dw = stringWidth(self.den, 'BodyFont', self.font_size)
        self._w = max(nw, dw) + 3
        self._h = self.font_size * 2.35
        return self._w, self._h

    def draw(self):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        c = self.canv
        fs = self.font_size
        nw = stringWidth(self.num, 'BodyFont', fs)
        dw = stringWidth(self.den, 'BodyFont', fs)
        mid = self._h / 2
        c.setFont('BodyFont', fs)
        c.drawString((self._w - nw) / 2, mid + 2, self.num)
        c.setStrokeColor(colors.black)
        c.setLineWidth(0.7)
        c.line(0.5, mid, self._w - 0.5, mid)
        c.drawString((self._w - dw) / 2, mid - fs - 1, self.den)


class MixedInline(Flowable):
    """Whole number + stacked fraction on one baseline."""

    def __init__(self, whole: str, num: str, den: str, font_size: float = 11):
        super().__init__()
        self.whole = str(whole)
        self.frac = StackedFraction(num, den, font_size)
        self.font_size = font_size

    def wrap(self, availWidth, availHeight):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        fw, fh = self.frac.wrap(availWidth, availHeight)
        ww = stringWidth(self.whole + ' ', 'BodyFont', self.font_size)
        self._ww = ww
        self.width = ww + fw
        self.height = max(fh, self.font_size + 2)
        return self.width, self.height

    def draw(self):
        c = self.canv
        c.setFont('BodyFont', self.font_size)
        # Align whole number vertically with the fraction bar (middle of StackedFraction)
        bar_y = self.height / 2
        c.drawString(0, bar_y - self.font_size * 0.32, self.whole + ' ')
        self.frac.canv = c
        c.saveState()
        c.translate(self._ww, (self.height - self.frac._h) / 2)
        self.frac.draw()
        c.restoreState()


class RichLine(Flowable):
    """Horizontal line of text + stacked fractions (prefix optional)."""

    def __init__(self, parts, font_size=11, left_indent=0, leading=None):
        super().__init__()
        self.parts = parts  # list of str | StackedFraction | MixedInline
        self.font_size = font_size
        self.left_indent = left_indent
        self.leading = leading or (font_size * 1.55)

    def wrap(self, availWidth, availHeight):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        x = self.left_indent
        max_h = self.leading
        for p in self.parts:
            if isinstance(p, str):
                x += stringWidth(p, 'BodyFont', self.font_size)
            else:
                w, h = p.wrap(availWidth, availHeight)
                x += w + 1
                max_h = max(max_h, h + 2)
        self.width = min(availWidth, x)
        self.height = max_h
        return self.width, self.height

    def draw(self):
        from reportlab.pdfbase.pdfmetrics import stringWidth
        c = self.canv
        x = self.left_indent
        baseline = self.height * 0.18
        for p in self.parts:
            if isinstance(p, str):
                c.setFont('BodyFont', self.font_size)
                c.drawString(x, baseline + self.font_size * 0.15, p)
                x += stringWidth(p, 'BodyFont', self.font_size)
            else:
                w, h = p.wrap(200, 100)
                c.saveState()
                c.translate(x, (self.height - h) / 2)
                p.canv = c
                p.draw()
                c.restoreState()
                x += w + 1


def unicode_frac_to_parts(text: str, font_size: float = 10):
    """Split text into strings and StackedFraction/MixedInline parts."""
    s = text
    pattern = re.compile(
        r'(?:(?P<whole>\d+)\s+)?'
        r'(?P<num>[⁰¹²³⁴⁵⁶⁷⁸⁹⁻0-9]+)'
        r'\s*[⁄/]\s*'
        r'(?P<den>[₀₁₂₃₄₅₆₇₈₉₋0-9]+)'
    )

    def dig(chunk: str) -> str:
        out = []
        for ch in chunk:
            if ch in SUPER_MAP:
                out.append(SUPER_MAP[ch])
            elif ch in SUB_MAP:
                out.append(SUB_MAP[ch])
            else:
                out.append(ch)
        return ''.join(out)

    parts = []
    last = 0
    for m in pattern.finditer(s):
        if m.start() > last:
            parts.append(s[last:m.start()])
        num, den = dig(m.group('num')), dig(m.group('den'))
        if m.group('whole'):
            parts.append(MixedInline(m.group('whole'), num, den, font_size=font_size))
        else:
            parts.append(StackedFraction(num, den, font_size=font_size))
        last = m.end()
    if last < len(s):
        parts.append(s[last:])
    if not parts:
        parts = [s]
    return parts


def has_fraction(text: str) -> bool:
    return bool(
        re.search(r'[⁰¹²³⁴⁵⁶⁷⁸⁹0-9]\s*[⁄/]\s*[₀₁₂₃₄₅₆₇₈₉0-9]', text)
        or re.search(r'(?<![.\d])\d+\s*/\s*\d+(?![.\d])', text)
        or '«F:' in text
        or '«M:' in text
    )


def F_(n, d) -> str:
    return f'{n}/{d}'  # placeholder; converted to stacked at render via markers


def M_(w, n, d) -> str:
    return f'{w} {n}/{d}'


def sci_(a, n) -> str:
    return f'{a} × 10^{{{n}}}'


# Use explicit markers from F_/M_ that we convert to stacked fractions
def F_mark(n, d) -> str:
    return f'«F:{n}|{d}»'


def M_mark(w, n, d) -> str:
    return f'«M:{w}|{n}|{d}»'


def markers_to_parts(text: str, font_size=11):
    # First expand «F:» / «M:» markers, then plain a/b and unicode fractions.
    expanded = []
    pos = 0
    for m in re.finditer(r'«F:(-?\d+)\|(-?\d+)»|«M:(-?\d+)\|(-?\d+)\|(-?\d+)»', text):
        if m.start() > pos:
            expanded.append(('t', text[pos:m.start()]))
        if m.group(1) is not None:
            expanded.append(('f', m.group(1), m.group(2)))
        else:
            expanded.append(('m', m.group(3), m.group(4), m.group(5)))
        pos = m.end()
    if pos < len(text):
        expanded.append(('t', text[pos:]))
    if not expanded:
        expanded = [('t', text)]

    parts = []
    for item in expanded:
        if item[0] == 'f':
            parts.append(StackedFraction(item[1], item[2], font_size=font_size))
        elif item[0] == 'm':
            parts.append(MixedInline(item[1], item[2], item[3], font_size=font_size))
        else:
            parts.extend(text_math_parts(item[1], font_size))
    return parts or [text]


def text_math_parts(text: str, font_size=11):
    """Handle unicode / plain a/b fractions for RichLine drawing."""
    if has_fraction(text) or re.search(r'\d+\s*/\s*\d+', text):
        return unicode_frac_to_parts(text, font_size=max(9, font_size - 1))
    return [normalize_for_flowable(text)]


def normalize_for_flowable(text: str) -> str:
    # Keep √ ∛ × ÷ − ; map unicode supers to ASCII ^n for clarity when drawn as plain string
    # Actually DejaVu has superscripts - keep them
    return text


def eval_piece(p: str) -> str:
    p = p.strip()
    if (p.startswith("'") and p.endswith("'")) or (p.startswith('"') and p.endswith('"')):
        return p[1:-1].replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n')
    if p.startswith('F_('):
        a, b = map(int, re.findall(r'-?\d+', p))
        return F_mark(a, b)
    if p.startswith('M_('):
        a, b, c = map(int, re.findall(r'-?\d+', p))
        return M_mark(a, b, c)
    if p.startswith('sci_('):
        nums = re.findall(r'-?\d+(?:\.\d+)?', p)
        a = float(nums[0]) if '.' in nums[0] else int(nums[0])
        # unicode super for sci in string form
        return f"{a} × 10{''.join({'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'}.get(ch, ch) for ch in str(int(nums[1])))}"
    return p


def eval_concat(expr: str) -> str:
    parts = []
    buf = ''
    d = 0
    s = None
    e = False
    for ch in expr:
        if s:
            buf += ch
            if e:
                e = False
            elif ch == '\\':
                e = True
            elif ch == s:
                s = None
            continue
        if ch in "'\"":
            s = ch
            buf += ch
            continue
        if ch == '(':
            d += 1
            buf += ch
            continue
        if ch == ')':
            d -= 1
            buf += ch
            continue
        if ch == '+' and d == 0:
            parts.append(buf.strip())
            buf = ''
            continue
        buf += ch
    if buf.strip():
        parts.append(buf.strip())
    return ''.join(eval_piece(p) for p in parts)


def split_top_args(call: str):
    args = []
    buf = ''
    d = 0
    s = None
    e = False
    for ch in call:
        if s:
            buf += ch
            if e:
                e = False
            elif ch == '\\':
                e = True
            elif ch == s:
                s = None
            continue
        if ch in "'\"":
            s = ch
            buf += ch
            continue
        if ch in '[(':
            d += 1
            buf += ch
            continue
        if ch in '])':
            d -= 1
            buf += ch
            continue
        if ch == ',' and d == 0:
            args.append(buf.strip())
            buf = ''
            continue
        buf += ch
    if buf.strip():
        args.append(buf.strip())
    return args


def parse_list_literal(s: str):
    s = s.strip()
    if not (s.startswith('[') and s.endswith(']')):
        return [eval_concat(s)]
    inner = s[1:-1]
    items = []
    buf = ''
    d = 0
    st = None
    e = False
    for ch in inner:
        if st:
            buf += ch
            if e:
                e = False
            elif ch == '\\':
                e = True
            elif ch == st:
                st = None
            continue
        if ch in "'\"":
            st = ch
            buf += ch
            continue
        if ch == '(':
            d += 1
            buf += ch
            continue
        if ch == ')':
            d -= 1
            buf += ch
            continue
        if ch == ',' and d == 0:
            if buf.strip():
                items.append(eval_concat(buf.strip()))
            buf = ''
            continue
        buf += ch
    if buf.strip():
        items.append(eval_concat(buf.strip()))
    return items


def looks_like_question_title(arg: str) -> bool:
    a = arg.strip()
    if a.startswith("'") or a.startswith('"'):
        return True
    if a.startswith('F_(') or a.startswith('M_(') or a.startswith('sci_('):
        return True
    if '+' in a and ("'" in a or '"' in a or 'F_(' in a or 'M_(' in a):
        return True
    return False


def parse_addmc(text: str):
    qs = []
    for m in re.finditer(r'addMc_\(\s*form\s*,', text):
        start = m.end()
        i = start
        depth = 1
        in_s = None
        esc_ch = False
        while i < len(text) and depth:
            ch = text[i]
            if in_s:
                if esc_ch:
                    esc_ch = False
                elif ch == '\\':
                    esc_ch = True
                elif ch == in_s:
                    in_s = None
            else:
                if ch in "'\"":
                    in_s = ch
                elif ch == '(':
                    depth += 1
                elif ch == ')':
                    depth -= 1
            i += 1
        call = text[start:i - 1]
        args = split_top_args(call)
        if len(args) < 3 or not looks_like_question_title(args[0]) or not args[1].strip().startswith('['):
            continue
        title = eval_concat(args[0])
        opts = parse_list_literal(args[1])
        if title.strip().lower() in {'title', 'options'} or not opts:
            continue
        qs.append({'title': title, 'options': opts})
    return qs


def unescape_js_string(s: str) -> str:
    out = []
    i = 0
    while i < len(s):
        if s[i] == '\\' and i + 1 < len(s):
            nxt = s[i + 1]
            if nxt == 'n':
                out.append('\n')
            elif nxt == 't':
                out.append('\t')
            elif nxt == 'r':
                out.append('\r')
            elif nxt in '"\'\\/':
                out.append(nxt)
            elif nxt == 'u' and i + 5 < len(s):
                out.append(chr(int(s[i + 2:i + 6], 16)))
                i += 6
                continue
            else:
                out.append(nxt)
            i += 2
            continue
        out.append(s[i])
        i += 1
    return ''.join(out)


def parse_object_array_questions(text: str):
    qs = []
    for m in re.finditer(
        r'\{\s*"title"\s*:\s*"((?:\\.|[^"\\])*)"\s*,\s*"options"\s*:\s*\[(.*?)\]\s*,',
        text,
        re.S,
    ):
        title = unescape_js_string(m.group(1))
        opts = [unescape_js_string(o) for o in re.findall(r'"((?:\\.|[^"\\])*)"', m.group(2))]
        qs.append({'title': title, 'options': opts})
    if qs:
        return qs
    for m in re.finditer(
        r'\{\s*title:\s*"((?:\\.|[^"\\])*)"\s*,\s*options:\s*\[(.*?)\]\s*,',
        text,
        re.S,
    ):
        title = unescape_js_string(m.group(1))
        opts = [unescape_js_string(o) for o in re.findall(r'"((?:\\.|[^"\\])*)"', m.group(2))]
        qs.append({'title': title, 'options': opts})
    return qs


def questions_from_file(name: str):
    t = (ROOT / name).read_text(encoding='utf-8')
    qs = parse_addmc(t)
    if not qs:
        qs = parse_object_array_questions(t)
    return qs


def normalize_math_para(text: str) -> str:
    """Unicode supers → <super> for Paragraph; leave fractions for RichLine path."""
    out = []
    i = 0
    while i < len(text):
        ch = text[i]
        if ch in SUPER_MAP:
            digits = []
            while i < len(text) and text[i] in SUPER_MAP:
                digits.append(SUPER_MAP[text[i]])
                i += 1
            out.append(f'<font size="9"><super>{"".join(digits)}</super></font>')
            continue
        if ch in SUB_MAP:
            digits = []
            while i < len(text) and text[i] in SUB_MAP:
                digits.append(SUB_MAP[text[i]])
                i += 1
            out.append(f'<font size="9"><sub>{"".join(digits)}</sub></font>')
            continue
        out.append(ch)
        i += 1
    return ''.join(out)


def esc_para(s: str) -> str:
    s = normalize_math_para(str(s))
    s = s.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
    for tag in ('super', 'sub', 'b', 'i', 'font'):
        s = s.replace(f'&lt;{tag}&gt;', f'<{tag}>').replace(f'&lt;/{tag}&gt;', f'</{tag}>')
        s = re.sub(rf'&lt;{tag}(\s[^&]*)&gt;', rf'<{tag}\1>', s)
    return s


def needs_rich(text: str) -> bool:
    return '«F:' in text or '«M:' in text or has_fraction(text)


def add_question(story, qi, q, styles, letters):
    title = q['title']
    if needs_rich(title):
        parts = markers_to_parts(title, font_size=12)
        # prepend number
        story.append(RichLine([f'{qi}. '] + parts, font_size=12))
    else:
        story.append(Paragraph(f"<b>{qi}.</b> {esc_para(title)}", styles['Q12']))
    for oi, opt in enumerate(q['options']):
        label = f'[ ] {letters[oi]}) '
        if needs_rich(opt):
            story.append(RichLine([label] + markers_to_parts(opt, font_size=11), font_size=11, left_indent=12))
        else:
            story.append(Paragraph(f"{label}{esc_para(opt)}", styles['Opt12']))
    story.append(Spacer(1, 3))


# ---------- charts ----------

def _style_chart(ax, title, xlabel='', ylabel=''):
    ax.set_title(title, fontsize=11, pad=8)
    if xlabel:
        ax.set_xlabel(xlabel, fontsize=9)
    if ylabel:
        ax.set_ylabel(ylabel, fontsize=9)
    ax.tick_params(labelsize=8)
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.figure.tight_layout()


def save_chart(path: pathlib.Path, fig):
    path.parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(path, dpi=160, bbox_inches='tight', facecolor='white')
    plt.close(fig)


def make_all_charts():
    charts = {}

    fig, ax = plt.subplots(figsize=(5.2, 2.4))
    ax.axis('off')
    rows = [['Plants', 180], ['Robots', 320], ['Weather', 250], ['Space', 210], ['Recycling', 290]]
    tbl = ax.table(cellText=rows, colLabels=['Project', 'Points'], loc='center', cellLoc='center')
    tbl.auto_set_font_size(False)
    tbl.set_fontsize(10)
    tbl.scale(1.2, 1.35)
    ax.set_title('TABLE: Luna Science Fair points', fontsize=11, pad=10)
    p = CHART_DIR / '1st_science_fair_table.png'
    save_chart(p, fig)
    charts['1st_science_fair'] = p

    fig, ax = plt.subplots(figsize=(6.0, 3.2))
    labs = ['Salad', 'Pizza', 'Soup', 'Pasta', 'Sandwich']
    vals = [9, 14, 6, 11, 8]
    ax.bar(labs, vals, color='#4C78A8', width=0.65)
    _style_chart(ax, 'Vertical bar graph: favorite cafeteria lunch', 'Lunch choice', 'Number of students')
    ax.set_ylim(0, max(vals) + 3)
    for i, v in enumerate(vals):
        ax.text(i, v + 0.25, str(v), ha='center', fontsize=8)
    p = CHART_DIR / '1st_cafeteria_bar.png'
    save_chart(p, fig)
    charts['1st_cafeteria_bar'] = p

    fig, ax = plt.subplots(figsize=(6.0, 3.2))
    months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']
    books = [40, 55, 60, 70, 80, 95]
    ax.plot(months, books, marker='o', color='#F58518', linewidth=2)
    _style_chart(ax, 'Line graph: books borrowed from the school library', 'Month', 'Books borrowed')
    ax.set_ylim(0, 110)
    p = CHART_DIR / '1st_library_line.png'
    save_chart(p, fig)
    charts['1st_library_line'] = p

    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    labels = ['Park', 'Museum', 'Beach', 'Zoo']
    sizes = [18, 41, 14, 27]
    colors_pie = ['#4C78A8', '#E45756', '#F58518', '#54A24B']
    ax.pie(sizes, labels=labels, autopct='%1.0f%%', colors=colors_pie, startangle=90)
    ax.set_title('Pie chart: votes for the class trip', fontsize=11)
    p = CHART_DIR / '1st_trip_pie.png'
    save_chart(p, fig)
    charts['1st_trip_pie'] = p

    fig, ax = plt.subplots(figsize=(6.0, 3.2))
    days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    floors = [3, 1, -2, 2, 5, 0, -1]
    ax.plot(days, floors, marker='o', color='#4C78A8', linewidth=2)
    ax.axhline(0, color='#888888', linewidth=0.8, linestyle='--')
    _style_chart(ax, 'Line graph: school elevator floor each day', 'Day', 'Floor (0 = ground)')
    ax.set_ylim(-3, 6)
    p = CHART_DIR / '2nd_elevator_line.png'
    save_chart(p, fig)
    charts['2nd_elevator'] = p

    fig, ax = plt.subplots(figsize=(6.0, 3.2))
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
    visits = [5, 8, 6, 10, 12, 9]
    ax.plot(months, visits, marker='o', color='#54A24B', linewidth=2)
    _style_chart(ax, 'Line graph: library visits by month', 'Month', 'Visits')
    ax.set_ylim(0, 14)
    p = CHART_DIR / '2nd_library_line.png'
    save_chart(p, fig)
    charts['2nd_library'] = p

    fig, ax = plt.subplots(figsize=(5.4, 3.4))
    labels = ['Music', 'Sports', 'Other', 'Reading', 'Games']
    sizes = [20, 28, 12, 22, 18]
    ax.pie(sizes, labels=labels, autopct='%1.0f%%', startangle=90)
    ax.set_title('Pie chart: free time after school', fontsize=11)
    p = CHART_DIR / '2nd_freetime_pie.png'
    save_chart(p, fig)
    charts['2nd_freetime'] = p

    fig, ax = plt.subplots(figsize=(5.0, 2.4))
    ax.axis('off')
    rows = [['Term 1', 16], ['Term 2', 23], ['Term 3', 19], ['Term 4', 16], ['Term 5', 26]]
    tbl = ax.table(cellText=rows, colLabels=['Term', 'Fruit portions sold'], loc='center', cellLoc='center')
    tbl.auto_set_font_size(False)
    tbl.set_fontsize(10)
    tbl.scale(1.2, 1.35)
    ax.set_title('Table: fruit portions sold by term', fontsize=11, pad=10)
    p = CHART_DIR / '3rd_fruit_table.png'
    save_chart(p, fig)
    charts['3rd_fruit'] = p

    fig, ax = plt.subplots(figsize=(6.2, 1.7))
    ax.axis('off')
    rows = [['Machine A', 20, 18, 2], ['Machine B', 25, 15, 2.5]]
    tbl = ax.table(
        cellText=rows,
        colLabels=['Drink machine', 'Active hours (h)', 'Cups served', 'Cups wasted'],
        loc='center', cellLoc='center',
    )
    tbl.auto_set_font_size(False)
    tbl.set_fontsize(9)
    tbl.scale(1.1, 1.45)
    ax.set_title('Table: drink machine audit', fontsize=11, pad=8)
    p = CHART_DIR / '3rd_machines_table.png'
    save_chart(p, fig)
    charts['3rd_machines'] = p

    return charts


def img_flow(path: pathlib.Path, width=15.2 * cm):
    from PIL import Image as PILImage
    with PILImage.open(path) as im:
        w, h = im.size
    return Image(str(path), width=width, height=width * (h / w))


def section(header=None, image=None, questions=None):
    return {'header': header, 'image': image, 'questions': questions or []}


def build_tests(charts):
    tests = []
    q1 = questions_from_file('create_diagnostic_quiz.gs')
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 1 – Diagnostic Unit (1st year)',
        'form': 'https://forms.gle/vdZyeMKr3ag2JZmd7',
        'desc': 'Topics: natural numbers, cardinal/ordinal, even/odd, number names, remainders, division.',
        'sections': [section(questions=q1)],
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 1 – Diagnostic Unit (1st year) — SHORTENED',
        'form': 'https://forms.gle/S8E7Xnjb3nPpNmvM7',
        'desc': 'Shortened paper backup. Same topics; fewer questions.',
        'sections': [section(questions=q1[:12])],
    })
    q2 = questions_from_file('create_test2_quiz_mc.gs')
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 2 – Prime Numbers, Factors, GCF and LCM (1st year)',
        'form': 'https://forms.gle/ZYHoDQi6YCnJvFGJ9',
        'desc': 'Topics: prime/composite, multiples and factors, divisibility, prime factorization, GCF, LCM.',
        'sections': [section(questions=q2)],
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 2 – Prime Numbers (1st year) — SHORTENED',
        'form': 'https://forms.gle/LWHTXvJfa4VQ5WKn9',
        'desc': 'Shortened paper backup (still a quick quiz).',
        'sections': [section(questions=q2[: max(12, len(q2) // 2)])],
    })

    q3 = questions_from_file('create_test3_quiz_with_graphs.gs')
    # Sections mirror the Form: A+B then table C, bar D, line E, pie F, choose G
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 3 – Statistics (1st year)',
        'form': 'https://forms.gle/PhJJ53eTcTPyNvuy6',
        'desc': 'Classify data, then read the table / bar / line / pie (same data as the Form).',
        'sections': [
            section('A–B) Qualitative / quantitative and discrete / continuous', questions=q3[0:8]),
            section('C) Science Fair points — read the TABLE', charts['1st_science_fair'], q3[8:13]),
            section('D) VERTICAL bar graph — cafeteria survey', charts['1st_cafeteria_bar'], q3[13:17]),
            section('E) LINE GRAPH — library books borrowed', charts['1st_library_line'], q3[17:21]),
            section('F) PIE CHART — class trip votes', charts['1st_trip_pie'], q3[21:24]),
            section('G) Choose the best graph type', questions=q3[24:]),
        ],
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 4 – Exponents and PEMDAS (1st year)',
        'form': 'https://forms.gle/1jvGme58ekjXehbn8',
        'desc': 'Topics: exponents, roots (√, ∛), order of operations (PEMDAS).',
        'sections': [section(questions=questions_from_file('create_test4_quiz_mc.gs'))],
    })

    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 1 – Diagnostic Unit (2nd year)',
        'form': 'https://forms.gle/zfi7y62mDXjLhEkAA',
        'desc': 'Topics: N and W, properties, friendly grouping, common factors, primes, LCM, GCF. (15 points)',
        'sections': [section(questions=questions_from_file('create_test1_2nd_year_quiz_mc.gs'))],
    })

    qi = questions_from_file('create_test2_2nd_year_integers_mc.gs')
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 2 – Integers (2nd year)',
        'form': 'https://forms.gle/gd2BzkvXhUGJf7gk9',
        'desc': 'Order integers, operations, powers/roots, elevator line graph, simplify.',
        'sections': [
            section('A–C) Order, operations, powers and roots', questions=qi[0:14]),
            section('D) Line graph — school elevator floors', charts['2nd_elevator'], qi[14:18]),
            section('E) Simplify', questions=qi[18:]),
        ],
    })

    qs = questions_from_file('create_test3_2nd_year_statistics_mc.gs')
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 3 – Statistics (2nd year)',
        'form': 'https://forms.gle/fojb3ERunqYDjQqWA',
        'desc': 'Science club points: 10 – 14 – 12 – 16 – 14 – 18 – 11 – 14 – 17',
        'sections': [
            section('A–B) Measures and best graph type', questions=qs[0:8]),
            section('C) LINE GRAPH — library visits', charts['2nd_library'], qs[8:11]),
            section('D) PIE CHART — free time after school', charts['2nd_freetime'], qs[11:14]),
            section('E) Think about the measures', questions=qs[14:]),
        ],
    })
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 4 – Fractions (2nd year)',
        'form': 'https://forms.gle/pPnSLts4yaePaPav9',
        'desc': 'Proper / improper / mixed; convert; PEMDAS. Fractions are written stacked (numerator over denominator).',
        'sections': [section(questions=questions_from_file('create_test4_2nd_year_fractions_mc.gs'))],
    })

    tests.append({
        'year': 'THIRD YEAR',
        'title': 'TEST 2 – Scientific Notation (3rd year)',
        'form': 'https://forms.gle/RHZBFmGEi8LUHiMB7',
        'desc': 'Decimals, place value, scientific notation, ordinary form, operations. Earth–Moon ≈ 384,000 km.',
        'sections': [section(questions=questions_from_file('create_test2_3rd_year_scinotation_mc.gs'))],
    })

    q3y = questions_from_file('create_test3_3rd_year_statistics_mc.gs')
    tests.append({
        'year': 'THIRD YEAR',
        'title': 'TEST 3 – Statistics (3rd year) Make-up',
        'form': 'https://forms.gle/Y4mpLUAAqYM49eXH6',
        'desc': 'Cafeteria healthy-snack project (same skills as the Form).',
        'sections': [
            section('A) Healthy snacks by term', charts['3rd_fruit'], q3y[0:5]),
            section('B) Match the best chart type', questions=q3y[5:8]),
            section('C) Drink machines — ratios and net efficiency', charts['3rd_machines'], q3y[8:13]),
            section('D) Quick check', questions=q3y[13:]),
        ],
    })
    return tests


def count_q(test):
    return sum(len(s['questions']) for s in test['sections'])


def main():
    charts = make_all_charts()
    tests = build_tests(charts)
    for t in tests:
        print(f"{t['title']}: {count_q(t)} q")

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='CoverTitle', fontName='BodyFont-Bold', fontSize=18, leading=22, alignment=TA_CENTER, spaceAfter=12))
    styles.add(ParagraphStyle(name='CoverSub', fontName='BodyFont', fontSize=12, leading=16, alignment=TA_CENTER, spaceAfter=8))
    styles.add(ParagraphStyle(name='YearHead', fontName='BodyFont-Bold', fontSize=14, leading=18, spaceBefore=6, spaceAfter=8))
    styles.add(ParagraphStyle(name='TestTitle', fontName='BodyFont-Bold', fontSize=13, leading=16, spaceBefore=4, spaceAfter=6))
    styles.add(ParagraphStyle(name='SecHead', fontName='BodyFont-Bold', fontSize=11, leading=14, spaceBefore=8, spaceAfter=4, textColor=colors.HexColor('#222222')))
    styles.add(ParagraphStyle(name='Body12', fontName='BodyFont', fontSize=12, leading=15, spaceAfter=4))
    styles.add(ParagraphStyle(name='Small12', fontName='BodyFont', fontSize=10, leading=13, textColor=colors.HexColor('#333333')))
    styles.add(ParagraphStyle(name='Q12', fontName='BodyFont', fontSize=12, leading=16, spaceBefore=5, spaceAfter=2))
    styles.add(ParagraphStyle(name='Opt12', fontName='BodyFont', fontSize=11, leading=15, leftIndent=14, spaceAfter=1))
    styles.add(ParagraphStyle(name='HeaderInfo', fontName='BodyFont', fontSize=12, leading=16, spaceAfter=2))

    story = []
    story.append(Spacer(1, 2 * cm))
    story.append(Paragraph("St. Patrick's School", styles['CoverSub']))
    story.append(Paragraph('Math Evaluations — Paper Backup', styles['CoverTitle']))
    story.append(Paragraph('Use if Google Forms cannot be opened (technical problems)', styles['CoverSub']))
    story.append(Paragraph('First year · Second year · Third year', styles['CoverSub']))
    story.append(Spacer(1, 0.8 * cm))
    story.append(Paragraph(
        'This booklet mirrors the digital quizzes. Circle the correct option. '
        'Charts use the same data as the Forms and appear next to the matching questions. '
        'Fractions are stacked (numerator over denominator).',
        styles['Body12']))
    story.append(Paragraph('Contents', styles['YearHead']))
    for i, t in enumerate(tests, 1):
        story.append(Paragraph(f"{i}. [{t['year']}] {t['title']} — {count_q(t)} questions", styles['Body12']))
    story.append(PageBreak())

    letters = list('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    current_year = None
    for test in tests:
        if test['year'] != current_year:
            current_year = test['year']
            story.append(Paragraph(current_year, styles['YearHead']))
            story.append(HRFlowable(width='100%', thickness=1, color=colors.black, spaceAfter=10))

        story.append(Paragraph(esc_para(test['title']), styles['TestTitle']))
        story.append(Paragraph(f"Online form: {test['form']}", styles['Small12']))
        story.append(Paragraph(
            'Name: _________________________________ &nbsp;&nbsp; Course: _____________ &nbsp;&nbsp; Date: ______________',
            styles['HeaderInfo']))
        story.append(Paragraph(esc_para(test['desc']), styles['Body12']))
        story.append(Paragraph('Circle the correct option.', styles['Small12']))
        story.append(HRFlowable(width='100%', thickness=0.5, color=colors.grey, spaceBefore=4, spaceAfter=6))

        qi = 1
        for sec in test['sections']:
            head_bits = []
            if sec.get('header'):
                head_bits.append(Paragraph(esc_para(sec['header']), styles['SecHead']))
            if sec.get('image'):
                head_bits.append(img_flow(sec['image']))
                head_bits.append(Spacer(1, 4))
            # Keep section header + chart with the first question so they don't orphan
            first_kept = False
            for q in sec['questions']:
                q_bits = []
                title = q['title']
                if needs_rich(title):
                    q_bits.append(RichLine([f'{qi}. '] + markers_to_parts(title, font_size=12), font_size=12))
                else:
                    q_bits.append(Paragraph(f"<b>{qi}.</b> {esc_para(title)}", styles['Q12']))
                for oi, opt in enumerate(q['options']):
                    label = f'[ ] {letters[oi]}) '
                    if needs_rich(opt):
                        q_bits.append(RichLine([label] + markers_to_parts(opt, font_size=11), font_size=11, left_indent=12))
                    else:
                        q_bits.append(Paragraph(f"{label}{esc_para(opt)}", styles['Opt12']))
                q_bits.append(Spacer(1, 3))
                if not first_kept and head_bits:
                    story.append(KeepTogether(head_bits + q_bits))
                    first_kept = True
                else:
                    story.append(KeepTogether(q_bits))
                qi += 1
            if head_bits and not first_kept:
                story.extend(head_bits)

        story.append(Spacer(1, 8))
        story.append(Paragraph('— End of test —', styles['Small12']))
        story.append(PageBreak())

    def on_page(canvas, doc):
        canvas.saveState()
        canvas.setFont('BodyFont', 9)
        canvas.drawString(1.5 * cm, 1.2 * cm, "Math paper backup · St. Patrick's School")
        canvas.drawRightString(A4[0] - 1.5 * cm, 1.2 * cm, f'Page {doc.page}')
        canvas.restoreState()

    doc = SimpleDocTemplate(
        str(OUT), pagesize=A4,
        leftMargin=1.6 * cm, rightMargin=1.6 * cm,
        topMargin=1.5 * cm, bottomMargin=1.8 * cm,
        title='Math Evaluations Paper Backup',
        author="St. Patrick's School Math",
    )
    doc.build(story, onFirstPage=on_page, onLaterPages=on_page)
    OUT2.write_bytes(OUT.read_bytes())
    print('Wrote', OUT, OUT.stat().st_size)


if __name__ == '__main__':
    main()
