"use client";
/* Act 1: bold brutalist. Desktop with full motion: one pinned stage (about 300 vh).
   1. The thread enters from the left, runs into the J's top bar and draws the mark.
   2. STRATEGY, NAMING, IDENTITY, SYSTEMS land one per scroll beat, each a hard colour cut,
      with outline echoes and a short motion smear.
   3. The mark is applied: business card, shop sign, social avatar and packaging label slam into the grid.
   Phones: no long pin, simple in-view slams. Reduced motion or no JS: the static layout, nothing hidden. */
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, Flip, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { brand } from "@/content/copy";
import { Mark } from "@/components/ui/Logo";

const PANELS = ["red", "cobalt", "ink", "bone"] as const;
const CELLS = [
  { id: "card", colour: "red" },
  { id: "sign", colour: "ink" },
  { id: "avatar", colour: "cobalt" },
  { id: "label", colour: "bone" },
];
// lead-in from far left into the J's top bar (bar starts at x 113.5); 86.8 % of the path is lead-in
const THREAD = "M-1900 59.5H181.5V159.5A44 44 0 0 1 93.5 159.5";
const LEAD = 0.868;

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
      const stage = el.querySelector(".brand-stage")!;
      const thread = el.querySelector(".thread-path")!;
      const panels = gsap.utils.toArray<HTMLElement>(".word-panel", el);
      const applied = el.querySelector(".applied-panel")!;
      const cells = gsap.utils.toArray<HTMLElement>(".applied-cell", el);

      gsap.set(panels, { autoAlpha: 0 });
      gsap.set(applied, { autoAlpha: 0 });
      gsap.set(thread, { drawSVG: "0% 0%", attr: { "stroke-width": 3 } });
      gsap.set(el.querySelector(".mark-dot-big"), { scale: 0, rotation: -90, transformOrigin: "50% 50%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: "+=320%", pin: true, scrub: 0.6, anticipatePin: 1 },
      });

      // 1. the thread draws the mark
      tl.to(thread, { drawSVG: `0% ${LEAD * 100}%`, duration: 0.6, ease: "power2.inOut" })
        .to(thread, { drawSVG: "0% 100%", attr: { "stroke-width": 18 }, duration: 0.7, ease: "power3.inOut" })
        .to(thread, { drawSVG: `${LEAD * 100}% 100%`, duration: 0.4, ease: "power4.inOut" }, "-=0.25")
        .to(el.querySelector(".mark-dot-big"), { scale: 1, rotation: 0, duration: 0.25, ease }, "-=0.2")
        .to({}, { duration: 0.3 });

      // 2. one word per beat, each a hard cut to a new colour
      panels.forEach((p, i) => {
        const main = p.querySelector(".w-main")!;
        const echoes = p.querySelectorAll(".w-echo");
        const at = tl.duration();
        tl.set(p, { autoAlpha: 1 }, at);
        if (i > 0) tl.set(panels[i - 1], { autoAlpha: 0 }, at);
        else tl.set(el.querySelector(".mark-panel"), { autoAlpha: 0 }, at);
        tl.fromTo(main, { yPercent: 105, skewY: 7, filter: "blur(14px)" }, { yPercent: 0, skewY: 0, filter: "blur(0px)", duration: duration, ease }, at)
          .fromTo(echoes, { yPercent: 0, autoAlpha: 0 }, { yPercent: (k) => (k ? 112 : -112), autoAlpha: 1, duration: duration * 1.4, ease: "power3.out" }, at + 0.08)
          .fromTo(p.querySelector(".brackets"), { scale: 1.25, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease }, at + 0.05)
          .to(echoes, { yPercent: (k) => (k ? 150 : -150), autoAlpha: 0.35, duration: 0.55 }, at + 0.5)
          .to({}, { duration: 0.15 });
      });

      // 3. the mark, applied
      const at = tl.duration();
      tl.set(applied, { autoAlpha: 1 }, at).set(panels[panels.length - 1], { autoAlpha: 0 }, at)
        .fromTo(el.querySelector(".brand-line"), { yPercent: 100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration, ease }, at);
      const from = [{ yPercent: -140 }, { xPercent: 140 }, { yPercent: 140 }, { xPercent: -140 }];
      cells.forEach((c, i) => tl.fromTo(c, from[i], { xPercent: 0, yPercent: 0, duration, ease }, at + 0.25 + i * 0.3));
      tl.fromTo(el.querySelector(".shuffle"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, ">").to({}, { duration: 0.4 });

      return () => el.classList.remove("is-staged");
    });

    mm.add("(max-width: 767px)", () => {
      gsap.utils.toArray<HTMLElement>(".word-panel .w-main", el).forEach((w) =>
        gsap.from(w, { yPercent: 100, skewY: 6, duration, ease, scrollTrigger: { trigger: w, start: "top 85%", toggleActions: "play none none reverse" } }));
      gsap.utils.toArray<HTMLElement>(".applied-cell", el).forEach((c, i) =>
        gsap.from(c, { xPercent: i % 2 ? 110 : -110, duration, ease, scrollTrigger: { trigger: c, start: "top 90%", toggleActions: "play none none reverse" } }));
    });

    // exit: the grid lines turn neon and flicker before the hard cut into Act 2
    const exit = gsap.timeline({ scrollTrigger: { trigger: el, start: "bottom 70%", toggleActions: "play none none reverse" } });
    exit.set(el, { "--line": "rgba(0,240,255,.55)" })
      .to(el.querySelector(".brand-grid-lines"), { opacity: 0.2, duration: 0.18, ease: "steps(1)", repeat: 3, yoyo: true });

    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} id="brand" className="act act-brand brand" aria-labelledby="brand-title" data-act="01" data-act-name="Brand and identity" data-theme="light">
      <div className="brand-grid-lines" aria-hidden="true"><div>{Array.from({ length: 12 }, (_, i) => <span key={i} />)}</div></div>
      <div className="brand-stage">
        <div className="wrap stage-head">
          <h2 id="brand-title" className="brand-service">01 / {brand.service}</h2>
        </div>

        <div className="mark-panel" aria-hidden="true">
          <svg className="big-mark" viewBox="27 23 200 200">
            <path className="thread-path" d={THREAD} fill="none" stroke="currentColor" strokeWidth="18" strokeLinejoin="miter" />
            <path className="mark-dot-big" fill="var(--brand-accent)" d="M81.5 43.5L97.5 59.5L81.5 75.5L65.5 59.5Z" />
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
