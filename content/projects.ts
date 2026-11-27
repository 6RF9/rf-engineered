/**
 * Case studies. Figures come from Raynier's submitted reports (supplied
 * 27 Nov 2026) and official transcript. Where a source report was not supplied,
 * the project's `source` says so and the page is flagged for review.
 *
 * Fields marked `review` hold reflective or contextual wording written for the
 * site that Raynier should confirm against the original report before launch.
 * In `next dev` they show a small REVIEW tag; in production builds they render
 * normally. Search the codebase for "review:" to find them all.
 */

export type EvidenceKind = "pcp" | "dmaic" | "weld" | "ammonia" | "pv" | "hvac" | "solarEia" | "air" | "pmn" | "logistics";

export type Pathway = "reliability" | "mechanical" | "asset";
export type ContributionType = "individual" | "group" | "unconfirmed";

export const pathways: Record<Pathway, { title: string; short: string; emphasis: string[] }> = {
  reliability: {
    title: "Reliability & Maintenance Engineering",
    short: "Reliability & maintenance",
    emphasis: ["FMEA / FMECA", "Failure mechanisms", "Rotating equipment", "Risk assessment", "Maintenance strategy", "Equipment inspection"],
  },
  mechanical: {
    title: "Graduate Mechanical Engineering",
    short: "Mechanical engineering",
    emphasis: ["Machine design", "Engineering calculations", "ANSYS FEA", "CAD", "HVAC", "Technical reporting"],
  },
  asset: {
    title: "Asset Management & Engineering Operations",
    short: "Asset management & operations",
    emphasis: ["Asset criticality", "Maintenance strategy", "Lifecycle thinking", "Risk-based decisions", "Manufacturing quality", "Process safety"],
  },
};

export interface Project {
  slug: string;
  sheet: string;
  unit: string;
  kind: string;
  contributionType: ContributionType;
  pathways: Pathway[];
  featured?: boolean;
  grade?: string;
  year?: string;
  title: string;
  dek: string;
  domain: string[];
  accent: string;
  problem: string;
  whyItMatters: string;
  objectives: string[];
  contribution: string;
  methods: string[];
  standards: string[];
  software?: string[];
  assumptions: string[];
  evidence: EvidenceKind;
  findings: string[];
  limitations: string[];
  recommendations: string[];
  lessons: string;
  industrial: string[];
  related: string[];
  keyFigures: { value: string; label: string }[];
  source: string;
  sourceSupplied: boolean;
  figures?: { src: string; alt: string; caption: string }[];
  review?: string[];
}

