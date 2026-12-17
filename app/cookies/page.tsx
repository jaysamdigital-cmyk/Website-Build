import type { Metadata } from "next";
import { legal } from "@/content/copy";
import { PageHead } from "@/components/ui/PageHead";

export const metadata: Metadata = { title: "Cookie policy", description: "Which cookies the JASPA Creative website uses and how to control them.", alternates: { canonical: "/cookies" } };

/* PLACEHOLDER policy text: replace before launch. */
export default function Page() {
  return (
    <section className="act act-proof page">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <PageHead kicker={legal.kicker} title="Cookie policy" />
        <p className="placeholder-flag" style={{ marginTop: 24 }}>{legal.placeholder}</p>
        <div className="prose muted">
          <h2>Who we are</h2>
          <p>JASPA Creative. Company details to come.</p>
          <h2>What this covers</h2>
          <p>This section will explain what we collect, why, how long we keep it and your rights under UK GDPR.</p>
          <h2>Contact</h2>
          <p>Questions about this policy go to hello@jaspacreative.com.</p>
        </div>
      </div>
    </section>
  );
}
