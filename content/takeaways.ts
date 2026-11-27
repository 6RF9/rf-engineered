/**
 * Interview takeaways: three things Raynier would do on a real site, and three
 * things the project taught him. Curated from each report's own recommendations,
 * limitations and results, so every line can be defended in an interview.
 */
export type Takeaways = { realSite: [string, string, string]; learned: [string, string, string] };

export const takeaways: Record<string, Takeaways> = {
  "progressive-cavity-pump-risk-assessment": {
    realSite: [
      "Recalibrate Occurrence and Detection scores with real failure histories, CMMS records and sensor data from several installations.",
      "Run the FMECA as a cross-functional workshop with operations, maintenance and the OEM, not as a desk study.",
      "Pilot crest-factor bearing monitoring on a small fleet and measure how well it detects faults before rolling it out.",
    ],
    learned: [
      "A low RPN can mean a well-controlled risk, not a small one, so Severity has to be read on its own.",
      "Every S, O and D score rests on an assumption, and that assumption belongs in writing beside the score.",
      "Elastomer thermal degradation ranked first (RPN 224): on a progressive cavity pump, the stator is where reliability is won or lost.",
    ],
  },
  "welded-connection-fatigue-audit": {
    realSite: [
      "Treat the 1.47 FEA result against a 1.5 target as a non-conformance to close out, for example by checking a 6 mm leg or a longer weld run.",
      "Classify the joint to a recognised weld fatigue detail category (AS 4100 or Eurocode 3) instead of a generic S–N curve.",
      "Validate with strain gauges at the weld root under a representative load spectrum.",
    ],
    learned: [
      "Hand calculation (1.77) and FEA (1.47) disagreed because one averages the throat stress and the other sees the peak at the root.",
      "Fatigue is decided at the weld root, so that is where inspection and NDT should be aimed.",
      "A result just under a limit is a finding to report, not a pass to round up.",
    ],
  },
  "green-ammonia-hazop": {
    realSite: [
      "Follow the HAZOP with LOPA and SIL-rate the emergency shutdown functions.",
      "Run it as a facilitated team study with operations and maintenance in the room, against final P&IDs and vendor data.",
      "Carry proof-testing of gas detectors and shutdown valves into the maintenance plan from commissioning.",
    ],
    learned: [
      "Going node by node finds interactions a component review misses, such as nitrogen loss producing a hydrogen-rich reactor feed.",
      "A safeguard that relies on an operator noticing an alarm is weaker than an automatic trip, so hydrogen detection should drive isolation.",
      "Drawing the P&ID myself showed whether the control philosophy actually holds together.",
    ],
  },
  "lean-six-sigma-dmaic": {
    realSite: [
      "Run a measurement system analysis (gauge R&R) before trusting any capability numbers.",
      "Confirm capability over a longer, statistically sized production run that covers full tool-wear cycles.",
      "Link tool-life and calibration triggers to the CMMS so they raise work orders automatically.",
    ],
    learned: [
      "Centring and spread are separate problems: the pilot moved the mean from 50.078 to 50.035 mm and cut σ from 0.071 to 0.056 mm.",
      "Comparing Cp with Cpk shows which of the two problems is still left after an improvement.",
      "A Pareto of defects points the team at the few causes worth fixing first; here, dimensional inaccuracy led.",
    ],
  },
  "hvac-system-design": {
    realSite: [
      "Confirm loads in simulation software and reconcile them with the hand calculation and equipment capacity before procurement.",
      "Review maintenance access so filters, coils and fans can actually be serviced once installed.",
      "Plan commissioning and air balancing against the design airflows.",
    ],
    learned: [
      "Zoning drives the whole design: an intermittently used conference room needs its own system, not a bigger shared one.",
      "Ventilation to AS 1668.2 fixes the outdoor air (700 L/s for 70 occupants) before any cooling equipment is chosen.",
      "Maintainability has to be designed in; equipment that cannot be reached does not get serviced.",
    ],
  },
  "solar-pv-inverter-reliability": {
    realSite: [
      "Use inverter SCADA alarm and fault-code history to quantify failure rates and set maintenance intervals.",
      "Model spares holding against inverter lead times and the cost of lost generation.",
      "Apply condition-based maintenance where degradation can be detected, and time-based where it cannot.",
    ],
    learned: [
      "Asset criticality comes before maintenance strategy: what to maintain, and how hard, follows from what each failure costs.",
      "An inverter outage takes its share of output offline at once, so availability sets its criticality, not repair cost alone.",
      "The right strategy follows the failure mechanism, not a fixed calendar.",
    ],
  },
  "solar-farm-environmental-impact-assessment": {
    realSite: [
      "Size storage as a utility-scale battery against a defined duty, rather than stacking residential units.",
      "Run flood and bushfire modelling, and a yield model such as PVsyst with measured irradiance.",
      "Carry flood and bushfire controls into the asset management plan for the whole operating life.",
    ],
    learned: [
      "On a sensitive site the constraints decide the design: flood levels, creek buffers and wildlife corridors fix where panels can go.",
      "Equipment has to match the scale of the duty; a residential battery does not fit a utility site.",
      "Community engagement has to run for the life of the project, not stop at approval.",
    ],
  },
  "pickanjinnie-air-quality-assessment": {
    realSite: [
      "Re-run the dispersion modelling with site meteorology and a current regulatory model.",
      "Put the scrubbers and continuous emissions monitoring into the maintenance plan so the controls keep performing.",
      "Approve the expansion only with the control package in place, and verify it against CEMS data.",
    ],
    learned: [
      "A result just under a limit is not a safe margin: a plant that barely complies today will not when production doubles.",
      "A taller stack lowers ground-level concentration, but source controls such as low-NOx burners cut what is emitted.",
      "Screening models are conservative by design, so their inputs have to be stated alongside the result.",
    ],
  },
  "cross-river-rail-project-team-management": {
    realSite: [
      "Set up a stakeholder register and communication plan from the start of the project.",
      "Agree with the team how conflict will be handled before it happens.",
      "Give each final check before a deliverable goes out a named owner.",
    ],
    learned: [
      "In a team, the small checks before something goes out often decide the result, and someone has to own them.",
      "Ethical choices are rarely either/or; the stronger answer was to continue with better mitigation.",
      "Focusing only on hitting targets made me avoid difficult conversations; results improve when the team's real problems are addressed first.",
    ],
  },
  "logistics-cold-chain-network-design": {
    realSite: [
      "Validate costs with carrier quotes and test cold-chain integrity with temperature loggers on real shipments.",
      "Run sensitivity analysis on volume, exchange rate and freight cost before committing to an entry mode.",
      "Fit IoT temperature monitoring across the chain so excursions are caught before product is lost.",
    ],
    learned: [
      "Operations and finance cannot be designed separately: the transport mode and the ownership model both move the margin.",
      "The entry model mattered most: in the report's model, 16.5% net margin for the joint venture against −1.6% for a wholly owned subsidiary using air cargo.",
      "KPI targets are aspirations until they are measured against operating data.",
    ],
  },
};
