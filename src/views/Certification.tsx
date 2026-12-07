import { certificationList } from "@/utils/list";
import { useTheme } from "@/context/ThemeContext";
import { SectionHeading } from "@/components/ui/section-heading";
import { StaggerContainer, StaggerItem } from "@/components/ui/animated-section";
import { useCursorSpotlight } from "@/hooks/use-cursor-spotlight";
import { ExternalLink } from "lucide-react";
import React from "react";

const CertCard: React.FC<{
  cert: (typeof certificationList)[number];
  isDarkTheme: boolean;
}> = ({ cert, isDarkTheme }) => {
  const { handleMouseMove } = useCursorSpotlight();

  return (
    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      className={`hover-surface card-spotlight relative group block p-6 md:p-8 rounded-2xl text-center overflow-hidden h-full focus-visible:ring-2 focus-visible:ring-violet-500 ${
        isDarkTheme
          ? "bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05]"
          : "bg-white/80 border border-black/[0.06] hover:shadow-md"
      }`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />

      <div className="relative z-10 flex flex-col items-center">
        <img
          src={cert.badge}
          alt={`${cert.name} badge`}
          className="w-28 h-28 md:w-36 md:h-36 object-contain mb-5"
          loading="lazy"
          width={144}
          height={144}
        />
        <h3
          className={`font-semibold text-sm md:text-base mb-2 font-display ${
            isDarkTheme ? "text-white" : "text-zinc-900"
          }`}
        >
          {cert.name}
        </h3>
        <p
          className={`text-xs mb-1 ${
            isDarkTheme ? "text-zinc-500" : "text-zinc-400"
          }`}
        >
          {cert.issuer}
        </p>
        <p
          className={`text-[11px] font-mono ${
            isDarkTheme ? "text-zinc-600" : "text-zinc-400"
          }`}
        >
          {cert.issued} → {cert.expires}
        </p>
        <span
          className={`mt-4 inline-flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-full transition-colors ${
            isDarkTheme
              ? "bg-violet-600/10 text-violet-300 border border-violet-500/20 group-hover:bg-violet-600/20 group-hover:border-violet-500/40"
              : "bg-violet-50 text-violet-600 border border-violet-200 group-hover:bg-violet-100"
          }`}
        >
          View Credential <ExternalLink size={10} aria-hidden="true" />
        </span>
      </div>
    </a>
  );
};

export const Certification: React.FC = () => {
  const { isDarkTheme } = useTheme();

  return (
    <div className="px-6 md:px-16 lg:px-24">
      <SectionHeading title="Certifications" subtitle="Credentials" />

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-4xl mx-auto">
        {certificationList.map((cert, index) => (
          <StaggerItem key={index}>
            <CertCard cert={cert} isDarkTheme={isDarkTheme} />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
};
