import React from "react";
import { useTheme } from "@/context/ThemeContext";
import { AnimatedSection } from "@/components/ui/animated-section";
import { socialMedia } from "@/utils/list";

export const Footer: React.FC = () => {
  const { isDarkTheme } = useTheme();

  return (
    <AnimatedSection
      className={`mt-8 py-10 pb-28 md:pb-10 border-t ${
        isDarkTheme ? "border-white/[0.04]" : "border-black/[0.04]"
      }`}
    >
      <div className="px-6 md:px-16 lg:px-24">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left — brand */}
          <div className="text-center md:text-left">
            <p className="font-display font-bold text-sm mb-1">
              <span className="text-gradient-cinematic">yobz</span>
              <span
                className={isDarkTheme ? "text-zinc-500" : "text-zinc-400"}
              >
                .io
              </span>
            </p>
            <p
              className={`text-xs font-mono ${
                isDarkTheme ? "text-zinc-600" : "text-zinc-400"
              }`}
            >
              © {new Date().getFullYear()} — built with React + Tailwind + Three.js
            </p>
          </div>

          {/* Center — links */}
          <div className="flex items-center gap-3">
            {socialMedia.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.title}
                className={`rounded-lg p-2 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isDarkTheme
                    ? "text-zinc-500 hover:text-violet-400 hover:bg-white/[0.05]"
                    : "text-zinc-400 hover:text-violet-500 hover:bg-black/[0.03]"
                }`}
              >
                <item.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Right — thanks */}
          <p
            className={`text-sm ${
              isDarkTheme ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            Thanks for stopping by 🚀
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};
