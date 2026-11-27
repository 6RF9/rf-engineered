/** Development-only marker for copy that Raynier must confirm against the source report. */
export function ReviewFlag({ on }: { on?: boolean }) {
  if (!on || process.env.NODE_ENV !== "development") return null;
  return <span className="review-flag" title="Confirm this wording against the original report before launch">REVIEW</span>;
}
