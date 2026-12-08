"""Turn CL_Orals_QnA.docx into js/cases-qna.js: one or more simulator cases per section, each question an
'open' step (say it, reveal the model answer, mark yourself). Usage: python3 -I tools/build-qna.py CL_Orals_QnA.docx js/cases-qna.js (needs python-docx)"""
import sys, re, json, html
import docx
from docx.table import Table
from docx.text.paragraph import Paragraph

SRC, OUT = sys.argv[1], sys.argv[2]
d = docx.Document(SRC)

# section number -> (short title, case category, default topic, patient line)
SECT = {
    0: ('Key numbers', 'soft', None),
    1: ('History & patient selection', 'soft', 'history'),
    2: ('Converting the spectacle Rx', 'soft', 'rx'),
    3: ('Lens selection & product knowledge', 'soft', 'lenschoice'),
    4: ('Soft fit assessment & LARS', 'soft', 'fitting'),
    5: ('Solutions, lens care & swimming', 'aftercare', 'care'),
    6: ('Complications', 'aftercare', 'complications'),
    7: ('Extended wear', 'ew', 'ew'),
    8: ('RGP fitting principles', 'rgp', 'rgp'),
    9: ('SAM-FAP & RGP power', 'rgp', 'rgp'),
    10: ('Toric RGPs, bitorics & Mandell-Moore', 'rgp', 'rgp'),
    11: ('Keratoconus', 'specialty', 'specialty'),
    12: ('RGP indications, materials & care', 'rgp', 'rgp'),
    13: ('Presbyopia options', 'presbyopia', 'presbyopia'),
    14: ('Optics & specialty lenses', 'specialty', 'rx'),
    15: ('Why X over Y?', 'soft', None),
    16: ('Highly specific probes', 'aftercare', None),
    17: ('Student answers that were wrong', 'aftercare', None),
}
# Keyword topic classifier for mixed sections (first match wins).
KW = [
    ('complications', r'SEAL'),
    ('rgp', r'\bRGP|rigid|BOZR|SAM-?FAP|bitoric|tear lens|fluorescein pattern|Mandell|\bBST\b|\bFST\b|\bSPE\b|\bCPE\b|\bOZD\b|edge lift|3 and 9|MeniCare|Boston'),
    ('fitting', r'LARS|rotat|movement|push-?up|\blag\b|limbal|centration|\bfit\b|refit|tight|loose|\bBC\b|\bsag\b|toric mark|clock|\bmark\b|diameter|\bTD\b|fluorescein'),
    ('presbyopia', r'presbyop|multifocal|monovision|\badds?\b|dominan'),
    ('lifestyle', r'swim|\bpool\b|sea water|\bsport|travel|beach|Fiji|goggles'),
    ('specialty', r'scleral lens|keratoconus|\bKC\b|\bcone\b|scleral|ortho-?k|myopia control|MiSight|Rose K|graft|irregular'),
    ('complications', r'hypoxi|infiltrat|\bMK\b|keratitis|CLPC|CLPU|CLARE|SEAL|staining|neovasc|\bNV\b|oedema|microcyst|polymegeth|ulcer|red eye|SICS|complication|swelling'),
    ('ew', r'extended wear|\bEW\b|overnight|sleep|Night ?& ?Day|N&D|continuous|closed-eye|Holden'),
    ('care', r'solution|PureMoist|Opti-Free|Biotrue|peroxide|H2O2|AOSEPT|\bMPS\b|Acanthamoeba|\bcysts?\b|\brub\b|\bcase\b|disinfect|swim|tap water|Polyquad|biguanide|Aldox|soak|goggles'),
    ('materials', r'modulus|\bDk\b|Dk/t|silicone hydrogel|SiHy|hydrogel|water content|% water|material|wettab|oxygen|acrylate'),
    ('rx', r'vertex|convert|power cross|\bcyl\b|\bDC\b|axis|optic|magnif|prism|Prentice|anisometrop|accommodat|convergen|BVD|over-refraction|specs'),
    ('lenschoice', r'daily|monthly|\bDDs?\b|MyDay|Acuvue|Biofinity|Dailies|which lens|modality'),
    ('history', r'history|occupation|hobb|diabet|allerg|medicat|hygiene|teach|collection|prescription|glaucoma|drops'),
]

LIFE = dict(KW)['lifestyle']


