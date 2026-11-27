#!/usr/bin/env python3
"""Validasi design JSON lalu bangun workbook Instructional Design ADDIE (.xlsx).
Mendukung openpyxl maupun pure-Python XML fallback bila openpyxl belum terinstal.
"""
import json, os, re, sys, zipfile
from xml.sax.saxutils import escape

HERE = os.path.dirname(os.path.abspath(__file__))
DIR = os.path.join(HERE, "..", "references", "competencies.json")
TEMPLATE_XLSX = os.path.join(HERE, "..", "assets", "example-TC113-L1.xlsx")
LEVEL_NAMES = {1: "Fundamental", 2: "Developing", 3: "Intermediate", 4: "Advanced", 5: "Mastery"}
LVL_FILL = {1: "FDEDEC", 2: "FBE3D6", 3: "FFF2CC", 4: "E2EFDA", 5: "DDEBF7"}

def norm(s):
    return re.sub(r"\s+", " ", (s or "")).strip().lower()

def as_text(v):
    if v is None:
        return ""
    if isinstance(v, list):
        return "\n".join(f"• {x}" for x in v)
    return str(v)

def validate(d):
    errs, warns = [], []
    directory = {c["code"]: c for c in json.load(open(DIR, encoding="utf-8"))}
    m = d.get("meta", {})
    comp = directory.get(m.get("competency_code"))
    if not comp:
        errs.append(f"Kode kompetensi '{m.get('competency_code')}' tidak ada di direktori.")
        return errs, warns
    if norm(m.get("competency_name")) != norm(comp["name"]):
        errs.append(f"Nama kompetensi tidak sesuai direktori: '{m.get('competency_name')}' vs '{comp['name']}'.")
    for lv in d.get("levels", []):
        n = lv.get("level")
        kbs = comp["levels"].get(str(n))
        if not kbs:
            errs.append(f"Level {n} tidak ada.")
            continue
        courses = lv.get("courses", [])
        if len(courses) != len(kbs):
            errs.append(f"Level {n}: {len(courses)} course, padahal key behaviour di direktori = {len(kbs)}.")
        for i, c in enumerate(courses):
            if i < len(kbs) and norm(c.get("key_behaviour")) != norm(kbs[i]):
                errs.append(f"Level {n} course {i+1}: key behaviour tidak verbatim dengan direktori (KB{i+1}).")
            t = c.get("topics", [])
            if len(t) != 3:
                errs.append(f"{c.get('course_code')}: harus 3 topik, ada {len(t)}.")
            for tp in t:
                ci = tp.get("core_information", "")
                if len(ci.split()) < 60:
                    warns.append(f"{c.get('course_code')} topik {tp.get('topic_no')}: core_information pendek ({len(ci.split())} kata).")
            if not c.get("elo"):
                errs.append(f"{c.get('course_code')}: ELO kosong.")
    return errs, warns

def col_letter(n):
    s = ""
    while n > 0:
        n, r = divmod(n - 1, 26)
        s = chr(65 + r) + s
    return s

def xml_cell(ref, val, style_idx=0):
    s_attr = f' s="{style_idx}"' if style_idx is not None else ""
    if isinstance(val, (int, float)) and not isinstance(val, bool):
        return f'<c r="{ref}"{s_attr} t="n"><v>{val}</v></c>'
    txt = escape(as_text(val))
    return f'<c r="{ref}"{s_attr} t="inlineStr"><is><t>{txt}</t></is></c>'

