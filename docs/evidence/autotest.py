"""Automated browser checks for the TSIS #01 website (Playwright, Chromium).
Usage: serve ./src on port 8766, then: python3 -I docs/evidence/autotest.py"""
import re, sys
from playwright.sync_api import sync_playwright
BASE = "http://localhost:8766/"
SECS = ["intro","education","subjects","activities","projects","plans","contact","privacy"]
res = {}
def rec(tid, ok, info): res[tid] = ok; print(f"{tid} {'PASS' if ok else 'FAIL'} | {info}")
def lum(h):
    h=h.lstrip('#')
    if len(h)==3: h=''.join(c*2 for c in h)
    r,g,b=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    f=lambda c:c/12.92 if c<=0.03928 else ((c+0.055)/1.055)**2.4
    return .2126*f(r)+.7152*f(g)+.0722*f(b)
def cr(a,b):
    x,y=sorted((lum(a),lum(b)),reverse=True); return (x+.05)/(y+.05)
with sync_playwright() as p:
    br = p.chromium.launch()
    errs=[]; bad=[]; reqs=[]
    pg = br.new_page(viewport={"width":1280,"height":800})
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.on("response", lambda r: bad.append((r.url,r.status)) if r.status>=400 else None)
    pg.on("request", lambda r: reqs.append(r.url))
    pg.goto(BASE)
    exp = {"ru":("Привет, я Кайнар","ru"),"kk":("Сәлем, мен Қайнармын","kk"),"en":("Hi, I am Kainar","en")}
    for tid,l in (("T-01","ru"),("T-02","kk"),("T-03","en")):
        pg.click(f'[data-testid="lang-{l}"]')
        h1=pg.inner_text("h1"); lang=pg.get_attribute("html","lang"); title=pg.title()
        rec(tid, h1==exp[l][0] and lang==exp[l][1], f"h1={h1!r} html lang={lang} title={title!r}")
    pg.click('[data-testid="lang-en"]'); en=pg.inner_text('[data-section="education"]')
    pg.click('[data-testid="lang-ru"]'); ru=pg.inner_text('[data-section="education"]')
    rec("T-04", "KBTU" in en and "Information Systems" in en and "КБТУ" in ru and "Информационные системы" in ru, f"en has KBTU+Information Systems; ru has КБТУ+Информационные системы")
    m = br.new_page(viewport={"width":375,"height":800}); m.goto(BASE)
    for l in ("kk","ru","en"):
        m.click(f'[data-testid="lang-{l}"]')
    sw = m.evaluate("document.documentElement.scrollWidth")
    rec("T-05", sw<=375, f"scrollWidth={sw} at viewport 375 (checked after each language)")
    hidden = not m.is_visible("#nav"); m.click('[data-testid="menu"]'); shown = m.is_visible("#nav")
    rec("T-06", hidden and shown, f"nav hidden before tap={hidden}, visible after tap={shown}")
    a = m.locator('[data-section="contact"] a'); href=a.get_attribute("href"); rel=a.get_attribute("rel")
    rec("T-07", href.startswith("https://www.instagram.com/") and "noopener" in rel, f"href={href} rel={rel}")
    pg.click('[data-testid="lang-en"]'); txt=pg.inner_text("body")
    phone = re.search(r"\+?\d[\d\s\-()]{8,}\d", txt)
    rec("T-08", pg.locator('[data-section="privacy"]').count()==1 and not phone and "address" not in txt.lower(), f"privacy section present; phone-like pattern={bool(phone)}")
    m.click('[data-testid="menu"]') if not m.is_visible("#nav") else None
    m.keyboard.press("Escape"); closed = not m.is_visible("#nav"); focus = m.evaluate("document.activeElement.getAttribute('data-testid')")
    rec("T-09", closed and focus=="menu", f"nav closed after Esc={closed}, focused element data-testid={focus}")
    css=open("src/css/style.css",encoding="utf-8").read()
    acc=re.search(r"prefers-color-scheme:dark\)\{:root\{[^}]*--accent:(#\w+);--on-accent:(#\w+)",css).groups()
    lacc=re.search(r"^:root\{[^}]*--accent:(#\w+);--on-accent:(#\w+)",css).groups()
    d,l=cr(*acc),cr(*lacc)
    rec("T-10", d>=4.5 and l>=4.5, f"contrast dark={d:.2f}:1 light={l:.2f}:1 (min 4.5)")
    noalt = pg.evaluate("[...document.images].filter(i=>!i.hasAttribute('alt')||!i.getAttribute('alt').trim()).length")
    rec("T-11", noalt==0, f"images without alt={noalt}; viewport/charset meta present={pg.locator('meta[charset]').count()==1 and pg.locator('meta[name=viewport]').count()==1}")
    insecure=[u for u in reqs if u.startswith("http://") and not u.startswith("http://localhost")]
    rec("T-12", not insecure, f"non-local http:// requests={insecure}; total requests={len(reqs)}")
    rec("T-13", not errs and not bad, f"console errors={errs}; responses>=400={bad}")
    n=pg.evaluate("window.TRANSLATIONS?Object.keys(window.TRANSLATIONS.en).length:0")
    miss=pg.evaluate("(()=>{const T=window.TRANSLATIONS,k=Object.keys(T.en);return ['ru','kk'].map(l=>k.filter(x=>!T[l][x]))})()")
    rec("T-14", n>0 and miss==[[],[]], f"keys(en)={n}; missing in ru/kk={miss}")
    rec("T-15", all(pg.locator(f'[data-section="{s}"]').count()==1 for s in SECS), f"data-section blocks: {SECS}")
    out=[]
    for l in ("kk","ru","en"):
        m.click(f'[data-testid="lang-{l}"]'); out.append((l, m.inner_text('[data-testid="menu"]')))
    rec("T-18", out==[("kk","Мәзір"),("ru","Меню"),("en","Menu")], f"menu button text per language={out}")
    br.close()
print("TOTAL", sum(res.values()), "/", len(res)); sys.exit(0 if all(res.values()) else 1)
