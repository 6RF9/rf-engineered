# Content review: confirm before launch

On 27 Nov 2026 the site was rebuilt from your submitted reports: the ENN594-2 final report, the EGB316 weld audit, ENN532 A3 (green ammonia), the ENN515 DMAIC group report, the EGB423 HVAC group report, ENN544 A3 (SERF solar farm), AMN430 A2 (logistics) and PMN504 A1 (reflective journal). In `npm run dev`, a yellow **REVIEW** tag marks anything still unconfirmed.

## A. Claims on your older résumés and LinkedIn that the reports do NOT support. Fix them everywhere.
1. **"Projected 20–25% downtime reduction and 10–15% MTBF improvement" (capstone).** This does not appear anywhere in the final report. It has been removed from the site and the new résumé PDF. Remove it from LinkedIn and every résumé version.
2. **"Confirming safety factor above the 1.5 design threshold" (EGB316).** The ANSYS minimum was **1.47**, which is below 1.5. Only the hand calculation (1.77) is above it. The site states both numbers. Use "hand-calculated FoS 1.77; FEA minimum 1.47 at the weld root" on résumés.
3. **"Designed a five-zone HVAC system to a 17.44 kW load" (EGB423).** 17.44 kW is the **General Office zone** summer load, not the building total. It was also a **group** project.
4. **"Delivery performance above 90%" (AMN430 logistics).** The report's >90% KPI is **customer satisfaction**. The delivery target is under 48 hours.
5. **DMAIC (ENN515)** was a **group of four** using **simulated** production data. Describe your role (problem context, executive summary, discussion, report integration and editing) rather than implying you did the whole analysis.

## B. Internal inconsistencies in the reports. Not shown on the site; be ready if asked in an interview.
- **EGB316:** the yield strength is given as 250 MPa in the text, 285 MPa in the ANSYS material table and 350 MPa in the hand-calculation yield line; UTS appears as both 420 and 480 MPa. The peak von Mises stress is 81.33 MPa in the text, 81.372 MPa on the ANSYS legend and 68.65 MPa in the comparison table.
- **EGB423:** section 7.2 sizes the General Office unit for a 33.47 kW cooling load, but the load table gives 17.44 kW and the selected unit is rated 18–22 kW. The reception duct (3.5 m/s) is below the 4–6 m/s target. The office ventilation requirement (700 L/s) is larger than the 500 L/s duct airflow.
- **Capstone:** FM-05 is described as D 5→3, but 175 → 63 also needs O to fall (7 × 3 × 3 = 63). The site quotes the report's wording.

## B2. Full claim check, 27 Nov 2026 (second pass)
Every number on the site (case studies, takeaways, Reliability Lab register, home page, résumé page and PDF) was checked against the report text, embedded tables and your handwritten calculation pages.
- **Confirmed from the reports:** all FMECA S/O/D/RPN values and the 1,490 → 493 (67%) aggregate; the weld loads, moments and stresses, the Goodman check (σa = σm = 37.50 MPa, Sn = 79.11 MPa, FoS 1.77, yield line 4.67) and the FEA minimum of 1.47; the HAZOP's six nodes and 14 P&ID recommendations, the 500 L reactor at ~200 kPag and 120 °C; all DMAIC baseline/pilot figures and capability values; the HVAC zone loads and airflows; the SERF 10,950 MWh and ~1,000 homes; the logistics margins as given in the report's Page 5 income statements.
- **Corrected:** peak von Mises stress 81.4 → **81.3 MPa** (the report's stated value, 81.332 MPa) on the site and in the PDF; "conference room used one day a week" → **intermittently used** (the report says "intermittent use, max 1 full day"); the Cross River Rail takeaway no longer quotes a personal score; the Cross River Rail card no longer shows your leadership-benchmark chart; unsupported SERF capex/ROI text removed from unused code.
- **Know before an interview (logistics):** the report's own figures disagree slightly: the income statement gives −1.6% for the wholly owned case, the strategic profit model gives −1.66%. The wholly owned model is an air-cargo scenario on AUD 13.0M revenue, while the JV model is on AUD 132k revenue, so the margins are not a like-for-like scale comparison. The site now says "wholly owned subsidiary using air cargo".
- **Cannot be verified from files supplied:** the solar PV inverter study and the Pickanjinnie air-quality figures (45–60 µg/m³, 62 µg/m³ objective, ~800 m, 20 → 45 m stack, AUD 5–8M, 5 MW). Send those reports or slides to confirm them.
- **Cross River Rail group facts** (4 team members; stakeholder, TKI and Kidder models) come from the group report, which was not supplied; your A1 journal is the only PMN504 file here. Confirm them.

## C. Still to confirm
| Item | Question |
|---|---|
| ENN532 P&ID | Published as your own drawing. Small fix for rev B: the tag PSV-102 appears twice (tank relief and vent line); renumber one, e.g. PSV-103. |
| PMN504 Cross River Rail | Which section of the group report did you write? The group report wasn't in this batch. |
| Solar PV inverter study | Shown as your individual study. Source report not supplied: send it for figures and findings. |
| Pickanjinnie air-quality presentation | Slides not supplied; figures come from our earlier prep chat. |
| ENN544 Task 1/2 | Capex (AUD 3.43M) and ROI (18–20%) come from earlier tasks you described, not from the A3 supplied, so they are no longer shown. Send Task 1/2 if you want them back. |

## D. Deliberate choices
- **PMN504 A1 emotional-intelligence scores are not published.** They're personal; the page describes the reflection and development goals only.
- **Gym photos** in the EGB316 report are not used, because they show other people in the background.
- **Phone number** is hidden on the site and in the public PDF (`showPhone` in `content/site.ts`).
- **Credit and Pass grades** are not shown (AMN430, EGB423, EGB316, ENN515, ENN544).
- **Domain:** set `site.url` in `content/site.ts` before deploying.
