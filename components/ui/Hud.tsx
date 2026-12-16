"use client";
/* The film frame around the whole journey: corner brackets, a live act label and an act counter.
   Each act section carries data-act, data-act-name and data-theme (light or dark for the nav). */
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function Hud() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [onHome, setOnHome] = useState(false);
  useEffect(() => { setOnHome(!!document.querySelector("[data-act]")); }, []);

  useGSAP(() => {
    const sections = gsap.utils.toArray<HTMLElement>("[data-act]");
    if (!sections.length || !root.current) return;
    const name = root.current.querySelector(".hud-name")!;
    const num = root.current.querySelector(".hud-num")!;
    const total = "07"; // eight acts, 00 to 07
    const set = (s: HTMLElement) => {
      // over the field every act is dark; without it the act sets its own theme
      document.documentElement.dataset.theme = document.documentElement.classList.contains("has-field") && s.hasAttribute("data-field") ? "dark" : s.dataset.theme ?? "dark";
      num.textContent = `${s.dataset.act} / ${total}`;
      if (reduced) name.textContent = s.dataset.actName ?? "";
      else gsap.to(name, { duration: 0.5, scrambleText: { text: s.dataset.actName ?? "", chars: "01/<>_", speed: 0.6 }, overwrite: true });
    };
    sections.forEach((s) => ScrollTrigger.create({
      trigger: s, start: "top 55%", end: "bottom 55%",
      onToggle: (self) => { if (self.isActive) set(s); },
    }));
    set(sections[0]);
  }, { dependencies: [reduced, onHome], revertOnUpdate: true });

  if (!onHome) return null;
  return (
    <div ref={root} className="hud" aria-hidden="true">
      <i className="hud-corner tl" /><i className="hud-corner tr" /><i className="hud-corner bl" /><i className="hud-corner br" />
      <div className="hud-left"><span className="hud-dot" />JASPA / <span className="hud-name">From dark</span></div>
      <div className="hud-right">ACT <span className="hud-num">00 / 07</span></div>
    </div>
  );
}
