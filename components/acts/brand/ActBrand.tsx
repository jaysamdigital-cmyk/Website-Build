"use client";
/* Act 1: bold brutalist. Desktop with full motion: one pinned stage (about 300 vh).
   1. The thread enters from the left, runs into the J's top bar and draws the mark.
   2. STRATEGY, NAMING, IDENTITY, SYSTEMS: the particle field flows from shape to shape and forms each word,
      with outline echoes, a viewfinder frame and a colour wash that glides between beats.
   3. The letters fall onto a horizon grid and the mark is applied: card, sign, avatar and label swing in.
   Phones: no long pin, simple in-view slams. Reduced motion or no JS: the static layout, nothing hidden. */
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, Flip, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { brand } from "@/content/copy";
import { Mark } from "@/components/ui/Logo";
import { signal } from "@/lib/signal";

const PANELS = ["red", "cobalt", "ink", "bone"] as const;
const CELLS = [
  { id: "card", colour: "volt" },
  { id: "sign", colour: "ink" },
  { id: "avatar", colour: "graphite" },
  { id: "label", colour: "bone" },
];
// lead-in from far left into the J's top bar (bar starts at x 90); the rest is bar, stem and bowl at stroke 34
const THREAD = "M-1900 53H123V124A26 26 0 0 1 71 124";
const LEAD = 1990 / (2023 + 71 + Math.PI * 26);

function Mock({ id }: { id: string }) {
  if (id === "card") return (
    <div className="mock mock-card"><Mark /><span className="mock-lines"><i /><i /></span></div>
  );
  if (id === "sign") return (
    <div className="mock mock-sign"><span className="sign-rope" /><span className="sign-board"><Mark /><b>YOUR BRAND</b></span></div>
  );
  if (id === "avatar") return (
    <div className="mock mock-avatar"><span className="avatar-ring"><Mark /></span><span className="mock-lines"><i /><i /></span><span className="avatar-btn">Follow</span></div>
  );
  return (
    <div className="mock mock-jar"><span className="jar-lid" /><span className="jar-body"><span className="jar-label"><Mark /><b>NO. 01</b></span></span></div>
  );
}