export const projects: Project[] = [
  {
    slug: "progressive-cavity-pump-risk-assessment",
    sheet: "01.1",
    unit: "ENN594-2 · Professional Engineering Project (capstone)",
    kind: "Individual capstone, academically supervised",
    contributionType: "individual",
    pathways: ["reliability", "asset", "mechanical"],
    featured: true,
    grade: "High Distinction (89)",
    year: "2026",
    title: "Risk assessment of API-compliant progressive cavity pumps",
    dek: "An integrated FMECA–SWOT framework under ISO 31000, applied from the manufacturer's side of an oil and gas tender, with the PCM Moineau A as the reference case.",
    domain: ["Rotating equipment", "Reliability", "Risk", "Oil & gas"],
    accent: "var(--signal)",
    problem:
      "Progressive cavity pump risk is split between two worlds. Engineers look at elastomer ageing, stator wear, seal leakage and shaft fatigue; commercial teams look at documentation, supply chain and tender compliance. Used on its own, FMEA ranks components but misses tender and supply risk, while SWOT describes strategy but has no engineering depth. A manufacturer tendering API 676/682-compliant pumps needs one auditable view that connects the two.",
    whyItMatters:
      "In upstream service a pump failure is not just a maintenance job. The report's indicative figures put a remote stator replacement at AUD 12,000–38,000 plus 3–14 days of lost production, a shaft fracture from sulphide stress cracking at AUD 60,000–180,000, and a documentation failure at an API audit at the loss of a contract worth AUD 0.75–7.5 million or more.",
    objectives: [
      "Identify the major technical, compliance and organisational failure modes in API-compliant PCP manufacturing and tendering",
      "Build a calibrated S/O/D scoring rubric for PCP service and API 676/682",
      "Calculate RPNs and classify them into project-specific priority bands",
      "Integrate SWOT with the FMECA results",
      "Develop mitigations and calculate residual RPNs",
      "Map mitigations to API 676, API 682 and ISO 31000 for compliance traceability",
      "Recommend improvements to reliability, maintainability, documentation, supply chain and tender readiness",
    ],
    contribution:
      "Individual capstone, supervised by Dr Iman Ashtiani Abdi and Dr Minghan Bao. I defined the scope, built the eight-stage framework and scoring rubric, scored the ten failure modes, developed and re-scored the mitigations, built the API compliance traceability matrix, benchmarked the framework against four published studies, and wrote and defended the report.",
    methods: [
      "Stage 1: commercial context (failure cost, downtime, opportunity)",
      "Stage 2: SWOT for strategic context, per ISO 31000",
      "Stage 3: S, O, D rubric calibrated to PCP service and API 676/682",
      "Stage 4: FMECA, RPN = S × O × D, priority bands, S ≥ 9 mandatory action",
      "Stage 5: SWOT–FMECA integration",
      "Stage 6: mitigation and residual RPN, checked in a spreadsheet",
      "Stage 7: API 676/682 compliance traceability matrix",
      "Stage 8: benchmarking against four published sources",
    ],
    standards: [
      "API 676 (2022): Rotary positive displacement pumps",
      "API 682 (2014, reaffirmed 2022): Shaft sealing systems",
      "ISO 31000:2018: Risk management",
      "IEC 31010:2019: Risk assessment techniques",
      "IEC 60812:2018: FMEA and FMECA",
      "AIAG & VDA FMEA Handbook (2019)",
      "NACE MR0175 / ISO 15156: Sour-service materials",
      "ISO 10816-3: Machinery vibration",
    ],
    assumptions: [
      "Manufacturer's perspective, using PCM Group's public Moineau A and Mining Solutions documentation as the reference case",
      "No site testing, laboratory elastomer testing or proprietary failure-rate data; Occurrence and Detection set from field literature, manufacturer documentation, standards and conservative judgement",
      "Occurrence mapped to the Quality-One MTBF scale (O = 7 ≡ 101–400 hours between failures)",
      "Priority bands set for this project: Critical ≥ 150, High 100–149, Medium < 100; any S ≥ 9 is a mandatory action",
      "Cost and downtime figures are rough engineering-commercial approximations to justify severity, not audited costs",
    ],
    evidence: "pcp",
    findings: [
      "Five of the ten modes fell in the Critical band. Mean pre-mitigation RPN was 149.0 and the aggregate 1,490.",
      "Elastomer thermal degradation ranked first (RPN 224, S 8 / O 7 / D 4). The risk is driven by how often it happens, not by severity.",
      "Casing weld defect scored the lowest RPN (81) but S = 9, so it stays a mandatory action. The low score reflects effective NDE and hydrostatic test controls.",
      "Standard ISO 10816-3 vibration monitoring is ineffective for PCP bearings because eccentric rotor motion masks deterioration. Crest-factor monitoring takes bearing fatigue from RPN 175 to 63.",
      "With all mitigations, aggregate RPN falls from 1,490 to 493 (−67%): 5 modes residual Low, 5 Medium, none High; 7 controls active and 2 planned.",
    ],
    limitations: [
      "No proprietary field failure-rate data, so Occurrence scores rest on literature, benchmarks and judgement.",
      "Post-mitigation RPNs are estimates for decision support, not results validated in the field.",
      "Ten selected failure modes; not every way a PCP can fail.",
      "Some compliance mappings are at requirement-area level where the full standard clause could not be checked.",
      "Built for the manufacturer's view; operators, contractors or regulators would need to adapt it.",
    ],
    recommendations: [
      "Elastomer selection and compound validation (HNBR for high temperature and sour service, quarterly testing)",
      "API 682 seal system controls, with a double seal in H₂S service",
      "IoT crest-factor monitoring and predictive maintenance for bearings",
      "NDE, hydrostatic testing and pressure-boundary assurance",
      "API documentation and traceability governance",
      "Supply-chain resilience: compound buffer stock and dual sourcing",
    ],
    lessons:
      "A low RPN can be the sign of a well-controlled risk rather than a small one. Severity has to be read separately, and the assumptions behind every score have to be written down.",
    industrial: [
      "Recalibrate Occurrence and Detection with real failure histories, maintenance records and sensor data from several installations, as the report recommends.",
      "Run the FMECA as a cross-functional workshop with operations, maintenance and the OEM.",
      "Pilot crest-factor monitoring on a small fleet and measure detection performance before rolling it out.",
      "Adapt the framework to operator-side maintenance planning and other pump types (slurry, wastewater, chemical dosing).",
    ],
    related: ["green-ammonia-hazop", "solar-pv-inverter-reliability"],
    keyFigures: [
      { value: "1,490 → 493", label: "Aggregate RPN, pre → post mitigation" },
      { value: "−67%", label: "Overall reduction, ten failure modes" },
      { value: "5 / 10", label: "Modes in the Critical band before mitigation" },
    ],
    source: "ENN594-2 Final Report (QUT, 2026)",
    sourceSupplied: true,
  },
  {
    slug: "welded-connection-fatigue-audit",
    sheet: "01.2",
    unit: "EGB316 · Design of Machine Elements",
    kind: "Individual design audit",
    contributionType: "individual",
    pathways: ["mechanical"],
    featured: true,
    year: "2025",
    title: "Welded connection design audit of a commercial pull-up machine",
    dek: "Hand calculations and ANSYS Workbench FEA of a two-sided fillet weld on a Precor pull-up machine, under static, off-centre and fatigue loading.",
    domain: ["Mechanical design", "FEA", "Fatigue"],
    accent: "var(--fg)",
    problem:
      "The slanted support arm of a Precor commercial pull-up machine is joined to the upright post by a two-sided 45° fillet weld (5 mm leg, 120 mm effective length) in ASTM A36. The audit had to establish whether that weld is adequate for users from 70 kg to 130 kg, under static, off-centre and repeated loading, against a design factor of safety of 1.5.",
    whyItMatters:
      "Gym equipment takes repeated and sometimes off-centre loading from users who expect it never to fail. Fatigue cracks start at weld roots and toes, and a failure at height injures someone.",
    objectives: [
      "Define load cases for 70, 104 and 130 kg users",
      "Calculate weld stresses by hand and check fatigue with the Goodman criterion",
      "Model the assembly in SOLIDWORKS and analyse it in ANSYS Workbench",
      "Compare the analytical and FEA results against the 1.5 design factor",
    ],
    contribution:
      "Individual assessment. I modelled the joint, wrote the hand calculations, built the SOLIDWORKS model, set up the ANSYS boundary conditions, mesh and fatigue analysis, and compared the two methods.",
    methods: [
      "Free-body, shear and bending-moment diagrams",
      "Weld throat shear and bending stress for three user weights",
      "Static, off-centre and fatigue scenarios at 104 kg",
      "S–N curve for A36 weld metal and the Goodman mean-stress criterion",
      "SOLIDWORKS model of the arm, post and weld",
      "ANSYS Workbench: frictional contacts, mesh convergence from 5 mm to 1 mm, von Mises stress and fatigue factor of safety",
    ],
    standards: ["ASTM A36/A36M: Carbon structural steel", "Goodman mean-stress criterion", "Design factor of safety 1.5"],
    software: ["SOLIDWORKS", "ANSYS Workbench"],
    assumptions: [
      "Maximum design user 104 kg (1,020 N), with 70 kg and 130 kg cases for comparison",
      "Load shared equally between the two weld sides: 510 N each at 104 kg",
      "Final mesh refined to 1 mm at the weld throat: 46,379 nodes, 25,321 elements, with negligible change beyond 1 mm",
    ],
    evidence: "weld",
    findings: [
      "At 104 kg each weld side carries 510 N: 0.85 MPa shear and 22.5 MPa bending stress at the throat. The off-centre case reduced the bending moment to 25.5 N·m.",
      "FEA peak von Mises stress of 81.3 MPa at the weld termination, well below the A36 yield strength.",
      "Minimum fatigue factor of safety from ANSYS: 1.47, at the weld root.",
      "Hand Goodman check, with alternating and mean stress of 37.5 MPa each and a corrected endurance limit of 79.1 MPa: fatigue factor of safety 1.77. Yield-line check: 4.67.",
      "The FEA result is the more conservative one because it captures the stress concentration at the weld root.",
    ],
    limitations: [
      "The FEA minimum of 1.47 sits just under the 1.5 design factor. The report accepted it as within limits for gym equipment, but strictly it is a marginal result.",
      "No physical testing or strain-gauge validation.",
      "Weld modelled with idealised geometry; root and toe stresses are mesh-sensitive.",
    ],
    recommendations: [
      "Visual and NDT inspection for fatigue cracking, focused on the weld root",
      "Anticorrosion coating on the weld for humid and sweat-exposed environments",
      "Fabrication control so the 5 mm fillet size and joint preparation are consistent",
    ],
    lessons:
      "The two methods disagreed by 0.3 on factor of safety, and the reason matters more than the number: the hand calculation averages the throat stress, while the FEA sees the peak at the root. Fatigue is decided at the root.",
    industrial: [
      "Treat 1.47 against a 1.5 target as a non-conformance to close out, for example by checking a 6 mm leg or a longer weld run, rather than as a pass.",
      "Classify the detail to a recognised weld fatigue standard (e.g. AS 4100 or Eurocode 3 detail categories) instead of a generic S–N curve.",
      "Validate with strain gauges at the weld root under a representative load spectrum.",
    ],
    related: ["lean-six-sigma-dmaic", "hvac-system-design"],
    keyFigures: [
      { value: "1.47", label: "Min. fatigue FoS, ANSYS (target 1.5)" },
      { value: "1.77", label: "Fatigue FoS, hand calculation" },
      { value: "81.3 MPa", label: "Peak von Mises at weld termination" },
    ],
    source: "EGB316 Assessment 2: Welded Connection Design Audit",
    sourceSupplied: true,
    figures: [
      { src: "/evidence/weld/solidworks-model.png", alt: "SOLIDWORKS model of the slanted arm welded to the upright post", caption: "SOLIDWORKS model of the arm, post and weld." },
      { src: "/evidence/weld/free-body-diagram.png", alt: "Software-calculated free body diagram of the arm with reaction forces", caption: "Free-body diagram used for the hand calculations." },
      { src: "/evidence/weld/mesh.jpg", alt: "Close-up of the refined mesh at the weld", caption: "Mesh refined to 1 mm at the weld throat (46,379 nodes, 25,321 elements)." },
      { src: "/evidence/weld/von-mises.png", alt: "ANSYS von Mises stress contour with maximum at the weld termination", caption: "von Mises stress, with the peak at the weld termination." },
      { src: "/evidence/weld/factor-of-safety.png", alt: "ANSYS fatigue factor of safety contour with minimum at the weld root", caption: "Fatigue factor of safety, minimum 1.47 at the weld root." },
      { src: "/evidence/weld/hand-calc-goodman.jpg", alt: "Handwritten Goodman diagram and fatigue calculation", caption: "Hand calculation: Goodman diagram and fatigue check." },
    ],
    review: ["limitations", "industrial"],
  },
  {
    slug: "green-ammonia-hazop",
    sheet: "01.3",
    unit: "ENN532 · Safety & Environmental Management",
    kind: "Individual concept design and safety study",
    contributionType: "individual",
    pathways: ["asset", "reliability"],
    featured: true,
    grade: "Unit grade HD (87)",
    year: "2026",
    title: "Concept design and HAZOP of a green-hydrogen ammonia plant",
    dek: "A low-pressure green ammonia plant beside the Pickanjinnie Nitrogen Facility: P&ID, HAZOP across six process nodes, and the safeguards it added to the final design.",
    domain: ["Process safety", "HAZOP", "P&ID"],
    accent: "var(--signal)",
    problem:
      "Conventional Haber ammonia synthesis runs at 100–200 atmospheres and 400–550 °C. The brief was a concept-level plant about 200 m from the existing Pickanjinnie Nitrogen Facility, using green electricity, water electrolysis, nitrogen from the existing plant and low-pressure catalytic synthesis. Its safety and environmental controls had to be designed and checked before detailed design.",
    whyItMatters:
      "Hydrogen flammability, oxygen enrichment, ammonia toxicity, steam heating and reactor overpressure all occur in one small plant. Finding the deviations at concept stage, and building the controls into the P&ID, costs far less than retrofitting them.",
    objectives: [
      "Define the process: electrolysis, gas feed, synthesis, storage and vent treatment",
      "Prepare a P&ID to BS EN ISO 10628, BS ISO 15519 and BS ISO 14617",
      "Run a HAZOP across the process nodes",
      "Feed the HAZOP findings back into the final P&ID",
    ],
    contribution:
      "Individual assessment. I developed the process concept, prepared the P&ID, ran the HAZOP across the six process nodes, fed the findings back into the final P&ID, and specified the safety, maintenance and environmental controls.",
    methods: [
      "Process concept: atmospheric-pressure electrolysis, H₂/N₂ feed, low-pressure catalytic synthesis",
      "P&ID with equipment, instrument and valve tagging",
      "HAZOP over six nodes: water feed and electrolysis, oxygen handling, H₂/N₂ compression and feed, reactor and steam heating, refrigerated storage, vent and scrubber",
      "Guidewords No, More, Less, Reverse, High, Low, Other than, applied to flow, pressure, temperature, composition, level, containment and utilities",
      "Qualitative risk ranking (low / medium / high) and hierarchy of controls",
    ],
    standards: ["IEC 61882: HAZOP studies", "BS EN ISO 10628: P&ID", "BS ISO 15519: Process diagrams", "BS ISO 14617: Graphical symbols", "Environmental Protection Act 1994 (Qld), s 319"],
    assumptions: [
      "Concept stage: equipment sizes are design targets, not vendor data",
      "Nitrogen and 1,200 kPag steam supplied by the existing facility",
      "Oxygen exported to the existing plant, or diverted to a safe vent when it cannot be accepted",
    ],
    evidence: "ammonia",
    findings: [
      "Process: E-101 electrolyser, M-101 mixer, C-101 booster compressor, R-101 500 L shell-and-tube reactor at ~200 kPag and 120 °C heated by 1,200 kPag steam, TK-101 10,000 L refrigerated tank, S-101 ammonia scrubber.",
      "Highest hazards: hydrogen leakage at the feed and compressor, oxygen backflow, incorrect N₂:H₂ ratio, reactor overpressure, loss of steam temperature control, tank overfill, refrigeration failure and scrubber underperformance.",
      "Fourteen HAZOP findings were turned into P&ID changes, eight of them rated high priority.",
      "Reactor overpressure is covered in layers: PT-101 and TT-101 trips, ESDV-101 isolation, PSV-101 and RD-101 relief, and the relief routed to the S-101 scrubber.",
    ],
    limitations: [
      "Concept-level HAZOP. A full study needs final P&IDs, vendor data and a multidisciplinary team.",
      "Risk ranked qualitatively; no consequence modelling or LOPA.",
    ],
    recommendations: [
      "Link hydrogen detection (GD-101) to automatic ESD isolation instead of relying on operator action",
      "Add a low-nitrogen-flow trip so hydrogen cannot keep flowing if nitrogen is lost",
      "Calibrate and function-test critical instruments, gas detectors and shutdown valves as part of planned maintenance",
    ],
    lessons:
      "Working through the HAZOP node by node finds interactions a component review misses, such as nitrogen loss producing a hydrogen-rich reactor feed. It also shows whether the control philosophy on the P&ID actually holds.",
    industrial: [
      "Follow the HAZOP with LOPA and SIL-rate the ESD functions.",
      "Run it as a facilitated team study with operations and maintenance present.",
      "Carry safeguard proof-testing into the asset management plan from commissioning.",
    ],
    related: ["pickanjinnie-air-quality-assessment", "progressive-cavity-pump-risk-assessment"],
    keyFigures: [
      { value: "6 nodes", label: "HAZOP process nodes" },
      { value: "14", label: "HAZOP findings built into the final P&ID" },
      { value: "~200 kPag", label: "Low-pressure synthesis, 500 L reactor" },
    ],
    source: "ENN532 Assessment 3: Design Study of Safety and Environmental Impact Mitigation Systems",
    sourceSupplied: true,
    figures: [
      { src: "/evidence/ammonia/pid.png", alt: "Concept P&ID of the Pickanjinnie green ammonia plant showing electrolyser, mixer, compressor, reactor, refrigerated tank, scrubber, instruments and safety valves", caption: "My concept P&ID, drawing ENN532-A3-PID-001 rev A, to BS EN ISO 10628 / BS ISO 15519 / BS ISO 14617. Select to open full size." },
    ],
  },
  {
    slug: "lean-six-sigma-dmaic",
    sheet: "01.4",
    unit: "ENN515 · Total Quality Management",
    kind: "Academic group project (four students)",
    contributionType: "group",
    pathways: ["asset", "mechanical"],
    title: "DMAIC quality improvement on an automated machining line",
    dek: "Defects, downtime and process capability on a CNC and robotic line at a Brisbane precision manufacturer (case company), worked through Define–Measure–Analyse–Improve–Control.",
    domain: ["Quality", "Manufacturing", "Process capability"],
    accent: "var(--blueprint)",
    problem:
      "The automated line at MechTech Precision Manufacturing (the case company) combined CNC machining, robotic handling, PLC control and sensor inspection. Over four weeks it produced 8,000 units with 1,056 defective (13.2%), a first-pass yield of 86.8%, 14.7 hours of downtime a week and a Cpk of 0.57.",
    whyItMatters:
      "When a tool wears, a sensor drifts or the PLC drops out, quality and availability fall together. Final inspection alone cannot fix that, so quality has to be built into the process through maintenance, calibration and standard work.",
    objectives: [
      "Measure baseline defect rate, FPY, downtime and capability",
      "Find the dominant causes of defects and downtime",
      "Pilot improvements and measure the change",
      "Set targets: defect rate below 8%, FPY above 92%, downtime below 10 h/week, Cpk above 1.33",
    ],
    contribution:
      "Group project of four. My part was the background and problem context, the executive summary, the discussion, and integrating and editing the final report, including the problem statement and KPI interpretation.",
    methods: [
      "DMAIC framework",
      "Voice of the Customer, Critical-to-Quality mapping, SIPOC",
      "Pareto analysis of defect categories",
      "Fishbone and 5 Whys",
      "FMEA of process failure modes",
      "Process capability (Cp, Cpk) against a 50.00 ± 0.20 mm specification",
      "SPC and a control plan",
    ],
    standards: ["DMAIC / Lean Six Sigma", "AIAG & VDA FMEA Handbook (2019)", "Cpk > 1.33 capability target"],
    assumptions: [
      "Four weeks of simulated production data for baseline (8,000 units) and a pilot (4,100 units)",
      "Revised RPNs assume the proposed controls reduce occurrence or improve detection",
    ],
    evidence: "dmaic",
    findings: [
      "Dimensional inaccuracy (45.0%) and surface defects (25.0%) made up 70% of defects.",
      "Tool wear (29.9%) and sensor calibration faults (22.8%) caused 52.7% of downtime.",
      "FMEA ranked tool wear first (RPN 280), then sensor drift (252) and PLC malfunction (180).",
      "Pilot results: defect rate 13.2% → 10.3%, FPY 86.8% → 89.7%, downtime 14.7 → 11.35 h/week, Cpk 0.57 → 0.98 (Cp 0.94 → 1.19).",
      "None of the final targets was fully met. The process improved but is not yet capable.",
    ],
    limitations: [
      "Simulated data, not plant measurements.",
      "Short pilot; capability may not hold over longer runs and tool-wear cycles.",
    ],
    recommendations: [
      "Tool-life logs and scheduled tool replacement",
      "Pre-shift sensor zero checks and weekly calibration",
      "PLC fault-code logging and an escalation rule",
      "Setup checklists, SOP audits and operator training",
      "SPC charts and monthly capability reviews towards Cpk > 1.33",
    ],
    lessons:
      "The baseline mean was 50.078 mm against a 50.00 mm target. Centring and spread were both problems, and Cp versus Cpk shows which one remains: the pilot moved the mean to 50.035 mm and cut σ from 0.071 to 0.056 mm.",
    industrial: [
      "Run measurement system analysis (gauge R&R) before trusting capability numbers.",
      "Confirm capability over a longer, statistically sized production run.",
      "Link tool-life and calibration triggers to the CMMS so they generate work orders automatically.",
    ],
    related: ["progressive-cavity-pump-risk-assessment", "welded-connection-fatigue-audit"],
    keyFigures: [
      { value: "13.2 → 10.3%", label: "Defect rate, baseline → pilot" },
      { value: "14.7 → 11.35 h", label: "Weekly downtime" },
      { value: "0.57 → 0.98", label: "Cpk (target > 1.33)" },
    ],
    source: "ENN515 group report: Quality improvement at MechTech Precision Manufacturing",
    sourceSupplied: true,
  },
  {
    slug: "hvac-system-design",
    sheet: "01.5",
    unit: "EGB423 · HVAC",
    kind: "Academic group design project",
    contributionType: "group",
    pathways: ["mechanical"],
    year: "2025",
    title: "HVAC design for a single-storey office in Brisbane",
    dek: "Zoning, heating and cooling loads, ventilation to AS 1668.2, system selection and duct sizing for an office over a basement car park.",
    domain: ["Building services", "Thermal design", "Ventilation"],
    accent: "var(--blueprint)",
    problem:
      "A new single-storey suburban office above a basement car park in Brisbane needed a complete HVAC design for the client brief: zoning, heating and cooling loads, ventilation, system selection, duct sizing and energy-efficiency measures. Fire and smoke control, switchboards, stair pressurisation and costing were outside scope.",
    whyItMatters:
      "Brisbane's humid subtropical climate makes summer cooling the governing case, but zones with very different occupancy (an open office, an intermittently used conference room, a kitchen with high latent load) cannot be served well by one system.",
    objectives: [
      "Zone the building by occupancy, load profile and ventilation need",
      "Calculate summer and winter loads for each zone",
      "Set ventilation and exhaust rates to AS 1668.2",
      "Select systems and size ducts for 4–6 m/s",
    ],
    contribution:
      "Team project. I worked on the design with the project team: zoning, loads, ventilation, system selection and ducting, with roles, meeting minutes and the work breakdown structure recorded in the report appendices.",
    methods: [
      "Outdoor design conditions from BOM data checked against ASHRAE 0.4% and 99.6% values",
      "Five-zone strategy: General Office, Reception, Conference, Kitchen/Lunchroom, Toilets (exhaust only)",
      "U-values and summer/winter load calculation per ASHRAE Fundamentals",
      "Outdoor air at 10 L/s per person (15 L/s in the conference room); toilet exhaust at 20 L/s per fixture with a 1.25 safety factor",
      "Centralised vs decentralised comparison and equipment selection",
      "Duct sizing for 4–6 m/s; CAV and VAV control strategies",
    ],
    standards: ["AS 1668.2: Ventilation design", "ASHRAE Standard 55: Thermal comfort", "ASHRAE Handbook – Fundamentals (2021)", "NCC Section J: Energy efficiency", "AIRAH DA20"],
    assumptions: [
      "Summer peak governs plant sizing in a cooling-dominated climate",
      "Annual energy estimate based on 2,080 operating hours and a system COP of 3.2",
    ],
    evidence: "hvac",
    findings: [
      "Summer design loads: General Office 17.44 kW, Conference 3.20 kW, Kitchen 2.68 kW, Reception 2.23 kW. Toilets are exhaust-only.",
      "General Office ventilation: 700 L/s for 70 occupants; toilet exhaust 50 L/s including the safety factor.",
      "Hybrid system: a Daikin UAYQ-P140 packaged rooftop unit (18–22 kW, COP 3.4–3.6) with VSD fans, economiser and BMS for the open office, and Daikin 5.0 kW inverter split systems (COP 4.0) for the smaller, intermittent zones.",
      "Energy measures: VSDs, zoning dampers, demand-controlled ventilation, economiser mode, inverter compressors and programmable thermostats.",
    ],
    limitations: [
      "Concept design: no commissioning, air balancing or measured performance.",
      "Fire and smoke control, switchboards, stair pressurisation and costing were excluded by the brief.",
    ],
    recommendations: [
      "BMS-based monitoring with an annual performance audit",
      "Future upgrades: energy recovery ventilation, solar cooling and storage",
    ],
    lessons:
      "Zoning drives the whole design. Once an intermittently used conference room is separated from an all-day office, the right answer is two different systems, not one larger one.",
    industrial: [
      "Confirm loads in simulation software and reconcile them with the hand calculation and the equipment capacity before procurement.",
      "Add a maintenance-access review so filters, coils and fans can actually be serviced.",
      "Plan commissioning and air balancing against the design airflows.",
    ],
    related: ["welded-connection-fatigue-audit", "solar-farm-environmental-impact-assessment"],
    keyFigures: [
      { value: "17.44 kW", label: "General Office summer design load" },
      { value: "5 zones", label: "Including exhaust-only toilets" },
      { value: "700 L/s", label: "Office outdoor air, 70 occupants" },
    ],
    source: "EGB423 HVAC Design Project report (group)",
    sourceSupplied: true,
  },
  {
    slug: "solar-pv-inverter-reliability",
    sheet: "01.6",
    unit: "Asset management coursework",
    kind: "Individual asset-management study",
    contributionType: "individual",
    pathways: ["asset", "reliability"],
    title: "Reliability and asset management of a 5 MW solar PV inverter fleet",
    dek: "Critical assets, failure mechanisms and maintenance strategy for inverters at a Queensland solar PV site.",
    domain: ["Asset management", "Renewables", "Maintenance strategy"],
    accent: "var(--blueprint)",
    problem:
      "Inverters are among the most failure-prone major components of a utility PV system, and each carries a share of the plant's output. The study set out to identify the critical assets and decide how they should be maintained over their life for a 5 MW Queensland system.",
    whyItMatters:
      "An inverter outage takes generation offline at once. Maintenance strategy, spares and monitoring decide availability and lifecycle cost.",
    objectives: ["Identify critical assets", "Relate failure mechanisms to maintenance strategy", "Consider lifecycle, operational risk and availability"],
    contribution: "My study: I assessed asset criticality, failure mechanisms, preventive and predictive maintenance options, lifecycle and operational risk, and availability for the system.",
    methods: ["Asset criticality assessment", "Failure mechanism review", "Preventive vs predictive maintenance selection", "Lifecycle and operational-risk analysis"],
    standards: ["ISO 55000 asset management principles"],
    assumptions: ["Academic study of a representative 5 MW system"],
    evidence: "pv",
    findings: [
      "Inverters identified as critical assets for availability.",
      "Maintenance strategy matched to failure mechanism: condition-based where degradation can be detected, time-based where it cannot.",
    ],
    limitations: ["No operating or SCADA data from the site was used."],
    recommendations: ["Match maintenance strategy to failure mechanism"],
    lessons: "Asset criticality comes before maintenance strategy: what to maintain, and how hard, follows from what each asset failing actually costs.",
    industrial: [
      "Use inverter SCADA alarm and fault-code history to quantify failure rates and set maintenance intervals.",
      "Model spares against inverter lead times and lost-generation cost.",
    ],
    related: ["progressive-cavity-pump-risk-assessment", "solar-farm-environmental-impact-assessment"],
    keyFigures: [
      { value: "5 MW", label: "Queensland PV system" },
      { value: "PM + PdM", label: "Strategy options evaluated" },
      { value: "ISO 55000", label: "Asset management framework" },
    ],
    source: "Source report not yet supplied",
    sourceSupplied: false,
  },
  {
    slug: "solar-farm-environmental-impact-assessment",
    sheet: "01.7",
    unit: "ENN544 · Sustainable Practice in Engineering",
    kind: "Individual feasibility and impact assessment",
    contributionType: "individual",
    pathways: ["asset"],
    title: "Feasibility and impact assessment of the SERF solar farm",
    dek: "The key challenges to approving, building and operating a solar farm at the Samford Ecological Research Facility, a biodiversity hotspot in Brisbane's north-west.",
    domain: ["Environmental assessment", "Renewables", "Feasibility"],
    accent: "var(--signal)",
    problem:
      "Building on the feasibility study and EIA from earlier tasks, the brief was to treat the SERF solar farm (Camp Mountain, Brisbane) as a real development and identify the key challenges to its approval, construction and operation. The site has riparian zones along Samford Creek, flood exposure and bushfire risk.",
    whyItMatters:
      "The farm is planned to produce about 10,950 MWh a year, enough for roughly 1,000 homes in Ferny Grove, on land that is ecologically sensitive. Approval depends on showing that its environmental and community effects are understood and controlled.",
    objectives: [
      "Plan environmental mitigation for flood, erosion, bushfire and biodiversity",
      "Design community and stakeholder engagement",
      "Set out storage and grid integration",
      "Manage resources and construction impact, and map regulatory compliance",
    ],
    contribution: "Individual report (Assessment 3), drawing on my earlier feasibility study (Task 1) and EIA (Task 2) for the same site.",
    methods: [
      "Site-specific challenge identification",
      "Mitigation planning: elevated panels, retention basins with bio-retention cells and swales, permeable access roads",
      "Bushfire planning: firebreaks, low-flammability buffers and non-combustible mounts",
      "Biodiversity: buffer zones, wildlife corridors, monitoring with drones and camera traps",
      "Stakeholder engagement plan and regulatory review (EPBC)",
    ],
    standards: ["EPBC Act approvals", "Queensland 50% renewable target by 2030"],
    assumptions: [
      "Generation estimate of 10,950 MWh a year from the Task 1 feasibility study",
      "Equipment named at concept level: Maxeon 7 bifacial panels (> 22% efficiency), SMA Sunny Tripower CORE2 inverters (98.3% conversion efficiency)",
    ],
    evidence: "solarEia",
    findings: [
      "Four challenge areas set the project's constraints: environmental mitigation, community engagement, storage and grid integration, and sustainable resources with regulatory compliance.",
      "Flood and erosion: panels mounted above flood level, detention basins with bio-retention cells and vegetated swales, and permeable access roads.",
      "Construction: recycled mounting materials, prefabrication, electric machinery for noise, dust suppression, timing around wildlife breeding seasons, and native revegetation afterwards.",
      "Compliance: EPBC approval, ongoing audits and public reporting.",
    ],
    limitations: [
      "Qualitative assessment; no hydrological or bushfire modelling in this report.",
      "Equipment choices are indicative. Storage was proposed as modular Tesla Powerwall 2 units (13.5 kWh each), a residential product.",
    ],
    recommendations: [
      "Elevate infrastructure above flood level and control runoff with basins and swales",
      "Maintain firebreaks and low-fuel buffers",
      "Engage the community through the project's whole life with a dedicated liaison officer",
    ],
    lessons:
      "On a sensitive site, the constraints decide the design. Flood levels, creek buffers and wildlife corridors fix where panels can go before any equipment is chosen.",
    industrial: [
      "Size storage as a utility-scale battery system against a defined duty, rather than stacking residential units.",
      "Run flood and bushfire modelling and use a yield model (e.g. PVsyst) with measured irradiance.",
      "Carry flood and bushfire controls into the asset management plan for the operating life.",
    ],
    related: ["solar-pv-inverter-reliability", "pickanjinnie-air-quality-assessment"],
    keyFigures: [
      { value: "10,950 MWh", label: "Estimated annual generation" },
      { value: "~1,000", label: "Homes supplied, Ferny Grove" },
      { value: "4", label: "Challenge areas assessed" },
    ],
    source: "ENN544 Assessment 3: Feasibility and Impact Assessment of the SERF Solar Farm Project",
    sourceSupplied: true,
    review: ["industrial"],
  },
  {
    slug: "pickanjinnie-air-quality-assessment",
    sheet: "01.8",
    unit: "ENN532 · Safety & Environmental Management",
    kind: "Academic group assessment and presentation",
    contributionType: "group",
    pathways: ["asset", "reliability"],
    grade: "Unit grade HD (87)",
    year: "2026",
    title: "Air-quality impact of expanding the Pickanjinnie fertiliser plant",
    dek: "NOx and ammonia emissions, AUSPLUME dispersion modelling and controls for a plant that plans to double its production.",
    domain: ["Environmental engineering", "Air quality", "Compliance"],
    accent: "var(--signal)",
    problem:
      "The Pickanjinnie fertiliser plant in western Queensland plans to double production, which would double its emissions without new controls. Its environmental approval dates from 2004 and no longer reflects current Queensland requirements.",
    whyItMatters:
      "NOx and ammonia affect respiratory health, and ammonia forms fine particulate (PM2.5) in the atmosphere. Breaching the air-quality objective would stop the expansion.",
    objectives: ["Review the 2004 approval against current requirements", "Characterise emissions and how they scale with expansion", "Model NOx dispersion", "Recommend controls"],
    contribution:
      "Group project of four students. My section (slides 7–14) covered the review of the existing approval, the EIA framework, the plant's current emissions, NOx formation, ammonia emissions and health impacts. Dispersion modelling was presented by another team member.",
    methods: ["Compliance review of the 2004 approval", "Five-stage EIA framework", "Emissions inventory", "AUSPLUME Gaussian plume modelling of stack NOx"],
    standards: ["Environmental Protection Act 1994 (Qld)", "Environmental Protection (Air) Policy 2019 (Qld)", "AUSPLUME"],
    assumptions: ["Emissions scale with production when no controls are added", "Conservative inputs: 20 m stack, no controls"],
    evidence: "air",
    findings: [
      "The 2004 approval lacks an ammonia assessment and real-time monitoring, does not consider greenhouse gases, and had inadequate First Nations cultural heritage consultation.",
      "Modelled peak NOx of 45–60 µg/m³ near Roma against a 62 µg/m³ objective, peaking about 800 m downwind.",
      "Doubling production without controls would take NOx past the objective.",
      "Proposed controls: stack raised from 20 m to 45 m, low-NOx burners, ammonia wet scrubbers (over 90% reduction) and continuous monitoring, at an estimated AUD 5–8M.",
    ],
    limitations: ["Screening-level modelling with conservative inputs.", "Control effectiveness figures are design estimates."],
    recommendations: ["Approve the expansion only with the control package", "Continuous emissions monitoring"],
    lessons: "A result just under a limit is not a safe margin. When production doubles, a plant that barely complies today does not comply tomorrow.",
    industrial: ["Re-run with site meteorology and a current regulatory model.", "Put scrubbers and CEMS into the maintenance plan."],
    related: ["green-ammonia-hazop", "solar-farm-environmental-impact-assessment"],
    keyFigures: [
      { value: "45–60 µg/m³", label: "Modelled peak NOx vs 62 µg/m³ objective" },
      { value: "20 → 45 m", label: "Proposed stack height" },
      { value: ">90%", label: "Ammonia reduction, wet scrubbers" },
    ],
    source: "Group presentation slides (not yet supplied)",
    sourceSupplied: false,
    review: ["findings"],
  },
  {
    slug: "cross-river-rail-project-team-management",
    sheet: "01.9",
    unit: "PMN504 · Managing Project Teams",
    kind: "Group report, plus individual reflective journal",
    contributionType: "group",
    pathways: ["asset"],
    grade: "Unit grade Distinction",
    year: "2026",
    title: "Project team management on Cross River Rail",
    dek: "Stakeholder communication, conflict management and ethical decision-making on Brisbane's Cross River Rail, plus an individual reflection on leadership and emotional intelligence.",
    domain: ["Project management", "Stakeholders", "Leadership"],
    accent: "var(--blueprint)",
    problem:
      "Large infrastructure projects bring many stakeholders, disruption and competing obligations. The group report applied project-team models to Cross River Rail. A separate individual assessment examined my own emotional intelligence and leadership and set development goals.",
    whyItMatters:
      "Engineering projects more often go wrong through communication, conflict and judgement than through calculation.",
    objectives: ["Analyse stakeholder communication", "Apply the Thomas-Kilmann conflict modes", "Work an ethical dilemma through Kidder's nine steps", "Set personal development goals (individual journal)"],
    contribution:
      "Group report by four students. Before submission I found that one appendix did not match the brief and followed it up with the team member and the lecturer. Assessment 1 was my individual reflective journal: a literature review on emotional intelligence, reflection on my assessment results, a leadership analysis and SMART development goals.",
    methods: ["Stakeholder analysis", "Thomas-Kilmann Conflict Mode Instrument", "Kidder's nine-step ethical model", "Emotional-intelligence and leadership self-assessment (individual)", "SMART goal setting (individual)"],
    standards: ["Thomas-Kilmann Conflict Mode Instrument", "Kidder's ethical decision-making model", "Tuckman's team development stages"],
    assumptions: ["Desk-based analysis of published project information"],
    evidence: "pmn",
    findings: [
      "The ethical dilemma was framed as right versus right rather than right versus wrong.",
      "The group recommended continuing with enhanced mitigation, a third option between stopping and carrying on unchanged.",
      "The individual reflection identified self-regulation under pressure and turning empathy into action as my main development areas, with SMART goals for each.",
    ],
    limitations: ["Desk-based analysis; no access to project personnel."],
    recommendations: ["Continue with enhanced mitigation rather than accept a false choice"],
    lessons: "In a team, the small checks before something goes out often decide the result, and someone has to own them.",
    industrial: ["Use a stakeholder register and communication plan from the start of a project.", "Agree how the team will handle conflict before it happens."],
    related: ["logistics-cold-chain-network-design", "lean-six-sigma-dmaic"],
    keyFigures: [
      { value: "3", label: "Models applied: stakeholder, TKI, Kidder" },
      { value: "4", label: "Team members" },
      { value: "Distinction", label: "Unit grade" },
    ],
    source: "PMN504 Assessment 1 (individual journal, supplied); group report not yet supplied",
    sourceSupplied: true,
    review: ["findings"],
  },
  {
    slug: "logistics-cold-chain-network-design",
    sheet: "01.10",
    unit: "AMN430 · International Logistics Management",
    kind: "Individual operations and logistics plan",
    contributionType: "individual",
    pathways: ["asset"],
    year: "2024",
    title: "Cold-chain logistics and market entry for a premium sorbet brand",
    dek: "A hub-and-spoke cold chain across five Australian cities, and a joint-venture vs wholly-owned entry comparison, for Bolivian producer Cream Andes.",
    domain: ["Supply chain", "Operations", "Financial modelling"],
    accent: "var(--blueprint)",
    problem:
      "Cream Andes, a Bolivian premium sorbet producer, planned to enter the Australian market. The product has to stay frozen from production to customer across a large country with long distances between cities, and the entry model has to limit capital risk.",
    whyItMatters:
      "A broken cold chain destroys the product, and the wrong entry model ties up capital in a market the company does not yet know.",
    objectives: [
      "Analyse geography and logistics infrastructure",
      "Segment customers and locate facilities",
      "Configure the network and choose transport modes",
      "Compare joint-venture and wholly-owned entry",
      "Set KPIs and a contingency plan",
    ],
    contribution: "Individual assessment.",
    methods: [
      "Geographic and infrastructure analysis",
      "Customer cluster analysis and segmentation",
      "Facility location: a central hub plus four distribution centres",
      "Transport mode selection: air cargo between cities, refrigerated vans for last mile",
      "Spreadsheet financial model comparing JV and WOS entry",
      "Procurement matrix, risk assessment and packaging plan",
    ],
    standards: ["KPI framework", "FSC-certified packaging"],
    assumptions: ["KPIs are planning targets, not measured results", "Financial model figures as built in the assessment spreadsheet"],
    evidence: "logistics",
    findings: [
      "Network: central hub at Tullamarine (Melbourne), with distribution centres at Botany (Sydney), Eagle Farm (Brisbane), Kewdale (Perth) and Gillman (Adelaide), each near an airport or port.",
      "Financial model: joint-venture entry gave a 16.5% net profit margin, against −1.6% for a wholly-owned subsidiary, so JV entry was recommended.",
      "KPI targets: 225 t of sales a year, 25% net profit margin, customer satisfaction above 90%, delivery within 48 hours, asset turnover of 2.2.",
      "Contingency: buffer stock in Melbourne, several carriers, and 3PL backup for transport and warehousing.",
    ],
    limitations: ["Planning-level model; no carrier quotes or operating data.", "KPI targets are aspirations, not outcomes."],
    recommendations: ["Enter through a joint venture", "Sustainable packaging: HDPE containers, biodegradable shrink wrap, FSC sleeves", "IoT temperature monitoring across the cold chain"],
    lessons: "Operations and finance cannot be designed separately: the transport mode and the ownership model each move the margin.",
    industrial: ["Validate costs with carrier quotes and test cold-chain integrity with temperature loggers.", "Run sensitivity analysis on volume, exchange rate and freight cost."],
    related: ["cross-river-rail-project-team-management", "lean-six-sigma-dmaic"],
    keyFigures: [
      { value: "16.5% vs −1.6%", label: "Net margin: JV vs wholly owned (model)" },
      { value: "5 cities", label: "Hub-and-spoke network" },
      { value: "<48 h", label: "Delivery time target" },
    ],
    source: "AMN430 Assessment 2: Strategic Logistics and Market Expansion Plan for Cream Andes",
    sourceSupplied: true,
  },
];

export const otherWork = [
  { unit: "B.E.", title: "Solar-powered rocker rover", detail: "Undergraduate team project, Sreenidhi Institute of Science and Technology (2021): mechanical design, power system and fabrication." },
  { unit: "EGB435", title: "Advanced Manufacturing & Industrial Automation", detail: "Unit completed with a Distinction." },
  { unit: "ENN593-1", title: "Professional Engineering Project 1", detail: "Unit completed with a Distinction." },
];

export const contributionLabel: Record<ContributionType, string> = {
  individual: "Individual work",
  group: "Team project",
  unconfirmed: "Academic coursework",
};

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
