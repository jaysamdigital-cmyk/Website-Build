/* JASPA mark: the J with its signal diamond. Single paths, so the thread can draw it later (DrawSVG). */
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg className={className} viewBox="52 34 152 182" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path className="mark-j" fill="none" stroke="currentColor" strokeWidth="18" strokeLinejoin="miter"
        d="M113.5 59.5H181.5V159.5A44 44 0 0 1 93.5 159.5" />
      <path className="mark-dot" fill="var(--volt)" d="M81.5 43.5L97.5 59.5L81.5 75.5L65.5 59.5Z" />
    </svg>
  );
}

export function Logo() {
  return (
    <a className="logo" href="/" aria-label="JASPA Creative, home">
      <Mark />
      <span aria-hidden="true" style={{ display: "grid", gap: 4 }}>
        <span className="logo-word">JASPA</span>
        <span className="logo-sub">CREATIVE</span>
      </span>
    </a>
  );
}
