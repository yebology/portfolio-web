import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { AnimatedSection } from "./animated-section";

interface SectionHeadingProps {
  title: string;
  subtitle: string;
  align?: "center" | "left";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = "center",
}) => {
  const { isDarkTheme } = useTheme();
  const isCenter = align === "center";

  return (
    <AnimatedSection className={`mb-12 md:mb-16 ${isCenter ? "text-center" : "text-left"}`}>
      {/* Mono subtitle with accent dot */}
      <div className={`flex items-center gap-2 mb-3 ${isCenter ? "justify-center" : ""}`}>
        <span className="w-2 h-2 rounded-full bg-violet-500" />
        <p className="text-xs font-mono uppercase tracking-[0.2em] text-violet-400">
          {subtitle}
        </p>
      </div>

      {/* Display heading */}
      <h2
        className={`text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight font-display ${
          isDarkTheme ? "text-white" : "text-zinc-900"
        }`}
        style={{ textWrap: "balance" }}
      >
        {title}
      </h2>

      {/* Accent bar — gradient with tail */}
      <div className={`mt-5 flex items-center ${isCenter ? "justify-center" : ""}`}>
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 opacity-80" />
        <div className="h-1 w-8 bg-gradient-to-r from-fuchsia-500/40 to-transparent ml-1 rounded-full" />
      </div>
    </AnimatedSection>
  );
};
