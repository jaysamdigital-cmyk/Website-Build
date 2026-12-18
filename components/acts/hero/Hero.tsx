"use client";
/* Act 0: dark cinematic, deep space. It opens with a big bang: one point of light, a flash and a shockwave,
   and the particle field bursts out white-hot into a galaxy (see SignalField). The JASPA Creative wordmark
   rises out of the blast; the headline under it is real HTML and names the studio for screen readers.
   Scroll: line 2 rises in, the wordmark dissolves, the light gathers into the thread, then Act 1 is underneath. */
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { signal } from "@/lib/signal";
import { hero } from "@/content/copy";
import { Wordmark } from "@/components/ui/Logo";

export const introReady = () => new Promise<void>((resolve) => {
  const w = window as Window & { __jaspaIntro?: boolean };
  if (w.__jaspaIntro || !document.documentElement.classList.contains("preload")) return resolve();
  window.addEventListener("jaspa:intro", () => resolve(), { once: true });
});

// the bang plays once per page load, not again when the layout changes
let banged = false;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(() => {
    if (reduced) { signal.hero = 0; signal.bangAt = -1; return; }
    const el = root.current!;
    const { ease, duration } = motionTokens.cinematic;
    const mm = gsap.matchMedia();

    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      const line1 = el.querySelector(".line1")!;
      const line2 = el.querySelector(".line2")!;

      // masked line reveal, after the preloader opens
      const s1 = SplitText.create(line1, { type: "lines", mask: "lines", linesClass: "split-line" });
      const s2 = SplitText.create(line2, { type: "lines", mask: "lines", linesClass: "split-line" });
      gsap.set(s1.lines, { yPercent: 115 });
      gsap.set(s2.lines, { yPercent: 115 });
      gsap.set(el.querySelectorAll(".hero-reveal"), { autoAlpha: 0, y: 24 });
      gsap.set(el.querySelector(".hero-stage-in"), { autoAlpha: 0, scale: 0.86, filter: "blur(18px)" });
      const stars = el.querySelector(".hero-stars")!;
      const parts = el.querySelectorAll(".hero-bang span");
      gsap.set(parts, { xPercent: -50, yPercent: -50 });
      const skip = banged || window.scrollY > innerHeight * 0.5;
      if (!skip) { gsap.set(stars, { autoAlpha: 0, scale: 0.55 }); gsap.set(parts, { autoAlpha: 0 }); }
      introReady().then(() => {
        const intro = gsap.timeline();
        let at = 0;
        if (skip) signal.bangAt = signal.bangAt || -1;
        else {
          banged = true;
          // a point of light gathers, swells, collapses and trembles, then detonates:
          // a white-out, a shake, three shockwave rings, and the stars rush into place
          const shake = [el.querySelector(".hero-bang"), stars, document.querySelector(".signal-layer")].filter(Boolean);
          intro.fromTo(".bang-core", { scale: 0.1, autoAlpha: 0 }, { scale: 1.6, autoAlpha: 1, duration: 0.55, ease: "power2.in" }, 0.15)
            .to(".bang-core", { scale: 0.35, duration: 0.22, ease: "power4.in" }, ">")
            .to(".bang-core", { x: "random(-3, 3)", y: "random(-3, 3)", duration: 0.03, repeat: 5, yoyo: true, ease: "none" }, "<")
            .call(() => { signal.bangAt = performance.now(); }, [], ">")
            .fromTo(".bang-white", { autoAlpha: 0 }, { autoAlpha: 0.85, duration: 0.05, ease: "none" }, "<")
            .to(".bang-white", { autoAlpha: 0, duration: 0.9, ease: "power2.out" }, ">")
            .fromTo(".bang-flash", { scale: 0.04, autoAlpha: 1 }, { scale: 3.4, autoAlpha: 0, duration: 1.1, ease: "expo.out" }, "<-0.05")
            .to(".bang-core", { scale: 9, autoAlpha: 0, duration: 0.5, ease: "expo.out" }, "<")
            .fromTo(".bang-ring", { scale: 0.02, autoAlpha: 1 }, { scale: (i) => [4.2, 3, 2][i], autoAlpha: 0, duration: (i) => [1.1, 1.5, 1.9][i], ease: "expo.out", stagger: 0.09 }, "<")
            .fromTo(shake, { x: 0, y: 0 }, { x: "random(-16, 16)", y: "random(-11, 11)", duration: 0.045, repeat: 11, yoyo: true, ease: "none", repeatRefresh: true }, "<")
            .set(shake, { x: 0, y: 0 }, ">")
            .to(stars, { autoAlpha: 1, scale: 1, duration: 2.4, ease: "expo.out" }, "<-0.45");
          at = intro.duration() - 2.2;
        }
        intro.to(el.querySelector(".hero-stage-in"), { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: duration + 0.6, ease: "expo.out" }, at)
          .to(s1.lines, { yPercent: 0, duration: duration + 0.2, ease, stagger: 0.12 }, at + 0.35)
          .to(el.querySelectorAll(".hero-reveal"), { autoAlpha: 1, y: 0, duration, ease, stagger: 0.12 }, at + 0.7);
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: desktop ? "+=170%" : "+=90%", pin: true, scrub: 1,
          onUpdate: (self) => { signal.hero = Math.min(1, self.progress / 0.8); },
          onLeave: () => { signal.hero = 1; },
          onLeaveBack: () => { signal.hero = 0; },
        },
      });
      // scrolling flies you through the stars: they stretch past the edges and thin out
      tl.fromTo(el.querySelector(".hero-warp"), { scale: 1, opacity: 1 }, { scale: 2.6, opacity: 0, duration: 0.8, ease: "power1.in" }, 0)
        .to(s2.lines, { yPercent: 0, duration: 0.16, ease: "power3.out" }, 0)
        .to(el.querySelector(".hero-intro"), { autoAlpha: 0, y: -20, duration: 0.12 }, 0.12)
        .to(el.querySelector(".scroll-cue"), { autoAlpha: 0, duration: 0.06 }, 0.02)
        .to([...s1.lines, ...s2.lines], { yPercent: -60, autoAlpha: 0, filter: "blur(16px)", scaleY: 1.3, duration: 0.22, stagger: 0.04, ease: "power2.in" }, 0.3)
        .to(el.querySelector(".hero-grid"), { scale: 1.6, autoAlpha: 0, duration: 0.5 }, 0.1)
        .to(el.querySelector(".hero-kicker"), { autoAlpha: 0, duration: 0.1 }, 0.4)
        .to(el.querySelector(".hero-stage"), { autoAlpha: 0, scale: 1.08, filter: "blur(12px)", duration: 0.14, ease: "power2.in" }, 0.66)
        .to({}, { duration: 0.2 }, 0.8);
      // phones have no Act 1 stage, so the thread opens straight into the bone page
      if (!desktop) tl.fromTo(el.querySelector(".hero-wipe"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.2, ease: "expo.in" }, 0.8);

      return () => { s1.revert(); s2.revert(); signal.hero = 0; };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} className="act act-hero hero" aria-labelledby="hero-title" data-act="00" data-act-name="From dark" data-theme="dark" data-field="">
      <div className="hero-poster" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-stars" aria-hidden="true"><div className="hero-warp"><i /><i /><i /></div></div>
      <div className="hero-bang" aria-hidden="true"><span className="bang-flash" /><span className="bang-ring" /><span className="bang-ring" /><span className="bang-ring" /><span className="bang-core" /></div>
      <div className="bang-white" aria-hidden="true"></div>
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-stage-in">
          <div className="hero-mark" ref={mark}><Wordmark stacked /></div>
        </div>
      </div>
      <div className="wrap hero-inner">
        <p className="hero-kicker label hero-reveal">JASPA Creative / UK digital marketing</p>
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">JASPA Creative. </span>
          <span className="line line1">{hero.line1}</span>{" "}
          <span className="line line2">{hero.line2}</span>
        </h1>
        <p className="hero-intro hero-reveal">{hero.intro}</p>
        <a className="scroll-cue hero-reveal" href="#brand">{hero.scrollCue}</a>
      </div>
      <div className="hero-wipe" aria-hidden="true" />
    </section>
  );
}
