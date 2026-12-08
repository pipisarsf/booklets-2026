#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build printable paper-backup PDF of all digital Math quizzes."""
import json
import re
import pathlib
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib.enums import TA_CENTER
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, HRFlowable
)
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf'
FONT_B = '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'
pdfmetrics.registerFont(TTFont('ArialLike', FONT))
pdfmetrics.registerFont(TTFont('ArialLike-Bold', FONT_B))

ROOT = pathlib.Path('/agent/repos/booklets-2026/google-form')
OUT = pathlib.Path('/opt/cursor/artifacts/Math_Evaluations_Paper_Backup.pdf')
OUT2 = pathlib.Path('/agent/repos/booklets-2026/paper-backup/Math_Evaluations_Paper_Backup.pdf')

SUP = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'}
SUB = {'0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '-': '₋'}


def to_super(s):
    return ''.join(SUP.get(c, c) for c in str(s))


def to_sub(s):
    return ''.join(SUB.get(c, c) for c in str(s))


def F_(n, d):
    return f"{to_super(n)}⁄{to_sub(d)}"


def M_(w, n, d):
    return f"{w} {F_(n, d)}"


def sci_(a, n):
    return f"{a} × 10{to_super(n)}"


def unescape_js_string(s):
    s = s[1:-1]
    return bytes(s, 'utf-8').decode('unicode_escape') if '\\' in s else s


def eval_piece(p):
    p = p.strip()
    if (p.startswith("'") and p.endswith("'")) or (p.startswith('"') and p.endswith('"')):
        # keep unicode as-is; only strip quotes
        return p[1:-1].replace("\\'", "'").replace('\\"', '"').replace('\\n', '\n')
    if p.startswith('F_('):
        a, b = map(int, re.findall(r'-?\d+', p))
        return F_(a, b)
    if p.startswith('M_('):
        a, b, c = map(int, re.findall(r'-?\d+', p))
        return M_(a, b, c)
    if p.startswith('sci_('):
        nums = re.findall(r'-?\d+(?:\.\d+)?', p)
        a = float(nums[0]) if '.' in nums[0] else int(nums[0])
        return sci_(a, int(nums[1]))
    return p


def eval_concat(expr):
    # split on + not inside quotes/parens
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


def split_top_args(call):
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


def parse_list_literal(s):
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


def parse_addmc(text):
    qs = []
    for m in re.finditer(r'addMc_\(\s*form\s*,', text):
        start = m.end()
        i = start
        depth = 1
        in_s = None
        esc = False
        while i < len(text) and depth:
            ch = text[i]
            if in_s:
                if esc:
                    esc = False
                elif ch == '\\':
                    esc = True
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
        if len(args) < 3:
            continue
        title = eval_concat(args[0])
        opts = parse_list_literal(args[1])
        qs.append({'title': title, 'options': opts})
    return qs


def parse_object_array_questions(text):
    """Extract {title/options} or QUESTIONS_ objects via regex."""
    qs = []
    # Match blocks with "title": "...", "options": [...]
    for m in re.finditer(
        r'\{\s*"title"\s*:\s*"((?:\\.|[^"\\])*)"\s*,\s*"options"\s*:\s*\[(.*?)\]\s*,',
        text,
        re.S,
    ):
        title = m.group(1).encode('utf-8').decode('unicode_escape')
        opts_raw = m.group(2)
        opts = re.findall(r'"((?:\\.|[^"\\])*)"', opts_raw)
        opts = [o.encode('utf-8').decode('unicode_escape') for o in opts]
        qs.append({'title': title, 'options': opts})
    if qs:
        return qs
    # diagnostic style: title: "...", options: [...]
    for m in re.finditer(
        r'\{\s*title:\s*"((?:\\.|[^"\\])*)"\s*,\s*options:\s*\[(.*?)\]\s*,',
        text,
        re.S,
    ):
        title = m.group(1)
        opts = re.findall(r'"((?:\\.|[^"\\])*)"', m.group(2))
        qs.append({'title': title, 'options': opts})
    return qs


def questions_from_file(name):
    t = (ROOT / name).read_text(encoding='utf-8')
    qs = parse_addmc(t)
    if not qs:
        qs = parse_object_array_questions(t)
    return qs


def esc(s):
    return (
        str(s)
        .replace('&', '&amp;')
        .replace('<', '&lt;')
        .replace('>', '&gt;')
    )


def build_tests():
    tests = []
    q1 = questions_from_file('create_diagnostic_quiz.gs')
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 1 – Diagnostic Unit (1st year)',
        'form': 'https://forms.gle/vdZyeMKr3ag2JZmd7',
        'desc': 'Topics: natural numbers, cardinal/ordinal, even/odd, number names, remainders, division.',
        'questions': q1,
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 1 – Diagnostic Unit (1st year) — SHORTENED',
        'form': 'https://forms.gle/S8E7Xnjb3nPpNmvM7',
        'desc': 'Shortened paper backup. Same topics; fewer questions.',
        'questions': q1[:12],
    })
    q2 = questions_from_file('create_test2_quiz_mc.gs')
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 2 – Prime Numbers, Factors, GCF and LCM (1st year)',
        'form': 'https://forms.gle/ZYHoDQi6YCnJvFGJ9',
        'desc': 'Topics: prime/composite, multiples and factors, divisibility, prime factorization, GCF, LCM.',
        'questions': q2,
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 2 – Prime Numbers (1st year) — SHORTENED',
        'form': 'https://forms.gle/LWHTXvJfa4VQ5WKn9',
        'desc': 'Shortened paper backup (still a quick quiz).',
        'questions': q2[: max(12, len(q2) // 2)],
    })
    q3 = questions_from_file('create_test3_quiz_with_graphs.gs') or questions_from_file('create_test3_quiz_mc.gs')
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 3 – Statistics (1st year)',
        'form': 'https://forms.gle/PhJJ53eTcTPyNvuy6',
        'desc': 'Topics: data types, tables, vertical bar graph, line graph, pie chart. Use the tables below.',
        'questions': q3,
        'tables': [
            ('Science Fair points', [['Project', 'Points'], ['Plants', '180'], ['Robots', '320'], ['Weather', '250'], ['Space', '210'], ['Recycling', '290']]),
            ('Favorite cafeteria lunch', [['Lunch', 'Students'], ['Salad', '9'], ['Pizza', '14'], ['Soup', '6'], ['Pasta', '11'], ['Sandwich', '8']]),
            ('Library books borrowed', [['Month', 'Books'], ['Apr', '40'], ['May', '55'], ['Jun', '60'], ['Jul', '70'], ['Aug', '80'], ['Sep', '95']]),
            ('Class trip votes (pie = 100%)', [['Destination', '%'], ['Museum', '41'], ['Zoo', '27'], ['Park', '18'], ['Beach', '14']]),
        ],
    })
    tests.append({
        'year': 'FIRST YEAR',
        'title': 'TEST 4 – Exponents and PEMDAS (1st year)',
        'form': 'https://forms.gle/1jvGme58ekjXehbn8',
        'desc': 'Topics: exponents, roots (√, ∛), order of operations (PEMDAS).',
        'questions': questions_from_file('create_test4_quiz_mc.gs'),
    })

    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 1 – Diagnostic Unit (2nd year)',
        'form': 'https://forms.gle/zfi7y62mDXjLhEkAA',
        'desc': 'Topics: N and W, properties, friendly grouping, common factors, primes, LCM, GCF. (15 points)',
        'questions': questions_from_file('create_test1_2nd_year_quiz_mc.gs'),
    })
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 2 – Integers (2nd year)',
        'form': 'https://forms.gle/gd2BzkvXhUGJf7gk9',
        'desc': 'Topics: order integers, operations, powers/roots, elevator floors graph, simplify.',
        'questions': questions_from_file('create_test2_2nd_year_integers_mc.gs'),
        'tables': [
            ('School elevator floor each day', [['Day', 'Floor'], ['Mon', '3'], ['Tue', '1'], ['Wed', '−2'], ['Thu', '2'], ['Fri', '5'], ['Sat', '0'], ['Sun', '−1']]),
        ],
    })
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 3 – Statistics (2nd year)',
        'form': 'https://forms.gle/fojb3ERunqYDjQqWA',
        'desc': 'Topics: mean/median/mode/range, graph types, line graph, pie chart.',
        'questions': questions_from_file('create_test3_2nd_year_statistics_mc.gs'),
        'tables': [
            ('Science club points (9 meetings)', [['Data'], ['10 – 14 – 12 – 16 – 14 – 18 – 11 – 14 – 17']]),
            ('Library visits by month', [['Month', 'Visits'], ['Jan', '5'], ['Feb', '8'], ['Mar', '6'], ['Apr', '10'], ['May', '12'], ['Jun', '9']]),
            ('Free time after school (pie)', [['Activity', '%'], ['Sports', '28'], ['Reading', '22'], ['Music', '20'], ['Games', '18'], ['Other', '12']]),
        ],
    })
    tests.append({
        'year': 'SECOND YEAR',
        'title': 'TEST 4 – Fractions (2nd year)',
        'form': 'https://forms.gle/pPnSLts4yaePaPav9',
        'desc': 'Topics: proper/improper/mixed; convert; PEMDAS with fractions. Mixed numbers: write as 2 4/5.',
        'questions': questions_from_file('create_test4_2nd_year_fractions_mc.gs'),
    })

    tests.append({
        'year': 'THIRD YEAR',
        'title': 'TEST 2 – Scientific Notation (3rd year)',
        'form': 'https://forms.gle/RHZBFmGEi8LUHiMB7',
        'desc': 'Topics: order decimals, place value, scientific notation, ordinary form, operations. Earth–Moon ≈ 384,000 km.',
        'questions': questions_from_file('create_test2_3rd_year_scinotation_mc.gs'),
    })
    tests.append({
        'year': 'THIRD YEAR',
        'title': 'TEST 3 – Statistics (3rd year) Make-up',
        'form': 'https://forms.gle/Y4mpLUAAqYM49eXH6',
        'desc': 'Cafeteria healthy-snack project. Use the tables for fruit portions and drink machines.',
        'questions': questions_from_file('create_test3_3rd_year_statistics_mc.gs'),
        'tables': [
            ('Fruit portions sold by term', [['Term', 'Portions'], ['Term 1', '16'], ['Term 2', '23'], ['Term 3', '19'], ['Term 4', '16'], ['Term 5', '26']]),
            ('Drink machine audit', [['Machine', 'Active hours', 'Cups served', 'Cups wasted'], ['Machine A', '20', '18', '2'], ['Machine B', '25', '15', '2.5']]),
        ],
    })
    return tests


