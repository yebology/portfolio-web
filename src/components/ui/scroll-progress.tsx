import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * Fixed top-of-page scroll progress indicator.
 * Thin gradient bar that fills as the user scrolls down the page.
 * Hidden when scroll is at top. Respects reduced-motion by snapping instantly.
 */
export const ScrollProgress: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const springScaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const [isVisible, setIsVisible] = useState(false);

  // Under reduced motion, track scroll position directly (no spring interpolation)
  const scaleX = prefersReducedMotion ? scrollYProgress : springScaleX;

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) => {
      setIsVisible(v > 0.01);
    });
    return unsubscribe;
  }, [scrollYProgress]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500"
      style={{ scaleX }}
    />
  );
};
