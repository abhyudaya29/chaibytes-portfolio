"use client";
import { useEffect, useRef, useState, type ComponentType, type CSSProperties } from "react";
import { useInView } from "framer-motion";

type Props = { intensity?: number; label?: string; play?: boolean };
const load = () => import("@lucasmarkes/hairline/react");
const PICK = {
  phone: (m: Awaited<ReturnType<typeof load>>) => m.Phone,
  laptop: (m: Awaited<ReturnType<typeof load>>) => m.Laptop,
  relay: (m: Awaited<ReturnType<typeof load>>) => m.Relay,
  loupe: (m: Awaited<ReturnType<typeof load>>) => m.Loupe,
  cabinet: (m: Awaited<ReturnType<typeof load>>) => m.Cabinet,
  patch: (m: Awaited<ReturnType<typeof load>>) => m.Patch,
  exploded: (m: Awaited<ReturnType<typeof load>>) => m.Exploded,
  terminal: (m: Awaited<ReturnType<typeof load>>) => m.Terminal,
} as const;
export type FigureName = keyof typeof PICK;

/**
 * Isometric line figure from @lucasmarkes/hairline. The package loads only when the
 * figure nears the viewport; the 5:4 box is reserved up front so nothing shifts.
 * `plate` must match the surface the figure sits on.
 */
export default function HairlineFigure({
  name,
  label,
  plate = "var(--bg-card)",
  intensity = 0.6,
  play,
  className,
}: Props & { name: FigureName; plate?: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "300px" });
  const [Figure, setFigure] = useState<ComponentType<Props> | null>(null);

  useEffect(() => {
    if (!near) return;
    let live = true;
    load().then((m) => live && setFigure(() => PICK[name](m) as ComponentType<Props>));
    return () => {
      live = false;
    };
  }, [near, name]);

  const vars = {
    aspectRatio: "5 / 4",
    "--hairline-plate": plate,
    "--hairline-hi": "var(--text-primary)",
    "--hairline-edge": "var(--accent-primary)",
    "--hairline-mid": `color-mix(in srgb, var(--accent-primary) 55%, ${plate})`,
    "--hairline-lo": `color-mix(in srgb, var(--accent-primary) 24%, ${plate})`,
  } as CSSProperties;

  return (
    <div ref={ref} style={vars} className={className}>
      {Figure && <Figure intensity={intensity} label={label} play={play} />}
    </div>
  );
}