def main():
    tests = build_tests()
    for t in tests:
        print(f"{t['title']}: {len(t['questions'])} q")

    styles = getSampleStyleSheet()
    styles.add(ParagraphStyle(name='CoverTitle', fontName='ArialLike-Bold', fontSize=18, leading=22, alignment=TA_CENTER, spaceAfter=12))
    styles.add(ParagraphStyle(name='CoverSub', fontName='ArialLike', fontSize=12, leading=16, alignment=TA_CENTER, spaceAfter=8))
    styles.add(ParagraphStyle(name='YearHead', fontName='ArialLike-Bold', fontSize=14, leading=18, spaceBefore=6, spaceAfter=8))
    styles.add(ParagraphStyle(name='TestTitle', fontName='ArialLike-Bold', fontSize=13, leading=16, spaceBefore=4, spaceAfter=6))
    styles.add(ParagraphStyle(name='Body12', fontName='ArialLike', fontSize=12, leading=15, spaceAfter=4))
    styles.add(ParagraphStyle(name='Small12', fontName='ArialLike', fontSize=10, leading=13, textColor=colors.HexColor('#333333')))
    styles.add(ParagraphStyle(name='Q12', fontName='ArialLike', fontSize=12, leading=15, spaceBefore=6, spaceAfter=2))
    styles.add(ParagraphStyle(name='Opt12', fontName='ArialLike', fontSize=11, leading=14, leftIndent=14, spaceAfter=1))
    styles.add(ParagraphStyle(name='HeaderInfo', fontName='ArialLike', fontSize=12, leading=16, spaceAfter=2))

    def add_table(story, title, rows):
        story.append(Paragraph(esc(title), styles['Body12']))
        data = [[Paragraph(esc(c), styles['Small12']) for c in row] for row in rows]
        t = Table(data, hAlign='LEFT')
        t.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#e8e8e8')),
            ('GRID', (0, 0), (-1, -1), 0.4, colors.grey),
            ('LEFTPADDING', (0, 0), (-1, -1), 4),
            ('RIGHTPADDING', (0, 0), (-1, -1), 4),
            ('TOPPADDING', (0, 0), (-1, -1), 3),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ]))
        story.append(t)
        story.append(Spacer(1, 8))

    story = []
    story.append(Spacer(1, 2 * cm))
    story.append(Paragraph("St. Patrick's School", styles['CoverSub']))
    story.append(Paragraph('Math Evaluations — Paper Backup', styles['CoverTitle']))
    story.append(Paragraph('Use if Google Forms cannot be opened (technical problems)', styles['CoverSub']))
    story.append(Paragraph('First year · Second year · Third year', styles['CoverSub']))
    story.append(Spacer(1, 0.8 * cm))
    story.append(Paragraph(
        'This booklet mirrors the digital quizzes linked below. Circle the correct option. '
        'Liberation Sans 12 pt (Arial-compatible). Write your name, course and date on every test.',
        styles['Body12']))
    story.append(Spacer(1, 0.5 * cm))
    story.append(Paragraph('Contents', styles['YearHead']))
    for i, t in enumerate(tests, 1):
        story.append(Paragraph(f"{i}. [{t['year']}] {t['title']} — {len(t['questions'])} questions", styles['Body12']))
    story.append(PageBreak())

    letters = list('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    current_year = None
    for test in tests:
        if test['year'] != current_year:
            current_year = test['year']
            story.append(Paragraph(current_year, styles['YearHead']))
            story.append(HRFlowable(width='100%', thickness=1, color=colors.black, spaceAfter=10))

        story.append(Paragraph(esc(test['title']), styles['TestTitle']))
        story.append(Paragraph(f"Online form: {test['form']}", styles['Small12']))
        story.append(Paragraph(
            'Name: _________________________________ &nbsp;&nbsp; Course: _____________ &nbsp;&nbsp; Date: ______________',
            styles['HeaderInfo']))
        story.append(Paragraph(esc(test['desc']), styles['Body12']))
        story.append(Paragraph('Circle the correct option.', styles['Small12']))
        story.append(HRFlowable(width='100%', thickness=0.5, color=colors.grey, spaceBefore=4, spaceAfter=8))

        for table in test.get('tables', []):
            add_table(story, table[0], table[1])

        if not test['questions']:
            story.append(Paragraph('<i>(No questions extracted — check script.)</i>', styles['Body12']))
        for qi, q in enumerate(test['questions'], 1):
            story.append(Paragraph(f"<b>{qi}.</b> {esc(q['title'])}", styles['Q12']))
            for oi, opt in enumerate(q['options']):
                story.append(Paragraph(f"[ ] {letters[oi]}) {esc(opt)}", styles['Opt12']))
            story.append(Spacer(1, 2))
        story.append(Spacer(1, 8))
        story.append(Paragraph('— End of test —', styles['Small12']))
        story.append(PageBreak())

    def on_page(canvas, doc):
        canvas.saveState()
        canvas.setFont('ArialLike', 9)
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
    OUT2.parent.mkdir(parents=True, exist_ok=True)
    OUT2.write_bytes(OUT.read_bytes())
    print('Wrote', OUT, OUT.stat().st_size)
    print('Also', OUT2)


if __name__ == '__main__':
    main()
