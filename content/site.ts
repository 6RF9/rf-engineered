/**
 * Site-wide facts. Every value here is a verified fact supplied by Raynier.
 * Edit this file (not the components) to update contact details or the domain.
 */
export const site = {
  name: "Raynier Rohit Fernando",
  shortName: "Raynier Fernando",
  brand: "RF / ENGINEERED",
  philosophy: "Precision is a mindset. Reliability is the outcome.",
  // REVIEW: replace with the production domain once it is registered.
  url: "https://rrf-mechanicalengineered.vercel.app",
  email: "raynier5151@gmail.com",
  linkedin: "https://www.linkedin.com/in/rohit-fernando-mechanical",
  linkedinLabel: "linkedin.com/in/rohit-fernando-mechanical",
  /**
   * The phone number is deliberately hidden on the public site (the same choice
   * made for the LinkedIn-safe résumé). Set showPhone to true to display it.
   */
  phone: "+61 424 066 699",
  showPhone: false,
  location: "Brisbane, Queensland",
  workRights: "Full Australian work rights",
  mobility: "Open to FIFO / DIDO and relocation, including regional roles",
  resumeHref: "/Raynier%20Fernando%20Resume.pdf",
  resumeFileName: "Raynier Fernando Resume.pdf",
  revision: "REV 2026.11",
  /** Headshot for the hero card, e.g. "/photo.jpg" placed in /public. Leave empty to show the RF monogram card. */
  photo: "",
} as const;

export const nav = [
  { href: "/", label: "Home", sheet: "00" },
  { href: "/work/", label: "Projects", sheet: "01" },
  { href: "/reliability-lab/", label: "Reliability Lab", sheet: "02" },
  { href: "/profile/", label: "About", sheet: "03" },
  { href: "/resume/", label: "Résumé", sheet: "04" },
] as const;
