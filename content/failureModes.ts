/**
 * Failure-mode register for the Reliability Lab and the capstone case study.
 *
 * SOURCE: ENN594-2 Final Report (QUT, 2026), "Risk Assessment (Manufacturer's
 * Perspective) for API-Compliant Progressive Cavity Pumps: An Integrated
 * FMECA–SWOT Framework" — Table 4.1 (S, O, D, RPN, priority), Table 4.4
 * (post-mitigation RPN, mitigation, status, residual priority), Table 3.2
 * (indicative cost and downtime) and Table 4.5 (API traceability).
 *
 * `mechanism`, `causes` and `identify` add general engineering explanation for
 * visitors and are labelled as such in the interface. Every number is from the report.
 */

export type Anchor =
  | "motor" | "reducer" | "coupling" | "bearing" | "seal" | "suction"
  | "rotor" | "stator" | "stator-discharge" | "shaft" | "system";

export type Degradation = "heat" | "leak" | "offset" | "pitting" | "spall" | "wear" | "crack" | "twist" | "none";

export type Band = "Critical" | "High" | "Medium";
export type Residual = "Low" | "Medium";

export interface FailureMode {
  code: string;
  title: string;
  short: string;
  component: string;
  anchor: Anchor;
  degradation: Degradation;
  S: number; O: number; D: number;
  rpn: number;
  band: Band;
  postRpn: number;
  reduction: number;
  residual: Residual;
  status: "Active" | "Planned";
  severityNote?: string;
  mechanism: string;
  causes: string[];
  consequences: string;
  cost?: string;
  identify: string[];
  finding: string;
  mitigation: string;
  standards: string[];
}

export const AGGREGATE = { pre: 1490, post: 493, reductionPct: 67, meanPre: 149.0 } as const;
export const BANDS = "Priority bands used in the report: Critical RPN ≥ 150 · High 100–149 · Medium < 100. Residual: Low < 50 · Medium 50–99.";

