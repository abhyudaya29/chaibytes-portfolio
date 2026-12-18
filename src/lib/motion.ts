import { motionValue } from "framer-motion";

/** One easing curve and one duration scale for the whole site. */
export const EASE = [0.22, 1, 0.36, 1] as const;
export const DURATION = { fast: 0.18, base: 0.36, slow: 0.72, cinematic: 1.2 } as const;

/**
 * Opacity of the header logo. The hero lockup drives it while it is mounted
 * (0 until the big logo lands in the header, then 1). Anywhere else it stays 1.
 */
export const navLogoOpacity = motionValue(1);
