"use client";
/* Act 0: dark cinematic. The headline is real HTML and the LCP element.
   WebGL fades in behind it once loaded (static poster until then, and on low-memory phones).
   Scroll: line 2 rises in, the camera pushes into the field, the light gathers into the thread,
   then bone wipes out from the centre and Act 1 is underneath. */
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { heroState } from "@/lib/heroState";
import { hero } from "@/content/copy";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const canRunWebGL = () => {
  try {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (mem !== undefined && mem < 4) return false;
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
};

export const introReady = () => new Promise<void>((resolve) => {
  const w = window as Window & { __jaspaIntro?: boolean };
  if (w.__jaspaIntro || !document.documentElement.classList.contains("preload")) return resolve();
  window.addEventListener("jaspa:intro", () => resolve(), { once: true });
});

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState(false);
  const [sceneOn, setSceneOn] = useState(false);

  useEffect(() => { setWebgl(!reduced && canRunWebGL()); }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => heroState.mouse.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced]);

  useGSAP(() => {
    if (reduced) { heroState.progress = 0; return; }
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
      introReady().then(() => {
        gsap.to(s1.lines, { yPercent: 0, duration: duration + 0.2, ease, stagger: 0.12 });
        gsap.to(el.querySelectorAll(".hero-reveal"), { autoAlpha: 1, y: 0, duration, ease, stagger: 0.12, delay: 0.5 });
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: desktop ? "+=170%" : "+=90%", pin: true, scrub: 1,
          onUpdate: (self) => { heroState.progress = Math.min(1, self.progress / 0.78); },
          onLeave: () => { heroState.progress = 1; },
          onLeaveBack: () => { heroState.progress = 0; },
        },
      });
      tl.to(s2.lines, { yPercent: 0, duration: 0.16, ease: "power3.out" }, 0)
        .to(el.querySelector(".hero-intro"), { autoAlpha: 0, y: -20, duration: 0.12 }, 0.12)
        .to(el.querySelector(".scroll-cue"), { autoAlpha: 0, duration: 0.06 }, 0.02)
        .to(el.querySelector(".hero-title"), { yPercent: -30, autoAlpha: 0, filter: "blur(12px)", duration: 0.2 }, 0.34)
        .to(el.querySelector(".hero-grid"), { scale: 1.6, autoAlpha: 0, duration: 0.5 }, 0.1)
        .to(el.querySelector(".hero-kicker"), { autoAlpha: 0, duration: 0.1 }, 0.4)
        .fromTo(el.querySelector(".hero-wipe"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.2, ease: "expo.in" }, 0.8);

      return () => { s1.revert(); s2.revert(); heroState.progress = 0; };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} className="act act-hero hero" aria-labelledby="hero-title" data-act="00" data-act-name="From dark" data-theme="dark">
      <div className="hero-poster" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      {webgl ? (
        <div className={`hero-scene${sceneOn ? " on" : ""}`} aria-hidden="true">
          <HeroScene onReady={() => setSceneOn(true)} />
        </div>
      ) : null}
      <div className="wrap hero-inner">
        <p className="hero-kicker label hero-reveal">JASPA Creative / UK digital marketing</p>
        <h1 id="hero-title" className="hero-title">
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
