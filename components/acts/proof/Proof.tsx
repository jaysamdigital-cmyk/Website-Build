import Link from "next/link";
import { proof } from "@/content/copy";
import { cases } from "@/content/cases";

/* Act 5: placeholder case studies, each in the vibe of its main service. */
export function Proof() {
  return (
    <section id="work" className="act act-proof proof" aria-labelledby="work-title" data-act="05" data-act-name="Proof" data-theme="dark" data-field="" data-form="11">
      <div className="wrap">
        <h2 id="work-title" data-reveal="lines">{proof.title}</h2>
        <p className="muted" style={{ marginTop: 16 }} data-reveal="up">{proof.intro}</p>
        <ul className="cases" style={{ listStyle: "none", padding: 0 }} data-reveal="tilt">
          {cases.map((c) => (
            <li key={c.slug}>
              <Link href={`/work/${c.slug}`} className={`case-card case-${c.vibe}`} data-tilt="">
                <span className="soon">{c.placeholder ? proof.soon : c.client}</span>
                <span>
                  <h3>{c.title}</h3>
                  <span className="services">{c.services.join(", ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
