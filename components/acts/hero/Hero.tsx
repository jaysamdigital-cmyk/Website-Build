"use client";
/* Act 0: one continuous shot, from the big bang to the J. A pre-rendered film (real Hubble photographs
   and particle simulation, see ASSETS.md) is drawn frame by frame on a canvas: the opening plays by itself,
   then scroll drives the camera inward, both ways. When the J forms, the headline rises in under it.
   The headline is real HTML from the start, so it names the studio for screen readers and search. */
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { motionTokens } from "@/lib/motion";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { signal } from "@/lib/signal";
import { FILM, loadFilm, drawCover, frameUrl } from "@/lib/filmFrames";
import { hero } from "@/content/copy";

export const introReady = () => new Promise<void>((resolve) => {
  const w = window as Window & { __jaspaIntro?: boolean };
  if (w.__jaspaIntro || !document.documentElement.classList.contains("preload")) return resolve();
  window.addEventListener("jaspa:intro", () => resolve(), { once: true });
});

// the opening plays once per page load, not again when the layout changes
let opened = false;

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useGSAP(() => {
    signal.bangAt = -1; // the film has its own bang; the signal field starts as stars
    const el = root.current!, cv = canvas.current!, ctx = cv.getContext("2d")!;
    const { ease, duration } = motionTokens.cinematic;
    const mm = gsap.matchMedia();

    mm.add({ wide: "(min-aspect-ratio: 1/1)", tall: "(max-aspect-ratio: 1/1)", desktop: "(min-width: 768px)" }, (mctx) => {
      const { wide, desktop } = mctx.conditions as { wide: boolean; desktop: boolean };
      const set = wide ? FILM.wide : FILM.tall;
      const film = { f: reduced ? FILM.jFrame : 0 };
      let drawn = -1;
      const size = () => {
        const dpr = Math.min(devicePixelRatio || 1, 1.5);
        cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr); drawn = -1; draw();
      };
      const draw = () => {
        const im = loader.nearest(film.f);
        if (!im) return;
        const key = loader.imgs.indexOf(im);
        if (key === drawn) return;
        drawn = key; drawCover(ctx, im, cv.width, cv.height);
      };
      const loader = loadFilm(set, (i) => { if (Math.abs(i - film.f) < Math.abs(drawn - film.f) || drawn < 0) { drawn = -1; draw(); } });
      size();
      addEventListener("resize", size);

      const line1 = el.querySelector(".line1")!, line2 = el.querySelector(".line2")!;
      const s1 = SplitText.create(line1, { type: "lines", mask: "lines", linesClass: "split-line" });
      const s2 = SplitText.create(line2, { type: "lines", mask: "lines", linesClass: "split-line" });
      const copy = el.querySelectorAll(".hero-copy");
      const cleanup = () => { removeEventListener("resize", size); loader.cancel(); s1.revert(); s2.revert(); signal.hero = 0; };

      if (reduced) { draw(); return cleanup; } // a still of the J, with the headline in place

      gsap.set([...s1.lines, ...s2.lines], { yPercent: 115 });
      gsap.set(copy, { autoAlpha: 0, y: 24 });
      gsap.set(el.querySelectorAll(".hero-start"), { autoAlpha: 0 });

      // the opening: ember, bang, and the push into the plasma
      const skip = opened || scrollY > innerHeight * 0.5;
      let intro: gsap.core.Tween | null = null;
      if (skip) film.f = Math.max(film.f, FILM.introEnd);
      introReady().then(() => {
        gsap.to(el.querySelectorAll(".hero-start"), { autoAlpha: 1, duration: 1.2, ease, delay: skip ? 0 : 1.6 });
        if (skip) return;
        opened = true;
        intro = gsap.to(film, { f: FILM.introEnd, duration: FILM.introEnd / FILM.fps, ease: "none", onUpdate: draw });
      });

      // scroll is the camera: inward through debris, the Crab Nebula, the Whirlpool, the stars, the atom, the J
      const fromF = FILM.introEnd, toF = set.count - 1;
      const cam = { p: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: desktop ? "+=520%" : "+=420%", pin: true, scrub: 0.8,
          onUpdate: (self) => { signal.hero = gsap.utils.clamp(0, 1, (self.progress - 0.9) / 0.1); },
          onLeave: () => { signal.hero = 1; },
          onLeaveBack: () => { signal.hero = 0; },
        },
      });
      tl.to(cam, {
        p: 1, duration: 0.8,
        onUpdate: () => {
          if (cam.p > 0 && intro) { intro.kill(); intro = null; }
          if (!intro) { film.f = Math.max(fromF, fromF + (toF - fromF) * cam.p); draw(); }
        },
      }, 0)
        .to(el.querySelectorAll(".hero-start"), { autoAlpha: 0, duration: 0.04 }, 0.01)
        // the J has formed: lift the film a little and bring the words in under it
        .to(cv, { yPercent: desktop ? -11 : -9, scale: 0.9, duration: 0.08, ease: "power2.inOut" }, 0.745)
        .to([...s1.lines, ...s2.lines], { yPercent: 0, duration: 0.06, stagger: 0.012, ease: "power3.out" }, 0.765)
        .to(copy, { autoAlpha: 1, y: 0, duration: 0.05, stagger: 0.012, ease: "power3.out" }, 0.79)
        .to({}, { duration: 0.08 }, 0.82)
        // then into the next act
        .to([el.querySelector(".hero-inner"), el.querySelector(".hero-credit")], { autoAlpha: 0, y: -24, duration: 0.06, ease: "power2.in" }, 0.9)
        .to(cv, { autoAlpha: 0, duration: 0.08 }, 0.92);
      if (!desktop) tl.fromTo(el.querySelector(".hero-wipe"), { clipPath: "inset(50% 0% 50% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.08, ease: "expo.in" }, 0.92);

      return () => { intro?.kill(); cleanup(); };
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [reduced], revertOnUpdate: true });

  return (
    <section ref={root} className="act act-hero hero hero-film" aria-labelledby="hero-title" data-act="00" data-act-name="From dark" data-theme="dark" data-field="">
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      <noscript><img className="hero-canvas" src={frameUrl(FILM.wide, FILM.jFrame)} alt="" /></noscript>
      <p className="hero-kicker label hero-start">JASPA Creative / UK digital marketing</p>
      <a className="scroll-cue hero-start" href="#brand">{hero.scrollCue}</a>
      <div className="wrap hero-inner">
        <h1 id="hero-title" className="hero-title">
          <span className="sr-only">JASPA Creative. </span>
          <span className="line line1">{hero.line1}</span>{" "}
          <span className="line line2">{hero.line2}</span>
        </h1>
        <p className="hero-intro hero-copy">{hero.intro}</p>
      </div>
      <p className="hero-credit">Hubble imagery: NASA, ESA, J. Hester, A. Loll, S. Beckwith and the Hubble Heritage Team (STScI/AURA)</p>
      <div className="hero-wipe" aria-hidden="true" />
    </section>
  );
}
