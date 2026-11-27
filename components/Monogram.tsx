/**
 * RF signature mark, redrawn from Raynier's own hand-drawn symbol:
 * a triangular R with a back-flick at the shoulder, its stem running
 * down into a base bar with a small upturn, a leg crossing through, and
 * a slanted F beside it. Monoline, round caps,
 * on a 48-unit grid.
 */
export const MARK_PATHS = {
  r: "M15.9 20.7 L6.9 21.4 L27.8 4.0 L14.1 44.3 L32.5 41.1 L33.6 39.6",
  leg: "M18.5 16.2 L29.6 37.5",
  fStem: "M37.2 15.9 L29.8 21.1 L37.9 32.4",
  fBar: "M33.2 25.9 L41.0 21.4",
};

export function Monogram({ size = 40, title = "RF signature mark", showConstruction = false, weight = 4 }: { size?: number; title?: string; showConstruction?: boolean; weight?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true, focusable: "false" })}>
      {showConstruction && (
        <g stroke="currentColor" strokeWidth="0.35" opacity="0.35" className="construction">
          <rect x="0.5" y="0.5" width="47" height="47" />
          <line x1="0" y1="24" x2="48" y2="24" />
          <line x1="24" y1="0" x2="24" y2="48" />
          <circle cx="24" cy="24" r="23" />
        </g>
      )}
      <g stroke="currentColor" strokeWidth={weight} strokeLinecap="round" strokeLinejoin="round">
        <path d={MARK_PATHS.r} />
        <path d={MARK_PATHS.leg} />
        <path d={MARK_PATHS.fStem} />
        <path d={MARK_PATHS.fBar} />
      </g>
    </svg>
  );
}
