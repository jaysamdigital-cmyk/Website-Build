// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const links = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close" : "Menu";
});
links.addEventListener("click", (e) => {
  if (e.target.closest("a") && links.classList.contains("is-open")) toggle.click();
});

// Work filters
const filters = document.querySelectorAll(".filter");
const tiles = document.querySelectorAll(".tile");
filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cat = btn.dataset.filter;
    filters.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    tiles.forEach((t) => { t.hidden = cat !== "all" && t.dataset.cat !== cat; });
  });
});

// Enquiry form: opens the visitor's email app with the details filled in.
// To receive enquiries without email apps, connect a form service (e.g. Formspree) later.
const EMAIL = "hello@jaspacreative.com";
const form = document.getElementById("enquiry");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const required = ["name", "email", "message"];
  let firstBad = null;
  required.forEach((n) => {
    const el = form.elements[n];
    const bad = !el.value.trim() || (n === "email" && !el.checkValidity());
    el.setAttribute("aria-invalid", String(bad));
    if (bad && !firstBad) firstBad = el;
  });
  if (firstBad) {
    status.textContent = "Add your name, a valid email and a few lines about the project.";
    firstBad.focus();
    return;
  }
  status.textContent = "";
  const d = Object.fromEntries(new FormData(form));
  const subject = `New enquiry: ${d.service}`;
  const body = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Business or website: ${d.business || "-"}`,
    `Service: ${d.service}`,
    "",
    d.message,
  ].join("\n");
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
