import { useCallback, useRef } from "react";

/**
 * Provides a mouse-move handler that sets CSS custom properties
 * `--mouse-x` and `--mouse-y` on the element for cursor-following
 * spotlight effects (used with `.card-spotlight` CSS class).
 *
 * Respects prefers-reduced-motion by not updating position.
 */
export function useCursorSpotlight() {
  const reducedMotion = useRef(
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (reducedMotion.current) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
      e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
    },
    []
  );

  return { handleMouseMove };
}
