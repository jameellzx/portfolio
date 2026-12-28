"""Builds ../index.html from template.html + words.json-style dicts below. Run: python build/build.py"""
import json, re, html
from pathlib import Path
H=Path(__file__).parent; R=lambda f:(H/f).read_text(encoding="utf-8")
from words import EN, AR, SYS, SALES, JOBS, FAQ
assert set(EN)==set(AR), set(EN)^set(AR)
ARROWS='''<button class="navbtn prev" aria-label="Previous"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="#0E141C" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg></button><button class="navbtn next" aria-label="Next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="#0E141C" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg></button>'''
def t(k): return f'data-i18n="{k}"'
def add(k,p): EN[k],AR[k]=p
add("ed_see",("Watch samples ↓","شوف النماذج ↓")); sysh=""
for i,s in enumerate(SYS):
    add(f"s{i}h",s["h"]); add(f"s{i}p",s["p"]); add(f"s{i}f",s["f"])
    li=""
    for j,(a,b) in enumerate(zip(*s["flow"])): add(f"s{i}_{j}",(a,b)); li+=f'<li><span {t(f"s{i}_{j}")}></span></li>'
    sysh+=f'<article class="sys rv"><h3 {t(f"s{i}h")}></h3><p {t(f"s{i}p")}></p><ol class="flow">{li}</ol><div class="fact" {t(f"s{i}f")}></div>{f'<a class="more" href="{s["link"]}" {t("ed_see")}></a>' if "link" in s else ""}</article>\n'
sales=""
for i,(h,p) in enumerate(SALES):
    add(f"l{i}h",h); add(f"l{i}p",p); sales+=f'<div class="step rv"><div class="step-top"><span class="num">{i+1}</span><h3 {t(f"l{i}h")}></h3></div><p {t(f"l{i}p")}></p></div>\n'
jobs=""
for i,(w,h,p) in enumerate(JOBS):
    add(f"j{i}w",w); add(f"j{i}h",h); add(f"j{i}p",p); jobs+=f'<article class="job rv"><div class="when" {t(f"j{i}w")}></div><div><h3 {t(f"j{i}h")}></h3><p {t(f"j{i}p")}></p></div></article>\n'
faq=""
for i,(q,a) in enumerate(FAQ):
    add(f"q{i}",q); add(f"qa{i}",a); faq+=f'<details class="rv"><summary {t(f"q{i}")}></summary><p {t(f"qa{i}")}></p></details>\n'
doc=R("template.html")
for k,v in {"SYSTEMS":sysh,"SALES":sales,"JOBS":jobs,"FAQ":faq,"ARROWS":ARROWS,"LB":R("lb.html"),"WA":R("wa.html"),"CSS":R("base.css")+R("extra.css")}.items(): doc=doc.replace(f"@@{k}@@",v)
used=set(re.findall(r'data-i18n(?:-html)?="([^"]+)"',doc)); miss=used-set(EN); assert not miss, miss
# English words are written into the page itself, so it also reads without JavaScript
doc=re.sub(r'(<(\w+)[^>]*data-i18n="([^"]+)"[^>]*>)(</\2>)',lambda m:m[1]+html.escape(EN[m[3]],quote=False)+m[4],doc)
doc=re.sub(r'(<(\w+)[^>]*data-i18n-html="([^"]+)"[^>]*>)(</\2>)',lambda m:m[1]+EN[m[3]]+m[4],doc)
js=R("app.js").replace("@@I18N@@",json.dumps({"en":EN,"ar":AR},ensure_ascii=False,indent=0)).replace("@@TAIL@@",R("base_tail.js"))
doc=doc.replace("@@JS@@",js); assert "@@" not in doc, re.findall("@@.*?@@",doc)
(H.parent/"index.html").write_text(doc,encoding="utf-8",newline="\n"); print(len(doc), "unused:", [k for k in EN if k not in used and isinstance(EN[k],str)])
