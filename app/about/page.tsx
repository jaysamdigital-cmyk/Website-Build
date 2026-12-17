import type { Metadata } from "next";
import { about, cta } from "@/content/copy";
import { PageHead } from "@/components/ui/PageHead";

export const metadata: Metadata = {
  title: "About",
  description: "Meet the two founders behind JASPA Creative, a UK digital marketing agency for small brands ready to grow.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section className="act act-proof page">
      <div className="wrap">
        <PageHead kicker={about.kicker} title={about.title} lead={about.intro} />
        <ul className="founders" style={{ listStyle: "none", padding: 0 }} data-reveal="tilt">
          {about.founders.map((f, i) => (
            <li key={i}>
              {/* PLACEHOLDER photo: replace with a real portrait via next/image */}
              <div className="founder-photo" role="img" aria-label="Photo to come"><span className="placeholder-flag">Photo to come</span></div>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--step-2)", marginTop: 16 }}>{f.name}</h2>
              <p className="label muted">{f.role}</p>
              <p className="muted" style={{ marginTop: 8 }}>{f.bio}</p>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 48 }} data-reveal="up"><a className="btn btn-volt" href="/#book" data-book>{cta.main}</a></p>
      </div>
    </section>
  );
}
