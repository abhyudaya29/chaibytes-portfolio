"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

type VantaEffect = { destroy: () => void };

/**
 * The hero's one animated 3D background. three and vanta are dynamically
 * imported on idle, never on phones (< 768px) or under prefers-reduced-motion.
 * Without it the static hairline grid in `.hero-paper` is the background.
 * Destroyed while the hero is off screen to stop the WebGL loop.
 */
export default function VantaBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!wide.matches || calm.matches) return;

    let effect: VantaEffect | null = null;
    let visible = true;
    let cancelled = false;
    let idle: number | undefined;

    const init = async () => {
      if (effect || cancelled || !visible) return;
      const [THREE, mod] = await Promise.all([
        import("three"),
        import("vanta/dist/vanta.net.min"),
      ]);
      if (effect || cancelled || !visible) return;
      effect = mod.default({
        el,
        THREE,
        mouseControls: true,
        touchControls: false,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: 0xc4915c, // brand sand
        backgroundColor: resolvedTheme === "light" ? 0xecdcc6 : 0x110a06, // brand paper / roast
        points: 7,
        maxDistance: 20,
        spacing: 22,
        showDots: false,
      });
    };
    const destroy = () => {
      effect?.destroy();
      effect = null;
    };

    const kick = () => {
      idle = window.requestIdleCallback
        ? window.requestIdleCallback(init, { timeout: 2500 })
        : window.setTimeout(init, 1200);
    };
    kick();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
      else destroy();
    });
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (idle !== undefined) {
        if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
        else window.clearTimeout(idle);
      }
      destroy();
    };
  }, [resolvedTheme]);

  return <div ref={ref} aria-hidden="true" className="absolute inset-0 opacity-70" />;
}
