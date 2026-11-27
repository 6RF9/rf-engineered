import type { Metadata } from "next";
import { ReliabilityLab } from "@/components/ReliabilityLab";

export const metadata: Metadata = {
  title: "Reliability Lab: progressive cavity pump failure modes",
  description: "Interactive exhibit of a progressive cavity pump: component functions, failure mechanisms, FMECA risk ranking (RPN) and mitigation, based on Raynier Fernando's ENN594-2 capstone.",
};

export default function LabPage() {
  return (
    <div className="frame" style={{ paddingTop: "clamp(28px,5vw,64px)", paddingBottom: "clamp(48px,7vw,100px)" }}>
      <header id="lab-top" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(16px,3vw,48px)", alignItems: "end", marginBottom: "clamp(24px,4vw,48px)", scrollMarginTop: 80 }}>
        <div>
          <p className="label"><b>Sheet 02</b> — Reliability Lab</p>
          <h1 className="h-section">From failure<br />to reliability.</h1>
        </div>
        <p className="lede" style={{ maxWidth: "52ch" }}>
          A progressive cavity pump, the subject of my capstone, taken apart. Select a component to see what it does, how it fails,
          how the risk was ranked and what an engineer would do about it.
        </p>
      </header>
      <ReliabilityLab />
    </div>
  );
}
