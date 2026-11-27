"""Pembangun .xlsx QUIZ.
Pakai: python3 build_qz.py <modul> "<Bundle Title = judul Section>" <TC-xxx> <level> <out.xlsx>
Mengisi sheet 'Bundle Details' (B1-B3; Case Study dikosongkan) dan
'Multiple Choice Single Answer' (24 kolom A-X). Sheet lain dibiarkan kosong.
"""
import openpyxl, copy, sys, importlib.util, os
from openpyxl.utils import get_column_letter
TPL=os.environ.get("HPL_QZ_TEMPLATE") or os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","templates","Quiz_Template_Competency_Level.xlsx")
def build(mod, title, code, level, out):
    spec=importlib.util.spec_from_file_location(mod,os.path.join(os.getcwd(),mod+".py")); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    wb=openpyxl.load_workbook(TPL)
    codes={str(r[1]).strip() for r in wb['MASTER Competencies'].iter_rows(min_row=2,values_only=True) if r[1]}
    if code not in codes: sys.exit(f"Kode {code} tidak ada di sheet MASTER Competencies")
    b=wb['Bundle Details']; b['B1']=title; b['B2']=code; b['B3']=level; b['B4']=None; b['B5']=None
    ws=wb['Multiple Choice Single Answer']
    st={c: copy.copy(ws.cell(row=2,column=c)._style) for c in range(1,25)}
    for r in range(2, ws.max_row+1):
        for c in range(1,25): ws.cell(r,c).value=None
    for i,x in enumerate(m.Q):
        r=2+i
        vals=[100,x["qid"],x["ans"]]+x["oid"]+[None,x["qen"]]+x["oen"]+[None]+x["xid"]+[None]+x["xen"]+[None]
        for c,v in enumerate(vals,1):
            cell=ws.cell(r,c); cell._style=copy.copy(st[c]); cell.value=v
            if c not in (1,3): cell.alignment=openpyxl.styles.Alignment(wrap_text=True,vertical='top')
    for c in range(1,25):
        ws.column_dimensions[get_column_letter(c)].width = 8 if c in (1,3) else (60 if c in (2,9) else 40)
    os.makedirs(os.path.dirname(os.path.abspath(out)),exist_ok=True); wb.save(out)
    print("OK",out,len(m.Q),"soal")
if __name__=="__main__":
    build(*sys.argv[1:4], int(sys.argv[4]), sys.argv[5])
