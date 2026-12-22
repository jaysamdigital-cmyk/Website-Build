import { footer, site, nav } from "@/content/copy";
import { Wordmark } from "./Logo";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-cols">
          <div>
            <h2>{footer.servicesTitle}</h2>
            <ul>{services.map((s) => <li key={s.id}><a href={`/#${s.id}`}>{s.name}</a></li>)}</ul>
          </div>
          <div>
            <h2>{footer.studioTitle}</h2>
            <ul>
              {nav.links.slice(1).map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            </ul>
          </div>
          <div>
            <h2>{footer.socialTitle}</h2>
            <ul>{site.socials.map((s) => <li key={s.label}><a href={s.href} rel="noopener">{s.label}</a></li>)}</ul>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true"><Wordmark stacked /></div>
        <div className="footer-legal">
          <p>{site.company}</p>
          <p style={{ display: "flex", gap: 24 }}>{footer.legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</p>
        </div>
      </div>
    </footer>
  );
}
