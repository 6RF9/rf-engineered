// Builds the ATS master résumé (Word). Convert to PDF with LibreOffice and save as public/Raynier Fernando Resume.pdf.
// This is the résumé the site serves; scripts/resume.py (the older designed PDF) is no longer used.
const fs = require("fs");
const { Document, Packer, Paragraph, TextRun, AlignmentType, LevelFormat, BorderStyle, TabStopType } = require("docx");
const FONT = "Calibri", BODY = 21; // 10.5 pt
const p = (children, opts = {}) => new Paragraph({ children, spacing: { after: opts.after ?? 40, before: opts.before ?? 0, line: 264 }, alignment: opts.align, ...opts.extra });
const t = (text, o = {}) => new TextRun({ text, font: FONT, size: o.size ?? BODY, bold: o.bold, italics: o.italics, color: o.color ?? "000000" });
const H = (text) => new Paragraph({ children: [t(text.toUpperCase(), { bold: true, size: 23 })], spacing: { before: 200, after: 80 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: "000000", space: 2 } } });
const bullet = (text) => new Paragraph({ numbering: { reference: "b", level: 0 }, children: [t(text)], spacing: { after: 30, line: 264 } });
const role = (left, right) => new Paragraph({ keepNext: true, spacing: { before: 100, after: 20 }, tabStops: [{ type: TabStopType.RIGHT, position: 9638 }],
  children: [t(left, { bold: true }), new TextRun({ text: "\t" + right, font: FONT, size: BODY, bold: true })] });
const sub = (text) => p([t(text, { italics: true })], { after: 30, extra: { keepNext: true } });
const skill = (label, items) => p([t(label + ": ", { bold: true }), t(items)], { after: 40 });

const D = [];
D.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 20 }, children: [t("RAYNIER ROHIT FERNANDO", { bold: true, size: 34 })] }));
D.push(p([t("Graduate Mechanical Engineer | Reliability and Maintenance", { bold: true, size: 23 })], { align: AlignmentType.CENTER, after: 40 }));
D.push(p([t("Brisbane QLD | 0424 066 699 | raynier5151@gmail.com | linkedin.com/in/rohit-fernando-mechanical")], { align: AlignmentType.CENTER, after: 20 }));
D.push(p([t("Portfolio: rrf-mechanicalengineered.vercel.app | Full Australian work rights | Open to FIFO/DIDO and relocation")], { align: AlignmentType.CENTER, after: 60 }));

D.push(H("Professional Summary"));
D.push(p([t("Mechanical engineering graduate (Master of Professional Engineering, QUT, 2026) focused on reliability, maintenance and rotating equipment. Capstone FMECA of API 676/682 progressive cavity pumps ranked ten failure modes and proposed mitigations that cut aggregate risk priority number (RPN) from 1,490 to 493 (67%). Trainee experience supporting inspection and preventive maintenance of drill rigs at an authorised Sandvik distributor. Applies FMEA/FMECA, root cause analysis, HAZOP, FEA and Lean Six Sigma to keep equipment safe, reliable and available.")], { after: 40 }));

D.push(H("Key Skills"));
D.push(skill("Reliability and risk", "FMEA / FMECA, criticality analysis, risk assessment (ISO 31000), risk registers, HAZOP, root cause analysis (RCA), maintainability analysis"));
D.push(skill("Maintenance and asset management", "preventive maintenance, predictive and condition-based maintenance, maintenance strategy, asset management (ISO 55000), CMMS documentation, spare parts and inventory"));
D.push(skill("Mechanical engineering", "rotating equipment (pumps, mechanical seals, bearings, couplings), fatigue and stress analysis, finite element analysis (FEA), P&ID development, HVAC design (AS 1668.2)"));
D.push(skill("Quality and improvement", "Lean Six Sigma, DMAIC, process capability (Cp / Cpk), Pareto analysis, KPIs"));
D.push(skill("Software", "AutoCAD, SOLIDWORKS, ANSYS Workbench, Microsoft Excel, SAP (exposure)"));
D.push(skill("Standards", "API 676, API 682, ISO 31000, IEC 31010, IEC 60812, ISO 55000, NACE MR0175, AS 1668.2, BS EN ISO 10628"));

D.push(H("Education"));
D.push(role("Master of Professional Engineering (Mechanical with Management)", "2026"));
D.push(sub("Queensland University of Technology (QUT), Brisbane | Completed June 2026"));
D.push(bullet("GPA 5.25 / 7. High Distinctions: Professional Engineering Project (capstone, ENN594-2); Safety and Environmental Management (ENN532)."));
D.push(bullet("Distinctions: Advanced Manufacturing and Industrial Automation; Professional Engineering Project 1; Managing Project Teams."));
D.push(bullet("Relevant coursework: Asset and Facility Management, Total Quality Management, Design of Machine Elements, HVAC, Sustainable Practice."));
D.push(role("Bachelor of Mechanical Engineering", "2017 – 2021"));
D.push(sub("Sreenidhi Institute of Science and Technology, Hyderabad, India | CGPA 7.0 / 10"));

