import json, sys, importlib.util, os
SP = os.getcwd()  # modul soal dibaca dari direktori kerja
sys.path.insert(0, SP)
def load(name):
    spec = importlib.util.spec_from_file_location(name, os.path.join(SP, name + ".py"))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
def conv(lst):
    out = []
    for ans, qid, oid, qen, oen in lst:
        assert len(oid) == 4 and len(oen) == 4, qid
        out.append({"ans": ans, "qid": qid, "oid": oid, "qen": qen, "oen": oen})
    return out
def make(lp, abbr, courses, prefix, outname):
    d = {"lp": lp, "abbr": abbr, "courses": {}}
    for item in courses:
        cname, mod = item[0], item[1]
        secs = item[2] if len(item) > 2 else ["Section 1", "Section 2", "Section 3"]
        m = load(mod)
        d["courses"][cname] = {s: conv(getattr(m, "S%d" % (i + 1))) for i, s in enumerate(secs)}
    # ASSESSMENT format lama (opsional). ASSESSMENT format baru dibangun terpisah dengan build_as2.py.
    d["assessment"] = conv(load(prefix + "_as").A) if prefix and os.path.exists(os.path.join(SP, prefix + "_as.py")) else []
    json.dump(d, open(os.path.join(SP, outname), "w"), ensure_ascii=False, indent=1)
    n = sum(len(v) for c in d["courses"].values() for v in c.values())
    print(outname, "sections:", sum(len(c) for c in d["courses"].values()), "exam q:", n, "assess:", len(d["assessment"]))