export const failureModes: FailureMode[] = [
  {
    code: "FM-01", title: "Elastomer thermal degradation", short: "Elastomer thermal",
    component: "Stator elastomer", anchor: "stator", degradation: "heat",
    S: 8, O: 7, D: 4, rpn: 224, band: "Critical", postRpn: 72, reduction: 68, residual: "Medium", status: "Active",
    mechanism: "The stator elastomer is cyclically compressed by the rotor's interference fit. Hysteresis heat adds to process temperature; once the compound's limit is passed it hardens, swells, cracks or debonds and the seal lines between cavities are lost.",
    causes: ["NBR elastomer in BTEX / H₂S service", "Process temperature above the compound's rating", "Dry running or suction starvation"],
    consequences: "Loss of volumetric efficiency, elastomer debris downstream, then a stator change.",
    cost: "AUD 12,000–38,000 per remote stator replacement and 3–14 days lost production (report estimate, shared with FM-06).",
    identify: ["Flow and discharge-pressure trend against speed", "Drive torque trend", "Quarterly lab testing of the compound: hardness, swell, IR spectroscopy"],
    finding: "Occurrence (O = 7) drives the criticality. Without compound validation, O = 7 corresponds to 101–400 hours between failures on the Quality-One MTBF scale.",
    mitigation: "HNBR compounds PCM 198 / 206 for temperatures above 100 °C and sour service, plus quarterly compound testing. O falls from 7 to 3.",
    standards: ["API 676"],
  },
  {
    code: "FM-04", title: "Sulphide stress cracking of the shaft", short: "SSC shaft",
    component: "Shaft and connecting rod", anchor: "shaft", degradation: "pitting",
    S: 9, O: 4, D: 5, rpn: 180, band: "Critical", postRpn: 72, reduction: 60, residual: "Medium", status: "Active",
    severityNote: "S = 9: mandatory action.",
    mechanism: "In wet H₂S service, hydrogen absorbed into a susceptible high-strength steel under tensile stress causes brittle cracking, often with no visible warning.",
    causes: ["Sour or chloride service", "Shaft steel not qualified to sour-service limits", "Cyclic torsional stress"],
    consequences: "Shaft fracture, an HSSE incident and a forced outage.",
    cost: "AUD 60,000–180,000 per incident and 7–21 days down (report estimate).",
    identify: ["Material certificates and positive material identification (PMI)", "NDE at overhaul", "H₂S content of the process fluid"],
    finding: "D = 5 because subsurface SSC crack initiation cannot be detected non-invasively in service.",
    mitigation: "AISI 329LN 22Cr duplex stainless shaft, ECTFE (Halar)-coated connecting rod, NACE MR0175 compliance check and PMI at manufacture.",
    standards: ["NACE MR0175 / ISO 15156", "API 676"],
  },
  {
    code: "FM-06", title: "Abrasive stator wear", short: "Abrasive wear",
    component: "Stator / rotor seal lines", anchor: "stator-discharge", degradation: "wear",
    S: 6, O: 6, D: 5, rpn: 180, band: "Critical", postRpn: 72, reduction: 60, residual: "Medium", status: "Active",
    mechanism: "Solids in the fluid abrade the elastomer and rotor coating along the seal lines. Clearance grows, fluid slips back between cavities and flow falls at constant speed.",
    causes: ["High-solids slurry service", "Wrong elastomer grade for the solids", "Particles above the pump's rated size"],
    consequences: "Falling volumetric efficiency and an early stator change.",
    cost: "AUD 12,000–38,000 per remote stator replacement and 3–14 days lost production (report estimate, shared with FM-01).",
    identify: ["Volumetric efficiency at fixed speed", "Solids sampling and particle-size checks", "Stator and rotor inspection at service"],
    finding: "O = 6 reflects recurring stator wear in high-solids service when the elastomer grade is not matched to the duty.",
    mitigation: "PCM 205 soft NBR or PCM 174 polychloroprene stator, particle size checked against the 40 mm rating, and upstream screening. O falls from 6 to 3.",
    standards: ["API 676"],
  },
  {
    code: "FM-05", title: "Bearing fatigue", short: "Bearing fatigue",
    component: "Bearing frame", anchor: "bearing", degradation: "spall",
    S: 7, O: 5, D: 5, rpn: 175, band: "Critical", postRpn: 63, reduction: 64, residual: "Medium", status: "Planned",
    mechanism: "Thrust from the pressure difference loads the bearings cyclically. Rolling-contact fatigue spalls the raceways, sooner when lubrication fails or the rotor is out of balance.",
    causes: ["Loss of lubrication", "Dynamic imbalance", "Misalignment adding load"],
    consequences: "Bearing failure, possible secondary seal damage and an unplanned stop.",
    cost: "AUD 8,000–27,000 per replacement and 2–7 days down (report estimate).",
    identify: ["Crest-factor vibration analysis", "Bearing temperature", "Lubricant condition"],
    finding: "D = 5 exposes a monitoring gap. Standard ISO 10816-3 overall vibration is ineffective on PC pumps because eccentric rotor motion masks bearing deterioration (Cotter et al., 2025); crest-factor analysis is the right diagnostic.",
    mitigation: "IoT crest-factor monitoring (planned), lubricated seal per the API 682 flush plan and a 2,000-hour PM schedule. Detection improves from D = 5 to D = 3; RPN falls from 175 to 63.",
    standards: ["API 676", "API 682"],
  },
  {
    code: "FM-02", title: "Mechanical seal leakage", short: "Seal leakage",
    component: "Mechanical seal", anchor: "seal", degradation: "leak",
    S: 9, O: 6, D: 3, rpn: 162, band: "Critical", postRpn: 54, reduction: 67, residual: "Medium", status: "Active",
    severityNote: "S = 9: regulatory trigger.",
    mechanism: "Seal faces wear or distort, abrasive particles enter the interface, O-rings degrade, or assembly error opens the faces, and process fluid escapes at the shaft.",
    causes: ["Assembly or setting error", "Abrasive solids at the faces", "Secondary seal chemical attack"],
    consequences: "Leakage above the fugitive-emission threshold in ATEX-classified H₂S service means mandatory shutdown and regulator non-compliance.",
    cost: "AUD 23,000–68,000 per change-out and 2–7 days to recommission (report estimate).",
    identify: ["Leak rate at the gland", "Seal support system condition", "Run-out at the seal chamber"],
    finding: "The S = 9 severity reflects the regulatory consequence, not only the mechanical one.",
    mitigation: "API 682 Category 1 cartridge seal: factory pre-set, SiC/SiC faces, FKM O-rings, duplex gland, ATEX-certified; double seal for H₂S service. O falls from 6 to 2.",
    standards: ["API 682"],
  },
  {
    code: "FM-03", title: "Rotor–stator misalignment", short: "Misalignment",
    component: "Rotor and drive train", anchor: "rotor", degradation: "offset",
    S: 7, O: 5, D: 4, rpn: 140, band: "High", postRpn: 42, reduction: 70, residual: "Low", status: "Active",
    mechanism: "The rotor turns eccentrically in the stator through a connecting rod and joints. Misalignment loads one side of the stator and the bearings and raises vibration.",
    causes: ["Installation or post-maintenance misalignment", "Joint wear", "Baseplate distortion"],
    consequences: "Vibration overload, uneven stator wear and higher bearing load.",
    identify: ["Alignment check at commissioning", "Post-maintenance vibration survey", "Wear pattern at inspection"],
    finding: "Controllable through design and commissioning practice rather than materials.",
    mitigation: "ISO 10816-3 alignment verification at commissioning, PCM's patented 3-screw shaft connection, and a post-maintenance vibration survey.",
    standards: ["API 676", "ISO 10816-3"],
  },
  {
    code: "FM-10", title: "Elastomer supply-chain disruption", short: "Elastomer supply",
    component: "Supply chain", anchor: "system", degradation: "none",
    S: 7, O: 5, D: 4, rpn: 140, band: "High", postRpn: 42, reduction: 70, residual: "Low", status: "Planned",
    mechanism: "Long-lead or single-source elastomer compounds delay deliveries and turn a stator change into an extended outage.",
    causes: ["Dependence on external compound suppliers", "Raw-material availability", "Long lead times"],
    consequences: "Tender delivery delay, SLA breach and possible contract cancellation.",
    cost: "AUD 30,000–150,000 per delayed tender and 2–8 weeks delivery delay (report estimate).",
    identify: ["Lead-time and supplier tracking", "Compound stock levels"],
    finding: "A commercial failure mode scored on the same S/O/D basis as the mechanical ones.",
    mitigation: "In-house elastomer formulation and compounding, a 60-day compound buffer stock (planned) and dual raw-material sourcing.",
    standards: ["API 676"],
  },
  {
    code: "FM-08", title: "Coupling failure from torque overload", short: "Coupling overload",
    component: "Drive coupling", anchor: "coupling", degradation: "twist",
    S: 7, O: 4, D: 4, rpn: 112, band: "High", postRpn: 42, reduction: 63, residual: "Low", status: "Active",
    mechanism: "Torque spikes from high-viscosity start-up, a blocked line or gas locking exceed the coupling's rating.",
    causes: ["Direct-on-line start without torque protection", "High process viscosity", "Gas locking or blockage"],
    consequences: "Coupling failure and a forced stop.",
    identify: ["Drive torque and current through the VFD", "Coupling inspection at shutdowns"],
    finding: "O rises from 4 to 7–8 in direct-on-line drives without electronic torque protection.",
    mitigation: "VFD torque limiting, a correctly sized shear-pin coupling, and a hydraulic review at maximum process viscosity.",
    standards: ["API 676"],
  },
  {
    code: "FM-09", title: "NDE and documentation traceability failure", short: "Documentation",
    component: "Quality system", anchor: "system", degradation: "none",
    S: 8, O: 4, D: 3, rpn: 96, band: "Medium", postRpn: 16, reduction: 83, residual: "Low", status: "Active",
    mechanism: "Missing or incomplete inspection, material and test records mean compliance cannot be shown at an API audit.",
    causes: ["Incomplete documentation pack", "Untracked material certificates", "Manual record control"],
    consequences: "Tender disqualification or a post-award contractual penalty.",
    cost: "Loss of AUD 750,000–7,500,000+ in contract value per tender (report estimate).",
    identify: ["Compliance audit against API data sheets", "Inspection and test plan review"],
    finding: "S = 8: commercially as severe as a major mechanical failure.",
    mitigation: "A full API documentation pack (certified GA drawing, ITP, data sheets, manufacturing records) on an electronic portal, plus an annual internal QA audit. This gives the lowest residual RPN in the register (16).",
    standards: ["API 676", "API 682"],
  },
  {
    code: "FM-07", title: "Casing weld defect", short: "Casing weld",
    component: "Pressure casing", anchor: "suction", degradation: "crack",
    S: 9, O: 3, D: 3, rpn: 81, band: "Medium", postRpn: 18, reduction: 78, residual: "Low", status: "Active",
    severityNote: "Lowest RPN, but S = 9: mandatory action regardless of RPN.",
    mechanism: "A flaw in a pressure-containing weld can grow under pressure cycling until containment is lost.",
    causes: ["Unqualified weld procedure or welder", "Flaw missed at NDE", "Pressure cycling"],
    consequences: "Pressure-boundary failure: the most severe consequence in the register.",
    identify: ["Radiographic, dye-penetrant and magnetic-particle NDE", "Hydrostatic test", "Weld procedure and welder records"],
    finding: "The low RPN shows that the controls work, not that the risk is minor. Qualified welding keeps O at 3 and NDE keeps D at 3.",
    mitigation: "ASME V NDE on all fabricated casing welds, a hydrostatic test at 150% of design pressure, and EN 10204 3.1 material certificates.",
    standards: ["API 676", "ASME V"],
  },
];