D.push(H("Engineering Experience"));
D.push(role("Mechanical Engineer Trainee", "Jan 2023 – Nov 2023"));
D.push(sub("Teja Drilling and Machine Tools (authorised Sandvik distributor), Secunderabad, India"));
["Supported mechanical inspections of drill rigs and drilling equipment, observing condition and wear on rotary assemblies, bearings, shafts, bushings, couplings, gear assemblies and hydraulic components.",
 "Assisted preventive maintenance, servicing and workshop disassembly and assembly of mechanical assemblies, including Sandvik parts and components.",
 "Supported condition-based inspection, root cause investigation and maintenance documentation in the CMMS.",
 "Identified components and replacement parts and supported spare-parts handling and inventory.",
 "Worked around drilling and mining equipment under workshop safety procedures."].forEach(x => D.push(bullet(x)));

D.push(H("Engineering Projects"));
const proj = (title, meta, pts) => { D.push(role(title, meta)); pts.forEach(x => D.push(bullet(x))); };
proj("Risk Assessment of API-Compliant Progressive Cavity Pumps (FMECA–SWOT)", "Capstone | HD (89) | 2026", [
 "Built an eight-stage FMECA–SWOT framework under ISO 31000 for API 676/682 progressive cavity pumps (PCM Moineau A reference case) and scored ten failure modes on a calibrated severity, occurrence and detection rubric.",
 "Rated five modes Critical (RPN ≥ 150); top risk was elastomer thermal degradation (RPN 224). Mitigations mapped to API 676, API 682 and NACE MR0175 cut aggregate RPN from 1,490 to 493 (67%), leaving no mode in the High band.",
 "Showed ISO 10816-3 vibration limits are ineffective for PCP bearings and proposed crest-factor monitoring, cutting bearing fatigue RPN from 175 to 63."]);
proj("Welded Connection Design Audit: Hand Calculations and ANSYS FEA", "2025", [
 "Audited a two-sided 5 mm fillet weld (ASTM A36) on a commercial pull-up machine for 70–130 kg users under static, off-centre and fatigue loading, using SOLIDWORKS and ANSYS Workbench with mesh convergence.",
 "Goodman hand calculation gave a fatigue factor of safety of 1.77; FEA found a minimum of 1.47 at the weld root against a 1.5 target, with peak von Mises stress of 81.3 MPa."]);
proj("Concept Design and HAZOP of a Green-Hydrogen Ammonia Plant", "HD (87) | 2026", [
 "Drew the P&ID to BS EN ISO 10628 for a low-pressure plant (500 L reactor at ~200 kPag, 10,000 L refrigerated ammonia tank) and ran a HAZOP over six process nodes.",
 "Built 14 HAZOP recommendations into the final P&ID, including ESD isolation, PSV and rupture-disc relief, gas detection and scrubber venting."]);
proj("DMAIC Quality Improvement on an Automated Machining Line", "2026", [
 "Wrote the problem definition, executive summary and discussion, and integrated the final report for a Lean Six Sigma DMAIC study (simulated case data).",
 "Pilot results: defect rate 13.2% to 10.3%, downtime 14.7 to 11.35 h/week, first-pass yield 86.8% to 89.7%, Cpk 0.57 to 0.98."]);
proj("HVAC Design for a Single-Storey Brisbane Office", "2025", [
 "Five-zone design with ventilation to AS 1668.2: General Office summer load 17.44 kW, hybrid rooftop packaged unit plus inverter splits, ducts sized for 4–6 m/s."]);
D.push(p([t("Additional projects: ", { bold: true }), t("solar PV inverter fleet asset management; SERF solar farm feasibility and impact assessment; Pickanjinnie fertiliser plant air-quality assessment; cold-chain logistics and market-entry plan; Cross River Rail project team management (Distinction).")], { before: 80, after: 40 }));

D.push(H("Other Employment"));
D.push(role("Baker (part-time), Le Bon Choix, Brisbane", "Aug 2025 – Dec 2025"));
D.push(bullet("Shift-based production work alongside full-time study."));
D.push(role("Customer Service (part-time), Shell, Brisbane", "Jun 2024 – Jul 2025"));
D.push(bullet("Front-line customer service alongside full-time study."));

D.push(H("Licences and Tickets"));
D.push(p([t("White Card | Standard 11 Mining Induction | Working at Heights | CPR / First Aid | Queensland Open Driver Licence")]));

const doc = new Document({
  creator: "Raynier Rohit Fernando", title: "Raynier Rohit Fernando – Résumé",
  styles: { default: { document: { run: { font: FONT, size: BODY } } } },
  numbering: { config: [{ reference: "b", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } } } }] }] },
  sections: [{ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1134, right: 1134 } } }, children: D }],
});
Packer.toBuffer(doc).then(b => fs.writeFileSync("Raynier Fernando Resume - ATS.docx", b));
