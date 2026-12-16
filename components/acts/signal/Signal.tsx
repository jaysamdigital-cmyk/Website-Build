import { signal, cta, site } from "@/content/copy";

/* Act 7: the section pins; the signal spins into a sunflower disc, collapses into one volt point,
   and the point becomes the button. Without JS the button simply sits there and goes to the contact page. */
export function Signal() {
  return (
    <section id="book" className="act act-signal signal" aria-labelledby="book-title" data-act="07" data-act-name="Signal" data-theme="dark" data-field="" data-form="13" data-finale="">
      <div className="beams" aria-hidden="true" />
      <div className="wrap" style={{ position: "relative" }}>
        <h2 id="book-title" data-reveal="lines">{signal.title}</h2>
        <p className="muted" data-reveal="up">{signal.body}</p>
        <div className="signal-dot-target"><a className="btn btn-volt" href="/contact#book" data-book>{cta.main}</a></div>
        <p className="email-fallback muted">{cta.emailLead} <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
