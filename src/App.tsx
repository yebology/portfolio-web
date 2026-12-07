import { MotionConfig } from "framer-motion";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import { Navbar } from "./components/fixed/Navbar";
import { Footer } from "./components/fixed/Footer";
import { GradientBackground } from "./components/ui/gradient-bg";
import { ScrollProgress } from "./components/ui/scroll-progress";
import { Home } from "./views/Home";
import { Experience } from "./views/Experience";
import { Skills } from "./views/Skills";
import { Achievement } from "./views/Achievement";
import { Certification } from "./views/Certification";
// import { Project } from "./views/Project";
import { lazy, Suspense, useState, useCallback } from "react";

/** Lazy-load the Three.js cinematic background — stays out of the entry chunk */
const CinematicBackground = lazy(
  () => import("./components/ui/cinematic-bg"),
);

function AppContent() {
  const { isDarkTheme } = useTheme();
  const [isWebGLActive, setIsWebGLActive] = useState(false);

  const handleWebGLReady = useCallback(() => {
    setIsWebGLActive(true);
  }, []);

  return (
    <div
      className={`${
        isDarkTheme ? "bg-black text-zinc-300" : "bg-white text-zinc-600"
      } isolate flex flex-col font-sans min-h-screen transition-colors duration-500`}
    >
      <GradientBackground isWebGLActive={isWebGLActive} />

      {/* Site-wide cinematic WebGL background — single canvas behind all sections */}
      <Suspense fallback={null}>
        <CinematicBackground
          isDarkTheme={isDarkTheme}
          onReady={handleWebGLReady}
        />
      </Suspense>

      <ScrollProgress />

      {/* Film grain overlay — only dark mode, reduced-motion respected via CSS */}
      {isDarkTheme && (
        <div className="film-grain pointer-events-none fixed inset-0 z-[90]" aria-hidden="true" />
      )}

      <Navbar />

      <main className="flex-1">
        <section
          id="home"
          className="relative min-h-[70vh] md:min-h-[90vh] flex items-center py-16"
        >
          <Home />
        </section>

        {/* Section divider — cinematic gradient line */}
        <div className="mx-6 md:mx-16 lg:mx-24">
          <div
            className={`h-px ${
              isDarkTheme
                ? "bg-gradient-to-r from-transparent via-violet-500/10 to-transparent"
                : "bg-gradient-to-r from-transparent via-black/[0.06] to-transparent"
            }`}
          />
        </div>

        <section id="experience" className="py-12 md:py-20">
          <Experience />
        </section>

        <div className="mx-6 md:mx-16 lg:mx-24">
          <div
            className={`h-px ${
              isDarkTheme
                ? "bg-gradient-to-r from-transparent via-violet-500/10 to-transparent"
                : "bg-gradient-to-r from-transparent via-black/[0.06] to-transparent"
            }`}
          />
        </div>

        <section id="skills" className="py-12 md:py-20">
          <Skills />
        </section>

        <div className="mx-6 md:mx-16 lg:mx-24">
          <div
            className={`h-px ${
              isDarkTheme
                ? "bg-gradient-to-r from-transparent via-violet-500/10 to-transparent"
                : "bg-gradient-to-r from-transparent via-black/[0.06] to-transparent"
            }`}
          />
        </div>

        <section id="achievement" className="py-12 md:py-20">
          <Achievement />
        </section>

        <div className="mx-6 md:mx-16 lg:mx-24">
          <div
            className={`h-px ${
              isDarkTheme
                ? "bg-gradient-to-r from-transparent via-violet-500/10 to-transparent"
                : "bg-gradient-to-r from-transparent via-black/[0.06] to-transparent"
            }`}
          />
        </div>

        <section id="certification" className="py-12 md:py-20">
          <Certification />
        </section>

        {/* Projects section hidden — re-enable when non-Web3 projects are ready
        <div className="mx-6 md:mx-16 lg:mx-24">
          <div className={`h-px ${isDarkTheme ? "bg-gradient-to-r from-transparent via-violet-500/10 to-transparent" : "bg-gradient-to-r from-transparent via-black/[0.06] to-transparent"}`} />
        </div>

        <section id="project" className="py-12 md:py-20">
          <Project />
        </section>
        */}
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
