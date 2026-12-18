import { Vector2 } from "three";

/* Shared state between the scroll timelines (GSAP writes) and the WebGL field (reads every frame).
   hero: 0 to 1 across the hero pin. bangAt: when the opening big bang fires. brand: 0 to 6 across the Act 1 pin. finale: 0 to 1 across the last pin. */
export const signal = { hero: 0, brand: 0, finale: 0, mouse: new Vector2(0, 0), moved: false, bangAt: 0 };
/* bangAt: performance.now() of the hero's big bang. 0 means it has not gone off yet (the field waits as one point);
   -1 means skip it (the page opened part way down). */

export const canRunWebGL = () => {
  try {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (mem !== undefined && mem < 4) return false;
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch { return false; }
};
