/**
 * "Currently building": professional development.
 * Honesty rule: only change a status to "In progress" once you have actually
 * started (enrolled or booked), and to "Done" once completed. Nothing here
 * appears on the résumé until it is "Done".
 */
export type DevStatus = "Done" | "In progress" | "Next up" | "Planned";

export interface DevItem {
  title: string;
  provider?: string;
  status: DevStatus;
  why: string;
  buildsOn?: { label: string; href: string };
}

export const development: DevItem[] = [
  {
    title: "Vibration Analysis Category I (ISO 18436-2)",
    status: "Next up",
    why: "The condition-monitoring credential graduate reliability roles ask for most often. It is also the method gap my capstone identified: overall vibration misses PC-pump bearing faults, and crest-factor analysis catches them.",
    buildsOn: { label: "Capstone FM-05: bearing fatigue", href: "/reliability-lab/#FM-05" },
  },
  {
    title: "Lean Six Sigma Green Belt",
    status: "Next up",
    why: "Formalises the DMAIC work I did on defect, downtime and Cpk analysis, and adds statistical tools such as hypothesis testing, DOE and control charts.",
    buildsOn: { label: "ENN515 DMAIC project", href: "/work/lean-six-sigma-dmaic/" },
  },
];
