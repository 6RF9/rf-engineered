"""Build the public résumé PDF (no phone number) with the RF / ENGINEERED identity.
Run: python3 scripts/resume.py   (needs: pip install reportlab fonttools brotli)
Content mirrors content/profile.ts and content/projects.ts — keep them in sync."""
import os, tempfile
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont as RLFont
from reportlab.platypus import BaseDocTemplate, Frame, PageTemplate, Paragraph, Spacer, KeepTogether, Table, TableStyle
from reportlab.lib.styles import ParagraphStyle

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NM = os.path.join(ROOT, "node_modules")
OUT = os.path.join(ROOT, "public", "Raynier Fernando Resume.pdf")
tmp = tempfile.mkdtemp()

def inst(name, axes):
    f = TTFont(f"{NM}/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2")
    f = instancer.instantiateVariableFont(f, axes); f.flavor = None
    for rec in f["name"].names:  # unique names so PDF viewers don't merge the instances
        if rec.nameID in (1, 3, 4, 6): rec.string = f"RF{name}" 
    p = os.path.join(tmp, name + ".ttf"); f.save(p); pdfmetrics.registerFont(RLFont(name, p))
inst("Arc", {"wght": 400, "wdth": 100}); inst("ArcB", {"wght": 700, "wdth": 100}); inst("ArcX", {"wght": 800, "wdth": 120})
m = TTFont(f"{NM}/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2"); m.flavor = None
mp = os.path.join(tmp, "Mono.ttf"); m.save(mp); pdfmetrics.registerFont(RLFont("Mono", mp))

INK, GREY, CU, RULE = HexColor("#111316"), HexColor("#55595f"), HexColor("#9a5a2e"), HexColor("#c9c5bb")
body = ParagraphStyle("b", fontName="Arc", fontSize=9.6, leading=13.2, textColor=INK)
small = ParagraphStyle("s", parent=body, fontName="Mono", fontSize=7.8, leading=11, textColor=GREY)
h2 = ParagraphStyle("h2", fontName="ArcX", fontSize=10, leading=13, textColor=INK, spaceBefore=9, spaceAfter=4)
h3 = ParagraphStyle("h3", fontName="ArcB", fontSize=10.2, leading=13.4, textColor=INK)
bullet = ParagraphStyle("bl", parent=body, leftIndent=10, bulletIndent=0, spaceBefore=1.2, bulletFontName="Arc")

def H(t, n): return Paragraph(f'<font name="Mono" size="7.5" color="#9a5a2e">{n}</font>&nbsp;&nbsp;{t.upper()}', h2)
def B(items): return [Paragraph(i, bullet, bulletText="–") for i in items]
def entry(title, sub, items=None, extra=None):
    f = [Paragraph(title, h3), Paragraph(sub, small)]
    if extra: f.append(Paragraph(extra, body))
    if items: f += B(items)
    f.append(Spacer(0, 5)); return KeepTogether(f)

