import { MARK, WORD, gemPath } from "./brand";

const GEM = "var(--gem, var(--volt))";

/* JASPA mark: the heavy J, its top bar reaching left, a small gap, then the diamond. */
export function Mark({ className, title }: { className?: string; title?: string }) {
  const [cx, cy, r] = MARK.gem;
  return (
    <svg className={className} viewBox="38 29 106 142" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      {MARK.rects.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} fill="currentColor" />)}
      <path d={MARK.bowl} fill="none" stroke="currentColor" strokeWidth={MARK.stroke} />
      <path className="mark-dot" fill={GEM} d={gemPath(cx, cy, r)} />
      <path fill="var(--volt)" d={gemPath(cx, cy, r * 0.45)} />
    </svg>
  );
}

/* JASPA wordmark: square letters whose top bars reach left like the J, and a diamond bridging each A.
   stacked adds CREATIVE beneath, spaced to the full width. */
export function Wordmark({ className, stacked = false, title }: { className?: string; stacked?: boolean; title?: string }) {
  const h = stacked ? 156 : 108;
  return (
    <svg className={className} viewBox={`-10 -4 ${WORD.w + 12} ${h}`} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      {WORD.rects.map(([x, y, w, hh], i) => <rect key={i} x={x} y={y} width={w} height={hh} fill="currentColor" />)}
      {WORD.strokes.map(([d, sw], i) => <path key={i} d={d} fill="none" stroke="currentColor" strokeWidth={sw} />)}
      {WORD.frames.map(([cx, cy, r], i) => <path key={i} d={gemPath(cx, cy, r)} fill={GEM} />)}
      {WORD.cores.map(([cx, cy, r], i) => <path key={i} d={gemPath(cx, cy, r)} fill="var(--volt)" />)}
      {stacked ? (
        <text x="0" y="146" textLength={WORD.w} lengthAdjust="spacing" fill="currentColor" style={{ font: "500 26px var(--font-body), sans-serif" }}>CREATIVE</text>
      ) : null}
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="/" aria-label="JASPA Creative, home">
      <span aria-hidden="true" style={{ display: "grid", gap: 6 }}>
        <Wordmark className="logo-svg" />
        <span className="logo-sub">CREATIVE</span>
      </span>
    </a>
  );
}
