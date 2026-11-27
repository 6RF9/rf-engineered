"""Render raster brand images (OG card, LinkedIn banner, favicons) with headless Chrome.
Run: python3 scripts/render-images.py"""
import os, subprocess, tempfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NM = os.path.join(ROOT, "node_modules")
PUB = os.path.join(ROOT, "public")
CHROME = os.environ.get("CHROME", "google-chrome")
mark = open(os.path.join(PUB, "brand", "rf-monogram.svg")).read().replace('color="#0b0d10"', 'color="#f3f1ec"')

FONTS = f"""
@font-face {{ font-family: A; src: url(file://{NM}/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2) format('woff2-variations'); font-weight: 100 900; font-stretch: 62% 125%; }}
@font-face {{ font-family: M; src: url(file://{NM}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2); }}
* {{ margin: 0; box-sizing: border-box; }}
body {{ background: #0b0d10; color: #f3f1ec; font-family: A; overflow: hidden;
  background-image: linear-gradient(to right, rgba(243,241,236,.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,241,236,.035) 1px, transparent 1px);
  background-size: 24px 24px; }}
.m {{ font-family: M; text-transform: uppercase; letter-spacing: .07em; color: #8e969f; }}
.d {{ font-weight: 820; font-variation-settings: "wdth" 125; text-transform: uppercase; letter-spacing: -.045em; line-height: .84; }}
.cu {{ color: #d08a57; }}
.cl {{ position: absolute; left: 0; right: 0; height: 1px; background: repeating-linear-gradient(90deg, #d08a57 0 26px, transparent 26px 31px, #d08a57 31px 34px, transparent 34px 39px); opacity: .8; }}
"""

def render(name, w, h, body):
    html = f"<!doctype html><html><head><meta charset=utf-8><style>{FONTS}</style></head><body style='width:{w}px;height:{h}px;position:relative'>{body}</body></html>"
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False) as f:
        f.write(html); path = f.name
    out = os.path.join(PUB, name)
    subprocess.run([CHROME, "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", f"--window-size={w},{h}",
                    "--virtual-time-budget=3000", f"--screenshot={out}", f"file://{path}"], check=True, capture_output=True)
    print("rendered", name)

render("og.png", 1200, 630, f"""
<div style="position:absolute;left:64px;top:56px;width:64px;height:64px">{mark}</div>
<div class="m" style="position:absolute;right:64px;top:70px;font-size:15px">RF / ENGINEERED · Brisbane, QLD</div>
<div class="d" style="position:absolute;left:58px;top:190px;font-size:150px">Raynier<br>Fernando<span class="cu">.</span></div>
<div class="cl" style="top:480px"></div>
<div style="position:absolute;left:64px;top:520px;font-weight:700;font-variation-settings:'wdth' 112;text-transform:uppercase;font-size:26px;letter-spacing:-.01em">Engineering systems. Understanding <span class="cu">failure.</span> Building reliability.</div>
<div class="m" style="position:absolute;left:64px;top:568px;font-size:14px">Graduate mechanical engineer · reliability · maintenance · rotating equipment</div>
""")

render("brand/linkedin-banner.png", 1584, 396, f"""
<div class="cl" style="top:198px;right:auto;width:400px;opacity:.6"></div>
<div style="position:absolute;right:72px;top:58px;text-align:right">
  <div class="m" style="font-size:15px;margin-bottom:18px">RF / ENGINEERED — Precision is a mindset. Reliability is the outcome.</div>
  <div class="d" style="font-size:62px;line-height:.95">Engineering systems.<br>Understanding <span class="cu">failure.</span><br>Building reliability.</div>
  <div class="m" style="font-size:14px;margin-top:22px">Graduate mechanical engineer · Brisbane · reliability · maintenance · asset management</div>
</div>
<div style="position:absolute;left:330px;top:56px;width:56px;height:56px;opacity:.9">{mark}</div>
""")

for size, name in [(32, "favicon-32.png"), (180, "apple-touch-icon.png"), (512, "brand/rf-monogram-512.png")]:
    render(name, size, size, f'<div style="position:absolute;inset:0;background:radial-gradient(90% 80% at 22% 18%,#ffbf8f 0%,#ec8a4b 36%,#c2622a 70%,#7a3712 100%);display:grid;place-items:center"><div style="width:{size*0.8}px;height:{size*0.8}px">{mark.replace("#f3f1ec","#170b04")}</div></div>')
