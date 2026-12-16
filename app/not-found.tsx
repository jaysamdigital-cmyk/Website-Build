import { notFound as copy } from "@/content/copy";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="act act-ads lost">
      <div className="wrap">
        <p className="code" aria-hidden="true">{copy.code}</p>
        <h1>{copy.title}</h1>
        <p className="muted" style={{ margin: "16px auto 32px" }}>{copy.body}</p>
        <a className="btn btn-volt" href="/">{copy.home}</a>
      </div>
    </section>
  );
}
