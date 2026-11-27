import type { Metadata } from "next";
import { WorkIndex } from "@/components/WorkIndex";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Engineering work",
  description: "Engineering case studies by Raynier Fernando: FMECA of a progressive cavity pump, weld fatigue FEA, HAZOP, DMAIC, PV asset management, HVAC design, environmental impact assessment and project management.",
};

export default function WorkPage() {
  return (
    <section className="frame" style={{ paddingTop: "clamp(28px,5vw,72px)", paddingBottom: "clamp(48px,7vw,100px)" }}>
      <h1 className="h-section" style={{ maxWidth: "16ch", marginBottom: "clamp(16px,2vw,28px)", fontSize: "clamp(44px, 6vw, 92px)" }}>Projects</h1>
      <p className="lede" style={{ marginBottom: "clamp(28px,4vw,52px)", maxWidth: "60ch" }}>
        {projects.length} of my engineering projects, each written as a technical note covering the problem, method, standards, results and limitations.
      </p>
      <h2 className="visually-hidden">All projects</h2>
      <WorkIndex />
    </section>
  );
}
