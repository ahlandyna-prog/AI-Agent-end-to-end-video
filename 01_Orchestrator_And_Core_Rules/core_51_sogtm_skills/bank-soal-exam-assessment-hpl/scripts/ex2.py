import openpyxl, glob, os, sys, re

def norm(x): return str(x).strip() if x is not None else ''

def extract(f):
    wb = openpyxl.load_workbook(f)
    out = []
    if 'Multiple Choice Single Answer' in wb.sheetnames:
        ws = wb['Multiple Choice Single Answer']
        for r in ws.iter_rows(min_row=2, values_only=True):
            if not r or not r[1] or not r[2]: continue
            out.append({'q': norm(r[1]), 'a': norm(r[2]),
                        'o': [norm(r[3]), norm(r[4]), norm(r[5]), norm(r[6])],
                        'qen': norm(r[8]) if len(r) > 8 else '',
                        'oen': [norm(r[9]), norm(r[10]), norm(r[11]), norm(r[12])] if len(r) > 12 else []})
        if out: return out
    for ws in wb.worksheets:
        rows = [list(r) for r in ws.iter_rows(values_only=True)]
        hr = None
        for i, r in enumerate(rows[:8]):
            h = [norm(x) for x in r]
            qi = [j for j, x in enumerate(h) if 'Question' in x or x == 'Pertanyaan']
            ai = [j for j, x in enumerate(h) if x in ('Answer', 'Kunci', 'Jawaban', 'Kunci Jawaban', 'Jawaban Benar')]
            oi = [j for j, x in enumerate(h) if x.startswith('Option A') or x.replace('\n',' ').strip() in ('A', 'Opsi A', 'Pilihan A', 'Answer Option A', 'Option A', 'Jawaban A')]
            if qi and ai and oi:
                hr, QI, AI, OI = i, qi[0], ai[0], oi[0]; break
        if hr is None: continue
        for r in rows[hr+1:]:
            if not r or QI >= len(r) or not r[QI] or not r[AI]: continue
            out.append({'q': norm(r[QI]), 'a': norm(r[AI]).upper()[:1],
                        'o': [norm(r[OI+k]) if OI+k < len(r) else '' for k in range(4)],
                        'qen': '', 'oen': []})
    return out
