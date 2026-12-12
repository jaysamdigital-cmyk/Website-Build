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
    top.classList.toggle("scrolled", y > Math.max(40, heroEl ? heroEl.offsetHeight - window.innerHeight - 20 : 0));
    top.classList.toggle("hide", y > lastY && y > Math.max(400, heroEl ? heroEl.offsetHeight - window.innerHeight : 0) && !top.classList.contains("open"));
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

  /* ---------- hero: paint the island back to life ----------
     Three renders of one island share a 2000 x 2000 frame: roots (grey, bare), shape (white) and life (colour).
     The pointer is a brush. Every dab adds a little to two paint masks: quickly to the white one, slowly to the
     colour one, so the first strokes sculpt the tree in white and painting over it again brings it to life.
     After a long pause the paint slowly dries away, so the island can be painted again. */
  (() => {
    const hero = $(".hero"), scene = $("#hero-scene"), isle = $("#isle"), hint = $("#hero-hint");
    const base = isle && isle.querySelector(".isle-img");
    if (!hero || !isle) return;
    const N = 2000, MR = 1000, K = MR / N;                // paint masks at 1000 px for the 2000 px frame
    const need = () => Math.min(window.innerHeight, window.innerWidth * 1.3) * Math.min(window.devicePixelRatio || 1, 2);
    const src = (n) => `assets/hero/${n}-${need() > 2000 ? 3000 : need() > 1150 ? 2000 : 1200}.webp`;
    if (reduce.matches) { hero.classList.add("still"); base.srcset = "assets/hero/life-1200.webp 1200w, assets/hero/life-2000.webp 2000w, assets/hero/life-3000.webp 3000w"; base.src = src("life"); return; }

    const rnd = (a, b) => a + Math.random() * (b - a);
    const layers = ["shape", "life"].map((n) => {
      const cv = $(`#paint-${n}`), img = new Image(), mask = document.createElement("canvas");
      img.decoding = "async"; img.src = src(n); mask.width = mask.height = MR;
      const g = cv.getContext("2d"); g.imageSmoothingQuality = "high";
      return { cv, g, img, mask, m: mask.getContext("2d") };
    });
    const [SHAPE, LIFE] = layers;

    // brush stamps: a soft core with bristle speckle at the edge, so strokes read as paint, not as a spotlight
    const stamps = Array.from({ length: 4 }, () => {
      const c = document.createElement("canvas"), S = 128; c.width = c.height = S;
      const x = c.getContext("2d"), gr = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S * .36);
      gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.72, "rgba(0,0,0,.95)"); gr.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = gr; x.beginPath(); x.ellipse(S / 2, S / 2, S * .38, S * .3, 0, 0, 6.283); x.fill();
      for (let i = 0; i < 260; i++) {
        const a = rnd(0, 6.283), r = S * (.18 + Math.random() ** .6 * .3);
        x.globalAlpha = rnd(.15, .6); x.beginPath();
        x.arc(S / 2 + Math.cos(a) * r, S / 2 + Math.sin(a) * r * .82, rnd(.6, 2.6), 0, 6.283); x.fill();
      }
      return c;
    });

    let size = 0, dpr = 1, dirty = true, lastPaint = 0, last = null, lit = 0, painted = false;
    const layout = () => {
      size = isle.clientWidth; dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const L of layers) { L.cv.width = L.cv.height = Math.round(size * dpr); }
      dirty = true;
    };
    // brush radius: about 9% of the island, in frame pixels
    const R = () => N * (window.innerWidth < 760 ? .1 : .085);

    /* passes: a coarse grid remembers how many separate strokes have crossed each spot. The first pass paints
       the white island; colour only goes down on a later pass, so the two are never smeared together */
    const G = 40, CELL = N / G, passes = new Float32Array(G * G), touched = new Float32Array(G * G);
    const pass = (x, y, r, now) => {
      let most = 0;
      const c0 = Math.max(0, (x - r) / CELL | 0), c1 = Math.min(G - 1, (x + r) / CELL | 0);
      const r0 = Math.max(0, (y - r) / CELL | 0), r1 = Math.min(G - 1, (y + r) / CELL | 0);
      for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) {
        const k = j * G + i;
        if (Math.hypot((i + .5) * CELL - x, (j + .5) * CELL - y) > r * .7) continue;
        if (now - touched[k] > 450) passes[k]++;
        touched[k] = now;
      }
      const k = Math.min(G - 1, Math.max(0, y / CELL | 0)) * G + Math.min(G - 1, Math.max(0, x / CELL | 0));
      most = passes[k];
      return most;
    };
    const dab = (x, y, s = 1, angle = 0) => {
      const now = performance.now(), rr = R() * s * rnd(.85, 1.15), r = rr * K, st = stamps[(Math.random() * 4) | 0];
      const n = pass(x, y, rr, now);
      for (const [L, a] of [[SHAPE, .7], [LIFE, n >= 2 ? .55 : 0]]) {
        if (!a) continue;
        L.m.save(); L.m.translate(x * K, y * K); L.m.rotate(angle + rnd(-.25, .25));
        L.m.globalAlpha = a; L.m.drawImage(st, -r, -r, r * 2, r * 2); L.m.restore();
      }
      lastPaint = performance.now(); dirty = true; painted = true;
    };
    const stroke = (x, y, s = 1) => {
      if (!last) { dab(x, y, s); last = [x, y]; return 0; }
      const d = Math.hypot(x - last[0], y - last[1]), gap = R() * s * .32;
      if (d < gap) return 0;
      const n = Math.min(24, Math.floor(d / gap)), ang = Math.atan2(y - last[1], x - last[0]);
      for (let i = 1; i <= n; i++) dab(last[0] + (x - last[0]) * i / n, last[1] + (y - last[1]) * i / n, s, ang);
      last = [x, y]; return n;
    };

    // how much colour is on the island: drives the halo
    const probe = document.createElement("canvas"); probe.width = probe.height = 32;
    const pg = probe.getContext("2d", { willReadFrequently: true });
    const measure = () => {
      pg.clearRect(0, 0, 32, 32); pg.drawImage(LIFE.mask, 0, 0, 32, 32);
      const d = pg.getImageData(0, 0, 32, 32).data; let t = 0;
      for (let i = 3; i < d.length; i += 4) t += d[i];
      lit = Math.min(1, t / (d.length / 4) / 255 / .45);
      scene.style.setProperty("--lit", lit.toFixed(3));
    };
    const alphaAt = (L, x, y) => L.m.getImageData(Math.min(MR - 1, Math.max(0, x * K | 0)), Math.min(MR - 1, Math.max(0, y * K | 0)), 1, 1).data[3] / 255;

    const render = () => {
      for (const L of layers) {
        L.g.clearRect(0, 0, L.cv.width, L.cv.height);
        if (!L.img.complete || !L.img.naturalWidth) continue;
        L.g.globalCompositeOperation = "source-over"; L.g.drawImage(L.img, 0, 0, L.cv.width, L.cv.height);
        L.g.globalCompositeOperation = "destination-in"; L.g.drawImage(L.mask, 0, 0, L.cv.width, L.cv.height);
      }
    };
    // after a long rest the paint dries away gently: colour first, then the white
    const dry = (now) => {
      if (!painted || now - lastPaint < 9000) return;
      LIFE.m.globalCompositeOperation = SHAPE.m.globalCompositeOperation = "destination-out";
      LIFE.m.fillStyle = SHAPE.m.fillStyle = "#000";
      LIFE.m.globalAlpha = .012; LIFE.m.fillRect(0, 0, MR, MR);
      if (lit < .15) { SHAPE.m.globalAlpha = .012; SHAPE.m.fillRect(0, 0, MR, MR); }
      LIFE.m.globalCompositeOperation = SHAPE.m.globalCompositeOperation = "source-over"; LIFE.m.globalAlpha = SHAPE.m.globalAlpha = 1;
      dirty = true;
      if (now - lastPaint > 22000) { painted = false; passes.fill(0); }
    };

    /* particles: drifting dust, and pollen thrown off the brush (white while sculpting, colour once alive) */
    const pc = $("#motes"), px = pc.getContext("2d");
    const FLOWERS = ["#F7B6CF", "#FFD45E", "#9BE15D", "#B48CFF", "#FF8A5B", "#FFFFFF", "#C9F27B"];
    let W = 0, H = 0, motes = [], sparks = [];
    const pSize = () => {
      W = pc.clientWidth; H = pc.clientHeight; pc.width = W * dpr; pc.height = H * dpr; px.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = Array.from({ length: Math.round(Math.min(60, W * H / 22000)) }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.4, 1.5), vx: rnd(-.05, .08), vy: -rnd(.04, .16), a: rnd(.15, .5), t: rnd(0, 6.28) }));
    };
    const pollen = (cx, cy, colour, n = 3) => {
      if (sparks.length > 220) return;
      const r = pc.getBoundingClientRect();
      for (let i = 0; i < n; i++) sparks.push({ x: cx - r.left + rnd(-16, 16), y: cy - r.top + rnd(-16, 16), vx: rnd(-.8, .8), vy: -rnd(.3, 1.6), r: rnd(.8, 2.4), life: 1, d: rnd(.008, .02),
        c: colour ? FLOWERS[(Math.random() * FLOWERS.length) | 0] : "#FFFFFF" });
    };
    const particles = () => {
      px.clearRect(0, 0, W, H);
      for (const m of motes) {
        m.t += .01; m.x += m.vx + Math.sin(m.t) * .08; m.y += m.vy;
        if (m.y < -10) { m.y = H + 10; m.x = rnd(0, W); } if (m.x > W + 10) m.x = -10;
        px.globalAlpha = m.a * (.55 + .45 * Math.sin(m.t * 2)) * (.6 + lit * .6); px.fillStyle = "#FFF6E0";
        px.beginPath(); px.arc(m.x, m.y, m.r, 0, 6.283); px.fill();
      }
      px.shadowBlur = 8;
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i]; p.life -= p.d; p.x += p.vx; p.y += p.vy; p.vx *= .98; p.vy = p.vy * .985 - .004;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        px.globalAlpha = p.life; px.fillStyle = px.shadowColor = p.c;
        px.beginPath(); px.arc(p.x, p.y, p.r * (.6 + p.life * .4), 0, 6.283); px.fill();
      }
      px.shadowBlur = 0; px.globalAlpha = 1;
    };

    const toFrame = (e) => { const r = isle.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * N, (e.clientY - r.top) / r.height * N]; };
    const brush = (e, s) => {
      const [x, y] = toFrame(e);
      if (x < -200 || y < -200 || x > N + 200 || y > N + 200) { last = null; return; }
      if (stroke(x, y, s)) pollen(e.clientX, e.clientY, alphaAt(SHAPE, x, y) > .7, 2);
      if (!hint.classList.contains("gone")) hint.classList.add("gone");
    };
    hero.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" || e.pressure > 0) brush(e, 1);
      const r = hero.getBoundingClientRect();
      scene.style.setProperty("--px", `${(((e.clientX - r.left) / r.width) - .5) * -16}px`);
      scene.style.setProperty("--py", `${(((e.clientY - r.top) / r.height) - .5) * -10}px`);
    });
    hero.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") { last = null; brush(e, 1.3); } });
    hero.addEventListener("pointerleave", () => { last = null; scene.style.setProperty("--px", "0px"); scene.style.setProperty("--py", "0px"); });

    /* on arrival the brush paints one sweep through the canopy, and a second pass that starts to bring colour */
    const intro = () => {
      const path = (t, lift) => [380 + 1240 * t, 560 - lift - 300 * Math.sin(Math.PI * t) + 70 * Math.sin(3 * Math.PI * t)];
      const passes = [[0, 1, 0, 1.15], [1, 0, -40, 1.05], [.25, .8, 60, .95]];
      let pi = 0, t0 = 0;
      const step = (now) => {
        if (pi >= passes.length) { last = null; return; }
        const [a, b, lift, s] = passes[pi];
        if (!t0) { t0 = now; last = null; }
        const k = Math.min(1, (now - t0) / 1100), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
        const [x, y] = path(a + (b - a) * e, lift);
        if (stroke(x, y, s)) { const r = isle.getBoundingClientRect(); pollen(r.left + x / N * r.width, r.top + y / N * r.height, pi > 0, 2); }
        if (k >= 1) { pi++; t0 = 0; }
        requestAnimationFrame(step);
      };
      setTimeout(() => requestAnimationFrame(step), 1200);
    };

    let on = true, frame = 0;
    new IntersectionObserver(([en]) => { on = en.isIntersecting; }).observe(hero);
    const tick = (now) => {
      if (on) {
        dry(now);
        if (dirty) { dirty = false; render(); }
        if (++frame % 20 === 0) measure();
        particles();
      }
      requestAnimationFrame(tick);
    };
    const start = () => { layout(); pSize(); requestAnimationFrame(tick); intro(); };
    window.addEventListener("resize", () => { layout(); pSize(); });
    for (const L of layers) L.img.addEventListener("load", () => { dirty = true; });
    if (base.complete && base.naturalWidth) start(); else base.addEventListener("load", start, { once: true });
  })();
})();