def make_sheet_xml(headers, rows, widths, level_col=None, freeze="A2", extra_rows=None, merges=None):
    max_col = max(len(headers), len(widths))
    total_rows = 1 + len(rows) + (len(extra_rows) if extra_rows else 0)
    dim_ref = f"A1:{col_letter(max_col)}{max(total_rows, 1)}"
    filter_ref = f"A1:{col_letter(len(headers))}{1 + len(rows)}"
    
    if freeze == "D2":
        pane_xml = '<pane xSplit="3" ySplit="1" topLeftCell="D2" activePane="bottomRight" state="frozen"/><selection pane="topRight"/><selection pane="bottomLeft"/><selection pane="bottomRight" activeCell="A1" sqref="A1"/>'
    elif freeze == "F2":
        pane_xml = '<pane xSplit="5" ySplit="1" topLeftCell="F2" activePane="bottomRight" state="frozen"/><selection pane="topRight"/><selection pane="bottomLeft"/><selection pane="bottomRight" activeCell="A1" sqref="A1"/>'
    elif freeze == "A2":
        pane_xml = '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A1" sqref="A1"/>'
    else:
        pane_xml = '<selection activeCell="A1" sqref="A1"/>'
    
    cols_xml = "".join(f'<col width="{w}" customWidth="1" min="{i}" max="{i}"/>' for i, w in enumerate(widths, 1))
    
    row_xmls = []
    # Header row (style 8 = bold white on red centered wrapped)
    h_cells = "".join(xml_cell(f"{col_letter(i)}1", h, 8) for i, h in enumerate(headers, 1))
    row_xmls.append(f'<row r="1" ht="32" customHeight="1">{h_cells}</row>')
    
    # Data rows
    for r_idx, r in enumerate(rows, 2):
        lvl = None
        if level_col is not None and level_col < len(r):
            try:
                lvl = int(str(r[level_col]).split()[0])
            except Exception:
                lvl = None
        # style 9..13 for level 1..5, else style 3 (wrapped thin border)
        st = (8 + lvl) if lvl in (1, 2, 3, 4, 5) else 3
        c_xml = "".join(xml_cell(f"{col_letter(c_idx)}{r_idx}", val, st) for c_idx, val in enumerate(r, 1))
        row_xmls.append(f'<row r="{r_idx}">{c_xml}</row>')
    
    if extra_rows:
        for r_num, ht, cells_list in extra_rows:
            ht_attr = f' ht="{ht}" customHeight="1"' if ht else ""
            c_xml = "".join(xml_cell(f"{col_letter(c_idx)}{r_num}", val, st) for c_idx, val, st in cells_list)
            row_xmls.append(f'<row r="{r_num}"{ht_attr}>{c_xml}</row>')
    
    merge_xml = ""
    if merges:
        m_items = "".join(f'<mergeCell ref="{m}"/>' for m in merges)
        merge_xml = f'<mergeCells count="{len(merges)}">{m_items}</mergeCells>'
    
    return (
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetPr><outlinePr summaryBelow="1" summaryRight="1"/><pageSetUpPr/></sheetPr>'
        f'<dimension ref="{dim_ref}"/>'
        f'<sheetViews><sheetView workbookViewId="0">{pane_xml}</sheetView></sheetViews>'
        '<sheetFormatPr baseColWidth="8" defaultRowHeight="15"/>'
        f'<cols>{cols_xml}</cols>'
        f'<sheetData>{"".join(row_xmls)}</sheetData>'
        f'<autoFilter ref="{filter_ref}"/>'
        f'{merge_xml}'
        '<pageMargins left="0.75" right="0.75" top="1" bottom="1" header="0.5" footer="0.5"/>'
        '</worksheet>'
    ), filter_ref

