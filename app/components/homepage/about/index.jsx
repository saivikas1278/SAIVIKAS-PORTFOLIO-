import { personalData } from "@/utils/data/personal-data";
import Image from "next/image";
import { RiCpuLine, RiTeamLine, RiSparklingLine } from "react-icons/ri";
import { MotionReveal } from "../../helper/reveal";
import TiltCard from "../../helper/tilt-card";

export default function AboutSection() {
  return (
    <section id="about" className="py-8 lg:py-12 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
        <MotionReveal className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <span className="text-xs font-mono text-violet-400 uppercase tracking-[0.14em]">
              {"// engineering_profile"}
            </span>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl">
              Architecting Full-Stack &amp; AI Systems That Ship
            </h2>
          </div>

          <p className="text-slate-300 text-sm md:text-base leading-relaxed">
            Final-year <strong className="text-white">CSIT undergraduate</strong> at{" "}
            <strong className="text-white">SRKR Engineering College</strong> (CGPA{" "}
            <span className="text-violet-300 font-mono font-semibold">7.93</span>). I build end-to-end systems combining{" "}
            <strong className="text-white">Python (FastAPI), React, Next.js, Node.js, and Docker</strong> with RAG pipelines powered by{" "}
            <strong className="text-white">ChromaDB &amp; Gemini API</strong>—backed by internships at{" "}
            <strong className="text-white">ExcelR Edtech</strong> and <strong className="text-white">Bhimavaram Digitals</strong>,{" "}
            <strong className="text-white">Infosys HackWithInfy Round 2</strong> qualification, and{" "}
            <strong className="text-white">JNTUK 2026 Cricket Finals</strong> leadership as Vice Captain.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl bg-[#0d0a18] border border-white/[0.08] p-3.5 hover:border-violet-400/40 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <RiCpuLine className="text-violet-400 shrink-0" size={17} />
                <h3 className="text-xs font-bold text-white">Full-Stack &amp; AI</h3>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">
                FastAPI RAG, MERN platforms &amp; Dockerized microservices.
              </p>
            </div>
            <div className="rounded-xl bg-[#0d0a18] border border-white/[0.08] p-3.5 hover:border-violet-400/40 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <RiSparklingLine className="text-fuchsia-400 shrink-0" size={17} />
                <h3 className="text-xs font-bold text-white">Product &amp; UI</h3>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">
                Tailwind/React interfaces, Figma specs &amp; GenAI workflows.
              </p>
            </div>
            <div className="rounded-xl bg-[#0d0a18] border border-white/[0.08] p-3.5 hover:border-violet-400/40 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <RiTeamLine className="text-indigo-400 shrink-0" size={17} />
                <h3 className="text-xs font-bold text-white">Team Leadership</h3>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">
                HackWithInfy R2 solver, Sigma Fest &amp; Cricket Vice Captain.
              </p>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="lg:col-span-5 w-full">
          <TiltCard className="h-full">
            <div className="glass-card rounded-2xl p-5 space-y-4 bg-[#0d0a18]/90 h-full flex flex-col justify-between">
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-violet-400/45 shrink-0 bg-[#131022]">
                  <Image
                    src={personalData.profile || "/profile.png"}
                    alt={personalData.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base leading-snug">
                    {personalData.name}
                  </h3>
                  <span className="text-[11px] font-mono text-violet-300">
                    {personalData.designation}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 font-mono text-[11px] border-y border-white/[0.08] py-3.5">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-400">[college]</span>
                  <span className="text-white text-right">SRKR Engineering College</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-400">[academics]</span>
                  <span className="text-violet-300 font-bold text-right">7.93 CGPA · 958/1000 MPC</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-400">[internships]</span>
                  <span className="text-white text-right">ExcelR · Bhimavaram Digitals</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-slate-400">[location]</span>
                  <span className="text-white text-right">Bhimavaram, AP, India</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {["DSA & OOPs", "REST APIs", "TDD", "Docker", "CI/CD"].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </MotionReveal>
      </div>
    </section>
  );
}
