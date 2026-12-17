import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cases, getCase } from "@/content/cases";
import { proof, cta } from "@/content/copy";
import { Reveals } from "@/components/motion/Reveals";

export const dynamicParams = false;
export function generateStaticParams() { return cases.map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  return {
    title: c.title,
    description: c.placeholder ? `${c.title}: coming soon. ${c.services.join(", ")} by JASPA Creative.` : c.challenge,
    alternates: { canonical: `/work/${c.slug}` },
    robots: c.placeholder ? { index: false } : undefined,
  };
}

/* Case study template. Placeholder slots say so clearly. Results only show when real figures exist. */
export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  return (
    <article className="act act-proof page">
      <div className="wrap">
        <Link href="/#work" className="page-kicker back-link"><span className="kicker-gem" aria-hidden="true" />Back to the work</Link>
        <div className={`case-card case-${c.vibe} case-hero`} data-reveal="up">
          {c.placeholder ? <span className="soon">{proof.soon}</span> : null}
          <h1 data-reveal="lines">{c.title}</h1>
          <p>{c.client}. {c.services.join(", ")}</p>
        </div>
        <div className="prose" data-reveal="up">
          {c.placeholder ? <p className="placeholder-flag">Placeholder. This page fills in from content/cases.ts.</p> : null}
          <h2>The challenge</h2>
          <p>{c.challenge}</p>
          <h2>What we did</h2>
          <ul>{c.whatWeDid.map((s) => <li key={s}>{s}</li>)}</ul>
          {c.results.length ? (<><h2>Results</h2><dl>{c.results.map((r) => <div key={r.label}><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl></>) : null}
          <p style={{ marginTop: 32 }}><a className="btn btn-volt" href="/#book" data-book>{cta.main}</a></p>
        </div>
      </div>
      <Reveals />
    </article>
  );
}
