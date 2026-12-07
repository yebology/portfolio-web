/**
 * Shared resting and hover surface styles for skill chips, certification cards
 * and experience cards. Keeping them in one place keeps the three components
 * visually aligned. The hover border color and scale live in `.hover-surface`
 * (src/index.css).
 *
 * Tailwind scans src/**, so these literal class strings are picked up.
 */

/** Dark theme: faint border and surface, slightly brighter on hover. */
export const SURFACE_DARK =
  "bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05]";

/** Light theme: faint border and surface, soft shadow on hover. */
export const SURFACE_LIGHT =
  "bg-white/80 border border-black/[0.06] hover:shadow-md";
