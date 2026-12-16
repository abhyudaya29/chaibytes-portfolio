"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";
import { MotionConfig, cancelFrame, frame } from "framer-motion";
import "lenis/dist/lenis.css";

const LenisContext = createContext<Lenis | null>(null);

/** The one Lenis instance for the app. Read it with useLenis(). */
export const useLenis = () => useContext(LenisContext);

export default function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    let instance: Lenis | null = null;
    let tick: ((data: { timestamp: number }) => void) | null = null;

    const start = () => {
      if (instance) return;
      // autoRaf is off: framer-motion's frameloop drives Lenis, so scroll-linked
      // values (useScroll) and Lenis update in the same frame.
      instance = new Lenis({ autoRaf: false, anchors: true, lerp: 0.1 });
      tick = ({ timestamp }) => instance?.raf(timestamp);
      frame.update(tick, true);
      setLenis(instance);
    };
    const stop = () => {
      if (tick) cancelFrame(tick);
      instance?.destroy();
      instance = null;
      tick = null;
      setLenis(null);
    };
    const sync = () => (query.matches ? stop() : start());

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