def topic_for(sec, q, a):
    t = SECT[sec][2]
    if sec in (1, 5, 7) and re.search(LIFE, q, re.I):
        return 'lifestyle'
    if t and sec not in (14,):
        return t
    for name, pat in KW:
        if re.search(pat, q, re.I):
            return name
    if t:
        return t
    for name, pat in KW:
        if re.search(pat, a, re.I):
            return name
    return t or 'lenschoice'


COMMON = {'Daily', 'Monthly', 'Silicone', 'Hydrogel', 'Low', 'High', 'Hydrogen', 'Toric', 'Prescription', 'Refit',
          'Spherical', 'Multifocal', 'Monovision', 'Soft', 'Modified', 'Rigid', 'Distance', 'Type', 'Actives', 'Min', 'Lenses',
          'Choose', 'Watch', 'Material', 'Modulus', 'Range', 'Other', 'Usual', 'Thinnest', 'Myopia', 'Scleral', 'Translating'}


def lower1(w):
    return w[0].lower() + w[1:] if w.split(' ')[0] in COMMON else w


def run_html(r):
    t = html.escape(r.text, quote=False)
    if not t:
        return ''
    if r.bold:
        t = f'<b>{t}</b>'
    if r.italic:
        t = f'<i>{t}</i>'
    return t


def para_html(p):
    out = []
    for item in p.iter_inner_content():
        if hasattr(item, 'runs') and not hasattr(item, 'bold'):  # hyperlink
            out.extend(run_html(r) for r in item.runs)
        else:
            out.append(run_html(item))
    s = ''.join(out).replace('</b><b>', '').replace('</i><i>', '').replace('\n', '<br>')
    return s.strip()


def is_list(p):
    return p.style.name.startswith('List') or p._p.pPr is not None and p._p.pPr.numPr is not None


def cell_html(cell):
    parts, items = [], []
    for p in cell.paragraphs:
        h = para_html(p)
        if not h:
            continue
        if is_list(p):
            items.append(f'<li>{h}</li>')
            continue
        if items:
            parts.append('<ul>' + ''.join(items) + '</ul>'); items = []
        parts.append(f'<p>{h}</p>')
    if items:
        parts.append('<ul>' + ''.join(items) + '</ul>')
    return '\n'.join(parts)


def text(cell):
    return re.sub(r'\s+', ' ', ' '.join(p.text for p in cell.paragraphs)).strip()


def uniq_cells(row):
    seen, out = set(), []
    for c in row.cells:
        if id(c._tc) in seen:
            continue
        seen.add(id(c._tc)); out.append(c)
    return out


def dl(headers, cells):
    rows = ''.join(f'<tr><td><b>{html.escape(h)}</b></td><td>{cell_html(c) or "—"}</td></tr>' for h, c in zip(headers, cells))
    return f'<div class="tablewrap"><table class="t">{rows}</table></div>'


def whole_table(t):
    rows = []
    for i, r in enumerate(t.rows):
        tag = 'th' if i == 0 else 'td'
        rows.append('<tr>' + ''.join(f'<{tag}>{cell_html(c)}</{tag}>' for c in uniq_cells(r)) + '</tr>')
    return f'<div class="tablewrap"><table class="t">{"".join(rows)}</table></div>'


