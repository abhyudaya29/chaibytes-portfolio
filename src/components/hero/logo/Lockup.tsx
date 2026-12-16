import Image from "next/image";
import type { ReactNode } from "react";
import { WORDMARK_RATIO } from "./Wordmark";

/** Cup art box (public/brand/chai-cup.webp) is 720 x 1160. */
export const CUP_RATIO = 720 / 1160;
/** Wordmark width relative to cup height. Shared by hero and header so the handoff matches. */
const WORD_W = 1.5;
const GAP = 0.02;
/** Lockup width / height, both as multiples of the cup height. */
export const LOCKUP_RATIO = CUP_RATIO + GAP + WORD_W;

/**
 * Horizontal lockup: cup art + wordmark. Sized by the CSS custom property
 * --h (cup height). `cup` and `word` let the hero swap in animated layers.
 */
export function LockupFrame({ cup, word }: { cup: ReactNode; word: ReactNode }) {
  return (
    <div
      className="flex items-center"
      style={{ height: "var(--h)", width: `calc(var(--h) * ${LOCKUP_RATIO})`, gap: `calc(var(--h) * ${GAP})` }}
    >
      <div style={{ height: "var(--h)", width: `calc(var(--h) * ${CUP_RATIO})` }} className="relative shrink-0">
        {cup}
      </div>
      <div style={{ width: `calc(var(--h) * ${WORD_W})`, aspectRatio: WORDMARK_RATIO }} className="shrink-0">
        {word}
      </div>
    </div>
  );
}

/** Already a 47 KB WebP with alpha, so it is served as-is instead of re-encoded by the optimizer. */
export function CupImage({ priority = false, sizes }: { priority?: boolean; sizes: string }) {
  return (
    <Image
      src="/brand/chai-cup.webp"
      alt=""
      fill
      sizes={sizes}
      priority={priority}
      unoptimized
      className="object-contain"
    />
  );
}
