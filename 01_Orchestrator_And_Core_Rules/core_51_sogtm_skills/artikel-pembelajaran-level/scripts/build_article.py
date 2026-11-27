#!/usr/bin/env python3
"""Bangun artikel pembelajaran .docx dari JSON (mendukung python-docx maupun pure-Python OpenXML).

Pemakaian:
  python3 build_article.py artikel.json output.docx
  python3 build_article.py --count artikel.json
"""
import json, os, re, sys, zipfile
from xml.sax.saxutils import escape

PRIMARY_HEX = "B01E23"
DARK_HEX = "222222"
MUTED_HEX = "666666"
FONT = "Calibri"

def count_words(data):
    txt = [data.get("title", "")]
    for b in data.get("blocks", []):
        if "text" in b: txt.append(b["text"])
        txt += b.get("items", [])
        for row in b.get("rows", []): txt += [str(x) for x in row]
    return len(re.findall(r"\w+", " ".join(txt)))

def _w_runs(text, size_pt=11, color_hex=DARK_HEX, bold=False, italic=False):
    out = []
    sz_val = int(round(size_pt * 2))
    for part in re.split(r"(\*\*[^*]+\*\*|\*[^*]+\*)", str(text or "")):
        if not part:
            continue
        b, i = bold, italic
        if part.startswith("**") and part.endswith("**"):
            part, b = part[2:-2], True
        elif part.startswith("*") and part.endswith("*") and len(part) > 1:
            part, i = part[1:-1], True
        rPr = [
            f'<w:rFonts w:ascii="{FONT}" w:hAnsi="{FONT}" w:cs="{FONT}"/>',
            f'<w:color w:val="{color_hex}"/>',
            f'<w:sz w:val="{sz_val}"/><w:szCs w:val="{sz_val}"/>'
        ]
        if b: rPr.append("<w:b/>")
        if i: rPr.append("<w:i/>")
        out.append(f'<w:r><w:rPr>{"".join(rPr)}</w:rPr><w:t xml:space="preserve">{escape(part)}</w:t></w:r>')
    return "".join(out)

def _w_para(text, size_pt=11, color_hex=DARK_HEX, bold=False, italic=False, align=None, before_pt=0, after_pt=8, bottom_border=False, left_cm=0, first_cm=0, bullet_prefix=None):
    pPr = []
    before_tw = int(round(before_pt * 20))
    after_tw = int(round(after_pt * 20))
    pPr.append(f'<w:spacing w:before="{before_tw}" w:after="{after_tw}" w:line="276" w:lineRule="auto"/>')
    if align:
        pPr.append(f'<w:jc w:val="{align}"/>')
    if left_cm or first_cm:
        left_tw = int(round(left_cm * 567))
        if first_cm < 0:
            hang_tw = int(round(abs(first_cm) * 567))
            pPr.append(f'<w:ind w:left="{left_tw}" w:hanging="{hang_tw}"/>')
        else:
            first_tw = int(round(first_cm * 567))
            pPr.append(f'<w:ind w:left="{left_tw}" w:firstLine="{first_tw}"/>')
    if bottom_border:
        pPr.append(f'<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="{PRIMARY_HEX}"/></w:pBdr>')
    full_text = (bullet_prefix + text) if bullet_prefix else text
    runs = _w_runs(full_text, size_pt=size_pt, color_hex=color_hex, bold=bold, italic=italic)
    return f'<w:p><w:pPr>{"".join(pPr)}</w:pPr>{runs}</w:p>'

def _w_boxed(title, text, fill_hex="F6E7E8"):
    paras = []
    if title:
        paras.append(_w_para(title.upper(), size_pt=9.5, color_hex=PRIMARY_HEX, bold=True, after_pt=3))
    paras.append(_w_para(text, size_pt=10.5, color_hex=DARK_HEX, after_pt=4))
    return (
        '<w:tbl>'
        '<w:tblPr><w:tblW w:w="9300" w:type="dxa"/><w:jc w:val="center"/>'
        '<w:tblCellMar><w:top w:w="140" w:type="dxa"/><w:left w:w="180" w:type="dxa"/><w:bottom w:w="140" w:type="dxa"/><w:right w:w="180" w:type="dxa"/></w:tblCellMar>'
        '</w:tblPr>'
        '<w:tblGrid><w:gridCol w:w="9300"/></w:tblGrid>'
        f'<w:tr><w:tc><w:tcPr><w:tcW w:w="9300" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="{fill_hex}"/></w:tcPr>{"".join(paras)}</w:tc></w:tr>'
        '</w:tbl>'
        + _w_para("", after_pt=2)
    )

