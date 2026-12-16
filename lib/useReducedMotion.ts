"use client";
/* One source of truth for reduced motion: the OS setting OR the nav toggle (saved in localStorage).
   The provider in components/ui/MotionProvider.tsx keeps <html data-motion> in sync, so CSS can read it too. */
import { createContext, useContext } from "react";

export const MOTION_KEY = "jaspa-motion"; // "reduce" | "full" | absent (follow the OS)

export type MotionState = { reduced: boolean; setPreference: (p: "reduce" | "full") => void };

export const MotionContext = createContext<MotionState>({ reduced: false, setPreference: () => {} });

export const useReducedMotion = () => useContext(MotionContext).reduced;
export const useMotionPreference = () => useContext(MotionContext);

/* Runs before hydration (inlined in <head>) so the first paint already knows the choice. */
export const motionBootScript = `(function(){try{var p=localStorage.getItem("${MOTION_KEY}");var os=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var r=(p==="reduce"||(p!=="full"&&os));document.documentElement.dataset.motion=r?"reduce":"full";if(!r&&!localStorage.getItem("jaspa-seen"))document.documentElement.classList.add("preload");}catch(e){}document.documentElement.classList.add("js");})();`;
