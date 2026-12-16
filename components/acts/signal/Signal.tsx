import { signal, cta, site } from "@/content/copy";

/* Act 7: the four act colours converge into one volt point, which becomes the button.
   Without JS the button goes to the contact page; Phase 4 opens the booking panel instead. */
export function Signal() {
  return (
    <section id="book" className="act act-signal signal" aria-labelledby="book-title">
      <div className="beams" aria-hidden="true" />
      <div className="wrap" style={{ position: "relative" }}>
        <h2 id="book-title">{signal.title}</h2>
        <p className="muted">{signal.body}</p>
        <a className="btn btn-volt" href="/contact#book" data-book>{cta.main}</a>
        <p className="email-fallback muted">{cta.emailLead} <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