export function ActBrand() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [order, setOrder] = useState(CELLS);
  const flipState = useRef<Flip.FlipState | null>(null);

  const shuffle = () => {
    flipState.current = Flip.getState(root.current!.querySelectorAll(".applied-cell"));
    setOrder((o) => {
      const n = [...o];
      for (let i = n.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [n[i], n[j]] = [n[j], n[i]]; }
      return n.every((c, i) => c.id === o[i].id) ? [...n.slice(1), n[0]] : n;
    });
  };
  useLayoutEffect(() => {
    if (!flipState.current) return;
    const { ease, duration } = motionTokens.brutalist;
    Flip.from(flipState.current, { duration: reduced ? 0 : duration, ease, absolute: true });
    flipState.current = null;
  }, [order, reduced]);

  useGSAP(() => {
    const el = root.current!;
    if (reduced) return;
    const { ease, duration } = motionTokens.brutalist;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      el.classList.add("is-staged");
      el.dataset.theme = "dark";
      el.setAttribute("data-field", "");
      window.dispatchEvent(new Event("jaspa:staged"));
      const stage = el.querySelector(".brand-stage")!;
      const thread = el.querySelector(".thread-path")!;
      const panels = gsap.utils.toArray<HTMLElement>(".word-panel", el);
      const applied = el.querySelector(".applied-panel")!;
      const cells = gsap.utils.toArray<HTMLElement>(".applied-cell", el);
      const glow = el.querySelector<HTMLElement>(".brand-glow")!;
      const glows = ["rgba(212,255,58,.12)", "rgba(242,239,233,.08)", "rgba(212,255,58,.14)", "rgba(242,239,233,.1)"];
      const fluid = "expo.out";

      gsap.set(panels, { autoAlpha: 0 });
      gsap.set(applied, { autoAlpha: 0 });
      gsap.set(thread, { drawSVG: "0% 0%", attr: { "stroke-width": 3 } });
      gsap.set(el.querySelector(".mark-dot-big"), { scale: 0, rotation: -90, transformOrigin: "50% 50%" });
      gsap.set(glow, { autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: "+=420%", pin: true, scrub: 1.2, anticipatePin: 1 },
      });

      // 1. the thread bends into the J (particles; the SVG draw is the fallback without WebGL)
      tl.fromTo(signal, { brand: 0 }, { brand: 1, duration: 1.2, ease: "sine.inOut" }, 0)
        .fromTo(el.querySelector(".stage-head"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: fluid }, 0.2)
        .to(thread, { drawSVG: `0% ${LEAD * 100}%`, duration: 0.5, ease: "power2.inOut" }, 0)
        .to(thread, { drawSVG: "0% 100%", attr: { "stroke-width": 34 }, duration: 0.5, ease: "power3.inOut" }, 0.4)
        .to(thread, { drawSVG: `${LEAD * 100}% 100%`, duration: 0.4, ease: "power3.inOut" }, 0.75)
        .to(el.querySelector(".mark-dot-big"), { scale: 1, rotation: 0, duration: 0.3, ease: fluid }, 0.95)
        .to({}, { duration: 0.4 });

      // 2. each word: the field flows into its letters, the outline echoes and the frame glide in
      panels.forEach((p, i) => {
        const main = p.querySelector(".w-main")!;
        const echoes = p.querySelectorAll(".w-echo");
        const brackets = p.querySelector(".brackets")!;
        const count = p.querySelector(".w-count")!;
        const at = tl.duration();
        const prev = i ? panels[i - 1] : el.querySelector(".mark-panel")!;
        tl.to(signal, { brand: i + 2, duration: 1.1, ease: "sine.inOut" }, at)
          .to(prev, { autoAlpha: 0, filter: "blur(10px)", scale: 0.96, duration: 0.4, ease: "power2.in" }, at)
          .to(glow, { autoAlpha: 1, backgroundColor: glows[i], duration: 0.9, ease: "sine.inOut" }, at)
          .set(p, { autoAlpha: 1, filter: "blur(0px)", scale: 1 }, at + 0.35)
          .fromTo(main, { yPercent: 105, filter: "blur(14px)" }, { yPercent: 0, filter: "blur(0px)", duration: 0.7, ease: fluid }, at + 0.35)
          .fromTo(echoes, { yPercent: 0, autoAlpha: 0, filter: "blur(8px)" }, { yPercent: (k) => (k ? 108 : -108), autoAlpha: 0.55, filter: "blur(0px)", duration: 0.8, ease: fluid }, at + 0.6)
          .fromTo(brackets, { scale: 1.12, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.6, ease: fluid }, at + 0.55)
          .fromTo(count, { autoAlpha: 0, x: -20 }, { autoAlpha: 1, x: 0, duration: 0.5, ease: fluid }, at + 0.7)
          .to(echoes, { yPercent: (k) => (k ? 150 : -150), autoAlpha: 0.2, duration: 0.6 }, at + 1.2)
          .to({}, { duration: 0.2 });
      });

      // 3. the letters fall away onto a horizon grid and the mark rises as real objects
      const at = tl.duration();
      tl.to(signal, { brand: 6, duration: 1.3, ease: "sine.inOut" }, at)
        .to(panels[panels.length - 1], { autoAlpha: 0, filter: "blur(12px)", scale: 1.04, duration: 0.5, ease: "power2.in" }, at)
        .to(glow, { autoAlpha: 0.6, backgroundColor: "rgba(212,255,58,.12)", duration: 1 }, at)
        .set(applied, { autoAlpha: 1 }, at + 0.6)
        .fromTo(el.querySelector(".brand-line"), { yPercent: 60, autoAlpha: 0, filter: "blur(12px)" }, { yPercent: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.8, ease: fluid }, at + 0.6);
      cells.forEach((c, i) => tl.fromTo(c,
        { rotateY: -75, rotateX: 18, z: -400, xPercent: 30, autoAlpha: 0, filter: "blur(10px)", transformPerspective: 1400, transformOrigin: "0% 50%" },
        { rotateY: 0, rotateX: 0, z: 0, xPercent: 0, autoAlpha: 1, filter: "blur(0px)", duration: 0.9, ease: fluid }, at + 0.85 + i * 0.18));
      tl.fromTo(el.querySelector(".shuffle"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: fluid }, ">-0.3").to({}, { duration: 0.6 });

      return () => {
        el.classList.remove("is-staged");
        el.dataset.theme = "light";
        el.removeAttribute("data-field");
        signal.brand = 0;
      };
    });

    mm.add("(max-width: 767px)", () => {
      gsap.utils.toArray<HTMLElement>(".word-panel .w-main", el).forEach((w) =>
        gsap.from(w, { yPercent: 100, skewY: 6, duration, ease, scrollTrigger: { trigger: w, start: "top 85%", toggleActions: "play none none reverse" } }));
      gsap.utils.toArray<HTMLElement>(".applied-cell", el).forEach((c, i) =>
        gsap.from(c, { xPercent: i % 2 ? 110 : -110, duration, ease, scrollTrigger: { trigger: c, start: "top 90%", toggleActions: "play none none reverse" } }));
    });

    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} id="brand" className="act act-brand brand" aria-labelledby="brand-title" data-act="01" data-act-name="Brand and identity" data-theme="light">
      <div className="brand-grid-lines" aria-hidden="true"><div>{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div></div>
      <div className="brand-stage">
        <div className="brand-glow" aria-hidden="true" />
        <div className="wrap stage-head">
          <h2 id="brand-title" className="brand-service">01 / {brand.service}</h2>
        </div>

        <div className="mark-panel" aria-hidden="true">
          <svg className="big-mark" viewBox="-9 0 200 200">
            <path className="thread-path" d={THREAD} fill="none" stroke="currentColor" strokeWidth="34" strokeLinejoin="miter" />
            <path className="mark-dot-big" fill="var(--brand-accent)" d="M62.5 32.6L82.9 53L62.5 73.4L42.1 53Z" />
          </svg>
        </div>

        <ul className="brand-words" aria-label={brand.words.join(" ")}>
          {brand.words.map((w, i) => (
            <li key={w} className={`word-panel wp-${PANELS[i]}`}>
              <span className="w-echo" aria-hidden="true">{w}</span>
              <span className="w-mask"><span className="w-main">{w}</span></span>
              <span className="w-echo" aria-hidden="true">{w}</span>
              <span className="brackets" aria-hidden="true"><i /><i /><i /><i /></span>
              <span className="w-count label" aria-hidden="true">{String(i + 1).padStart(2, "0")} / 04</span>
            </li>
          ))}
        </ul>

        <div className="applied-panel">
          <div className="wrap">
            <p className="brand-line">{brand.line}</p>
            <ul className="applied" aria-label="The mark applied">
              {order.map((c) => (
                <li key={c.id} className={`applied-cell cell-${c.colour}`} data-flip-id={c.id}>
                  <Mock id={c.id} />
                  <span className="label">{brand.applied[CELLS.findIndex((x) => x.id === c.id)]}</span>
                </li>
              ))}
            </ul>
            <button type="button" className="shuffle btn btn-line" onClick={shuffle}>{brand.shuffle}</button>
          </div>
        </div>
      </div>

      <div className="wrap brand-cols">
        <p className="brand-body">{brand.body}</p>
        <div>
          <h3 className="get-title">{brand.getTitle}</h3>
          <ul className="get-list">{brand.get.map((g) => <li key={g}>{g}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
