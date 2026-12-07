import React from "react";
import { experienceList } from "@/utils/list";
import {
  groupAndSortExperience,
  type GroupedExperience,
} from "@/utils/sort-experience";
import { useTheme } from "@/context/ThemeContext";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCursorSpotlight } from "@/hooks/use-cursor-spotlight";
import { SURFACE_DARK, SURFACE_LIGHT } from "@/lib/surface-styles";
import { formatTenure } from "@/utils/period";
import { motion } from "framer-motion";
import { Building2, ExternalLink, MapPin } from "lucide-react";

/** Colorful employment type badge styles — each type has a distinctive color */
const typeColors: Record<string, { dark: string; light: string }> = {
  "Full-Time": {
    dark: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    light: "text-rose-600 bg-rose-50 border-rose-200",
  },
  Contract: {
    dark: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    light: "text-violet-600 bg-violet-50 border-violet-200",
  },
  Internship: {
    dark: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    light: "text-emerald-600 bg-emerald-50 border-emerald-200",
  },
  Freelance: {
    dark: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    light: "text-amber-600 bg-amber-50 border-amber-200",
  },
};

const RoleEntry: React.FC<{
  exp: (typeof experienceList)[number];
  isLast: boolean;
}> = ({ exp, isLast }) => {
  const { isDarkTheme } = useTheme();
  const colors = typeColors[exp.type] ?? typeColors.Contract;

  return (
    <div className={`relative flex gap-4 ${!isLast ? "pb-6" : ""}`}>
      {/* Mini timeline dot + line */}
      <div className="flex flex-col items-center pt-1.5">
        <div
          className={`w-2.5 h-2.5 rounded-full shrink-0 ring-4 ${
            isDarkTheme
              ? "bg-violet-500 ring-violet-500/10"
              : "bg-violet-400 ring-violet-400/10"
          }`}
        />
        {!isLast && (
          <div
            className={`w-px flex-1 mt-1.5 ${
              isDarkTheme ? "bg-white/[0.08]" : "bg-zinc-200"
            }`}
          />
        )}
      </div>

      {/* Role content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h4
              className={`text-sm md:text-[15px] font-semibold ${
                isDarkTheme ? "text-white" : "text-zinc-900"
              }`}
            >
              {exp.role}
            </h4>
            <span
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                isDarkTheme ? colors.dark : colors.light
              }`}
            >
              {exp.type}
            </span>
            <span
              className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${
                isDarkTheme
                  ? exp.location === "Remote"
                    ? "text-sky-400 bg-sky-500/10 border-sky-500/20"
                    : "text-orange-400 bg-orange-500/10 border-orange-500/20"
                  : exp.location === "Remote"
                  ? "text-sky-600 bg-sky-50 border-sky-200"
                  : "text-orange-600 bg-orange-50 border-orange-200"
              }`}
            >
              {exp.location}
            </span>
          </div>
          <span
            className={`text-[11px] font-mono whitespace-nowrap ${
              isDarkTheme ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            {exp.period}
          </span>
        </div>

        {/* Bullets — hidden while a role has no achievements yet */}
        {exp.jobdesc.length > 0 && (
          <ul className="mt-2.5 space-y-1.5">
            {exp.jobdesc.map((job, i) => (
              <li
                key={i}
                className={`text-[12.5px] md:text-[13px] leading-relaxed pl-4 relative before:absolute before:left-0 before:top-[7px] before:w-1.5 before:h-1.5 before:rounded-full ${
                  isDarkTheme
                    ? "text-zinc-400 before:bg-violet-500/50"
                    : "text-zinc-500 before:bg-violet-400/50"
                }`}
              >
                {job}
              </li>
            ))}
          </ul>
        )}

        {/* Report link */}
        {"reportUrl" in exp && exp.reportUrl && (
          <a
            href={exp.reportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 mt-2.5 text-[12px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-violet-500 rounded ${
              isDarkTheme
                ? "text-violet-400 hover:text-violet-300"
                : "text-violet-600 hover:text-violet-700"
            }`}
          >
            View research report
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        )}

        {/* Skills — hidden while a role has no skills listed yet */}
        {exp.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {exp.skills.map((skill, i) => (
              <span
                key={i}
                className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                  isDarkTheme
                    ? "bg-white/[0.04] text-zinc-400 border border-white/[0.06]"
                    : "bg-zinc-100 text-zinc-500 border border-zinc-200"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const CompanyGroup: React.FC<{
  group: GroupedExperience;
  index: number;
}> = ({ group, index }) => {
  const { isDarkTheme } = useTheme();
  const { handleMouseMove } = useCursorSpotlight();
  const tenure = formatTenure(group.roles.map((role) => role.period));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      className={`hover-surface card-spotlight rounded-2xl p-5 md:p-7 ${
        isDarkTheme ? SURFACE_DARK : SURFACE_LIGHT
      }`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      {/* Company header */}
      <div className="relative z-10 flex items-center gap-3 mb-5">
        <div
          className={`flex items-center justify-center w-10 h-10 rounded-xl shrink-0 ${
            isDarkTheme
              ? "bg-violet-500/10 border border-violet-500/20"
              : "bg-violet-50 border border-violet-200"
          }`}
        >
          <Building2
            size={18}
            className={isDarkTheme ? "text-violet-400" : "text-violet-500"}
            aria-hidden="true"
          />
        </div>
        <div>
          <h3
            className={`text-sm md:text-base font-semibold ${
              isDarkTheme ? "text-white" : "text-zinc-900"
            }`}
          >
            {group.company}
          </h3>
          <div
            className={`flex items-center gap-1 text-xs ${
              isDarkTheme ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            <MapPin size={11} aria-hidden="true" />
            <span>{group.country}</span>
            {tenure && (
              <>
                <span aria-hidden="true">·</span>
                <span>{tenure}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Roles list */}
      <div className="relative z-10 pl-1">
        {group.roles.map((exp, i) => (
          <RoleEntry
            key={i}
            exp={exp}
            isLast={i === group.roles.length - 1}
          />
        ))}
      </div>
    </motion.div>
  );
};

export const Experience: React.FC = () => {
  const grouped = groupAndSortExperience(experienceList);

  return (
    <div className="px-6 md:px-16 lg:px-24">
      <SectionHeading title="Experience" subtitle="Where I've worked" />

      <div className="max-w-3xl mx-auto mt-10 flex flex-col gap-5">
        {grouped.map((group, index) => (
          <CompanyGroup key={group.company} group={group} index={index} />
        ))}
      </div>
    </div>
  );
};
