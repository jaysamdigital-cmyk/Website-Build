/* Small shared motion kit used by all four directions. Needs gsap + ScrollTrigger (+ Lenis optional). */
window.K = (() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function media(o, cls = "") {
    const a = `class="${cls}" width="${o.w}" height="${o.h}"`;
    return o.video
      ? `<video ${a} muted loop playsinline preload="none" poster="${o.poster}" data-auto aria-label="${esc(o.alt || o.t || "")}"><source src="${o.video}" type="video/mp4"></video>`
      : `<img ${a} src="${o.img}" alt="${esc(o.alt || o.t || "")}" loading="lazy" decoding="async">`;
  }

  // Videos play only while on screen: light on phones, always moving where you look.
  function autoVideos(root = document) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting && !reduced) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.2 });
    root.querySelectorAll("video[data-auto]").forEach(v => io.observe(v));
  }

  // Split text into masked lines/words/chars without a paid plugin.
  // Keeps one level of inline markup (<em>, <b>) so styled words survive the split.
  function split(el, mode = "chars") {
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
    const word = w => `<span class="mask" aria-hidden="true">${mode === "chars"
      ? [...w].map(c => `<span class="ch">${esc(c)}</span>`).join("")
      : `<span class="wd">${esc(w)}</span>`}</span>`;
    const run = t => t.split(/(\s+)/).map(w => /^\s+$/.test(w) ? " " : w ? word(w) : "").join("");
    el.innerHTML = [...el.childNodes].map(n => {
      if (n.nodeType !== 1) return run(n.textContent);
      const tag = n.tagName.toLowerCase(), cls = n.className ? ` class="${esc(n.className)}"` : "";
      return `<${tag}${cls}>${run(n.textContent)}</${tag}>`;
    }).join("").trim();
    return el.querySelectorAll(mode === "chars" ? ".ch" : ".wd");
  }

  function smooth() {
    if (reduced || !window.Lenis) return null;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2) return;
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.4 }); }
    });
    return lenis;
  }

  // A ring that trails the pointer and grows over anything clickable.
  function cursor(cls = "cur") {
    if (!fine || reduced) return;
    const c = document.createElement("div");
    c.className = cls; c.setAttribute("aria-hidden", "true");
    document.body.append(c);
    const x = gsap.quickTo(c, "x", { duration: 0.35, ease: "power3.out" });
    const y = gsap.quickTo(c, "y", { duration: 0.35, ease: "power3.out" });
    addEventListener("pointermove", e => { x(e.clientX); y(e.clientY); });
    document.addEventListener("pointerover", e => c.classList.toggle("on", !!e.target.closest("a,button,[data-hover]")));
    document.addEventListener("pointerleave", () => c.classList.add("off"));
    document.addEventListener("pointerenter", () => c.classList.remove("off"));
  }

  // Buttons lean toward the pointer, then spring back.
  function magnetic(sel) {
    if (!fine || reduced) return;
    document.querySelectorAll(sel).forEach(b => {
      const x = gsap.quickTo(b, "x", { duration: 0.5, ease: "elastic.out(1,0.5)" });
      const y = gsap.quickTo(b, "y", { duration: 0.5, ease: "elastic.out(1,0.5)" });
      b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.4); });
      b.addEventListener("pointerleave", () => { x(0); y(0); });
    });
  }

  function form(f, msg) {
    f.addEventListener("submit", async e => {
      e.preventDefault();
      if (!f.reportValidity()) return;
      const v = n => (f.querySelector(n) || {}).value || "";
      const to = (window.JASPA && JASPA.email) || "";
      const endpoint = (window.JASPA && JASPA.formEndpoint) || "";
      if (v("[name=_gotcha]")) return; // bots fill the hidden field
      if (endpoint) {
        // Send straight to the form service (Formspree), so no email app is needed.
        const btn = f.querySelector("button[type=submit]");
        btn.disabled = true;
        msg.textContent = "Sending…";
        try {
          const r = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: v("#o-name"), email: v("#o-email"), service: v("select"), message: v("textarea"), _subject: "Project enquiry: " + v("select") })
          });
          if (!r.ok) throw new Error(r.status);
          f.reset();
          msg.textContent = "Thanks, it's sent. We'll reply within two working days.";
        } catch (err) {
          msg.textContent = `Sorry, that didn't send. Please email ${to} instead.`;
        }
        btn.disabled = false;
        return;
      }
      // No form service yet: open the visitor's email app with the enquiry filled in.
      const body = `Name: ${v("#o-name")}\nEmail: ${v("#o-email")}\nService: ${v("select")}\n\n${v("textarea")}`;
      location.href = `mailto:${to}?subject=${encodeURIComponent("Project enquiry: " + v("select"))}&body=${encodeURIComponent(body)}`;
      msg.textContent = `Your email app should open with the enquiry ready to send. If it doesn't, email ${to} directly.`;
    });
  }

  return { reduced, fine, esc, media, autoVideos, split, smooth, cursor, magnetic, form };
})();
