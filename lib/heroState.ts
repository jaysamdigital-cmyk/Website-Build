/* Shared, mutable state between the hero's GSAP scroll scene and the WebGL field.
   Plain object, read every frame, so no React re-renders. */
import { Vector2 } from "three";
export const heroState = { progress: 0, mouse: new Vector2(0, 0) };
