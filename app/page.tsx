import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import s from "./home.module.css";

export default function Home() {
  return (
    <>
      <Hero />

      <section id="projects" className={s.work} aria-labelledby="work-h">
        <div className="frame">
          <header className={s.workHead}>
            <h2 id="work-h" className={s.workTitle}>Projects</h2>
            <p className={s.workLead}>
              {projects.length} engineering projects, each with the problem, the method, the real numbers and what I would do differently on a real site.
            </p>
          </header>
          <ProjectShowcase items={projects} />
        </div>
      </section>

      <section className={s.thanks} aria-labelledby="thanks-h">
        <div className="frame">
          <h2 id="thanks-h" className={s.thanksTitle}>
            Most visitors skim.<br /><span>You read to the end.</span>
          </h2>
          <p className={s.thanksSub}>Thank you for visiting. If you have equipment that needs to keep running, I would like to hear about it.</p>
          <div className={s.thanksCtas}>
            <a className="btn" href={`mailto:${site.email}?subject=Graduate%20engineering%20role`}>Email me <span className="arrow" aria-hidden>→</span></a>
            <Link className="btn btn--ghost" href="/resume/">View résumé</Link>
          </div>
        </div>
      </section>
    </>
  );
}
