/* Jaspa Digital: renders content from content.js and runs the motion system. */
(() => {
  const data = window.JASPA;
  const doc = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  doc.classList.add("js");
  document.body.classList.add("js");

  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- generated project art (used until real images are added) ---------- */
  const art = {
    poster: ([a, b, c]) => `
      <rect width="800" height="600" fill="${a}"/>
      <circle cx="560" cy="250" r="210" fill="${c}" opacity=".9"/>
      <path d="M0 430 Q200 360 400 430 T800 430 V600 H0Z" fill="${b}" opacity=".18"/>
      <path d="M0 470 Q200 400 400 470 T800 470 V600 H0Z" fill="${b}" opacity=".3"/>
      <rect x="90" y="90" width="250" height="340" fill="${b}"/>
      <rect x="120" y="130" width="140" height="18" fill="${a}"/>
      <rect x="120" y="160" width="100" height="18" fill="${a}"/>
      <path d="M215 260 l40 40 -40 40 -40 -40z" fill="${c}"/>
      <rect x="120" y="380" width="190" height="6" fill="${a}" opacity=".5"/>`,
    site: ([a, b, c]) => `
      <rect width="800" height="600" fill="${b}"/>
      <rect x="80" y="70" width="640" height="460" rx="10" fill="${a}"/>
      <rect x="80" y="70" width="640" height="38" rx="10" fill="${b}" opacity=".12"/>
      <circle cx="104" cy="89" r="6" fill="${c}"/>
      <rect x="120" y="150" width="300" height="34" fill="${b}"/>
      <rect x="120" y="194" width="220" height="34" fill="${b}"/>
      <rect x="120" y="256" width="250" height="10" fill="${b}" opacity=".4"/>
      <rect x="120" y="276" width="200" height="10" fill="${b}" opacity=".4"/>
      <rect x="120" y="320" width="130" height="40" rx="20" fill="${c}"/>
      <rect x="460" y="150" width="220" height="330" fill="${b}"/>
      <path d="M460 480 L560 300 L620 400 L650 350 L680 480Z" fill="${c}" opacity=".85"/>
      <circle cx="630" cy="220" r="26" fill="${a}" opacity=".9"/>`,
    phone: ([a, b, c]) => `
      <rect width="800" height="600" fill="${a}"/>
      <g transform="rotate(-8 400 300)">
        <rect x="290" y="40" width="230" height="470" rx="34" fill="#0f0f0e"/>
        <rect x="302" y="56" width="206" height="438" rx="24" fill="${b}"/>
        <rect x="302" y="56" width="206" height="250" rx="24" fill="${c}"/>
        <circle cx="405" cy="180" r="62" fill="${a}" opacity=".85"/>
        <path d="M380 150 q25 -40 50 0 q-25 50 -50 0z" fill="${b}" opacity=".8"/>
        <rect x="322" y="326" width="120" height="12" fill="${a}"/>
        <rect x="322" y="348" width="160" height="8" fill="${a}" opacity=".4"/>
        <rect x="322" y="364" width="140" height="8" fill="${a}" opacity=".4"/>
        <circle cx="336" cy="460" r="11" fill="${c}"/><circle cx="374" cy="460" r="11" fill="${a}" opacity=".5"/>
      </g>
      <rect x="560" y="120" width="160" height="200" rx="16" fill="${b}" opacity=".12"/>
      <rect x="80" y="300" width="160" height="200" rx="16" fill="${b}" opacity=".12"/>`,
    billboard: ([a, b, c]) => `
      <rect width="800" height="600" fill="${b}"/>
      <rect x="0" y="470" width="800" height="130" fill="${c}" opacity=".1"/>
      <rect x="380" y="420" width="16" height="140" fill="${c}"/>
      <rect x="90" y="90" width="620" height="330" fill="${a}"/>
      <circle cx="560" cy="300" r="70" fill="none" stroke="${b}" stroke-width="14"/>
      <circle cx="700" cy="300" r="70" fill="none" stroke="${b}" stroke-width="14" opacity=".0"/>
      <circle cx="410" cy="300" r="70" fill="none" stroke="${b}" stroke-width="14"/>
      <path d="M410 300 L470 220 L560 300 M470 220 L500 220 M470 220 L520 300" fill="none" stroke="${b}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="130" y="140" width="190" height="34" fill="${b}"/>
      <rect x="130" y="184" width="140" height="34" fill="${b}"/>
      <rect x="130" y="360" width="110" height="24" fill="${c}"/>`
  };

  /* ---------- hero footage, if provided ---------- */
  if (data.heroVideo) {
    const heroScene = $("#hero-scene");
    const v = document.createElement("video");
    Object.assign(v, { src: data.heroVideo, muted: true, loop: true, playsInline: true, preload: "metadata" });
    if (data.heroPoster) v.poster = data.heroPoster;
    v.setAttribute("aria-hidden", "true");
    heroScene.prepend(v);
    heroScene.classList.add("has-video");
    if (!reduce.matches) v.play().catch(() => {});
  }

  /* ---------- render work ---------- */
  const filters = $("#filters");
  const projectsEl = $("#projects");
  const cats = Object.entries(data.categories);
  filters.innerHTML = [["all", "All work"], ...cats]
    .map(([k, v], i) => `<button type="button" data-filter="${esc(k)}" aria-pressed="${i === 0}">${esc(v)}</button>`).join("");

  const img = (n, small) => `assets/img/jason/${small ? "sm/" : ""}${n}.jpg`;
  projectsEl.innerHTML = data.projects.map((p, i) => {
    const first = p.frames[0];
    const thumbs = p.frames.map((f, j) => `<button type="button" data-frame="${j}" aria-pressed="${j === 0}" aria-label="Show ${esc(f.label)}"><img src="${img(f.img, true)}" alt="" loading="lazy" decoding="async"></button>`).join("");
    return `
      <article class="project" data-category="${esc(p.category)}" aria-labelledby="pj-${i}">
        <div class="frame-wrap">
          <div class="frame"><img src="${img(first.img)}" alt="${esc(first.alt)}" loading="lazy" decoding="async"></div>
          <p class="frame-cap">${esc(first.label)}</p>
        </div>
        <div>
          <p class="meta"><span>${String(i + 1).padStart(2, "0")} / ${String(data.projects.length).padStart(2, "0")}</span><span>${esc(data.categories[p.category])}</span><span>${esc(p.kind)}</span></p>
          <h3 id="pj-${i}">${esc(p.name)}</h3>
          <p class="summary">${esc(p.summary)}</p>
          <ul class="made">${p.made.map((m) => `<li>${esc(m)}</li>`).join("")}</ul>
          <div class="thumbs" role="group" aria-label="${esc(p.name)} frames">${thumbs}</div>
        </div>
      </article>`;
  }).join("");

  // pick a frame: the big image fades to the chosen one
  projectsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-frame]");
    if (!btn) return;
    const card = btn.closest(".project");
    const p = data.projects[[...projectsEl.children].indexOf(card)];
    const f = p.frames[+btn.dataset.frame];
    card.querySelectorAll("button[data-frame]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    const big = card.querySelector(".frame img"), cap = card.querySelector(".frame-cap");
    const swap = () => { big.src = img(f.img); big.alt = f.alt; cap.textContent = f.label; big.style.opacity = ""; };
    if (reduce.matches) return swap();
    big.style.opacity = "0";
    setTimeout(swap, 260);
  });

  /* ---------- film strip and motion reel ---------- */
  const film = ["idea", "samurai", "scan", "design", "sneaker", "grillz", "kingz", "graffiti", "nightwire", "optical", "studio", "profile", "matrix", "ascii", "glass", "kingz-glitch", "build", "topo", "geometry", "gold-case", "train", "marble", "hand", "graffiti-close", "xray"];
  $("#film").innerHTML = [0, 1].map(() => film.map((n) => `<img src="${img(n, true)}" alt="" loading="lazy" decoding="async">`).join("")).join("");

  $("#reel-track").innerHTML = data.reel.map((r) => {
    const media = r.video
      ? `<video src="${esc(r.video)}" poster="${esc(r.poster)}" muted loop playsinline preload="none" aria-label="${esc(r.alt)}"></video>`
      : `<img src="${esc(r.img)}" alt="${esc(r.alt)}" loading="lazy" decoding="async">`;
    return `<figure class="reel-item" role="listitem">${media}<figcaption><b>${esc(r.title)}</b><span>${esc(r.kind)}</span></figcaption></figure>`;
  }).join("");
  $("#reel-count").textContent = `${String(data.reel.length).padStart(2, "0")} pieces by Jason`;
  const reelVideos = [...document.querySelectorAll(".reel-item video")];
  if (!reduce.matches) {
    const vio = new IntersectionObserver((es) => es.forEach((en) => { en.isIntersecting ? en.target.play().catch(() => {}) : en.target.pause(); }));
    reelVideos.forEach((v) => vio.observe(v));
  }

  /* ---------- showreel: Vimeo loads only when asked for ---------- */
  const dlg = $("#showreel"), dlgFrame = $("#showreel-frame");
  document.querySelectorAll("[data-showreel]").forEach((b) => b.addEventListener("click", () => {
    dlgFrame.innerHTML = `<iframe src="https://player.vimeo.com/video/${encodeURIComponent(data.showreel)}?autoplay=1&title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Jaspa Digital showreel"></iframe>`;
    dlg.showModal();
  }));
  $("#showreel-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { dlgFrame.innerHTML = ""; });

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    projectsEl.querySelectorAll(".project").forEach((el) => {
      const show = f === "all" || el.dataset.category === f;
      el.hidden = !show;
      if (show) el.classList.add("in");
    });
  });

  /* ---------- render services, team, proof, contact ---------- */
  $("#service-list").innerHTML = data.services.map((s) => `
    <article class="service reveal">
      <h3>${esc(s.name)}</h3>
      <div>
        <p class="summary">${esc(s.summary)}</p>
        <p class="helps"><b>Helps:</b> ${esc(s.helps)}</p>
        <ul>${s.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </div>
    </article>`).join("");

  $("#team").innerHTML = data.team.map((t) => `<li><b>${esc(t.name)}</b><span>${esc(t.role)}</span></li>`).join("");

  if (data.clients.length || data.testimonials.length) {
    $("#proof").hidden = false;
    $("#clients").innerHTML = data.clients.map((c) => `<li>${esc(c)}</li>`).join("");
    $("#quotes").innerHTML = data.testimonials.map((t) => `<blockquote>${esc(t.quote)}<cite>${esc(t.name)}, ${esc(t.company)}</cite></blockquote>`).join("");
  }

  const email = data.contact.email;
  const mail = $("#contact-email");
  mail.href = `mailto:${email}`;
  mail.textContent = email;
  if (data.contact.bookingUrl) {
    $("#booking").href = data.contact.bookingUrl;
    $("#booking-wrap").hidden = false;
  }
  const select = $("#f-service");
  select.innerHTML = [...data.services.map((s) => s.name), "Not sure yet"].map((n) => `<option>${esc(n)}</option>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------- enquiry: validate, then open the visitor's email app ---------- */
  const form = $("#enquiry");
  const status = $("#form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = form.elements;
    const checks = [
      [f.name, f.name.value.trim() !== "", "Add your name so we know who to reply to."],
      [f.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.value.trim()), "Add an email address we can reply to, like name@company.com."],
      [f.message, f.message.value.trim().length > 5, "Add a line or two about the project."]
    ];
    checks.forEach(([el, ok]) => el.setAttribute("aria-invalid", String(!ok)));
    const bad = checks.find(([, ok]) => !ok);
    if (bad) { status.textContent = bad[2]; bad[0].focus(); return; }
    const subject = `Project enquiry: ${f.service.value}${f.company.value.trim() ? ` for ${f.company.value.trim()}` : ""}`;
    const body = [
      f.message.value.trim(), "",
      `Name: ${f.name.value.trim()}`,
      `Email: ${f.email.value.trim()}`,
      f.company.value.trim() && `Business: ${f.company.value.trim()}`,
      `Service: ${f.service.value}`
    ].filter((l) => l !== false && l !== "").join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.innerHTML = `Your email app should open with the enquiry ready to send. If nothing opens, email <a href="mailto:${esc(email)}">${esc(email)}</a>.`;
  });

  /* ---------- header: menu, scrolled state, hide on scroll down ---------- */
  const top = $(".top");
  const menuBtn = $(".menu-btn");
  const setMenu = (open) => {
    top.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuBtn.addEventListener("click", () => setMenu(!top.classList.contains("open")));
  $("#nav").addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && top.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- reveals and section tone ---------- */
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -12% 0px" });
  document.querySelectorAll(".reveal, .project").forEach((el) => reveal.observe(el));

  const tone = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) document.body.dataset.tone = en.target.dataset.tone; });
  }, { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll("main > section[data-tone]").forEach((s) => tone.observe(s));

  requestAnimationFrame(() => $(".kinetic").classList.add("go"));

  /* ---------- reel: the section pins and the strip slides sideways as you scroll (wide screens) ---------- */
  const reelEl = $("#reel"), reelTrack = $("#reel-track");
  const wide = window.matchMedia("(min-width: 901px)");
  let reelDist = 0;
  const reelSize = () => {
    const on = wide.matches && !reduce.matches;
    reelDist = on ? Math.max(0, reelTrack.scrollWidth - window.innerWidth) : 0;
    reelEl.style.height = on ? `calc(100svh + ${reelDist}px)` : "";
    reelEl.classList.toggle("pinned", on);
    if (!on) reelTrack.style.transform = "";
  };
  const reelScroll = () => {
    if (!reelDist) return;
    const r = reelEl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / reelDist));
    reelTrack.style.transform = `translate3d(${(-p * reelDist).toFixed(1)}px,0,0)`;
  };
  window.addEventListener("resize", () => { reelSize(); reelScroll(); });
  window.addEventListener("load", () => { reelSize(); reelScroll(); });
  reelSize();

  /* ---------- scroll-linked: header state and image parallax ---------- */
  const frames = [...document.querySelectorAll(".frame > *")];
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const heroEl = document.querySelector(".hero");
    top.classList.toggle("scrolled", y > (heroEl ? heroEl.offsetHeight - window.innerHeight - 20 : 40));
    top.classList.toggle("hide", y > lastY && y > (heroEl ? heroEl.offsetHeight - window.innerHeight : 400) && !top.classList.contains("open"));
    lastY = y;
    if (!reduce.matches) {
      const vh = window.innerHeight;
      frames.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1..1 around the centre
        el.style.setProperty("--py", `${(p * -5).toFixed(2)}%`);
      });
    }
    reelScroll();
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---------- living hero: three stages of one island ----------
     1. bare tree (base photo)   2. the pointer paints it back into leaf (see "the reveal" below)
     3. scrolling through the pinned hero makes the island burst into blossom, with falling petals.
     One particle canvas carries light motes, pollen thrown off by the pointer, and petals. */
  const hero = $(".hero");
  const scene = $("#hero-scene");
  const canvas = $("#motes");
  const ctx = canvas.getContext("2d");
  const bloomImg = $("#bloom-layer");
  const hint = $("#hero-hint");
  const PETALS = ["#F7B6CF", "#F49AC1", "#FBD3E0", "#FFFFFF", "#F28DB5"];
  let motes = [], sparks = [], petals = [], heroVisible = true, W = 0, H = 0, dpr = 1;
  let bloomTarget = 0, bloom = 0, flash = 0, hiRes = false;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, W * H / 18000));
    motes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: rnd(.4, 1.8), vx: rnd(-.04, .1), vy: -rnd(.04, .2), a: rnd(.25, .7), t: rnd(0, 6.28)
    }));
  };
  const petal = (x, y, burst) => ({
    x, y, s: rnd(3, 7.5), rot: rnd(0, 6.28), vr: rnd(-.05, .05), t: rnd(0, 6.28), c: PETALS[(Math.random() * PETALS.length) | 0],
    vx: burst ? rnd(-2.2, 2.2) : rnd(.2, .9), vy: burst ? rnd(-2.6, -.4) : rnd(.5, 1.3), life: 1
  });
  // pollen (or petals, once in bloom) thrown off where the pointer paints
  const emitAt = (cx, cy) => {
    if (reduce.matches || sparks.length > 160) return;
    const r = canvas.getBoundingClientRect();
    const x = cx - r.left, y = cy - r.top;
    if (bloom > .45) { if (petals.length < 220) petals.push(petal(x, y, true)); return; }
    for (let i = 0; i < 2; i++) sparks.push({ x: x + rnd(-14, 14), y: y + rnd(-14, 14), vx: rnd(-.5, .5), vy: -rnd(.3, 1.2), r: rnd(.8, 2.2), life: 1, d: rnd(.008, .018), g: Math.random() < .6 });
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // light motes drifting up
    for (const m of motes) {
      m.t += .01; m.x += m.vx + Math.sin(m.t) * .08; m.y += m.vy;
      if (m.y < -10) { m.y = H + 10; m.x = Math.random() * W; }
      if (m.x > W + 10) m.x = -10;
      const al = m.a * (.55 + .45 * Math.sin(m.t * 2));
      const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 4);
      g.addColorStop(0, `rgba(255,250,232,${al})`); g.addColorStop(1, "rgba(255,240,210,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 4, 0, 6.283); ctx.fill();
    }
    // pollen from the pointer: a quick glow that rises and fades
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i]; p.life -= p.d; p.x += p.vx; p.y += p.vy; p.vy *= .985;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      g.addColorStop(0, p.g ? `rgba(214,255,150,${p.life})` : `rgba(255,248,214,${p.life})`); g.addColorStop(1, "rgba(200,255,160,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 5, 0, 6.283); ctx.fill();
    }
    // petals: more of them the further the island has bloomed
    const want = Math.round(bloom * Math.min(90, W / 14));
    let ambient = 0; for (const p of petals) if (!p.burst) ambient++;
    if (ambient < want && Math.random() < .5) { const p = petal(rnd(-60, W * .9), -12, false); petals.push(p); }
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.t += .03; p.rot += p.vr; p.vy = Math.min(p.vy + .03, 1.6); p.vx += (Math.sin(p.t) * .06 + .25 - p.vx) * .04;
      p.x += p.vx; p.y += p.vy;
      if (p.y > H + 20 || p.x > W + 20 || p.x < -80) { petals.splice(i, 1); continue; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, .55 + .45 * Math.abs(Math.sin(p.t)));
      ctx.globalAlpha = .9; ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * .62, 0, 0, 6.283); ctx.fill(); ctx.restore();
    }
  };
  // scroll through the pinned hero sets how far the bloom has spread
  const heroScroll = () => {
    const r = hero.getBoundingClientRect();
    const room = Math.max(1, r.height - window.innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / room));
    const e = Math.min(1, Math.max(0, (p - .08) / .62));
    bloomTarget = e * e * (3 - 2 * e);
    hero.style.setProperty("--lift", Math.max(0, (p - .75) / .25).toFixed(3));
    hint.classList.toggle("gone", p > .04);
    if (p > 0 && !hiRes && window.innerWidth * (window.devicePixelRatio || 1) > 1280) { hiRes = true; bloomImg.src = bloomImg.dataset.full; }
  };
  const paint = () => {
    bloom += (bloomTarget - bloom) * .08;
    if (Math.abs(bloomTarget - bloom) < .0005) bloom = bloomTarget;
    flash = Math.max(0, 1 - Math.abs(bloom - .35) / .25);
    scene.style.setProperty("--bloom", bloom.toFixed(4));
    scene.style.setProperty("--flash", flash.toFixed(3));
  };
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe(hero);
  const loop = () => { if (heroVisible) { paint(); draw(); } requestAnimationFrame(loop); };
  if (reduce.matches) {
    // calm version: no pinning or particles; the island is shown in leaf
    hero.classList.add("still");
    const base = $(".scene-img"); base.srcset = "assets/hero/leaf-1280.webp 1280w, assets/hero/leaf.webp 1672w"; base.src = "assets/hero/leaf.webp";
  } else {
    resize(); window.addEventListener("resize", resize); requestAnimationFrame(loop);
    window.addEventListener("scroll", heroScroll, { passive: true }); window.addEventListener("resize", heroScroll); heroScroll();
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      scene.style.setProperty("--px", `${(((e.clientX - r.left) / r.width) - 0.5) * -22}px`);
      scene.style.setProperty("--py", `${(((e.clientY - Math.max(r.top, 0)) / window.innerHeight) - 0.5) * -14}px`);
    });
    hero.addEventListener("pointerleave", () => { scene.style.setProperty("--px", "0px"); scene.style.setProperty("--py", "0px"); });
  }

  /* ---------- the reveal: a soft, slowly shape-shifting window opens onto a living parallel world ----------
     Both photos share one 1536 x 864 composition. The pointer leaves a trail of organic blobs whose outlines
     drift over time; they are blurred into one soft mask, then fade back after a few seconds. */
  (() => {
    const media = $("#scene-media");
    const canvas = $("#vivid-layer");
    if (!media || !canvas) return;
    const ctx = canvas.getContext("2d");
    const img = media.querySelector("img");
    const IW = 1672, IH = 941, MS = 4, STEP = 18;         // mask at a quarter size; a blob every 18 image px
    const calm = () => reduce.matches;
    const rand = (a, b) => a + Math.random() * (b - a);
    const OPEN = 600, HOLD = 2600, CLOSE = 1600;          // ms to swell open, stay, then shrink away

    const life = new Image();
    life.decoding = "async";
    life.src = window.innerWidth * (window.devicePixelRatio || 1) > 1280 ? "assets/hero/leaf.webp" : "assets/hero/leaf-1280.webp";

    const mask = document.createElement("canvas");
    mask.width = IW / MS; mask.height = IH / MS;
    const m = mask.getContext("2d");

    let dpr = 1, cw = 0, ch = 0, dirty = true;
    const layout = () => {
      const frame = media.parentElement.getBoundingClientRect();
      const W = frame.width * 1.03, H = frame.height * 1.03;
      const mw = Math.max(W, H * IW / IH), mh = mw * IH / IW;
      const ox = window.innerWidth < 760 ? 0.52 : 0.5;
      Object.assign(media.style, { width: `${mw}px`, height: `${mh}px`, left: `${(frame.width - mw) * ox}px`, top: `${(frame.height - mh) * 0.55}px` });
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = canvas.width = Math.round(mw * dpr); ch = canvas.height = Math.round(mh * dpr);
      dirty = true;
    };
    // blob radius set in screen pixels (about 11% of the short side), converted to image pixels
    const radius = () => {
      const px = Math.min(120, Math.max(60, Math.min(window.innerWidth, window.innerHeight) * 0.11));
      return px * IW / (canvas.getBoundingClientRect().width || IW);
    };

    const blobs = [];
    let last = null;
    const blob = (x, y, now, s = 1) => {
      blobs.push({ x, y, t: now, r: radius() * s * rand(0.85, 1.15), p1: rand(0, 6.28), p2: rand(0, 6.28), sp: rand(0.6, 1.2) });
      if (blobs.length > 260) blobs.splice(0, blobs.length - 260);
      dirty = true;
    };
    const trail = (x, y, now, s = 1) => {
      if (!last) { blob(x, y, now, s); last = [x, y]; return; }
      const d = Math.hypot(x - last[0], y - last[1]);
      if (d < STEP) return;
      const n = Math.min(20, Math.floor(d / STEP));
      for (let i = 1; i <= n; i++) blob(last[0] + (x - last[0]) * i / n, last[1] + (y - last[1]) * i / n, now, s);
      last = [x, y];
    };

    const size = (b, now) => {
      if (calm()) return 1;
      const age = now - b.t;
      if (age < OPEN) { const t = age / OPEN; return 1 - (1 - t) ** 3; }
      if (age < OPEN + HOLD) return 1;
      const t = Math.min(1, (age - OPEN - HOLD) / CLOSE);
      return 1 - t * t * (3 - 2 * t);
    };

    // an organic outline: a circle whose edge breathes with two slow waves
    const shape = (b, r, now) => {
      const time = calm() ? 0 : now * 0.001 * b.sp;
      m.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = i / 36 * Math.PI * 2;
        const k = 1 + 0.16 * Math.sin(3 * a + b.p1 + time * 1.3) + 0.09 * Math.sin(5 * a - b.p2 - time * 1.9);
        const x = b.x / MS + Math.cos(a) * r * k, y = b.y / MS + Math.sin(a) * r * k;
        i ? m.lineTo(x, y) : m.moveTo(x, y);
      }
      m.closePath(); m.fill();
    };

    const draw = (now) => {
      if (!calm()) while (blobs.length && now - blobs[0].t > OPEN + HOLD + CLOSE) { blobs.shift(); dirty = true; }
      if (!blobs.length && !dirty) return;            // blobs morph every frame while any are showing
      dirty = false;
      ctx.clearRect(0, 0, cw, ch);
      if (!blobs.length || !life.complete || !life.naturalWidth) return;

      // soft mask: shapes drawn far off-canvas so only their blurred shadow lands on it (works in every browser)
      const off = mask.width * 2;
      m.clearRect(0, 0, mask.width, mask.height);
      m.save();
      m.translate(-off, 0);
      m.shadowOffsetX = off; m.shadowBlur = 14; m.shadowColor = "#000"; m.fillStyle = "#000";
      for (const b of blobs) { const s = size(b, now); if (s > 0.02) shape(b, b.r * s / MS, now); }
      m.restore();

      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(life, 0, 0, cw, ch);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0, cw, ch);
      ctx.globalCompositeOperation = "source-over";
    };

    const toImage = (e) => {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width * IW, (e.clientY - r.top) / r.height * IH];
    };
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.pressure > 0) { const [x, y] = toImage(e); trail(x, y, performance.now()); emitAt(e.clientX, e.clientY); } });
    hero.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { last = null; const [x, y] = toImage(e); blob(x, y, performance.now(), 1.5); for (let i = 0; i < 6; i++) emitAt(e.clientX, e.clientY); } });
    hero.addEventListener("pointerleave", () => { last = null; });

    let heroOn = true;
    new IntersectionObserver(([en]) => { heroOn = en.isIntersecting; }).observe(hero);
    const tick = (now) => { if (heroOn) draw(now); requestAnimationFrame(tick); };

    // on arrival, one soft sweep across the island so visitors see the scene reacts
    const intro = () => {
      if (calm()) return;
      const pts = [[430, 320], [520, 230], [620, 160], [740, 110], [860, 90], [980, 120], [1090, 180], [1190, 250], [1270, 320]];
      let i = 0; last = null;
      const step = () => {
        if (i >= pts.length) { last = null; return; }
        trail(pts[i][0], pts[i][1], performance.now(), 0.9); i++;
        setTimeout(step, 90);
      };
      setTimeout(step, 1400);
    };

    const start = () => { layout(); requestAnimationFrame(tick); intro(); };
    window.addEventListener("resize", layout);
    if (img.complete && img.naturalWidth) start(); else img.addEventListener("load", start, { once: true });
  })();
})();
