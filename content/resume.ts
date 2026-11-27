/**
 * Master résumé shown at /resume/. Keep in sync with scripts/resume.py (the PDF).
 * Every line is checked against the submitted reports and transcript.
 */
export const resumeSummary =
  "Mechanical engineering graduate (Master of Professional Engineering, QUT, 2026) focused on reliability, maintenance and rotating equipment. My capstone FMECA of an API-compliant progressive cavity pump ranked ten failure modes and proposed mitigations that cut aggregate RPN from 1,490 to 493 (67%). Trainee workshop experience at an authorised Sandvik distributor. Seeking graduate reliability, maintenance or mechanical engineering roles in mining, oil and gas, defence, manufacturing or infrastructure.";

export const resumeProjects: { title: string; meta: string; slug?: string; points: string[] }[] = [
  {
    title: "Risk assessment of API-compliant progressive cavity pumps (FMECA–SWOT)",
    meta: "ENN594-2 capstone · Individual · High Distinction (89) · 2026",
    slug: "progressive-cavity-pump-risk-assessment",
    points: [
      "Built an eight-stage FMECA–SWOT framework under ISO 31000 for API 676/682 PC pumps from the manufacturer's perspective (PCM Moineau A reference case); scored ten failure modes on a calibrated S/O/D rubric.",
      "Five modes Critical (RPN ≥ 150); top risk elastomer thermal degradation (RPN 224). Mitigations mapped to API 676, API 682 and NACE MR0175 cut aggregate RPN from 1,490 to 493 (67%), leaving no mode in the High band.",
      "Showed ISO 10816-3 vibration is ineffective for PCP bearings; crest-factor monitoring cuts bearing fatigue RPN from 175 to 63. Kept the casing weld (RPN 81, S = 9) as a mandatory action.",
    ],
  },
  {
    title: "Welded connection design audit: hand calculations and ANSYS FEA",
    meta: "EGB316 · Individual · 2025",
    slug: "welded-connection-fatigue-audit",
    points: [
      "Audited a two-sided 5 mm fillet weld (ASTM A36) on a commercial pull-up machine for 70–130 kg users under static, off-centre and fatigue loading; SOLIDWORKS model, ANSYS Workbench with 1 mm mesh convergence.",
      "Goodman hand calculation gave a fatigue FoS of 1.77; FEA found a minimum of 1.47 at the weld root against a 1.5 target, with peak von Mises stress of 81.3 MPa.",
    ],
  },
  {
    title: "Concept design and HAZOP of a green-hydrogen ammonia plant",
    meta: "ENN532 · Individual · Unit HD (87) · 2026",
    slug: "green-ammonia-hazop",
    points: [
      "Drew the P&ID to BS EN ISO 10628 for a low-pressure plant (500 L reactor at ~200 kPag, 10,000 L refrigerated NH₃ tank) and ran a HAZOP over six nodes; built 14 findings into the final P&ID (ESD isolation, PSV and rupture-disc relief, gas detection, scrubber venting).",
    ],
  },
  {
    title: "DMAIC quality improvement on an automated machining line",
    meta: "ENN515 · Team of four · Simulated data",
    slug: "lean-six-sigma-dmaic",
    points: [
      "Wrote the problem definition, executive summary and discussion, and integrated the final report. Pilot: defect rate 13.2% to 10.3%, downtime 14.7 to 11.35 h/week, FPY 86.8% to 89.7%, Cpk 0.57 to 0.98.",
    ],
  },
  {
    title: "HVAC design for a single-storey Brisbane office",
    meta: "EGB423 · Team project · 2025",
    slug: "hvac-system-design",
    points: [
      "Five-zone design: General Office summer load 17.44 kW, ventilation to AS 1668.2, hybrid rooftop packaged unit plus inverter splits, ducts sized for 4–6 m/s.",
    ],
  },
];

export const resumeAlso =
  "SERF solar farm feasibility and impact assessment (ENN544, individual) · Cold-chain logistics and JV market-entry plan (AMN430, individual) · Solar PV inverter asset management (individual) · Pickanjinnie air-quality assessment (ENN532, team) · Cross River Rail project team management (PMN504, team, Distinction) · Solar-powered rocker rover (undergraduate team).";
