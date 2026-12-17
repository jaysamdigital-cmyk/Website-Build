"use client";
/* Act 0: dark cinematic. The JASPA Creative wordmark is the centrepiece; the headline under it is
   real HTML and names the studio for screen readers. WebGL fades in behind once loaded.
   Scroll: line 2 rises in, the wordmark melts and drips (HeroMelt), the melted
   wordmark dissolves, the light gathers into the thread, then Act 1 is underneath. */
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { signal } from "@/lib/signal";
import { hero } from "@/content/copy";
import { Wordmark } from "@/components/ui/Logo";
import { HeroMelt } from "@/components/three/HeroMelt";

export const introReady = () => new Promise<void>((resolve) => {
  const w = window as Window & { __jaspaIntro?: boolean };
  if (w.__jaspaIntro || !document.documentElement.classList.contains("preload")) return resolve();
  window.addEventListener("jaspa:intro", () => resolve(), { once: true });
});

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const mark = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGSAP(() => {
    if (reduced) { signal.hero = 0; signal.drip = 0; return; }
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
      gsap.set(el.querySelector(".hero-stage-in"), { autoAlpha: 0, y: 40, filter: "blur(14px)" });
      introReady().then(() => {
        gsap.to(el.querySelector(".hero-stage-in"), { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: duration + 0.4, ease });
        gsap.to(s1.lines, { yPercent: 0, duration: duration + 0.2, ease, stagger: 0.12 });
        gsap.to(el.querySelectorAll(".hero-reveal"), { autoAlpha: 1, y: 0, duration, ease, stagger: 0.12, delay: 0.5 });
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: desktop ? "+=170%" : "+=90%", pin: true, scrub: 1,
          onUpdate: (self) => { signal.hero = Math.min(1, self.progress / 0.8); signal.drip = Math.min(1, self.progress / 0.65); },
          onLeave: () => { signal.hero = 1; signal.drip = 1; },
          onLeaveBack: () => { signal.hero = 0; signal.drip = 0; },
        },
      });
      tl.to(s2.lines, { yPercent: 0, duration: 0.16, ease: "power3.out" }, 0)
        .to(el.querySelector(".hero-intro"), { autoAlpha: 0, y: -20, duration: 0.12 }, 0.12)
        .to(el.querySelector(".scroll-cue"), { autoAlpha: 0, duration: 0.06 }, 0.02)
        .to([...s1.lines, ...s2.lines], { yPercent: -60, autoAlpha: 0, filter: "blur(16px)", scaleY: 1.3, duration: 0.22, stagger: 0.04, ease: "power2.in" }, 0.3)
        .to(el.querySelector(".hero-grid"), { scale: 1.6, autoAlpha: 0, duration: 0.5 }, 0.1)
        .to(el.querySelector(".hero-kicker"), { autoAlpha: 0, duration: 0.1 }, 0.4)
        .to(el.querySelector(".hero-stage"), { autoAlpha: 0, scale: 1.08, filter: "blur(12px)", duration: 0.14, ease: "power2.in" }, 0.66)
        .to({}, { duration: 0.2 }, 0.8);
      // phones have no Act 1 stage, so the thread opens straight into the bone page
      if (!desktop) tl.fromTo(el.querySelector(".hero-wipe"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.2, ease: "expo.in" }, 0.8);

      return () => { s1.revert(); s2.revert(); signal.hero = 0; signal.drip = 0; };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} className="act act-hero hero" aria-labelledby="hero-title" data-act="00" data-act-name="From dark" data-theme="dark" data-field="">
      <div className="hero-poster" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-stage" aria-hidden="true">
        <div className="hero-stage-in">
          <div className="hero-mark" ref={mark}><Wordmark stacked /></div>
          <HeroMelt markRef={mark} />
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
