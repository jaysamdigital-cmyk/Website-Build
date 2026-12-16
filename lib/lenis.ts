"use client";
/* Lenis smooth scroll, driven by gsap.ticker and feeding ScrollTrigger. Off under reduced motion.
   Touch keeps native scrolling (syncTouch stays off). */
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function startLenis() {
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, syncTouch: false, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