import math
def arc(cx, cy, r, a0, a1, n=24):
    return [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
def draw_mark(c, x, y, s):
    c.saveState(); c.translate(x, y); c.scale(s, -s); c.setFillColor(INK)
    c.rect(8, 7, 6, 34, stroke=0, fill=1); c.rect(8, 7, 33, 5, stroke=0, fill=1)
    # bowl: outer arc r10 about (25,17) from top (-90°) to bottom (90°), inner arc r5 back
    pts = [(14, 7)] + arc(25, 17, 10, -90, 90) + [(14, 27), (14, 22)] + arc(25, 17, 5, 90, -90) + [(14, 12)]
    p = c.beginPath(); p.moveTo(*pts[0])
    for q in pts[1:]: p.lineTo(*q)
    p.close(); c.drawPath(p, stroke=0, fill=1)
    p = c.beginPath(); p.moveTo(20.5, 27); p.lineTo(27.1, 27); p.lineTo(41, 41); p.lineTo(34.1, 41); p.close(); c.drawPath(p, stroke=0, fill=1)
    c.setFillColor(CU); c.circle(25, 17, 1.7, stroke=0, fill=1); c.restoreState()

W, Hh = A4; L = 18 * mm
def page(c, doc):
    c.saveState()
    if doc.page == 1:
        draw_mark(c, L - 1.4 * mm, Hh - 14 * mm, 0.62)
        c.setFont("ArcX", 22); c.setFillColor(INK); c.drawString(L + 14 * mm, Hh - 22.5 * mm, "RAYNIER ROHIT FERNANDO")
        c.setFont("Arc", 10.2); c.setFillColor(GREY)
        c.drawString(L + 14 * mm, Hh - 28.5 * mm, "Graduate Mechanical Engineer · Reliability, maintenance & asset management")
        c.setFont("Mono", 7.8)
        c.drawString(L, Hh - 36 * mm, "BRISBANE, QLD  ·  FULL AUSTRALIAN WORK RIGHTS  ·  OPEN TO FIFO / DIDO & RELOCATION")
        c.drawString(L, Hh - 40 * mm, "RAYNIER5151@GMAIL.COM  ·  LINKEDIN.COM/IN/ROHIT-FERNANDO-MECHANICAL")
        c.setStrokeColor(CU); c.setLineWidth(1.2); c.line(L, Hh - 43.5 * mm, W - L, Hh - 43.5 * mm)
    c.setStrokeColor(RULE); c.setLineWidth(.5); c.line(L, 13 * mm, W - L, 13 * mm)
    c.setFont("Mono", 7); c.setFillColor(GREY)
    c.drawString(L, 9 * mm, "RF / ENGINEERED — PRECISION IS A MINDSET. RELIABILITY IS THE OUTCOME.")
    c.drawRightString(W - L, 9 * mm, f"SHEET {doc.page} / 2")
    c.restoreState()

doc = BaseDocTemplate(OUT, pagesize=A4, leftMargin=L, rightMargin=L, topMargin=16 * mm, bottomMargin=17 * mm,
                      title="Raynier Rohit Fernando — Résumé", author="Raynier Rohit Fernando", subject="Graduate Mechanical Engineer")
doc.addPageTemplates([
    PageTemplate("first", [Frame(L, 17 * mm, W - 2 * L, Hh - 17 * mm - 47 * mm, id="f1", showBoundary=0)], onPage=page),
    PageTemplate("rest", [Frame(L, 17 * mm, W - 2 * L, Hh - 33 * mm, id="f2", showBoundary=0)], onPage=page)])
from reportlab.platypus import NextPageTemplate

st = [NextPageTemplate("rest")]
st += [H("Profile", "01"), Paragraph(
    "Mechanical engineering graduate (Master of Professional Engineering, QUT, 2026) focused on reliability, maintenance and rotating equipment. "
    "My capstone FMECA of an API-compliant progressive cavity pump ranked ten failure modes and proposed mitigations that cut aggregate RPN from 1,490 to 493 (67%). "
    "Trainee workshop exposure at an authorised Sandvik distributor. Seeking graduate reliability, maintenance or mechanical engineering roles in mining, oil &amp; gas, defence, manufacturing or infrastructure.", body)]
st += [H("Education", "02"),
    entry("Master of Professional Engineering (Mechanical with Management)", "QUEENSLAND UNIVERSITY OF TECHNOLOGY · COMPLETED JUNE 2026 · CONFERRED JULY 2026",
          extra="GPA 5.25 / 7. High Distinctions: ENN594-2 Professional Engineering Project (89), ENN532 Safety &amp; Environmental Management (87). "
                "Distinctions: EGB435 Advanced Manufacturing &amp; Industrial Automation, ENN593-1 Professional Engineering Project 1, PMN504 Managing Project Teams."),
    entry("Bachelor of Mechanical Engineering", "SREENIDHI INSTITUTE OF SCIENCE AND TECHNOLOGY, HYDERABAD · JUL 2017 – JUL 2021", extra="CGPA 7.0 / 10.")]
st += [H("Engineering projects", "03"),
    entry("Risk assessment of API-compliant progressive cavity pumps (FMECA–SWOT)", "ENN594-2 CAPSTONE · INDIVIDUAL · HIGH DISTINCTION (89) · 2026", [
        "Built an eight-stage FMECA–SWOT framework under ISO 31000 for API 676/682 PC pumps from the manufacturer's perspective (PCM Moineau A reference case); scored ten failure modes on a calibrated S/O/D rubric.",
        "Five modes Critical (RPN ≥ 150); top risk elastomer thermal degradation (RPN 224). Mitigations mapped to API 676, API 682 and NACE MR0175 cut aggregate RPN from 1,490 to 493 (67%), leaving no mode in the High band.",
        "Showed ISO 10816-3 vibration is ineffective for PCP bearings; crest-factor monitoring cuts bearing fatigue RPN from 175 to 63. Kept the casing weld (RPN 81, S = 9) as a mandatory action."]),
    entry("Welded connection design audit: hand calculations and ANSYS FEA", "EGB316 · INDIVIDUAL · 2025", [
        "Audited a two-sided 5 mm fillet weld (ASTM A36) on a commercial pull-up machine for 70–130 kg users under static, off-centre and fatigue loading; SOLIDWORKS model, ANSYS Workbench with 1 mm mesh convergence.",
        "Goodman hand calculation gave a fatigue FoS of 1.77; FEA found a minimum of 1.47 at the weld root against a 1.5 target, with peak von Mises stress of 81.3 MPa."]),
    entry("Concept design and HAZOP of a green-hydrogen ammonia plant", "ENN532 · INDIVIDUAL · UNIT HD (87) · 2026", [
        "P&amp;ID to BS EN ISO 10628 for a low-pressure plant (500 L reactor at ~200 kPag, 10,000 L refrigerated NH<sub>3</sub> tank); HAZOP over six nodes; 14 findings built into the final P&amp;ID (ESD isolation, PSV/rupture disc relief, gas detection, scrubber venting)."]),
    entry("DMAIC quality improvement on an automated machining line", "ENN515 · GROUP OF FOUR · SIMULATED DATA", [
        "Wrote the problem definition, executive summary and discussion, and integrated the final report. Pilot: defect rate 13.2% to 10.3%, downtime 14.7 to 11.35 h/week, FPY 86.8% to 89.7%, Cpk 0.57 to 0.98."]),
    entry("HVAC design for a single-storey Brisbane office", "EGB423 · GROUP · 2025", [
        "Five-zone design: General Office summer load 17.44 kW, ventilation to AS 1668.2, hybrid rooftop packaged unit plus inverter splits, ducts sized for 4–6 m/s."]),
    Paragraph("Also: SERF solar farm feasibility and impact assessment (ENN544, individual) · cold-chain logistics and JV market-entry plan (AMN430, individual) · Pickanjinnie air-quality assessment (ENN532, group) · Cross River Rail project team management (PMN504, group, Distinction) · solar PV inverter asset management · solar-powered rocker rover (undergraduate team).", body)]
st += [H("Experience", "04"),
    entry("Mechanical Engineer Trainee", "TEJA DRILLING AND MACHINE TOOLS (AUTHORISED SANDVIK DISTRIBUTOR) · SECUNDERABAD, INDIA · JAN 2023 – NOV 2023", [
        "Supported mechanical inspections of drill rigs and drilling equipment; observed condition and wear on rotary assemblies, bearings, shafts, bushings, couplings and gear assemblies.",
        "Assisted preventive maintenance, servicing and workshop disassembly/assembly, including Sandvik parts and components.",
        "Supported condition-based inspection, root-cause investigation, CMMS maintenance documentation, and spare-parts handling and inventory."]),
    entry("Customer Service (part-time)", "SHELL · BRISBANE · JUN 2024 – JUL 2025"),
    entry("Baker (part-time)", "LE BON CHOIX · BRISBANE · AUG 2025 – DEC 2025")]
def two(rows):
    t = Table([[Paragraph(f'<font name="Mono" size="7.6" color="#55595f">{a.upper()}</font>', body), Paragraph(b, body)] for a, b in rows], colWidths=[40 * mm, None])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LINEBELOW", (0, 0), (-1, -1), .4, RULE), ("TOPPADDING", (0, 0), (-1, -1), 4), ("BOTTOMPADDING", (0, 0), (-1, -1), 4), ("LEFTPADDING", (0, 0), (-1, -1), 0)]))
    return t
st += [H("Skills, standards &amp; credentials", "05"), two([
    ("Reliability &amp; risk", "FMEA / FMECA, criticality and risk matrices, risk registers and mitigation, HAZOP, root-cause analysis, maintainability analysis"),
    ("Maintenance &amp; assets", "Preventive / predictive maintenance strategy, condition-based inspection, asset lifecycle and criticality, CMMS documentation, spare parts"),
    ("Mechanical &amp; quality", "Rotating equipment (pumps, seals, bearings, couplings), fatigue and stress analysis, FEA, Lean Six Sigma / DMAIC, Cp / Cpk, P&amp;ID"),
    ("Software", "AutoCAD, SOLIDWORKS, ANSYS Workbench, Microsoft Excel, SAP (exposure)"),
    ("Standards applied", "API 676, API 682, ISO 31000:2018, IEC 31010:2019, IEC 60812, ISO 55000, NACE MR0175, AS 1668.2:2021, BS EN ISO 10628"),
    ("Licences &amp; tickets", "White Card · Standard 11 mining induction · Working at Heights · CPR / First Aid · Queensland Open Driver Licence"),
])]
st += [Spacer(0, 8), Paragraph("Portfolio with full case studies and the interactive Reliability Lab: see website. Reports available on request.", small)]
doc.build(st)
print("wrote", OUT)