def build_pure_python(d, out):
    m = d["meta"]
    # Styles:
    # fills: 0=none, 1=gray125, 2=F2F2F2, 3=C00000, 4=L1(FDEDEC), 5=L2(FBE3D6), 6=L3(FFF2CC), 7=L4(E2EFDA), 8=L5(DDEBF7)
    # cellXfs:
    # 0: normal
    # 1: font 1 (14pt bold red)
    # 2: font 2 (bold), fill 2 (F2F2F2), border 1
    # 3: font 0, fill 0, border 1, wrap top
    # 4: font 3 (bold white), fill 3 (red), border 1, wrap top
    # 5: font 0, fill 6 (or level fill), border 1
    # 6: font 2 (bold), fill 0, border 1
    # 7: font 2 (bold), fill 0, border 0
    # 8: font 3 (bold white), fill 3 (red), border 1, center/center wrap
    # 9..13: font 0, fill 4..8 (L1..L5), border 1, wrap top
    # 14: font 0, fill 0, border 0, wrap top
    # 15: font 4 (bold red), fill 0, border 0
    styles_xml = (
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<numFmts count="0"/>'
        '<fonts count="5">'
        '<font><name val="Calibri"/><family val="2"/><color theme="1"/><sz val="11"/><scheme val="minor"/></font>'
        '<font><b val="1"/><color rgb="00C00000"/><sz val="14"/></font>'
        '<font><b val="1"/></font>'
        '<font><b val="1"/><color rgb="00FFFFFF"/></font>'
        '<font><b val="1"/><color rgb="00C00000"/></font>'
        '</fonts>'
        '<fills count="9">'
        '<fill><patternFill/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00F2F2F2"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00C00000"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00FDEDEC"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00FBE3D6"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00FFF2CC"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00E2EFDA"/></patternFill></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="00DDEBF7"/></patternFill></fill>'
        '</fills>'
        '<borders count="2">'
        '<border><left/><right/><top/><bottom/><diagonal/></border>'
        '<border><left style="thin"><color rgb="00BFBFBF"/></left><right style="thin"><color rgb="00BFBFBF"/></right><top style="thin"><color rgb="00BFBFBF"/></top><bottom style="thin"><color rgb="00BFBFBF"/></bottom></border>'
        '</borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="16">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="2" fillId="2" borderId="1" xfId="0"/>'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="6" borderId="1" xfId="0"/>'
        '<xf numFmtId="0" fontId="2" fillId="0" borderId="1" xfId="0"/>'
        '<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="3" fillId="3" borderId="1" applyAlignment="1" xfId="0"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="4" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="5" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="6" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="7" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="8" borderId="1" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" applyAlignment="1" xfId="0"><alignment vertical="top" wrapText="1"/></xf>'
        '<xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0"/>'
        '</cellXfs>'
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0" hidden="0"/></cellStyles>'
        '<tableStyles count="0" defaultTableStyle="TableStyleMedium9" defaultPivotStyle="PivotStyleLight16"/>'
        '</styleSheet>'
    )

    # Sheet 1: 0. Ringkasan
    title_str = m.get("title") or f"Instructional Design (ADDIE) — {m['competency_code']} {m['competency_name']}"
    info = [
        ("Kompetensi", f"{m['competency_code']} {m['competency_name']}"),
        ("Jenis", m.get("competency_type", "")),
        ("Sumber", f"{m.get('source','')}, hlm. PDF {m.get('page','')}"),
        ("Definisi", m.get("definition", "")),
        ("Level dalam cakupan", ", ".join(f"L{l['level']} {LEVEL_NAMES[l['level']]}" for l in d["levels"])),
        ("Target peserta", m.get("target_audience", "")),
        ("Konteks penyampaian", m.get("delivery_context", "")),
        ("Disusun oleh / tanggal", f"{m.get('prepared_by','')} / {m.get('date','')}"),
        ("Status", m.get("status", "DRAFT — perlu validasi SME sebelum dikembangkan menjadi materi")),
        ("Asumsi", as_text(m.get("assumptions", []))),
    ]
    s1_rows = [f'<row r="1">{xml_cell("A1", title_str, 1)}</row>']
    r = 3
    for k, v in info:
        s1_rows.append(f'<row r="{r}">{xml_cell(f"A{r}", k, 2)}{xml_cell(f"B{r}", v, 3)}</row>')
        r += 1
    r += 1
    heads = ["Level", "Jumlah course (= key behaviour)", "Jumlah topik", "Estimasi durasi (menit)"]
    s1_rows.append(f'<row r="{r}">' + "".join(xml_cell(f"{col_letter(i)}{r}", h, 4) for i, h in enumerate(heads, 1)) + '</row>')
    tc = tt = td = 0
    for lv in d["levels"]:
        r += 1
        nc = len(lv["courses"]); nt = sum(len(c["topics"]) for c in lv["courses"])
        dur = sum(int(c.get("duration_minutes") or 0) for c in lv["courses"])
        tc += nc; tt += nt; td += dur
        st = 8 + lv["level"]
        vals = [f"L{lv['level']} {LEVEL_NAMES[lv['level']]}", nc, nt, dur]
        s1_rows.append(f'<row r="{r}">' + "".join(xml_cell(f"{col_letter(i)}{r}", v, st) for i, v in enumerate(vals, 1)) + '</row>')
    r += 1
    vals = ["TOTAL", tc, tt, td]
    s1_rows.append(f'<row r="{r}">' + "".join(xml_cell(f"{col_letter(i)}{r}", v, 6) for i, v in enumerate(vals, 1)) + '</row>')
    r += 2
    s1_rows.append(f'<row r="{r}">{xml_cell(f"A{r}", "Isi workbook", 7)}</row>')
    for s in ["1. Analysis — profil peserta & key behaviour per level",
              "2. Design-Course — 1 key behaviour = 1 course, ELO, metode, prasyarat",
              "3. Design-Topik — 3 topik per course + ringkasan core information",
              "4. Development — format & deliverable konten per topik",
              "5. Implementation — urutan learning path & mekanisme penyampaian",
              "6. Evaluation — blueprint asesmen per course + Kirkpatrick",
              "7. Verifikasi — hal yang wajib dicek SME / requester"]:
        r += 1
        s1_rows.append(f'<row r="{r}">{xml_cell(f"A{r}", s, 0)}</row>')
    sheet1_xml = (
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<sheetPr><outlinePr summaryBelow="1" summaryRight="1"/><pageSetUpPr/></sheetPr>'
        f'<dimension ref="A1:D{r}"/>'
        '<sheetViews><sheetView workbookViewId="0"><selection activeCell="A1" sqref="A1"/></sheetView></sheetViews>'
        '<sheetFormatPr baseColWidth="8" defaultRowHeight="15"/>'
        '<cols><col width="26" customWidth="1" min="1" max="1"/><col width="100" customWidth="1" min="2" max="2"/><col width="14" customWidth="1" min="3" max="3"/><col width="22" customWidth="1" min="4" max="4"/></cols>'
        f'<sheetData>{"".join(s1_rows)}</sheetData>'
        '<pageMargins left="0.75" right="0.75" top="1" bottom="1" header="0.5" footer="0.5"/>'
        '</worksheet>'
    )

    # Sheet 2: 1. Analysis
    rows2 = []
    for lv in d["levels"]:
        for c in lv["courses"]:
            rows2.append([f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], c["key_behaviour"],
                          lv.get("entry_assumption", ""), lv.get("exit_profile", ""), c.get("performance_context", "")])
    sheet2_xml, f2 = make_sheet_xml(
        ["Level", "Kode course", "Key behaviour (verbatim direktori)", "Asumsi kondisi awal peserta", "Profil setelah lulus level", "Konteks kinerja di pekerjaan"],
        rows2, [16, 16, 60, 40, 40, 45], level_col=0, freeze="A2"
    )

    # Sheet 3: 2. Design-Course
    rows3 = []
    for lv in d["levels"]:
        for c in lv["courses"]:
            rows3.append([f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], c["course_title"], c["key_behaviour"],
                          c["elo"], c.get("bloom", ""), " | ".join(f"{t['topic_no']}. {t['title']}" for t in c["topics"]),
                          c.get("method", ""), c.get("prerequisite", ""), c.get("duration_minutes", "")])
    sheet3_xml, f3 = make_sheet_xml(
        ["Level", "Kode course", "Judul course", "Key behaviour", "Enabling/Course Learning Objective (ELO)", "Ranah Bloom", "Topik", "Strategi/metode belajar", "Prasyarat", "Durasi (menit)"],
        rows3, [16, 16, 34, 45, 50, 16, 50, 34, 28, 11], level_col=0, freeze="D2"
    )

    # Sheet 4: 3. Design-Topik
    rows4 = []
    for lv in d["levels"]:
        for c in lv["courses"]:
            for t in c["topics"]:
                rows4.append([f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], c["course_title"], t["topic_no"],
                              t["title"], t.get("tlo", ""), t["core_information"], t.get("key_points", []),
                              t.get("key_terms", []), t.get("example_context", ""), t.get("reference_suggestion", ""),
                              t.get("sme_notes", "")])
    sheet4_xml, f4 = make_sheet_xml(
        ["Level", "Kode course", "Judul course", "No", "Judul topik", "Topic Learning Objective", "Ringkasan core information", "Poin kunci", "Istilah kunci", "Contoh/kasus kontekstual", "Arah referensi (wajib diverifikasi)", "Catatan untuk SME"],
        rows4, [14, 15, 28, 5, 30, 40, 80, 50, 28, 40, 34, 34], level_col=0, freeze="F2"
    )

    # Sheet 5: 4. Development
    rows5 = []
    for lv in d["levels"]:
        for c in lv["courses"]:
            for t in c["topics"]:
                rows5.append([f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], t["topic_no"], t["title"],
                              t.get("formats", []), t.get("duration_minutes", ""), t.get("development_notes", ""),
                              t.get("developer", "Internal / Vendor / SME (tentukan)")])
    sheet5_xml, f5 = make_sheet_xml(
        ["Level", "Kode course", "No", "Topik", "Format konten yang disarankan", "Durasi (menit)", "Catatan pengembangan", "Pengembang"],
        rows5, [14, 15, 5, 34, 40, 11, 50, 26], level_col=0, freeze="A2"
    )

    # Sheet 6: 5. Implementation
    imp = d.get("implementation", {})
    rows6 = []
    seq = 0
    for lv in d["levels"]:
        for c in lv["courses"]:
            seq += 1
            rows6.append([seq, f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], c["course_title"],
                          c.get("prerequisite", ""), c.get("delivery_mode", imp.get("delivery_mode", "")),
                          c.get("duration_minutes", "")])
    extra6, merges6 = [], []
    r6 = 1 + len(rows6) + 2
    for k, lab in [("delivery_mode", "Mode penyampaian umum"), ("sequence_note", "Logika urutan"), ("gating", "Aturan kelulusan / gating"),
                   ("platform", "Platform"), ("facilitation", "Fasilitasi / pendampingan"), ("notes", "Catatan")]:
        if imp.get(k):
            extra6.append((r6, 45, [(1, lab, 7), (3, as_text(imp[k]), 14)]))
            merges6.append(f"C{r6}:F{r6}")
            r6 += 1
    sheet6_xml, f6 = make_sheet_xml(
        ["Urutan", "Level", "Kode course", "Judul course", "Prasyarat / gating", "Mode penyampaian", "Durasi (menit)"],
        rows6, [8, 16, 16, 40, 34, 34, 11], level_col=1, freeze="A2", extra_rows=extra6, merges=merges6
    )

    # Sheet 7: 6. Evaluation
    rows7 = []
    for lv in d["levels"]:
        for c in lv["courses"]:
            a = c.get("assessment", {})
            rows7.append([f"{lv['level']} {LEVEL_NAMES[lv['level']]}", c["course_code"], c["elo"], a.get("type", ""),
                          a.get("item_count", ""), a.get("cognitive_level", ""), a.get("sample_item", ""),
                          a.get("passing_criteria", ""), a.get("on_the_job_indicator", "")])
    extra7, merges7 = [], []
    kp = d.get("evaluation", {}).get("kirkpatrick", {})
    r7 = 1 + len(rows7) + 2
    if kp:
        extra7.append((r7, None, [(1, "Rencana evaluasi program (Kirkpatrick)", 15)]))
        r7 += 1
        for k in ["L1", "L2", "L3", "L4"]:
            if kp.get(k):
                extra7.append((r7, 40, [(1, k, 7), (2, as_text(kp[k]), 14)]))
                merges7.append(f"B{r7}:G{r7}")
                r7 += 1
    sheet7_xml, f7 = make_sheet_xml(
        ["Level", "Kode course", "ELO yang diukur", "Bentuk asesmen", "Jumlah butir", "Tingkat kognitif soal", "Contoh butir/tugas", "Kriteria lulus", "Indikator perilaku di pekerjaan (Kirkpatrick L3)"],
        rows7, [14, 15, 45, 28, 10, 22, 55, 22, 45], level_col=0, freeze="A2", extra_rows=extra7, merges=merges7
    )

    # Sheet 8: 7. Verifikasi
    rows8 = [[i, v.get("item", ""), v.get("reason", ""), v.get("owner", "SME"), "Belum"]
             for i, v in enumerate(d.get("verification", []), 1)]
    sheet8_xml, f8 = make_sheet_xml(
        ["No", "Yang perlu dicek", "Alasan", "PIC", "Status"],
        rows8, [5, 60, 60, 16, 12], level_col=None, freeze="A2"
    )

    sheets_map = {
        "xl/worksheets/sheet1.xml": sheet1_xml,
        "xl/worksheets/sheet2.xml": sheet2_xml,
        "xl/worksheets/sheet3.xml": sheet3_xml,
        "xl/worksheets/sheet4.xml": sheet4_xml,
        "xl/worksheets/sheet5.xml": sheet5_xml,
        "xl/worksheets/sheet6.xml": sheet6_xml,
        "xl/worksheets/sheet7.xml": sheet7_xml,
        "xl/worksheets/sheet8.xml": sheet8_xml,
        "xl/styles.xml": styles_xml,
    }

    with zipfile.ZipFile(TEMPLATE_XLSX, "r") as zin:
        with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zout:
            for item in zin.infolist():
                if item.filename in sheets_map:
                    zout.writestr(item.filename, sheets_map[item.filename].encode("utf-8"))
                else:
                    zout.writestr(item, zin.read(item.filename))

if __name__ == "__main__":
    if len(sys.argv) < 3:
        print(__doc__); sys.exit(2)
    d = json.load(open(sys.argv[1], encoding="utf-8"))
    errs, warns = validate(d)
    for w in warns:
        print("PERINGATAN:", w)
    if errs:
        for e in errs:
            print("ERROR:", e)
        sys.exit(1)
    if sys.argv[2] == "--validate-only":
        print("VALID"); sys.exit(0)
    build_pure_python(d, sys.argv[2])
    print("OK ->", sys.argv[2])