def _w_table(headers, rows, caption_txt=None, is_identity=False):
    ncols = max(len(headers), 1)
    col_w = 9300 // ncols
    grid = "".join(f'<w:gridCol w:w="{col_w}"/>' for _ in range(ncols))
    trs = []
    # Header row
    h_tcs = []
    for h in headers:
        h_p = _w_para(str(h), size_pt=9 if is_identity else 10, color_hex="FFFFFF", bold=True, after_pt=2)
        h_tcs.append(f'<w:tc><w:tcPr><w:tcW w:w="{col_w}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="{PRIMARY_HEX}"/></w:tcPr>{h_p}</w:tc>')
    trs.append(f'<w:tr>{"".join(h_tcs)}</w:tr>')
    # Data rows
    for r_idx, row in enumerate(rows, 1):
        fill = "F7F7F7" if (is_identity or r_idx % 2 == 0) else "FFFFFF"
        r_tcs = []
        for v in row:
            r_p = _w_para(str(v), size_pt=10, color_hex=DARK_HEX, bold=is_identity, after_pt=2)
            r_tcs.append(f'<w:tc><w:tcPr><w:tcW w:w="{col_w}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="{fill}"/></w:tcPr>{r_p}</w:tc>')
        trs.append(f'<w:tr>{"".join(r_tcs)}</w:tr>')
    borders = (
        '<w:tblBorders>'
        '<w:top w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:left w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:right w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '<w:insideV w:val="single" w:sz="4" w:space="0" w:color="CCCCCC"/>'
        '</w:tblBorders>'
    )
    tbl_xml = (
        '<w:tbl>'
        f'<w:tblPr><w:tblW w:w="9300" w:type="dxa"/><w:jc w:val="center"/>{borders}'
        '<w:tblCellMar><w:top w:w="100" w:type="dxa"/><w:left w:w="140" w:type="dxa"/><w:bottom w:w="100" w:type="dxa"/><w:right w:w="140" w:type="dxa"/></w:tblCellMar>'
        '</w:tblPr>'
        f'<w:tblGrid>{grid}</w:tblGrid>'
        f'{"".join(trs)}'
        '</w:tbl>'
    )
    if caption_txt:
        return tbl_xml + _w_para(caption_txt, size_pt=9.5, color_hex=MUTED_HEX, italic=True, align="center", before_pt=4, after_pt=12)
    return tbl_xml + _w_para("", after_pt=2)

