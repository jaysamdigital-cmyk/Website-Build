import type { ReactNode } from "react";
import { Reveals } from "@/components/motion/Reveals";

/* Header for the inner pages: a mono kicker with the brand diamond, a display headline that rises
   line by line, and the lead. It also mounts the shared reveal motion for the page. */
export function PageHead({ kicker, title, lead, children }: { kicker: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <p className="page-kicker"><span className="kicker-gem" aria-hidden="true" />{kicker}</p>
      <h1 data-reveal="lines">{title}</h1>
      {lead ? <p className="lead muted" data-reveal="up">{lead}</p> : null}
      {children}
      <Reveals />
    </header>
  );
}
