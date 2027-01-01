"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useMotionValueEvent, type MotionValue } from "framer-motion";

/**
 * The ChaiBytes cup, cut into its own five pieces (public/brand/layers, all on the
 * same 720 x 1160 canvas as chai-cup.webp) and placed in CSS 3D. Scroll progress
 * drives the camera, the explode and the depth of field. No redrawn art.
 */
export type Part = "steam" | "froth" | "code" | "glass" | "saucer";

/** Back to front. `at` is the piece's centre on the canvas, `to` where it travels (x, y, z in cup heights). */
const LAYERS: { part: Part; at: number; to: [number, number, number] }[] = [
  { part: "saucer", at: 0.94, to: [0, 0.24, 0.08] },
  { part: "glass", at: 0.71, to: [0, 0, 0] },
  { part: "froth", at: 0.46, to: [0, -0.2, -0.06] },
  { part: "code", at: 0.7, to: [0.37, -0.02, 0.14] },
  { part: "steam", at: 0.23, to: [0, -0.36, -0.12] },
];

type Shot = { at: number; explode: number; az: number; el: number; x: number; y: number; zoom: number; focus: Part | null };

const whole = (at: number, az: number, el: number, zoom = 1): Shot => ({ at, explode: 0, az, el, x: 0, y: 0.5, zoom, focus: null });
const apart = (at: number, az: number, el: number): Shot => ({ at, explode: 1, az, el, x: 0.06, y: 0.46, zoom: 0.57, focus: null });
const close = (at: number, part: Part, az: number, el: number, zoom: number): Shot => {
  const layer = LAYERS.find((l) => l.part === part)!;
  return { at, explode: 1, az, el, x: layer.to[0], y: layer.at + layer.to[1], zoom, focus: part };
};

/** The camera move, as keyframes over scroll progress. Paired keys are holds. */
const SHOTS: Shot[] = [
  whole(0, 0, 0),
  whole(0.1, -8, -2, 1.04),
  apart(0.24, 22, -8),
  apart(0.3, 24, -8),
  close(0.36, "steam", 18, -4, 1.3),
  close(0.42, "steam", 12, -4, 1.36),
  close(0.48, "froth", -6, -22, 1.6),
  close(0.54, "froth", -12, -20, 1.68),
  close(0.6, "glass", -20, -6, 1.24),
  close(0.66, "glass", -14, -6, 1.3),
  close(0.72, "code", 22, -4, 2),
  close(0.78, "code", 14, -4, 2.1),
  close(0.84, "saucer", -8, -30, 1.4),
  close(0.9, "saucer", 0, -28, 1.45),
  apart(0.98, -22, -8),
  apart(1, -24, -8),
];

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function LogoStage({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const rig = useRef<HTMLDivElement>(null);
  const original = useRef<HTMLDivElement>(null);
  const layers = useRef<Partial<Record<Part, HTMLDivElement | null>>>({});

  const draw = useCallback(
    (p: number) => {
      const el = rig.current;
      if (!el) return;
      let i = 0;
      while (i < SHOTS.length - 2 && p > SHOTS[i + 1].at) i++;
      const a = SHOTS[i];
      const b = SHOTS[i + 1];
      const raw = Math.min(Math.max((p - a.at) / (b.at - a.at), 0), 1);
      const t = raw * raw * (3 - 2 * raw);
      const h = el.offsetHeight;
      const explode = mix(a.explode, b.explode, t);
      const zoom = mix(a.zoom, b.zoom, t);
      const az = mix(a.az, b.az, t);

      // Camera: bring the target to the middle, orbit round it, then dolly.
      el.style.transform = `scale3d(${zoom},${zoom},${zoom}) rotateX(${mix(a.el, b.el, t)}deg) rotateY(${az}deg) translate3d(${
        -mix(a.x, b.x, t) * h
      }px,${-(mix(a.y, b.y, t) - 0.5) * h}px,0)`;

      // Assembled, the untouched logo file is what shows.
      const joined = explode < 0.002;
      if (original.current) original.current.style.opacity = joined ? "1" : "0";

      const dof = mix(a.focus ? 1 : 0, b.focus ? 1 : 0, t);
      for (const { part, to } of LAYERS) {
        const node = layers.current[part];
        if (!node) continue;
        const sharp = mix(a.focus === part ? 1 : 0, b.focus === part ? 1 : 0, t);
        const soft = Math.max(dof - sharp, 0);
        node.style.opacity = joined ? "0" : `${1 - soft * 0.5}`;
        node.style.transform = `translate3d(${to[0] * explode * h}px,${to[1] * explode * h}px,${to[2] * explode * h}px)`;
        // Blur is applied before the zoom, so it is divided back out.
        node.style.filter = soft > 0.02 ? `blur(${(soft * 7) / zoom}px)` : "none";
        // A sliver of side wall, on the far side of the turn, gives each cut-out some thickness.
        const edge = node.firstElementChild as HTMLElement;
        edge.style.transform = `translate(${(-az / 5) * explode}px,${3 * explode}px)`;
      }
    },
    [],
  );

  useMotionValueEvent(progress, "change", (p) => {
    if (!still) draw(p);
  });

  useEffect(() => {
    const el = rig.current;
    if (!el) return;
    // A still shows the whole exploded view.
    const render = () => draw(still ? 0.98 : progress.get());
    const observer = new ResizeObserver(render);
    observer.observe(el);
    render();
    return () => observer.disconnect();
  }, [draw, progress, still]);

  return (
    <div
      aria-hidden="true"
      className={`absolute -translate-x-1/2 -translate-y-1/2 [perspective:1600px] ${
        still
          ? "left-1/2 top-[54%] h-[min(68svh,90vw)]"
          : "left-1/2 top-[33%] h-[min(46svh,100vw)] lg:left-[69%] lg:top-[54%] lg:h-[min(72svh,56vw)] short:left-[72%] short:top-[56%] short:h-[72svh]"
      } aspect-[720/1160]`}
    >
      {/* The pool of light the cup stands in. */}
      <div className={`hero-pool absolute left-1/2 top-1/2 w-[240%] -translate-x-1/2 -translate-y-1/2 ${still ? "h-full" : "h-[170%]"}`} />
      <div ref={rig} className="absolute inset-0 [transform-style:preserve-3d] will-change-transform">
        <div ref={original} className="absolute inset-0">
          <Image src="/brand/chai-cup.webp" alt="" fill priority unoptimized />
        </div>
        {LAYERS.map(({ part }) => (
          <div
            key={part}
            ref={(node) => {
              layers.current[part] = node;
            }}
            className="absolute inset-0 opacity-0"
          >
            <div
              className="absolute inset-0 bg-[var(--hero-edge)] [mask-size:100%_100%]"
              style={{ maskImage: `url(/brand/layers/${part}.webp)`, WebkitMaskImage: `url(/brand/layers/${part}.webp)` }}
            />
            <Image src={`/brand/layers/${part}.webp`} alt="" fill unoptimized loading="eager" />
          </div>
        ))}
      </div>
    </div>
  );
}
