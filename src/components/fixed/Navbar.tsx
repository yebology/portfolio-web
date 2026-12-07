import { navList } from "@/utils/list";
import { useTheme } from "@/context/ThemeContext";
import { Moon, Sun, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect, useState } from "react";

const SCROLL_THRESHOLD = 20;

export const Navbar: React.FC = () => {
  const { isDarkTheme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
      const sections = navList.map((item) => item.sectionId);
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollToSection = (sectionId: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 300);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ${
          scrolled
            ? isDarkTheme
              ? "bg-black/70 backdrop-blur-2xl border-b border-white/[0.04] shadow-lg shadow-black/20"
              : "bg-white/70 backdrop-blur-2xl border-b border-black/[0.04] shadow-lg shadow-black/5"
            : ""
        }`}
      >
        <div className="flex justify-between py-4 items-center mx-6 md:mx-16 lg:mx-24">
          {/* Logo */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-bold text-lg cursor-pointer font-mono tracking-tight focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
            onClick={() => scrollToSection("home")}
            aria-label="Go to home"
          >
            <span className="text-gradient-cinematic font-display">yobz</span>
            <span className={isDarkTheme ? "text-zinc-500" : "text-zinc-400"}>
              .io
            </span>
          </motion.button>

          {/* Desktop nav — pill bar */}
          <div className="hidden md:flex">
            <div
              className={`flex items-center gap-1 p-1.5 rounded-full border backdrop-blur-md ${
                isDarkTheme
                  ? "border-white/[0.06] bg-white/[0.03]"
                  : "border-black/[0.06] bg-black/[0.02]"
              }`}
            >
              {navList.map((value) => (
                <button
                  key={value.sectionId}
                  onClick={() => scrollToSection(value.sectionId)}
                  className="relative cursor-pointer rounded-full px-4 py-1.5 text-sm transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  {activeSection === value.sectionId && (
                    <motion.div
                      layoutId="navPill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 shadow-md shadow-violet-500/20"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      activeSection === value.sectionId
                        ? "text-white font-medium"
                        : isDarkTheme
                        ? "text-zinc-400 hover:text-zinc-200"
                        : "text-zinc-500 hover:text-zinc-800"
                    }`}
                  >
                    {value.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Right side: theme toggle + hamburger */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`rounded-full p-2.5 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 ${
                isDarkTheme
                  ? "bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08]"
                  : "bg-black/[0.03] hover:bg-black/[0.06] border border-black/[0.06]"
              }`}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDarkTheme ? (
                  <motion.div
                    key="moon"
                    initial={{ rotate: -90, opacity: 0, scale: 0 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon size={16} aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun size={16} aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Hamburger — mobile only */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`md:hidden rounded-full p-2.5 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 ${
                isDarkTheme
                  ? "bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08]"
                  : "bg-black/[0.03] hover:bg-black/[0.06] border border-black/[0.06]"
              }`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <AnimatePresence mode="wait">
                {menuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0, scale: 0 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={16} aria-hidden="true" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0, scale: 0 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={16} aria-hidden="true" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 md:hidden bg-black/50 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className={`fixed top-[68px] left-4 right-4 z-50 md:hidden rounded-2xl border overflow-hidden ${
                isDarkTheme
                  ? "bg-black/90 backdrop-blur-2xl border-white/[0.08]"
                  : "bg-white/90 backdrop-blur-2xl border-black/[0.08]"
              }`}
            >
              <nav className="flex flex-col p-3 gap-1">
                {navList.map((item, i) => {
                  const isActive = activeSection === item.sectionId;
                  return (
                    <motion.button
                      key={item.sectionId}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => scrollToSection(item.sectionId)}
                      className={`relative w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-violet-500 ${
                        isActive
                          ? isDarkTheme
                            ? "bg-violet-600/20 text-violet-300"
                            : "bg-violet-50 text-violet-700"
                          : isDarkTheme
                          ? "text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-200"
                          : "text-zinc-500 hover:bg-black/[0.04] hover:text-zinc-800"
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="mobileMenuActive"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-violet-500"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                      <span className="pl-2">{item.title}</span>
                    </motion.button>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
