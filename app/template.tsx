/** Route transition: a mark-up line sweeps across the top edge and the sheet settles into place. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="route-scan no-print" aria-hidden />
      <div className="route-enter">{children}</div>
    </>
  );
}
