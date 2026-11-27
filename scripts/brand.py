"""Generate RF / ENGINEERED brand SVG assets with type converted to outlines.
Run: python3 scripts/brand.py   (needs: pip install fonttools brotli)"""
import io, os
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NM = os.path.join(ROOT, "node_modules")
OUT = os.path.join(ROOT, "public", "brand")
OBS, WW, CU = "#0b0d10", "#f3f1ec", "#d08a57"

def load(path, axes=None):
    f = TTFont(path)
    if axes: f = instancer.instantiateVariableFont(f, axes)
    return f

ARCHIVO = load(f"{NM}/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2", {"wght": 800, "wdth": 122})
PLEX = load(f"{NM}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2")

def text_path(font, text, x, y, size, tracking=0.0):
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    upm = font["head"].unitsPerEm; sc = size / upm
    pen = SVGPathPen(gs); cx = x
    for ch in text:
        g = cmap.get(ord(ch))
        if g is None: cx += size * 0.3; continue
        tp = TransformPen(pen, (sc, 0, 0, -sc, cx, y))
        gs[g].draw(tp)
        cx += hmtx[g][0] * sc + tracking * size
    return pen.getCommands(), cx - x

MARK_D = ["M15.9 20.7 L6.9 21.4 L27.8 4.0 L14.1 44.3 L32.5 41.1 L33.6 39.6", "M18.5 16.2 L29.6 37.5",
          "M37.2 15.9 L29.8 21.1 L37.9 32.4", "M33.2 25.9 L41.0 21.4"]

def mark(fg, dot=CU, tx=0, ty=0, s=1.0, centreline=True):
    """RF signature mark (redrawn from Raynier's hand-drawn symbol). dot/centreline kept for call compatibility."""
    t = f'transform="translate({tx} {ty}) scale({s})"'
    paths = "".join(f'<path d="{d}"/>' for d in MARK_D)
    return f'<g {t}><g fill="none" stroke="{fg}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">{paths}</g></g>'

def svg(w, h, body, bg=None):
    b = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{b}{body}</svg>\n'

def write(name, data):
    with open(os.path.join(OUT, name), "w") as f: f.write(data)
    print("wrote", name)

# 1-3 primary monogram (dark / light / transparent)
write("rf-monogram-dark.svg", svg(240, 240, mark(WW, tx=24, ty=24, s=4), OBS))
write("rf-monogram-light.svg", svg(240, 240, mark(OBS, dot="#b8692f", tx=24, ty=24, s=4), WW))
write("rf-monogram.svg", svg(48, 48, mark("currentColor")).replace("<svg ", '<svg color="#0b0d10" '))
# 4 small navigation mark (no centreline, optically heavier for 16–24 px)
write("rf-nav-mark.svg", svg(48, 48, mark(WW, centreline=False), OBS))

# 5-6 horizontal lockups
def lockup(fg, sub, dot, bg):
    d1, w1 = text_path(ARCHIVO, "RF / ENGINEERED", 92, 50, 34, 0.02)
    d2, w2 = text_path(PLEX, "RAYNIER FERNANDO · MECHANICAL ENGINEER", 93, 74, 12.5, 0.06)
    W = int(92 + max(w1, w2) + 28)
    body = mark(fg, dot=dot, tx=12, ty=6, s=1.75) + f'<path d="{d1}" fill="{fg}"/><path d="{d2}" fill="{sub}"/>'
    return svg(W, 96, body, bg)
write("rf-lockup-horizontal-dark.svg", lockup(WW, "#8e969f", CU, OBS))
write("rf-lockup-horizontal-light.svg", lockup(OBS, "#5b6168", "#b8692f", WW))
write("rf-lockup-horizontal-transparent-dark-text.svg", lockup(OBS, "#5b6168", "#b8692f", None))