sections = {}  # sec -> {'note': str, 'qs': [(q, model_html)]}
sec, last_caption = None, ''
for el in d.element.body.iterchildren():
    tag = el.tag.split('}')[1]
    if tag == 'p':
        p = Paragraph(el, d)
        txt = p.text.strip()
        if not txt:
            continue
        m = re.match(r'(\d+)\.\s', txt)
        if p.style.name.startswith('Heading 2') and m:
            sec = int(m.group(1)); sections[sec] = {'note': '', 'qs': []}; last_caption = ''
        elif p.style.name.startswith('Heading 1'):
            sec = None
        elif sec is not None:
            if not sections[sec]['note']:
                sections[sec]['note'] = txt
            else:
                last_caption = txt
        continue
    if tag != 'tbl' or sec is None:
        continue
    caption, last_caption = last_caption, ''
    t = Table(el, d)
    rows = [uniq_cells(r) for r in t.rows]
    ncol = len(rows[0])
    head = [text(c) for c in rows[0]]
    qs = sections[sec]['qs']
    if sec == 0:  # key numbers: What | Number | What | Number
        for r in rows[1:]:
            for k in range(0, len(r), 2):
                if text(r[k]):
                    qs.append((f'Key number: {text(r[k])}?', cell_html(r[k + 1])))
    elif head[:2] == ['Why choose…', 'Answer']:
        for r in rows[1:]:
            w = lower1(text(r[0]))
            qs.append((f'Why choose {w}?', cell_html(r[1])))
    elif head[:3] == ['She asks', 'Then probes', 'Answer she wanted']:
        for r in rows[1:]:
            pr = text(r[1]).strip()
            qs.append((f'"{text(r[0]).rstrip("?")}?"' + (f' Then she probes: {pr}' if pr not in ('', '—', '-') else ''), cell_html(r[2])))
    elif head[:2] == ['What a student said', 'What to say instead']:
        for r in rows[1:]:
            qs.append((f'A student said: "{text(r[0])}". What should you say instead?', cell_html(r[1])))
    elif 'Mandell-Moore' in caption:
        qs.append(('Mandell-Moore BOZR guide: how much flatter than K do you fit each meridian, by corneal toricity?', whole_table(t)))
    elif any(h in ('Lens', 'Product', 'Parameter', 'Stage', 'Option', 'Corneal cyl (ΔK)') for h in head[:1]):
        k0 = head[0]
        for r in rows[1:]:
            name = text(r[0])
            rest = ', '.join(lower1(h) for h in head[1:])
            if k0 == 'Corneal cyl (ΔK)':
                q = f'Corneal cyl {name}, {text(r[1]).lower()}: which RGP design, how does it correct, and how is it stabilised?'
                qs.append((q, dl(head[2:], r[2:])))
                continue
            if k0 == 'Stage':
                q = f'Amsler-Krumeich stage {name} keratoconus: {rest}?'
            elif k0 == 'Parameter':
                q = f'RGP {name}: what change steepens the fit, what flattens it, and the rule to remember?'
            elif k0 == 'Option':
                q = f'Presbyopia option, {lower1(name)}: how does it work, who suits it, downsides, and a named lens?'
            else:
                q = f'{name}: {rest}?'
            qs.append((q, dl(head[1:], r[1:])))
    elif ncol == 3 or ncol == 2:  # grid: question row then answer row
        for i in range(0, len(rows) - 1, 2):
            for qc, ac in zip(rows[i], rows[i + 1]):
                q = text(qc)
                if q:
                    qs.append((q, cell_html(ac)))
    else:
        print('skipped table in section', sec, head, file=sys.stderr)

CHUNK = 12
cases = []
total = 0
for s, data in sorted(sections.items()):
    title, cat, _ = SECT[s]
    qs = data['qs']
    n = max(1, -(-len(qs) // CHUNK))
    size = -(-len(qs) // n)
    for part in range(n):
        chunk = qs[part * size:(part + 1) * size]
        steps = []
        for q, a in chunk:
            plain = re.sub('<[^>]+>', ' ', a)
            q = q.strip()
            if not re.search(r'[?.!:"]$', q) and not q.startswith(('🎤', '⭐')):
                q += '?'
            steps.append({'phase': title, 'topic': topic_for(s, q, plain), 'type': 'open', 'q': q, 'good': '', 'bad': '', 'model': a})
        total += len(steps)
        cases.append({
            'id': f'qna-{s:02d}' + (f'-{part + 1}' if n > 1 else ''),
            'cat': cat,
            'source': 'Q&A doc · Dec 2026',
            'title': f'{s}. {title}' + (f' ({part + 1} of {n})' if n > 1 else ''),
            'theme': f'{len(steps)} practice questions · say it out loud, reveal, mark yourself',
            'patient': data['note'] or 'Practice questions from the CL Orals Q&A doc.',
            'spec': {},
            'steps': steps,
        })

head = '''/* Practice Q&A from "CL_Orals_QnA.docx" (OPTM8521 supplementary oral, updated 8 December 2026).
 * Generated from the doc: one case per section (long sections split into parts of up to 12), each question
 * an open step: answer out loud, reveal the doc's answer, then mark yourself. Source starts with "Q&A doc" so
 * these sit under their own "Q&A doc" source in the simulator and stay out of Ocumon fights and rarity counts.
 * Patient line = the section's tip from the doc. ⭐ = high-yield, ⚠️ = a correction to a wrong student answer.
 */
window.CASES = window.CASES || [];

window.CASES.push(
'''
body = ',\n'.join('  ' + json.dumps(c, ensure_ascii=False, indent=2).replace('\n', '\n  ') for c in cases)
open(OUT, 'w').write(head + body + ',\n);\n')
print(f'{len(cases)} cases, {total} questions', file=sys.stderr)
for c in cases:
    print(c['id'], len(c['steps']), {s['topic'] for s in c['steps']}, file=sys.stderr)
