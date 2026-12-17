import { Vector2 } from "three";

/* Shared state between the scroll timelines (GSAP writes) and the WebGL field (reads every frame).
   hero: 0 to 1 across the hero pin. brand: 0 to 6 across the Act 1 pin. finale: 0 to 1 across the last pin. drip: 0 to 1, the liquid coat over the hero wordmark. */
export const signal = { hero: 0, drip: 0, brand: 0, finale: 0, mouse: new Vector2(0, 0) };

export const canRunWebGL = () => {
  try {
    const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    if (mem !== undefined && mem < 4) return false;
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch { return false; }
};
