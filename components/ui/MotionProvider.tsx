"use client";
/* Reduced motion for the whole site: the OS setting, overridden by the nav toggle (saved in localStorage).
   Keeps <html data-motion> in sync and runs Lenis only when motion is on. */
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { MotionContext, MOTION_KEY } from "@/lib/useReducedMotion";
import { ScrollTrigger } from "@/lib/gsap";
import { startLenis } from "@/lib/lenis";

export function MotionProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      const p = localStorage.getItem(MOTION_KEY);
      setReduced(p === "reduce" || (p !== "full" && mq.matches));
    };
    read();
    mq.addEventListener("change", read);
    return () => mq.removeEventListener("change", read);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduce" : "full";
    if (reduced) return;
    const stop = startLenis();
    return stop;
  }, [reduced]);

  // positions depend on fonts and images: refresh once they are in
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const value = useMemo(() => ({
    reduced,
    setPreference: (p: "reduce" | "full") => { localStorage.setItem(MOTION_KEY, p); setReduced(p === "reduce"); },
  }), [reduced]);

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}
