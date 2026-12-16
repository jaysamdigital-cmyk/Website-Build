"use client";
import { useMotionPreference } from "@/lib/useReducedMotion";
import { nav } from "@/content/copy";

export function MotionToggle({ className = "" }: { className?: string }) {
  const { reduced, setPreference } = useMotionPreference();
  return (
    <button type="button" className={`motion-toggle ${className}`} aria-pressed={reduced} onClick={() => setPreference(reduced ? "full" : "reduce")}>
      {nav.motionOn}<span className="toggle-dot" aria-hidden="true" />
    </button>
  );
}
