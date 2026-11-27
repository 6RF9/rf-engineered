import Link from "next/link";
export default function NotFound() {
  return (
    <section className="frame sheet-section" style={{ minHeight: "60vh" }}>
      <p className="label"><b>Sheet not found</b> — 404</p>
      <h1 className="h-section">This drawing is not in the register.</h1>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/">Return to index <span className="arrow" aria-hidden>→</span></Link></p>
    </section>
  );
}
