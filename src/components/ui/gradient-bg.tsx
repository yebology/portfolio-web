import React from "react";
import { useTheme } from "@/context/ThemeContext";

interface GradientBackgroundProps {
  /** When true, the WebGL cinematic canvas is active — reduce overlapping CSS layers */
  isWebGLActive?: boolean;
}

/**
 * CSS-based background — always present as a fallback.
 * When the WebGL cinematic background is active, overlapping layers (aurora,
 * orbs, vignette, top beam) fade out so the look isn't muddy.
 * When WebGL is inactive (no support, reduced motion, context lost),
 * the full CSS background carries the visual on its own.
 */
export const GradientBackground: React.FC<GradientBackgroundProps> = ({
  isWebGLActive = false,
}) => {
  const { isDarkTheme } = useTheme();

  /** Transition class for smooth fade when WebGL toggles */
  const fadeClass = "transition-opacity duration-700";
  const overlayOpacity = isWebGLActive ? "opacity-0" : "opacity-100";

  if (!isDarkTheme) {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-50/60 via-white to-white" />
        <div
          className={`absolute inset-0 opacity-[0.012] ${fadeClass} ${isWebGLActive ? "!opacity-0" : ""}`}
          style={{
            backgroundImage:
              "radial-gradient(circle, #6366f1 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Soft top glow — fades when WebGL handles it */}
        <div
          className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-violet-200/10 blur-[120px] ${fadeClass} ${overlayOpacity}`}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Deep black base with subtle radial warmth — always visible */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900/80 via-black to-black" />

      {/* Aurora gradient mesh — fades when WebGL is active */}
      <div className={`absolute inset-0 aurora-bg ${fadeClass} ${overlayOpacity}`} />

      {/* Dot grid pattern — fades when WebGL is active */}
      <div
        className={`absolute inset-0 opacity-[0.035] ${fadeClass} ${isWebGLActive ? "!opacity-0" : ""}`}
        style={{
          backgroundImage:
            "radial-gradient(circle, #8b5cf6 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Floating orbs — fade when WebGL is active */}
      <div
        className={`absolute -top-20 -left-20 w-[600px] h-[600px] rounded-full bg-violet-600/[0.04] blur-[140px] animate-float ${fadeClass} ${overlayOpacity}`}
      />
      <div
        className={`absolute top-1/3 -right-32 w-[500px] h-[500px] rounded-full bg-indigo-600/[0.03] blur-[130px] animate-float-delayed ${fadeClass} ${overlayOpacity}`}
      />
      <div
        className={`absolute bottom-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-fuchsia-600/[0.025] blur-[110px] animate-float-slow ${fadeClass} ${overlayOpacity}`}
      />
      <div
        className={`absolute top-2/3 right-1/3 w-[300px] h-[300px] rounded-full bg-purple-700/[0.02] blur-[100px] animate-float ${fadeClass} ${overlayOpacity}`}
      />

      {/* Top horizontal light beam — fades when WebGL is active */}
      <div
        className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent ${fadeClass} ${overlayOpacity}`}
      />

      {/* Vignette — fades when WebGL is active */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,0.25)_100%)] ${fadeClass} ${overlayOpacity}`}
      />
    </div>
  );
};
