"use client";

import { skillsImage } from "@/utils/skill-image";
import Image from "next/image";

const ROW_ONE = [
  { name: "Python", key: "Python" },
  { name: "FastAPI", key: "FastAPI" },
  { name: "React", key: "React" },
  { name: "Next.js", key: "Next JS" },
  { name: "Node.js", key: "Node JS" },
  { name: "TypeScript", key: "TypeScript" },
  { name: "Tailwind CSS", key: "Tailwind" },
  { name: "Docker", key: "Docker" },
  { name: "PostgreSQL", key: "PostgreSQL" },
  { name: "MongoDB", key: "MongoDB" },
];

const ROW_TWO = [
  { name: "Google Gemini AI", key: "Python" },
  { name: "ChromaDB RAG", key: "Python" },
  { name: "Kotlin", key: "Kotlin" },
  { name: "JavaScript", key: "JavaScript" },
  { name: "Java", key: "Java" },
  { name: "C", key: "C" },
  { name: "SQLite", key: "SQLite" },
  { name: "Git & GitHub", key: "Git" },
  { name: "Linux / Bash", key: "Linux" },
  { name: "Figma", key: "Figma" },
];

function MarqueeChip({ item }) {
  const img = skillsImage(item.key);
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12101b]/95 border border-white/[0.08] hover:border-[#a855f7]/50 hover:bg-[#a855f7]/10 transition-colors shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
      <div className="h-4 w-4 relative flex items-center justify-center shrink-0">
        {img?.src ? (
          <Image src={img.src} alt={item.name} width={16} height={16} className="object-contain" />
        ) : (
          <span className="text-[10px] font-bold text-[#e9d5ff]">{item.name.slice(0, 2)}</span>
        )}
      </div>
      <span className="text-xs font-medium text-zinc-200 whitespace-nowrap">{item.name}</span>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <section aria-label="Technology Stack Ribbon" className="py-4 relative overflow-hidden">
      <div className="relative flex flex-col gap-3 marquee-mask">
        <div className="marquee-track flex w-max gap-3 hover:[animation-play-state:paused]">
          {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
            <MarqueeChip key={`r1-${idx}`} item={item} />
          ))}
        </div>

        <div className="marquee-track-reverse flex w-max gap-3 hover:[animation-play-state:paused]">
          {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
            <MarqueeChip key={`r2-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
