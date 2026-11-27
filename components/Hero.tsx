import Link from "next/link";
import { site } from "@/content/site";
import { Emblem } from "./Emblem";
import s from "./Hero.module.css";

const ROLES = ["Graduate Reliability Engineer", "Graduate Maintenance Engineer", "Graduate Mechanical Engineer", "Asset Management Graduate"];

export function Hero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={`frame ${s.grid}`}>
        <div className={s.copy}>
          <h1 id="hero-title" className={s.title}>
            <span className={s.iam}>I am</span>{" "}
            <span className={s.name}>Raynier Fernando</span>
          </h1>
          <p className={s.sub}>
            a mechanical engineer who <b>studies how equipment fails</b>, <b>ranks the risk</b> and <b>plans the maintenance</b> that keeps plant running.
          </p>
          <div className={s.pills}>
            <span className={s.pill}>MPE · QUT 2026</span>
            <span className={s.pill}>Reliability &amp; maintenance</span>
            <span className={s.pill}>Brisbane · full work rights</span>
          </div>
          <div className={s.ctas}>
            <Link className="btn" href="#projects">See my projects <span className="arrow" aria-hidden>↓</span></Link>
            <Link className="btn btn--ghost" href="/resume/">Résumé <span className="arrow" aria-hidden>→</span></Link>
          </div>
        </div>
        <div className={s.card}>
          {site.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className={s.photo} src={site.photo} alt="Raynier Fernando" />
          ) : (
            <div className={s.stage}>
              <svg className={s.rings} viewBox="0 0 400 400" aria-hidden focusable="false">
                <g fill="none" stroke="currentColor">
                  <circle cx="200" cy="200" r="190" strokeWidth="0.8" strokeDasharray="2 6" />
                  <circle cx="200" cy="200" r="150" strokeWidth="0.8" />
                  <circle cx="200" cy="200" r="118" strokeWidth="0.6" strokeDasharray="14 4 2 4" />
                  <path d="M0 200 H60 M340 200 H400 M200 0 V60 M200 340 V400" strokeWidth="0.8" strokeDasharray="10 4 2 4" />
                </g>
                <g className={s.ticks} fill="none" stroke="currentColor" strokeWidth="0.8">
                  {Array.from({ length: 72 }, (_, i) => {
                    const a = (i * 5 * Math.PI) / 180, r1 = 150, r2 = i % 6 === 0 ? 162 : 156;
                    return <path key={i} d={`M${(200 + r1 * Math.cos(a)).toFixed(1)} ${(200 + r1 * Math.sin(a)).toFixed(1)} L${(200 + r2 * Math.cos(a)).toFixed(1)} ${(200 + r2 * Math.sin(a)).toFixed(1)}`} />;
                  })}
                </g>
                <circle className={s.dotOrbit} cx="200" cy="10" r="4" />
              </svg>
              <div className={s.float}><Emblem size="lg" /></div>
            </div>
          )}
        </div>
      </div>

      <div className={`frame ${s.roles}`}>
        <p className={s.rolesLead}>Ready to start as a</p>
        <ul className={s.roleList}>
          {ROLES.map((r, i) => <li key={r} style={{ animationDelay: `${600 + i * 140}ms` }}>{r}</li>)}
        </ul>
        <p className={s.tagline}>Machines rarely fail without warning. <span>I learn to read the warning.</span></p>
      </div>
    </section>
  );
}
