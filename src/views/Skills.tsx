import React from "react";
import { skillsList } from "@/utils/list";
import { useTheme } from "@/context/ThemeContext";
import { SectionHeading } from "@/components/ui/section-heading";
import { motion } from "framer-motion";
import { useCursorSpotlight } from "@/hooks/use-cursor-spotlight";

/** Single skill chip with hover/focus-visible border reveal and subtle scale. */
const SkillChip: React.FC<{
  name: string;
  logo: string;
  logoLight?: string;
  isDarkTheme: boolean;
}> = ({ name, logo, logoLight, isDarkTheme }) => {
  const { handleMouseMove } = useCursorSpotlight();

  return (
    <div
      onMouseMove={handleMouseMove}
      className={[
        "hover-surface card-spotlight flex items-center gap-3 px-4 py-3 rounded-xl border",
        isDarkTheme
          ? "bg-white/[0.03] border-transparent hover:bg-white/[0.05]"
          : "bg-white/80 border-transparent hover:shadow-md",
      ].join(" ")}
    >
      <img
        src={isDarkTheme ? logo : (logoLight || logo)}
        alt=""
        className="w-6 h-6 md:w-7 md:h-7 object-contain"
        loading="lazy"
        width={28}
        height={28}
      />
      <span
        className={`text-sm font-medium whitespace-nowrap ${
          isDarkTheme ? "text-zinc-300" : "text-zinc-700"
        }`}
      >
        {name}
      </span>
    </div>
  );
};

export const Skills: React.FC = () => {
  const { isDarkTheme } = useTheme();

  return (
    <div className="px-6 md:px-16 lg:px-24">
      <SectionHeading title="Skills" subtitle="Tech I work with" />

      <div className="mt-10 flex flex-col gap-10 max-w-5xl mx-auto">
        {skillsList.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: groupIndex * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col items-center gap-4"
          >
            {/* Category label */}
            <span
              className={`text-xs font-mono font-medium px-3 py-1.5 rounded-full border ${
                isDarkTheme
                  ? "text-violet-300 border-violet-500/20 bg-violet-500/10"
                  : "text-violet-600 border-violet-200 bg-violet-50"
              }`}
            >
              {group.category}
            </span>

            {/* Centered wrapping row of chips */}
            <div className="flex flex-wrap justify-center gap-4">
              {group.items.map((skill) => (
                <SkillChip
                  key={skill.name}
                  name={skill.name}
                  logo={skill.logo}
                  logoLight={"logoLight" in skill ? skill.logoLight : undefined}
                  isDarkTheme={isDarkTheme}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
