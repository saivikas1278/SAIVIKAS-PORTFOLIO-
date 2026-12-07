import { educations } from "@/utils/data/educations";
import { FaGraduationCap } from "react-icons/fa";
import GlowCard from "../../helper/glow-card";
import { MotionReveal, StaggerGrid, StaggerCard } from "../../helper/reveal";

export default function Education() {
  return (
    <section id="education" className="py-8 lg:py-12 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-mono text-violet-400 uppercase tracking-[0.14em]">
              {"// academic_credentials"}
            </span>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl mt-1">
              Education &amp; Academic Track
            </h2>
          </div>
          <span className="text-xs font-mono text-violet-300">
            B.Tech CSIT (7.93 CGPA) · MPC (958 / 1000)
          </span>
        </div>
      </MotionReveal>

      <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-5 glow-container">
        {educations.map((edu) => (
          <StaggerCard key={edu.id}>
            <GlowCard identifier={`education-${edu.id}`}>
              <div className="p-5 relative overflow-hidden h-full flex flex-col justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono text-violet-300 bg-violet-500/12 border border-violet-400/30 px-2.5 py-0.5 rounded-full">
                      {edu.duration}
                    </span>
                    {edu.score && (
                      <span className="text-xs font-mono font-bold text-white bg-violet-600/30 border border-violet-400/40 px-3 py-0.5 rounded-full">
                        {edu.score}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="text-violet-300 p-2.5 rounded-xl bg-violet-500/12 border border-violet-400/25 shrink-0">
                      <FaGraduationCap size={20} />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-0.5 leading-snug">
                        {edu.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300">{edu.institution}</p>
                    </div>
                  </div>
                </div>

                {edu.coursework && (
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </GlowCard>
          </StaggerCard>
        ))}
      </StaggerGrid>
    </section>
  );
}
