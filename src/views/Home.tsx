import { BentoStats } from "@/components/ui/bento-stats";
import { socialMedia } from "@/utils/list";
import { useTheme } from "@/context/ThemeContext";
import { downloadResume } from "@/utils/generate-resume";
import React, { useMemo } from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

/** Static role text shown when typewriter animation is disabled */
const ROLE_TEXT = "Backend Engineer (FDE)";

/** Milliseconds per character for the typewriter typing effect (~1.1 s total) */
const TYPE_SPEED_MS = 50;

/** Milliseconds per character when deleting — faster than typing for a snappy cycle */
const DELETE_SPEED_MS = 30;

/** Milliseconds to pause after typing before the delete sweep begins */
const PAUSE_BEFORE_DELETE_MS = 2000;

export const Home: React.FC = () => {
  const { isDarkTheme } = useTheme();

  /** Respect prefers-reduced-motion — show static text instead of typewriter */
  const prefersReducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  return (
    <div className="relative w-full max-w-full px-6 md:px-16 lg:px-24">
      <div className="relative z-10 flex flex-col lg:flex-row lg:gap-16 items-center">
        {/* Left — text content */}
        <div className="w-full flex-1 order-2 lg:order-none">
          <div className="flex flex-col gap-5 mt-10 lg:mt-0 lg:gap-7">
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
                  isDarkTheme
                    ? "border-white/[0.08] bg-white/[0.03] text-zinc-400"
                    : "border-zinc-200 bg-zinc-50 text-zinc-500"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-green-400" />
                Available for opportunities
              </span>
            </motion.div>

            {/* Name — big cinematic display type */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`text-5xl md:text-6xl xl:text-8xl font-extrabold tracking-tight leading-[1.05] font-display ${
                isDarkTheme ? "text-zinc-100" : "text-zinc-900"
              }`}
            >
              Yobel Nathaniel
              <br />
              <span className={isDarkTheme ? "text-zinc-300" : "text-zinc-700"}>Filipus</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl xl:text-3xl font-semibold font-display"
            >
              <span className={isDarkTheme ? "text-zinc-500" : "text-zinc-400"}>
                {"// "}
              </span>
              <span className="text-violet-400/70">
                {prefersReducedMotion ? (
                  ROLE_TEXT
                ) : (
                  <Typewriter
                    words={[ROLE_TEXT]}
                    cursor
                    cursorBlinking
                    cursorStyle="_"
                    typeSpeed={TYPE_SPEED_MS}
                    deleteSpeed={DELETE_SPEED_MS}
                    delaySpeed={PAUSE_BEFORE_DELETE_MS}
                    loop
                  />
                )}
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className={`text-sm lg:text-base xl:text-lg leading-relaxed max-w-xl ${
                isDarkTheme ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              I build AI-powered backend systems for companies across{" "}
              <span
                className={`font-semibold ${
                  isDarkTheme ? "text-zinc-200" : "text-zinc-700"
                }`}
              >
                4 countries
              </span>
              . From intelligent chatbots to automated testing pipelines
              — if it runs in production and thinks, I probably built it.{" "}
              <span
                className={`font-semibold ${
                  isDarkTheme ? "text-zinc-200" : "text-zinc-700"
                }`}
              >
                AWS certified
              </span>
              .
            </motion.p>

            {/* Social links + Resume */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex flex-row items-center gap-3 pt-2"
            >
              {socialMedia.map((item, i) => (
                <motion.a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className={`rounded-xl p-3 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
                    isDarkTheme
                      ? "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.12] focus-visible:ring-offset-black"
                      : "bg-black/[0.03] hover:bg-black/[0.05] border border-black/[0.06] hover:border-black/[0.10] focus-visible:ring-offset-white"
                  }`}
                  aria-label={item.title}
                >
                  <item.icon className="w-4 h-4" />
                </motion.a>
              ))}

              {/* Download Resume */}
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={downloadResume}
                className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 ${
                  isDarkTheme
                    ? "bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/[0.14] text-zinc-300 focus-visible:ring-offset-black"
                    : "bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-zinc-300 text-zinc-600 focus-visible:ring-offset-white"
                }`}
                aria-label="Download Resume"
              >
                <Download size={14} aria-hidden="true" />
                Resume
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Right — Bento Stats terminal */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:flex flex-1 items-center justify-center order-1 lg:order-none"
        >
          <BentoStats />
        </motion.div>
      </div>
    </div>
  );
};