def build_pure_docx(data, out):
    body_items = []
    level = int(data.get("level", 1))
    if data.get("unit"):
        body_items.append(_w_para(data["unit"], size_pt=9, color_hex=MUTED_HEX, bold=True, after_pt=2, bottom_border=True))
    label = data.get("label") or ("STUDI KASUS PEMBELAJARAN" if level == 3 else "BAHAN PEMBELAJARAN | ARTIKEL")
    body_items.append(_w_para(label, size_pt=9.5, color_hex=PRIMARY_HEX, bold=True, before_pt=10, after_pt=4))
    body_items.append(_w_para(data["title"], size_pt=22, color_hex=DARK_HEX, bold=True, after_pt=4))
    if data.get("subtitle"):
        body_items.append(_w_para(data["subtitle"], size_pt=13, color_hex=MUTED_HEX, after_pt=2))
    if data.get("context_line"):
        body_items.append(_w_para(data["context_line"], size_pt=9.5, color_hex=MUTED_HEX, italic=True, after_pt=10))
    ident = data.get("identity") or {}
    if ident:
        body_items.append(_w_table(list(ident.keys()), [list(ident.values())], is_identity=True))
    if data.get("elo"):
        body_items.append(_w_boxed("Enabling Learning Objective (ELO)", data["elo"], fill_hex="F6E7E8"))
    for blk in data.get("blocks", []):
        t = blk["type"]
        if t == "paragraph":
            body_items.append(_w_para(blk["text"], size_pt=11, color_hex=DARK_HEX, align="both", after_pt=8))
        elif t == "heading":
            lv = blk.get("level", 1)
            body_items.append(_w_para(blk["text"], size_pt=15 if lv == 1 else 12.5, color_hex=PRIMARY_HEX if lv == 1 else DARK_HEX, bold=True, before_pt=12 if lv == 1 else 8, after_pt=6))
        elif t == "bullets":
            for it in blk["items"]:
                body_items.append(_w_para(it, size_pt=11, color_hex=DARK_HEX, left_cm=0.75, first_cm=-0.4, bullet_prefix="•  ", after_pt=4))
        elif t == "numbered":
            for idx, it in enumerate(blk["items"], 1):
                body_items.append(_w_para(it, size_pt=11, color_hex=DARK_HEX, left_cm=0.75, first_cm=-0.4, bullet_prefix=f"{idx}.  ", after_pt=4))
        elif t == "note":
            body_items.append(_w_boxed(blk.get("title", "Catatan"), blk["text"], fill_hex="F2F2F2"))
        elif t == "table":
            body_items.append(_w_table(blk["headers"], blk["rows"], caption_txt=blk.get("caption")))
    refs = data.get("references") or []
    if refs:
        r_title = data.get("references_title") or ("Daftar Pustaka" if level == 3 else "Referensi")
        body_items.append(_w_para(r_title, size_pt=15, color_hex=PRIMARY_HEX, bold=True, before_pt=14, after_pt=6))
        for r in sorted(refs, key=lambda s: s.lower()):
            body_items.append(_w_para(r, size_pt=10.5, color_hex=DARK_HEX, left_cm=1.0, first_cm=-1.0, after_pt=6))
    # A4 page: 21cm x 29.7cm = 11906 x 16838 dxa; margins 2.3cm (1304 dxa) left/right, 2.2cm (1247 dxa) top/bottom
    sect_pr = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1247" w:right="1304" w:bottom="1247" w:left="1304" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr>'
    doc_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        f'<w:body>{"".join(body_items)}{sect_pr}</w:body>'
        '</w:document>'
    )
    content_types = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
        '<Default Extension="xml" ContentType="application/xml"/>'
        '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
        '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
        '</Types>'
    )
    rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        '</Relationships>'
    )
    doc_rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
        '</Relationships>'
    )
    styles_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
        '<w:style w:type="paragraph" w:default="1" w:styleId="Normal">'
        '<w:name w:val="Normal"/>'
        f'<w:rPr><w:rFonts w:ascii="{FONT}" w:hAnsi="{FONT}" w:cs="{FONT}"/><w:sz w:val="22"/><w:szCs w:val="22"/></w:rPr>'
        '</w:style>'
        '</w:styles>'
    )
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", content_types.encode("utf-8"))
        zf.writestr("_rels/.rels", rels.encode("utf-8"))
        zf.writestr("word/_rels/document.xml.rels", doc_rels.encode("utf-8"))
        zf.writestr("word/styles.xml", styles_xml.encode("utf-8"))
        zf.writestr("word/document.xml", doc_xml.encode("utf-8"))

if __name__ == "__main__":
    a = sys.argv[1:]
    if a and a[0] == "--count":
        d = json.load(open(a[1], encoding="utf-8")); print(f"Jumlah kata isi: {count_words(d)}"); sys.exit()
    if len(a) != 2:
        print(__doc__); sys.exit(1)
    d = json.load(open(a[0], encoding="utf-8")); d["_base"] = os.path.dirname(os.path.abspath(a[0]))
    os.makedirs(os.path.dirname(os.path.abspath(a[1])), exist_ok=True)
    build_pure_docx(d, a[1])
    print(f"OK: {a[1]} ({count_words(d)} kata isi)")
