import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/urbanist";
import "@fontsource-variable/figtree";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GlassPointer } from "@/components/GlassPointer";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Raynier Fernando — Graduate Mechanical & Reliability Engineer | RF / ENGINEERED",
    template: "%s | Raynier Fernando — RF / ENGINEERED",
  },
  description:
    "Portfolio of Raynier Rohit Fernando, Brisbane-based mechanical engineering graduate (MPE, QUT 2026) focused on reliability, maintenance, rotating equipment and engineering risk analysis.",
  keywords: ["graduate reliability engineer", "graduate mechanical engineer", "maintenance engineer", "FMECA", "progressive cavity pump", "Brisbane", "Raynier Fernando"],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "RF / ENGINEERED",
    title: "Raynier Fernando — Engineering systems. Understanding failure. Building reliability.",
    description: "Graduate mechanical engineer focused on reliability, maintenance and industrial asset performance.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "RF / ENGINEERED — Raynier Fernando" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon-32.png", sizes: "32x32" }], apple: "/apple-touch-icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0d10",
  width: "device-width",
  initialScale: 1,
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Graduate Mechanical Engineer",
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Brisbane", addressRegion: "QLD", addressCountry: "AU" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Queensland University of Technology" },
    { "@type": "CollegeOrUniversity", name: "Sreenidhi Institute of Science and Technology" },
  ],
  knowsAbout: ["Reliability engineering", "FMECA", "Maintenance strategy", "Rotating equipment", "Asset management", "HAZOP"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
        <GlassPointer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <Analytics />
      </body>
    </html>
  );
}
