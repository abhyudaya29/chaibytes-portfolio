"use client";
import { motion, useTransform, type MotionValue } from "framer-motion";
import data from "./wordmark-paths.json";

/**
 * ChaiBytes wordmark, inlined from CHAI BYTES Wordmark logo.svg.
 * Background rects and clipPaths removed, group transforms baked into each
 * glyph, one id per glyph. Colours are the file's own (#541b04 / #c4915c).
 *
 * With `draw` the glyphs outline-draw (0 to .45), then fill in (.40 to .70).
 * Without it the wordmark renders static and complete.
 */
const [x0, y0, x1, y1] = data.bbox;
const PAD = 4;
export const WORDMARK_VIEWBOX = `${x0 - PAD} ${y0 - PAD} ${x1 - x0 + PAD * 2} ${y1 - y0 + PAD * 2}`;
export const WORDMARK_RATIO = (x1 - x0 + PAD * 2) / (y1 - y0 + PAD * 2);

type Glyph = (typeof data.glyphs)[number];

function AnimatedGlyph({ glyph, index, draw }: { glyph: Glyph; index: number; draw: MotionValue<number> }) {
  const s = index * 0.025;
  const pathLength = useTransform(draw, [s, s + 0.2], [0, 1], { clamp: true });
  const fillOpacity = useTransform(draw, [0.4 + index * 0.01, 0.6 + index * 0.01], [0, 1], { clamp: true });
  const strokeOpacity = useTransform(draw, [0.64, 0.74], [1, 0], { clamp: true });
  return (
    <motion.path
      id={`glyph-${glyph.id}`}
      d={glyph.d}
      transform={`translate(${glyph.tx} ${glyph.ty})`}
      fill={glyph.fill}
      stroke={glyph.fill}
      strokeWidth={1.4}
      strokeLinejoin="round"
      style={{ pathLength, fillOpacity, strokeOpacity }}
    />
  );
}

export default function Wordmark({ draw, className }: { draw?: MotionValue<number>; className?: string }) {
  return (
    <svg
      viewBox={WORDMARK_VIEWBOX}
      className={className}
      role="img"
      aria-label="ChaiBytes"
      overflow="visible"
    >
      {data.glyphs.map((g, i) =>
        draw ? (
          <AnimatedGlyph key={g.id} glyph={g} index={i} draw={draw} />
        ) : (
          <path
            key={g.id}
            id={`glyph-${g.id}`}
            d={g.d}
            transform={`translate(${g.tx} ${g.ty})`}
            fill={g.fill}
          />
        ),
      )}
    </svg>
  );
}
