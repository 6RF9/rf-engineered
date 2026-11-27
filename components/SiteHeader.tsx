"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Emblem } from "./Emblem";
import { nav, site } from "@/content/site";
import s from "./SiteHeader.module.css";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <header data-site-header className={`${s.header} ${scrolled ? s.scrolled : ""}`}>
      <div className={`frame ${s.outer}`}>
      <div className={`glass ${s.bar}`}>
        <Link href="/" className={s.brand} aria-label="Raynier Fernando, home">
          <Emblem size="sm" />
          <span className={s.brandText}><span className={s.brandName}>RF / ENGINEERED</span><span className={s.brandSub}>Raynier Fernando · Mechanical</span></span>
        </Link>

        <nav aria-label="Primary" className={s.nav}>
          <ul>
            {nav.slice(1).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={s.navLink} aria-current={isActive(n.href) ? "page" : undefined}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>



        <button className={s.menuBtn} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          <span className="visually-hidden">{open ? "Close menu" : "Open menu"}</span>
          <span className={s.burger} data-open={open} aria-hidden />
        </button>
      </div>
      </div>

      <div id="mobile-nav" className={`glass ${s.drawer}`} data-open={open} hidden={!open}>
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined}>
                <span className={s.sheet}>{n.sheet}</span>
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={site.resumeHref} download={site.resumeFileName}>
              <span className={s.sheet}>PDF</span>Download résumé
            </a>
          </li>
        </ul>
        <p className="mono dim">{site.email}</p>
      </div>
    </header>
  );
}