export const rankedModes = [...failureModes].sort((a, b) => b.rpn - a.rpn);

/** Component catalogue for the Reliability Lab. */
export const components: { id: Exclude<Anchor, "system" | "stator-discharge" | "motor" | "reducer">; name: string; fn: string; modes: string[] }[] = [
  { id: "stator", name: "Stator & elastomer", fn: "A steel tube lined with a moulded elastomer double helix. With the rotor it forms sealed cavities that carry fluid from suction to discharge.", modes: ["FM-01", "FM-06"] },
  { id: "rotor", name: "Rotor", fn: "A single external helix, usually hard-coated steel, turning eccentrically inside the stator so the cavities progress along the axis.", modes: ["FM-03"] },
  { id: "shaft", name: "Shaft & connecting rod", fn: "Carries drive torque through the suction housing to the rotor and accommodates its eccentric motion. Wetted by the process fluid.", modes: ["FM-04"] },
  { id: "bearing", name: "Bearing frame", fn: "Supports the drive shaft and takes the axial thrust from the pressure difference across the pump.", modes: ["FM-05"] },
  { id: "seal", name: "Mechanical seal", fn: "Seals the rotating shaft where it enters the pressurised suction housing.", modes: ["FM-02"] },
  { id: "coupling", name: "Drive coupling", fn: "Transmits torque from the reducer to the pump shaft.", modes: ["FM-08"] },
  { id: "suction", name: "Casing & pressure boundary", fn: "Suction housing, nozzles and welds that contain the process fluid at pressure.", modes: ["FM-07"] },
];

export const systemModes = ["FM-09", "FM-10"];
