#!/usr/bin/env python3
"""Bangun script produksi + naskah VO (md & docx) dari JSON.
Pemakaian: python build_outputs.py script.json --out OUTDIR [--split] [--no-docx]
Skema JSON: lihat references/output-format.md"""
import json, os, sys, argparse

def esc(s):
    return s.replace("|", "\\|")

def header_md(d, title):
    h = f"# {title}\n\n"
    h += "  \n".join(f"**{k}:** {v}" for k, v in d.get("meta", {}).items()) + "\n\n"
    return h

def ep_script_md(e):
    s = f"## Episode {e['no']} — \"{e['judul']}\"\n\n**Topik:** {e['topik']}  \n**Durasi:** {e['durasi']}  \n**Pelajaran kunci:** {e['pelajaran']}\n\n"
    s += "| No | Waktu | Voice Over | Arahan Visual | Teks di Layar |\n|---|---|---|---|---|\n"
    for i, sc in enumerate(e["scenes"], 1):
        s += (f"| {i} | {sc['t']} | {esc(sc['vo'])} | **Stock footage:** {esc(sc['sf'])}<br><br>"
              f"**Motion graphic:** {esc(sc['mg'])} | {esc(sc.get('tx',''))} |\n")
    return s + "\n"

def ep_vo_md(e):
    s = f"## Episode {e['no']} — \"{e['judul']}\"\n\n"
    for i, sc in enumerate(e["scenes"], 1):
        s += f"**Scene {i}** ({sc['t']})\n\n{sc.get('vo_tts') or sc['vo']}\n\n"
    return s

def build_docx(d, path, kind):
    from docx import Document
    from docx.shared import Pt, Cm, RGBColor
    from docx.enum.section import WD_ORIENT
    from docx.oxml.ns import qn
    from docx.oxml import OxmlElement
    doc = Document()
    st = doc.styles["Normal"]; st.font.name = "Calibri"; st.font.size = Pt(10)
    sec = doc.sections[0]
    if kind == "script":
        sec.orientation = WD_ORIENT.LANDSCAPE
        sec.page_width, sec.page_height = Cm(29.7), Cm(21.0)
    for m in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(sec, m, Cm(1.8))
    title = d["title"] if kind == "script" else "Naskah Voice Over — " + d["title"]
    doc.add_heading(title, 0)
    for k, v in d.get("meta", {}).items():
        p = doc.add_paragraph(); p.add_run(k + ": ").bold = True; p.add_run(v)
    note = d.get("note") if kind == "script" else d.get("tts_note")
    if note:
        doc.add_paragraph().add_run(note).italic = True
    widths = [Cm(1.0), Cm(2.2), Cm(7.0), Cm(11.0), Cm(4.8)]
    for n, e in enumerate(d["episodes"]):
        if n and kind == "script":
            doc.add_page_break()
        doc.add_heading(f"Episode {e['no']} — \"{e['judul']}\"", 1)
        if kind == "script":
            for k, v in (("Topik", e["topik"]), ("Durasi", e["durasi"]), ("Pelajaran kunci", e["pelajaran"])):
                p = doc.add_paragraph(); p.add_run(k + ": ").bold = True; p.add_run(v)
            t = doc.add_table(rows=1, cols=5); t.style = "Table Grid"
            for i, h in enumerate(["No", "Waktu", "Voice Over", "Arahan Visual", "Teks di Layar"]):
                c = t.rows[0].cells[i]; c.text = ""
                r = c.paragraphs[0].add_run(h); r.bold = True; r.font.color.rgb = RGBColor(255, 255, 255)
                sh = OxmlElement("w:shd"); sh.set(qn("w:val"), "clear"); sh.set(qn("w:fill"), "1F3A5F")
                c._tc.get_or_add_tcPr().append(sh)
            for i, sc in enumerate(e["scenes"], 1):
                cells = t.add_row().cells
                cells[0].text, cells[1].text, cells[2].text, cells[4].text = str(i), sc["t"], sc["vo"], sc.get("tx", "")
                p = cells[3].paragraphs[0]; p.add_run("Stock footage: ").bold = True; p.add_run(sc["sf"])
                p = cells[3].add_paragraph(); p.add_run("Motion graphic: ").bold = True; p.add_run(sc["mg"])
            t.autofit = False
            for i, w in enumerate(widths):
                t.columns[i].width = w
            for row in t.rows:
                for i, w in enumerate(widths):
                    row.cells[i].width = w
        else:
            for i, sc in enumerate(e["scenes"], 1):
                doc.add_paragraph().add_run(f"Scene {i} ({sc['t']})").bold = True
                p = doc.add_paragraph(sc.get("vo_tts") or sc["vo"]); p.runs[0].font.size = Pt(11)
    doc.save(path)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("json"); ap.add_argument("--out", default=".")
    ap.add_argument("--split", action="store_true"); ap.add_argument("--no-docx", action="store_true")
    a = ap.parse_args()
    d = json.load(open(a.json, encoding="utf-8"))
    os.makedirs(a.out, exist_ok=True)
    ser = d.get("series", "Seri")
    head_s = header_md(d, d["title"]) + (f"> {d['note']}\n\n" if d.get("note") else "")
    head_v = header_md(d, "Naskah Voice Over — " + d["title"]) + (f"> {d['tts_note']}\n\n" if d.get("tts_note") else "")
    files = []
    p = os.path.join(a.out, f"Script_Video_{ser}.md")
    open(p, "w", encoding="utf-8").write(head_s + "".join(ep_script_md(e) for e in d["episodes"])); files.append(p)
    p = os.path.join(a.out, f"Naskah_VO_TTS_{ser}.md")
    open(p, "w", encoding="utf-8").write(head_v + "".join(ep_vo_md(e) for e in d["episodes"])); files.append(p)
    if a.split:
        for e in d["episodes"]:
            sd = os.path.join(a.out, f"SC{e['no']}"); os.makedirs(sd, exist_ok=True)
            hs = header_md(d, f"{d['title']} — Episode {e['no']}") + (f"> {d['note']}\n\n" if d.get("note") else "")
            hv = header_md(d, f"Naskah Voice Over — {d['title']} — Episode {e['no']}") + (f"> {d['tts_note']}\n\n" if d.get("tts_note") else "")
            for name, body in ((f"Script_Video_SC{e['no']}_{ser}.md", hs + ep_script_md(e)),
                               (f"Naskah_VO_TTS_SC{e['no']}_{ser}.md", hv + ep_vo_md(e))):
                p = os.path.join(sd, name); open(p, "w", encoding="utf-8").write(body); files.append(p)
    if not a.no_docx:
        try:
            build_docx(d, os.path.join(a.out, f"Script_Video_{ser}.docx"), "script")
            build_docx(d, os.path.join(a.out, f"Naskah_VO_TTS_{ser}.docx"), "vo")
            files += [f"Script_Video_{ser}.docx", f"Naskah_VO_TTS_{ser}.docx"]
        except ImportError:
            print("python-docx tidak tersedia (pip install python-docx) — hanya markdown yang dibuat.")
    print("\n".join(files))

if __name__ == "__main__":
    main()
