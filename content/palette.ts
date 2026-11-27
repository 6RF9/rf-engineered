/**
 * Site palette. Ground: near-black and warm white. Brand accent: copper.
 * Project tones are soft, low-saturation "paint chip" colours at one
 * lightness: warm clays and sands alternate with cool sages and blues so
 * neighbouring cards complement each other and all sit quietly with copper. Every tone
 * carries near-black text (#0b0b0c) at better than 9:1 contrast.
 */
export const brand = {
  ink: "#0b0b0c",
  ground: "#060606",
  paper: "#f3f1ec",
  copper: "#d9925f",
};

export const projectTone: Record<string, string> = {
  "progressive-cavity-pump-risk-assessment": "#E4B69A", // soft clay
  "welded-connection-fatigue-audit": "#AFC4DA", // dusty steel
  "green-ammonia-hazop": "#A9D0C7", // sage
  "lean-six-sigma-dmaic": "#E8D3A2", // wheat
  "hvac-system-design": "#C1BCDD", // lilac grey
  "solar-pv-inverter-reliability": "#EAC6A4", // sand
  "solar-farm-environmental-impact-assessment": "#CAD4A8", // pistachio
  "pickanjinnie-air-quality-assessment": "#B8D7C1", // celadon
  "cross-river-rail-project-team-management": "#DEB7BA", // dusty rose
  "logistics-cold-chain-network-design": "#BAD3E1", // mist blue
};
const FALLBACK = ["#E4B69A", "#AFC4DA", "#E8D3A2", "#A9D0C7", "#DEB7BA"];
export const toneFor = (slug: string, i = 0) => projectTone[slug] ?? FALLBACK[i % FALLBACK.length];
