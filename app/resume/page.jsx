import { personalData } from "@/utils/data/personal-data";
import { experiences } from "@/utils/data/experience";
import { projectsData } from "@/utils/data/projects-data";
import { educations } from "@/utils/data/educations";
import { achievements, certifications } from "@/utils/data/certifications";
import ResumeActions from "./print-button";

export const metadata = {
  title: "Resume | Cheepu Sai Vikas",
  description: "ATS-ready resume of Cheepu Sai Vikas — Python & Full-Stack Software Engineer.",
};

export default function ResumePage() {
  const flagshipProjects = projectsData.slice(0, 4);

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <ResumeActions />

      <div className="print-sheet rounded-2xl bg-[#12101b] border border-white/[0.1] p-6 sm:p-10 space-y-6 shadow-2xl">
        {/* Header */}
        <header className="border-b border-white/[0.1] pb-5 text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-white uppercase">
            {personalData.name}
          </h1>
          <p className="text-xs sm:text-sm font-mono text-slate-300 flex flex-wrap justify-center gap-x-3 gap-y-1">
            <span>{personalData.phone}</span>
            <span>•</span>
            <a href={`mailto:${personalData.email}`} className="text-primary hover:underline">
              {personalData.email}
            </a>
            <span>•</span>
            <a href={personalData.linkedIn} target="_blank" rel="noreferrer" className="text-primary hover:underline">
              linkedin.com/in/saivikascheepu
            </a>
            <span>•</span>
            <a href={personalData.github} target="_blank" rel="noreferrer" className="text-primary hover:underline">
              github.com/saivikas1278
            </a>
          </p>
        </header>

        {/* Summary */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Summary
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed">
            {personalData.description}
          </p>
        </section>

        {/* Experience */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Experience
          </h2>
          {experiences.slice(0, 2).map((exp) => (
            <div key={exp.id} className="space-y-1">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-sm font-bold text-white">{exp.title}</h3>
                <span className="text-xs font-mono text-slate-400">{exp.duration}</span>
              </div>
              <p className="text-xs italic text-slate-300">{exp.company}</p>
              <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
                {exp.highlights?.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section className="space-y-3">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Selected Projects
          </h2>
          {flagshipProjects.map((proj) => (
            <div key={proj.id} className="space-y-1">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-bold text-white">{proj.name}</h3>
                  {proj.demo && (
                    <a href={proj.demo} target="_blank" rel="noreferrer" className="text-xs font-mono text-primary hover:underline">
                      • Live Demo
                    </a>
                  )}
                  {proj.code && (
                    <a href={proj.code} target="_blank" rel="noreferrer" className="text-xs font-mono text-primary hover:underline">
                      • GitHub
                    </a>
                  )}
                </div>
                <span className="text-xs font-mono text-slate-400">{proj.year}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {proj.description}
              </p>
              <p className="text-[11px] font-mono text-slate-400">
                Stack: {proj.tools.join(", ")}
              </p>
            </div>
          ))}
        </section>

        {/* Technical Skills */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Technical Skills
          </h2>
          <div className="text-xs sm:text-sm text-slate-300 space-y-1">
            <p><strong className="text-white">Languages &amp; Core:</strong> Python (DSA), JavaScript, TypeScript, C, Java, Kotlin, OOPs, Linux / Bash</p>
            <p><strong className="text-white">Frameworks &amp; Web:</strong> FastAPI, React.js, Next.js, Node.js, Express.js, Tailwind CSS, HTML5, CSS3</p>
            <p><strong className="text-white">Databases &amp; AI:</strong> PostgreSQL, MongoDB (Atlas), Supabase, ChromaDB, SQLite, PyMuPDF, Google Gemini API</p>
            <p><strong className="text-white">Tools &amp; Platforms:</strong> Git, GitHub, Docker, Docker Compose, Postman, JIRA, Vercel, Render, Figma, Canva</p>
          </div>
        </section>

        {/* Education */}
        <section className="space-y-2">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Education
          </h2>
          {educations.map((edu) => (
            <div key={edu.id} className="flex flex-wrap justify-between items-baseline gap-2 text-xs sm:text-sm">
              <div>
                <span className="font-bold text-white">{edu.institution}</span>
                <span className="text-slate-300"> — {edu.title}</span>
              </div>
              <div className="font-mono text-slate-300">
                {edu.duration} | <strong className="text-white">{edu.score}</strong>
              </div>
            </div>
          ))}
        </section>

        {/* Achievements */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Achievements
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
            {achievements.map((ach) => (
              <li key={ach.id}>
                <strong className="text-white">{ach.title}:</strong> {ach.description}
              </li>
            ))}
          </ul>
        </section>

        {/* Certifications */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-primary border-b border-white/[0.08] pb-1">
            Certifications
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-300">
            {certifications.map((cert) => (
              <li key={cert.id}>
                <strong className="text-white">{cert.institution} — {cert.title}:</strong> {cert.description}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
