import type { Metadata } from "next";
import { contact, signal, cta, site } from "@/content/copy";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a free 30-minute call with JASPA Creative, or send us a message about your brand, ads, content or website.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <section className="act act-proof page">
      <div className="wrap">
        <h1>{contact.title}</h1>
        <p className="lead muted">{contact.intro}</p>
        <div className="contact-grid">
          <div id="book" className="book-box">
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--step-2)" }}>{signal.panelTitle}</h2>
            {site.bookingUrl ? (
              <p style={{ marginTop: 16 }}><a className="btn btn-volt" href={site.bookingUrl} rel="noopener">{cta.main}</a></p>
            ) : (
              <p className="muted" style={{ marginTop: 16 }}>{signal.panelPending}</p>
            )}
            <p style={{ marginTop: 16 }}>{cta.emailLead} <a href={`mailto:${site.email}`}>{site.email}</a></p>
          </div>
          <div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--step-2)" }}>{contact.formTitle}</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
