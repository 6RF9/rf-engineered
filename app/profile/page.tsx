import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { education, experience, software, standards, tickets, interests, targetRoles, sectors, skills } from "@/content/profile";
import { projects } from "@/content/projects";
import { PrintButton, SkillExplorer } from "@/components/ProfileTools";
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding";
import s from "./profile.module.css";

export const metadata: Metadata = {
  title: "Professional profile & résumé",
  description: "Raynier Rohit Fernando: Master of Professional Engineering (Mechanical with Management), QUT 2026. Brisbane-based, full Australian work rights, seeking graduate reliability, maintenance and mechanical engineering roles.",
};

export default function Profile() {
  return (
    <div className={s.page}>
      <div className="frame">
        {/* ---------- at a glance ---------- */}
        <header className={s.head}>
          <div>
            <p className="label no-print"><b>Sheet 03</b> — Profile & résumé · reads in about 60 seconds</p>
            <h1 className={s.name}>{site.name}</h1>
            <p className={s.role}>Graduate Mechanical Engineer · Reliability, maintenance & asset management</p>
          </div>
          <div className={`${s.actions} no-print`}>
            <Link className="btn" href="/resume/">View full résumé <span className="arrow" aria-hidden>→</span></Link>
            <a className="btn btn--ghost" href={site.resumeHref} download={site.resumeFileName}>PDF <span className="arrow" aria-hidden>↓</span></a>
            <PrintButton />
          </div>
        </header>

        <dl className={`glass ${s.glance}`}>
          <div><dt>Location</dt><dd>{site.location}</dd></div>
          <div><dt>Work rights</dt><dd>{site.workRights}</dd></div>
          <div><dt>Mobility</dt><dd>{site.mobility}</dd></div>
          <div><dt>Qualification</dt><dd>MPE (Mechanical with Management), QUT · 2026</dd></div>
          <div><dt>Seeking</dt><dd>{targetRoles.slice(0, 3).join(" · ")}</dd></div>
          <div><dt>Sectors</dt><dd>{sectors.join(" · ")}</dd></div>
          <div className={s.contactCell}>
            <dt>Contact</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="link-rule">{site.email}</a><br />
              <a href={site.linkedin} className="link-rule" target="_blank" rel="noopener">{site.linkedinLabel}</a>
              {site.showPhone && <><br /><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></>}
            </dd>
          </div>
        </dl>

        {/* ---------- interactive competencies ---------- */}
        <section className={s.block} aria-labelledby="comp-h">
          <h2 id="comp-h" className={s.h}><span>01</span>Competencies, with evidence</h2>
          <SkillExplorer />
          <div className={`${s.printOnly}`}>
            {skills.map((g) => <p key={g.group}><b>{g.group}:</b> {g.items.map((i) => i.name).join(", ")}</p>)}
          </div>
        </section>

        <div className={s.cols}>
          <div>
            <section className={s.block} aria-labelledby="edu-h">
              <h2 id="edu-h" className={s.h}><span>02</span>Education</h2>
              {education.map((e) => (
                <div key={e.award} className={s.item}>
                  <h3>{e.award}</h3>
                  <p className={s.sub}>{e.institution} · {e.dates}</p>
                  <p>{e.detail}</p>
                  {e.coursework && <p className={s.dim}>{e.coursework}</p>}
                </div>
              ))}
            </section>

            <section className={s.block} id="experience" aria-labelledby="xp-h">
              <h2 id="xp-h" className={s.h}><span>03</span>Experience</h2>
              {experience.map((x) => (
                <div key={x.id} className={`${s.item} ${x.relevance === "transferable" ? s.minor : ""}`}>
                  <h3>{x.role}</h3>
                  <p className={s.sub}>{x.org} · {x.place} · {x.dates}</p>
                  <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </section>

            <section className={s.block} aria-labelledby="pj-h">
              <h2 id="pj-h" className={s.h}><span>04</span>Engineering projects</h2>
              <ul className={s.projects}>
                {projects.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/work/${p.slug}/`}>
                      <span className={s.pt}>{p.title}</span>
                      <span className={s.sub}>{p.unit}{p.grade ? ` · ${p.grade}` : ""}</span>
                      <span className={s.pf}>{p.keyFigures[0].value} <em>{p.keyFigures[0].label}</em></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside>
            <section className={s.block} aria-labelledby="sw-h">
              <h2 id="sw-h" className={s.h}><span>05</span>Software & tools</h2>
              <ul className={s.list}>{software.map((x) => <li key={x.name}>{x.name}{x.note && <em> · {x.note}</em>}</li>)}</ul>
            </section>
            <section className={s.block} aria-labelledby="st-h">
              <h2 id="st-h" className={s.h}><span>06</span>Engineering standards applied</h2>
              <ul className={s.list}>{standards.map((x) => <li key={x} className={s.mono}>{x}</li>)}</ul>
            </section>
            <section className={s.block} aria-labelledby="tk-h">
              <h2 id="tk-h" className={s.h}><span>07</span>Licences & site tickets</h2>
              <ul className={s.list}>{tickets.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            <section className={s.block} aria-labelledby="in-h">
              <h2 id="in-h" className={s.h}><span>08</span>Work interests</h2>
              <ul className={s.list}>{interests.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
            <section className={`${s.block} no-print`} aria-labelledby="cb-h">
              <h2 id="cb-h" className={s.h}><span>09</span>Currently building</h2>
              <CurrentlyBuilding />
            </section>
            <section className={`${s.block} ${s.contact}`} aria-labelledby="ct-h">
              <h2 id="ct-h" className={s.h}><span>10</span>Contact</h2>
              <p><a href={`mailto:${site.email}`} className="link-rule">{site.email}</a></p>
              <p><a href={site.linkedin} className="link-rule" target="_blank" rel="noopener">LinkedIn profile</a></p>
              <p className={s.dim}>{site.location} · {site.mobility}</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
