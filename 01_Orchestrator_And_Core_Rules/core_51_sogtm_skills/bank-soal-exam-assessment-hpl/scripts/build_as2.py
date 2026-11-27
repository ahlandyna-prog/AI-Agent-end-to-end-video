import openpyxl, copy, sys, importlib.util, os
from openpyxl.utils import get_column_letter
TPL=os.environ.get("HPL_AS_TEMPLATE") or os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","templates","Assessment_Template_Competency_Level.xlsx")
def build(mod, title, code, level, out):
    spec=importlib.util.spec_from_file_location(mod,mod+".py"); m=importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    wb=openpyxl.load_workbook(TPL)
    b=wb['Bundle Question Details']; b['B1']=title; b['B2']=code; b['B3']=level
    ws=wb['Multiple Choice Single Answer']
    st={c: copy.copy(ws.cell(row=2,column=c)._style) for c in range(1,18)}
    for i,x in enumerate(m.A):
        r=2+i
        for c in range(1,18): ws.cell(r,c)._style=copy.copy(st[c])
        vals=[100,x["type"],x["qid"],x["ans"],x["eid"]]+x["oid"]+[None,x["qen"],x["een"]]+x["oen"]+[None]
        for c,v in enumerate(vals,1): ws.cell(r,c,v)
        for c in (3,5,11,12): ws.cell(r,c).alignment=openpyxl.styles.Alignment(wrap_text=True,vertical='top')
    for r in range(2+len(m.A), ws.max_row+1):
        for c in range(1,18): ws.cell(r,c).value=None
    for c,w in [(3,60),(5,60),(11,60),(12,60)]+[(x,35) for x in list(range(6,11))+list(range(13,18))]:
        ws.column_dimensions[get_column_letter(c)].width=w
    os.makedirs(os.path.dirname(out),exist_ok=True); wb.save(out)
if __name__=="__main__":
    build(*sys.argv[1:4], int(sys.argv[4]), sys.argv[5])
