import * as React from "react";
import { FaCode, FaExternalLinkAlt } from "react-icons/fa";
import { HiOutlineSparkles, HiOutlineCpuChip } from "react-icons/hi2";

function ProjectVisualHeader({ category, featured, name }) {
  const cat = (category || "").toLowerCase();
  const gradId = React.useId();

  return (
    <div className="relative h-20 md:h-24 w-full overflow-hidden border-b border-white/[0.07] bg-gradient-to-br from-[#191428] via-[#12101b] to-[#1e1633]">
      <div
        className={`absolute -top-6 -right-6 w-36 h-36 rounded-full blur-2xl pointer-events-none ${
          featured ? "bg-[#a855f7]/25" : "bg-[#a855f7]/15"
        }`}
      />
      <div className="absolute -bottom-8 -left-6 w-32 h-32 rounded-full bg-[#e9d5ff]/10 blur-2xl pointer-events-none" />

      {cat.includes("ai") ? (
        <svg className="absolute inset-0 w-full h-full opacity-60" viewBox="0 0 360 96" fill="none">
          <path d="M30 68 C90 22, 150 74, 210 34 C260 4, 300 60, 338 28" stroke={`url(#${gradId})`} strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="30" cy="68" r="4" fill="#e9d5ff" />
          <circle cx="120" cy="48" r="5" fill="#a855f7" />
          <circle cx="210" cy="34" r="6" fill="#e9d5ff" />
          <circle cx="338" cy="28" r="4" fill="#a855f7" />
          <rect x="255" y="52" width="72" height="22" rx="6" fill="rgba(168,85,247,0.18)" stroke="rgba(233,213,255,0.35)" />
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="360" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#e9d5ff" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
          </defs>
        </svg>
      ) : cat.includes("systems") ? (
        <svg className="absolute inset-0 w-full h-full opacity-55" viewBox="0 0 360 96" fill="none">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((col) =>
            [0, 1, 2].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={190 + col * 19}
                y={22 + row * 19}
                width="13"
                height="13"
                rx="3"
                fill={(col + row) % 3 === 0 ? "#a855f7" : "rgba(233,213,255,0.16)"}
              />
            ))
          )}
        </svg>
      ) : (
        <svg className="absolute inset-0 w-full h-full opacity-55" viewBox="0 0 360 96" fill="none">
          <rect x="200" y="18" width="136" height="60" rx="8" fill="rgba(168,85,247,0.12)" stroke="rgba(233,213,255,0.25)" />
          <rect x="212" y="30" width="46" height="8" rx="4" fill="#a855f7" />
          <rect x="212" y="46" width="110" height="6" rx="3" fill="rgba(255,255,255,0.16)" />
          <rect x="212" y="58" width="84" height="6" rx="3" fill="rgba(255,255,255,0.09)" />
          <path d="M24 72 L56 54 L88 62 L124 34 L160 44" stroke="#e9d5ff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      <div className="relative z-10 h-full px-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-[#07060b]/90 border border-white/[0.15] flex items-center justify-center text-xs font-bold text-[#e9d5ff] shadow-lg">
            {name
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </div>
          {featured ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white bg-[#a855f7] border border-white/20 px-2.5 py-0.5 rounded-full">
              <HiOutlineSparkles size={11} />
              <span>Flagship</span>
            </span>
          ) : (
            <span className="text-[11px] font-medium text-[#e9d5ff] bg-[#07060b]/80 border border-white/15 px-2.5 py-0.5 rounded-full">
              {category || "Project"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, onInspect }) {
  const { name, year, category, featured, description, architecture, tools, role, code, demo } =
    project;

  return (
    <article className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between w-full h-full group">
      <ProjectVisualHeader category={category} featured={featured} name={name} />

      <div className="p-4 md:p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#a1a1aa]">
            <span className="truncate font-medium">{role}</span>
            {year && <span className="shrink-0 text-[#e9d5ff] font-medium">{year}</span>}
          </div>
          <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-[#e9d5ff] transition-colors duration-200 leading-snug">
            {name}
          </h3>
          <p className="text-xs md:text-sm text-[#a1a1aa] leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {tools.slice(0, 5).map((tool, idx) => (
            <span
              key={idx}
              className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
            >
              {tool}
            </span>
          ))}
          {tools.length > 5 && (
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#a855f7]/15 text-[#e9d5ff]">
              +{tools.length - 5}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3.5">
            {code && (
              <a
                href={code}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#a1a1aa] hover:text-white transition-colors"
              >
                <FaCode size={13} className="text-[#a855f7]" />
                <span>Code</span>
              </a>
            )}

            {architecture && architecture.length > 0 && onInspect && (
              <button
                type="button"
                onClick={() => onInspect(project)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e9d5ff] hover:text-white transition-colors cursor-pointer"
              >
                <HiOutlineCpuChip size={14} className="text-[#a855f7]" />
                <span>Pipeline</span>
              </button>
            )}
          </div>

          {demo ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#a855f7]/18 border border-[#a855f7]/40 hover:bg-[#a855f7] hover:text-white text-xs font-semibold text-[#e9d5ff] transition-all duration-200 active:scale-95"
            >
              <span>Live</span>
              <FaExternalLinkAlt size={9} />
            </a>
          ) : (
            <span className="text-[11px] text-zinc-500 px-2.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
              Repo Build
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
