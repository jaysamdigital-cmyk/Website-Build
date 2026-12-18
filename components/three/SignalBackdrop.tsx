"use client";
/* Mounts the signal field once, fixed behind the home page. Skipped under reduced motion and on
   devices without WebGL2 or with little memory; the acts then fall back to their own CSS motion. */
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { canRunWebGL, signal } from "@/lib/signal";

const SignalField = dynamic(() => import("./SignalField"), { ssr: false });

export function SignalBackdrop() {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const ok = !reduced && canRunWebGL();
    setOn(ok);
    if (!ok) { document.documentElement.classList.remove("has-field"); setReady(false); return; }
    const move = (e: PointerEvent) => (signal.moved = true) && signal.mouse.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced]);

  useEffect(() => {
    document.documentElement.classList.toggle("has-field", on && ready);
  }, [on, ready]);

  // the wrapper always renders: GSAP pins wrap the sections next to it, so React must never insert here later
  return (
    <div className={`signal-layer${on && ready ? " on" : ""}`} aria-hidden="true">
      {on ? <SignalField onReady={() => setReady(true)} /> : null}
    </div>
  );
}
