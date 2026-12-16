"use client";
/* Motion for Acts 2 to 7, driven by data attributes so the acts stay server components.
   data-reveal="lines"  headings rise out of masks, line by line, with a blur
   data-reveal="up"     a block glides up out of a blur
   data-reveal="tilt"   children swing in from depth, one after another
   data-count           a number counts up from zero (labelled example figures only)
   data-draw            an SVG path draws itself as you scroll
   data-tilt            the element leans toward the cursor
   data-float="depth"  the element drifts with the cursor and breathes on its own
   data-hscroll         the reel pins and travels sideways (desktop), frames lean with speed
   data-steps           the process line draws and each step lights as you pass it
   data-finale          the last act pins while the field collapses into the button
   data-autoplay        a muted loop plays only while on screen
   Reduced motion: none of this runs and everything is visible. */
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { signal } from "@/lib/signal";

const fluid = "expo.out";
const toggle = (trigger: Element, start = "top 84%") => ({ trigger, start, toggleActions: "play none none reverse" });
const clamp = gsap.utils.clamp(-9, 9);

export function Reveals() {
  const reduced = useReducedMotion();

  useGSAP(() => {
    // muted loops play only on screen, with or without motion preferences (they are decorative and paused if reduced)
    const vids = gsap.utils.toArray<HTMLVideoElement>("video[data-autoplay]");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting && !reduced) v.play().catch(() => {}); else v.pause();
    }), { threshold: 0.25 });
    vids.forEach((v) => io.observe(v));
    if (reduced) return () => io.disconnect();

    const cleanups: (() => void)[] = [() => io.disconnect()];

    gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
      const split = SplitText.create(el, {
        type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 115, filter: "blur(10px)", duration: 1.3, ease: fluid, stagger: 0.1, scrollTrigger: toggle(el) }),
      });
      cleanups.push(() => split.revert());
    });

    gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) =>
      gsap.from(el, { y: 48, autoAlpha: 0, filter: "blur(8px)", duration: 1.2, ease: fluid, scrollTrigger: toggle(el) }));

    gsap.utils.toArray<HTMLElement>('[data-reveal="tilt"]').forEach((el) =>
      gsap.from(el.children, {
        rotateX: 24, rotateY: -16, z: -280, y: 80, autoAlpha: 0, filter: "blur(10px)", transformPerspective: 1300, transformOrigin: "50% 100%",
        duration: 1.4, ease: fluid, stagger: 0.12, scrollTrigger: toggle(el, "top 86%"),
      }));

    gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
      const end = Number(el.dataset.count), o = { v: 0 }, original = el.textContent;
      el.textContent = "0";
      cleanups.push(() => { el.textContent = original; });
      gsap.to(o, { v: end, duration: 2.2, ease: "power3.out", scrollTrigger: toggle(el, "top 92%"),
        onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString("en-GB"); } });
    });

    gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((p) =>
      gsap.fromTo(p, { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: p.closest("svg"), start: "top 88%", end: "bottom 50%", scrub: 1 } }));

    const mm = gsap.matchMedia();

    // pointer-led motion, only for a real mouse
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const offs: (() => void)[] = [];
      gsap.utils.toArray<HTMLElement>("[data-tilt]").forEach((el) => {
        gsap.set(el, { transformPerspective: 1000 });
        const rx = gsap.quickTo(el, "rotateX", { duration: 0.7, ease: "power3" });
        const ry = gsap.quickTo(el, "rotateY", { duration: 0.7, ease: "power3" });
        const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 12); rx(-((e.clientY - r.top) / r.height - 0.5) * 12); };
        const leave = () => { rx(0); ry(0); };
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
        offs.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
      const floats = gsap.utils.toArray<HTMLElement>("[data-float]").map((el) => {
        gsap.to(el, { rotate: el.dataset.float === "1" ? 1.2 : -1.4, duration: 4.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
        return { d: Number(el.dataset.float) || 1, x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3" }), y: gsap.quickTo(el, "y", { duration: 1.2, ease: "power3" }) };
      });
      const drift = (e: PointerEvent) => {
        const mx = e.clientX / innerWidth - 0.5, my = e.clientY / innerHeight - 0.5;
        floats.forEach((f) => { f.x(mx * 36 * f.d); f.y(my * 28 * f.d); });
      };
      window.addEventListener("pointermove", drift, { passive: true });
      return () => { offs.forEach((o) => o()); window.removeEventListener("pointermove", drift); };
    });

    // the reel travels sideways on wide screens; frames lean with the speed of travel
    mm.add("(min-width: 900px)", () => {
      const reels = gsap.utils.toArray<HTMLElement>("[data-hscroll]");
      const offs: (() => void)[] = [];
      reels.forEach((el) => {
        const track = el.querySelector<HTMLElement>(".reel-track")!;
        el.classList.add("is-h");
        const dist = () => Math.max(0, track.scrollWidth - innerWidth);
        gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, start: "center center", end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true } });
        const frames = track.querySelectorAll(".frame");
        const lean = gsap.quickTo(frames, "skewX", { duration: 0.6, ease: "power3" });
        let last = 0;
        const tick = () => { const x = Number(gsap.getProperty(track, "x")); lean(clamp((x - last) * 0.35)); last = x; };
        gsap.ticker.add(tick);
        offs.push(() => { gsap.ticker.remove(tick); el.classList.remove("is-h"); });
      });
      return () => offs.forEach((o) => o());
    });

    gsap.utils.toArray<HTMLElement>("[data-steps]").forEach((el) => {
      const line = el.querySelector(".steps-line");
      if (line) gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 55%", scrub: 1 } });
      el.querySelectorAll("li").forEach((li) => ScrollTrigger.create({ trigger: li, start: "top 62%", toggleClass: "lit" }));
    });

    mm.add({ desktop: "(min-width: 768px)", mobile: "(max-width: 767px)" }, (ctx) => {
      const { desktop } = ctx.conditions as { desktop: boolean };
      gsap.utils.toArray<HTMLElement>("[data-finale]").forEach((sec) => {
        const target = sec.querySelector(".signal-dot-target");
        const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
          trigger: sec, start: "top top", end: desktop ? "+=130%" : "+=80%", pin: true, scrub: 1,
          onLeaveBack: () => { signal.finale = 0; },
        } });
        tl.fromTo(signal, { finale: 0 }, { finale: 1, duration: 1, ease: "sine.inOut" }, 0.1);
        if (target) tl.fromTo(target, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2.2)" }, 0.95);
        tl.from(sec.querySelector(".email-fallback"), { opacity: 0, y: 16, duration: 0.2, ease: fluid }, 1.1).to({}, { duration: 0.2 });
        cleanups.push(() => { signal.finale = 0; });
      });
    });

    return () => { mm.revert(); cleanups.forEach((c) => c()); };
  }, { dependencies: [reduced], revertOnUpdate: true });

  return null;
}
