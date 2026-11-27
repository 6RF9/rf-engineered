import Link from "next/link";
import { site, nav } from "@/content/site";
import { Emblem } from "./Emblem";
import s from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer data-site-footer className={s.footer} id="contact">
      <div className={`frame ${s.grid}`}>
        <div className={s.note}>
          <p><strong>Raynier Rohit Fernando</strong><br />Graduate Mechanical Engineer<br />Reliability &amp; maintenance · Brisbane</p>
          <div className={s.contact}>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            {site.showPhone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
          </div>
        </div>
        <Link href="/" className={s.mark} aria-label="Raynier Fernando, home"><Emblem size="lg" /></Link>
        <nav aria-label="Footer" className={s.links}>
          {nav.filter((n) => n.href !== "/").map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
      </div>
      <div className={`frame ${s.base}`}>
        <span>© 2026 Raynier Rohit Fernando · RF / ENGINEERED</span>
        <span>Projects are academic work and a trainee placement; figures come from the submitted reports. <Link href="/brand/">Identity</Link></span>
      </div>
    </footer>
  );
}
