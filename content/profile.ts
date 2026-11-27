/**
 * Professional overview / résumé data. Verified facts only.
 * Teja Drilling wording is deliberately "supported / assisted / observed":
 * it was a trainee role and must not be described as independent delivery.
 */

export type Skill = { name: string; evidence: string[] };

export const targetRoles = [
  "Graduate Reliability Engineer",
  "Graduate Maintenance Engineer",
  "Graduate Mechanical Engineer",
  "Asset management / condition monitoring graduate roles",
];

export const sectors = ["Mining", "Oil & gas", "Defence", "Manufacturing", "Infrastructure"];

export const education = [
  {
    award: "Master of Professional Engineering (Mechanical with Management)",
    institution: "Queensland University of Technology (QUT), Brisbane",
    dates: "Completed June 2026 · conferred July 2026",
    detail: "GPA 5.25 / 7. High Distinctions: ENN594-2 Professional Engineering Project (capstone) and ENN532 Safety & Environmental Management. Distinctions: EGB435 Advanced Manufacturing & Industrial Automation, ENN593-1 Professional Engineering Project 1, PMN504 Managing Project Teams.",
    coursework: "Relevant coursework: Asset & Facility Management, Total Quality Management, Design of Machine Elements, HVAC, Sustainable Practice.",
  },
  {
    award: "Bachelor of Mechanical Engineering",
    institution: "Sreenidhi Institute of Science and Technology, Hyderabad",
    dates: "Jul 2017 – Jul 2021",
    detail: "CGPA 7.0 / 10.",
    coursework: "",
  },
];

export const experience = [
  {
    id: "teja",
    role: "Mechanical Engineer Trainee",
    org: "Teja Drilling and Machine Tools — authorised Sandvik distributor",
    place: "Secunderabad, India",
    dates: "Jan 2023 – Nov 2023",
    relevance: "engineering",
    points: [
      "Supported mechanical inspections of drill rigs and drilling equipment, observing condition and wear on rotary assemblies, bearings, shafts, bushings, couplings, gear assemblies and hydraulic components.",
      "Assisted preventive maintenance, servicing and workshop disassembly and assembly of mechanical assemblies, including Sandvik parts and components.",
      "Supported condition-based inspection, root-cause investigation and maintenance documentation in the CMMS.",
      "Identified components and replacement parts and supported spare-parts handling and inventory.",
      "Worked around drilling and mining equipment under workshop safety procedures.",
    ],
  },
  {
    id: "shell",
    role: "Customer Service (part-time)",
    org: "Shell",
    place: "Brisbane",
    dates: "Jun 2024 – Jul 2025",
    relevance: "transferable",
    points: ["Front-line customer service, alongside full-time study."],
  },
  {
    id: "lbc",
    role: "Baker (part-time)",
    org: "Le Bon Choix",
    place: "Brisbane",
    dates: "Aug 2025 – Dec 2025",
    relevance: "transferable",
    points: ["Shift-based production work, alongside full-time study."],
  },
];

export const skills: { group: string; items: Skill[] }[] = [
  {
    group: "Reliability & risk",
    items: [
      { name: "FMEA / FMECA", evidence: ["progressive-cavity-pump-risk-assessment"] },
      { name: "Criticality & risk matrices", evidence: ["progressive-cavity-pump-risk-assessment", "green-ammonia-hazop", "solar-pv-inverter-reliability"] },
      { name: "Risk registers & mitigation", evidence: ["progressive-cavity-pump-risk-assessment"] },
      { name: "HAZOP", evidence: ["green-ammonia-hazop"] },
      { name: "Root-cause analysis", evidence: ["lean-six-sigma-dmaic", "teja"] },
      { name: "Maintainability analysis", evidence: ["progressive-cavity-pump-risk-assessment"] },
    ],
  },
  {
    group: "Maintenance & assets",
    items: [
      { name: "Preventive / predictive maintenance strategy", evidence: ["solar-pv-inverter-reliability", "teja"] },
      { name: "Condition-based inspection", evidence: ["teja", "progressive-cavity-pump-risk-assessment"] },
      { name: "Asset lifecycle & criticality", evidence: ["solar-pv-inverter-reliability"] },
      { name: "CMMS documentation", evidence: ["teja"] },
      { name: "Spare parts & inventory", evidence: ["teja"] },
    ],
  },
  {
    group: "Mechanical & quality",
    items: [
      { name: "Rotating equipment: pumps, seals, bearings, couplings", evidence: ["progressive-cavity-pump-risk-assessment", "teja"] },
      { name: "Fatigue & stress analysis", evidence: ["welded-connection-fatigue-audit"] },
      { name: "FEA", evidence: ["welded-connection-fatigue-audit"] },
      { name: "Lean Six Sigma / DMAIC", evidence: ["lean-six-sigma-dmaic"] },
      { name: "Process capability (Cp / Cpk)", evidence: ["lean-six-sigma-dmaic"] },
      { name: "P&ID development", evidence: ["green-ammonia-hazop"] },
      { name: "HVAC design to AS 1668.2", evidence: ["hvac-system-design"] },
    ],
  },
  {
    group: "Environment & delivery",
    items: [
      { name: "Environmental impact assessment", evidence: ["solar-farm-environmental-impact-assessment", "pickanjinnie-air-quality-assessment"] },
      { name: "Emissions & compliance review", evidence: ["pickanjinnie-air-quality-assessment"] },
      { name: "Stakeholder & conflict management", evidence: ["cross-river-rail-project-team-management"] },
      { name: "KPIs & financial modelling", evidence: ["logistics-cold-chain-network-design", "solar-farm-environmental-impact-assessment"] },
      { name: "Teamwork on group projects", evidence: ["cross-river-rail-project-team-management", "pickanjinnie-air-quality-assessment"] },
    ],
  },
];

export const software = [
  { name: "AutoCAD", note: "" },
  { name: "SOLIDWORKS", note: "" },
  { name: "ANSYS Workbench", note: "" },
  { name: "Microsoft Excel", note: "" },
  { name: "SAP", note: "exposure" },
];

export const standards = [
  "API 676", "API 682", "ISO 31000:2018", "IEC 31010:2019", "IEC 60812",
  "ISO 55000", "NACE MR0175", "AS 1668.2:2021", "BS EN ISO 10628",
];

export const tickets = [
  "White Card",
  "Standard 11 mining induction",
  "Working at Heights",
  "CPR / First Aid",
  "Queensland Open Driver Licence",
];

export const interests = [
  "Reliability engineering on fixed and mobile plant",
  "Rotating equipment: pumps, drives, seals and bearings",
  "Condition monitoring and maintenance strategy",
  "Asset management under ISO 55000",
];
