"use client";
/* Until a form service is connected, sending opens the visitor's email app with the message filled in. */
import { contact, site } from "@/content/copy";
import type { FormEvent } from "react";

export function ContactForm() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `Name: ${d.get("name")}\nEmail: ${d.get("email")}\nBusiness: ${d.get("business")}\nBudget: ${d.get("budget")}\n\n${d.get("message")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry from ${d.get("business") || d.get("name")}`)}&body=${encodeURIComponent(body)}`;
  };
  const f = contact.fields;
  return (
    <form className="form" onSubmit={onSubmit} action={`mailto:${site.email}`} method="post" encType="text/plain">
      <div className="field"><label htmlFor="name">{f.name}</label><input id="name" name="name" autoComplete="name" required /></div>
      <div className="field"><label htmlFor="email">{f.email}</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor="business">{f.business}</label><input id="business" name="business" autoComplete="organization" /></div>
      <div className="field"><label htmlFor="budget">{f.budget}</label>
        <select id="budget" name="budget">{contact.budgets.map((b) => <option key={b}>{b}</option>)}</select></div>
      <div className="field"><label htmlFor="message">{f.message}</label><textarea id="message" name="message" required /></div>
      <p className="label muted">{contact.sentNote}</p>
      <div><button className="btn btn-volt" type="submit">{contact.send}</button></div>
    </form>
  );
}
