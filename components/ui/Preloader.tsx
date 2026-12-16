"use client";
/* First visit only (max 1.5 s): a mono counter 0 to 100, then the thread of light shoots across
   and splits the black open. Skipped on repeat visits and under reduced motion. The boot script
   in <head> decides, so it never flashes; a CSS failsafe hides it if JS never runs. */
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

export const SEEN_KEY = "jaspa-seen";

export function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const html = document.documentElement;
    const done = () => {
      html.classList.remove("preload");
      try { localStorage.setItem(SEEN_KEY, "1"); } catch {}
      (window as Window & { __jaspaIntro?: boolean }).__jaspaIntro = true;
      window.dispatchEvent(new Event("jaspa:intro"));
    };
    if (!html.classList.contains("preload")) { done(); return; }
    const el = root.current!;
    const num = el.querySelector(".pl-num")!;
    const count = { v: 0 };
    gsap.timeline({ onComplete: done })
      .to(count, { v: 100, duration: 0.85, ease: "power2.inOut", onUpdate: () => { num.textContent = String(Math.round(count.v)).padStart(3, "0"); } })
      .to(el.querySelector(".pl-bar"), { scaleX: 1, duration: 0.85, ease: "power2.inOut" }, 0)
      .fromTo(el.querySelector(".pl-thread"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "expo.inOut" }, 0.8)
      .to(el.querySelectorAll(".pl-meta"), { autoAlpha: 0, duration: 0.15 }, 0.85)
      .to(el.querySelector(".pl-top"), { yPercent: -100, duration: 0.55, ease: "expo.inOut" }, 1.0)
      .to(el.querySelector(".pl-bottom"), { yPercent: 100, duration: 0.55, ease: "expo.inOut" }, 1.0)
      .to(el.querySelector(".pl-thread"), { autoAlpha: 0, duration: 0.3 }, 1.15);
  }, { scope: root });

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pl-top" />
      <div className="pl-bottom" />
      <div className="pl-thread" />
      <div className="pl-meta pl-label">JASPA / From dark to signal</div>
      <div className="pl-meta pl-count"><span className="pl-num">000</span><span className="pl-bar" /></div>
    </div>
  );
}
