"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  transform,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DURATION, EASE, navLogoOpacity } from "@/lib/motion";
import MagneticLink from "@/components/ui/MagneticLink";
import VantaBackground from "./VantaBackground";
import Wordmark from "./logo/Wordmark";
import { CupImage, LockupFrame } from "./logo/Lockup";

const HANDOFF_FROM = 0.9;
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const SIZES = "(min-width: 768px) 25vw, 30vw";

export default function HeroSection() {
  // prefers-reduced-motion is read after mount so server and first client render match;
  // layout differences for it live in CSS (`motion-reduce:`), values below fall back to the static logo.
  const calm = useMotionValue(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      calm.set(q.matches ? 1 : 0);
      setReduced(q.matches);
    };
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, [calm]);
  const section = useRef<HTMLElement>(null);
  const lockup = useRef<HTMLDivElement>(null);

  // Scroll progress of the pinned section, smoothed. Lenis scrolls the real window,
  // so useScroll needs no extra wiring.
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 32, mass: 0.5 });

  // On load the outline draws itself (0 -> .45); scroll takes over from there.
  const intro = useMotionValue(0);
  useEffect(() => {
    if (reduced) return;
    const c = animate(intro, 0.45, { duration: DURATION.cinematic * 1.4, ease: EASE, delay: 0.15 });
    return () => c.stop();
  }, [intro, reduced]);
  const draw = useTransform([p, intro, calm], ([s, i, c]: number[]) => (c ? 1 : Math.max(s, i)));

  // Where the header logo slot sits, relative to the pinned lockup.
  const dx = useMotionValue(0);
  const dy = useMotionValue(0);
  const endScale = useMotionValue(0.15);
  useEffect(() => {
    if (reduced) return;
    const measure = () => {
      const slot = document.getElementById("nav-logo-slot");
      const el = lockup.current;
      const box = el?.parentElement;
      if (!slot || !el || !box) return;
      const r = slot.getBoundingClientRect();
      // The pinned layer sits at viewport top: 0 when progress reaches 1.
      // The lockup is centred on the top edge of `box` (-translate-y-1/2).
      dx.set(r.left + r.width / 2 - (box.offsetLeft + box.offsetWidth / 2));
      dy.set(r.top + r.height / 2 - box.offsetTop);
      endScale.set(r.width / el.offsetWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [reduced, dx, dy, endScale]);

  const scale = useTransform([p, endScale, calm], ([v, e, c]: number[]) => (c ? 1 : transform(v, [0, 0.6, 1], [1, 0.62, e])));
  const x = useTransform([p, dx, calm], ([v, d, c]: number[]) => (c ? 0 : transform(v, [0, 0.6, 1], [0, 0, d])));
  const y = useTransform([p, dy, calm], ([v, d, c]: number[]) => (c ? 0 : transform(v, [0, 0.6, 1], [0, -24, d])));
  const rotate = useTransform([p, calm], ([v, c]: number[]) => (c ? 0 : transform(v, [0, 0.5, 1], [0, -2, 0])));
  const opacity = useTransform([p, calm], ([v, c]: number[]) => (c ? 1 : transform(v, [HANDOFF_FROM, 1], [1, 0])));
  // The copy scrolls up through the pinned logo, so it dissolves as it goes (done by p = .25)
  // and stops taking clicks once it is gone.
  const copyOpacity = useTransform([p, calm], ([v, c]: number[]) => (c ? 1 : transform(v, [0, 0.25], [1, 0])));
  const copyEvents = useTransform([p, calm], ([v, c]: number[]) => (c || v < 0.2 ? "auto" : "none"));
  const cupClip = useTransform(draw, [0, 0.45], ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"]);
  const cupScale = useTransform(draw, [0, 0.45], [0.94, 1], { clamp: true });

  // Header logo takes over as the hero lockup lands in its slot.
  const [handed, setHanded] = useState(false);
  useIsoLayoutEffect(() => {
    navLogoOpacity.set(calm.get() ? 1 : transform(p.get(), [HANDOFF_FROM, 1], [0, 1]));
    return () => navLogoOpacity.set(1);
  }, [calm, p]);
  useMotionValueEvent(p, "change", (v) => {
    if (calm.get()) return;
    navLogoOpacity.set(transform(v, [HANDOFF_FROM, 1], [0, 1]));
    setHanded(v >= HANDOFF_FROM);
  });
  useEffect(() => {
    if (reduced) navLogoOpacity.set(1);
  }, [reduced]);

  return (
    <section
      id="hero"
      ref={section}
      className="hero-paper relative h-[160svh] text-text-primary md:h-[220svh] motion-reduce:h-auto motion-reduce:min-h-svh"
    >
      {/* Until the lockup lands, keep the header slot empty, including on the server render. */}
      {!reduced && !handed && <style>{"#nav-logo-slot{opacity:0!important}"}</style>}

      {/* Pinned layer: background + logo. Not interactive. */}
      <div
        className="pointer-events-none sticky top-0 h-svh overflow-hidden [--h:clamp(72px,min(17svh,36vw),130px)] md:[--h:min(30svh,18vw)] motion-reduce:absolute motion-reduce:inset-0 motion-reduce:h-auto"
      >
        <VantaBackground />
        <div className="absolute inset-x-0 top-[22%] flex justify-center md:top-[31%]">
          <motion.div
            ref={lockup}
            className="-translate-y-1/2 will-change-transform"
            style={{ x, y, scale, rotate, opacity, transformOrigin: "50% 50%" }}
          >
            <LockupFrame
              cup={
                <motion.div className="absolute inset-0" style={{ clipPath: cupClip, scale: cupScale }}>
                  <CupImage priority sizes={SIZES} />
                </motion.div>
              }
              word={<Wordmark draw={draw} />}
            />
          </motion.div>
        </div>
      </div>

      {/* Copy layer: ordinary flow, scrolls away on its own, always readable and clickable. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-svh items-end px-6 pb-10 sm:px-12 md:px-16 md:pb-14">
        <div className="mx-auto w-full max-w-7xl">
          <motion.div
            className="max-w-3xl"
            style={{ opacity: copyOpacity, pointerEvents: copyEvents }}
          >
            <p className="font-mono text-xs text-text-secondary sm:text-sm">
              ChaiBytes · Brewing AI products for real business
            </p>
            <h1 className="mt-3 font-editorial text-[2.4rem] leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
              AI products built for <em className="text-accent-primary">real business.</em>
            </h1>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-text-secondary sm:text-lg">
              ChaiBytes is an AI SaaS product studio building practical AI agents, voice systems,
              automation platforms, and scalable SaaS products engineered to solve real business problems.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
              <MagneticLink
                href="#contact"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-accent-primary px-6 py-3 text-sm font-semibold text-bg-base transition-colors duration-[180ms] hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
              >
                Brew your product with us
                <ArrowUpRight className="size-4" aria-hidden />
              </MagneticLink>
              <a
                href="#work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap underline decoration-accent-primary decoration-2 underline-offset-[6px] transition-colors duration-[180ms] hover:text-accent-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-primary"
              >
                Explore products
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
