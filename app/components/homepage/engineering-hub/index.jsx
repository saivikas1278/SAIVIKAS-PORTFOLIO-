"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "@/utils/data/experience";
import { educations } from "@/utils/data/educations";
import { BsPersonWorkspace } from "react-icons/bs";
import { FaGraduationCap } from "react-icons/fa";
import {
  HiOutlineCheckCircle,
  HiOutlineCpuChip,
  HiOutlineSparkles,
  HiOutlineTrophy,
} from "react-icons/hi2";
import { MotionReveal } from "../../helper/reveal";

export default function EngineeringHub() {
  const [selectedExpId, setSelectedExpId] = useState(experiences[0]?.id || 1);
  const [mobileTab, setMobileTab] = useState("work");

  const activeExp = experiences.find((e) => e.id === selectedExpId) || experiences[0];

  return (
    <section id="hub" className="py-6 lg:py-10 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
              Engineering Hub
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              Experience, Story &amp; Academics
            </h2>
          </div>

          {/* Mobile Tab Switcher */}
          <div className="inline-flex md:hidden items-center p-1 rounded-full bg-[#12101b] border border-white/[0.09] self-start">
            {[
              { id: "work", label: "Work" },
              { id: "about", label: "About" },
              { id: "edu", label: "Education" },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setMobileTab(t.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  mobileTab === t.id ? "text-white" : "text-[#a1a1aa]"
                }`}
              >
                {mobileTab === t.id && (
                  <motion.span
                    layoutId="mobile-hub-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#a855f7]"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>
        </div>
      </MotionReveal>

      {/* DESKTOP VIEW */}
      <div className="hidden md:grid grid-cols-12 gap-5 items-stretch">
        <MotionReveal className="col-span-5 glass-card rounded-3xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#e9d5ff]">
              <HiOutlineSparkles size={15} className="text-[#a855f7]" />
              <span>Who I Am</span>
            </div>
            <h3 className="text-xl font-bold text-white leading-snug">
              Bridging Full-Stack Systems, AI Pipelines &amp; Product Craft
            </h3>
            <p className="text-sm text-[#a1a1aa] leading-relaxed">
              CSIT undergraduate at <strong className="text-white">SRKR Engineering College</strong> (Class of 2027). Across internships at{" "}
              <strong className="text-white">ExcelR Edtech</strong> and{" "}
              <strong className="text-white">Bhimavaram Digitals</strong>, I&apos;ve built resilient REST APIs, RAG document Q&amp;A engines, and high-precision UIs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <HiOutlineCpuChip size={18} className="text-[#a855f7] shrink-0" />
              <span className="text-xs text-zinc-200">
                <strong className="text-white">Python &amp; RAG:</strong> FastAPI, PyMuPDF, ChromaDB, Gemini, Docker
              </span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]">
              <HiOutlineTrophy size={18} className="text-[#e9d5ff] shrink-0" />
              <span className="text-xs text-zinc-200">
                <strong className="text-white">Competitive &amp; Sports:</strong> HackWithInfy R2 · CodeVita S13 · Cricket VC
              </span>
            </div>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08} className="col-span-7 glass-card rounded-3xl p-6 flex flex-col justify-between gap-5">
          <div className="flex flex-wrap gap-2 pb-4 border-b border-white/[0.08]">
            {experiences.map((item) => {
              const isSelected = item.id === selectedExpId;
              const shortLabel =
                item.company.split("(")[0].trim().split(" ").slice(0, 2).join(" ");
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedExpId(item.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                    isSelected
                      ? "text-white border-[#a855f7]/60"
                      : "bg-white/[0.03] border-white/[0.08] text-[#a1a1aa] hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hub-exp-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#a855f7]"
                    />
                  )}
                  <span className="relative z-10">{shortLabel}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.18 }}
              className="flex-1 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#a855f7]/15 border border-[#a855f7]/30 text-[#e9d5ff]">
                      <BsPersonWorkspace size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-snug">
                        {activeExp.title}
                      </h3>
                      <p className="text-xs font-medium text-[#e9d5ff]">{activeExp.company}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#e9d5ff] bg-[#a855f7]/15 border border-[#a855f7]/30 px-3 py-1 rounded-full shrink-0">
                    {activeExp.duration}
                  </span>
                </div>

                <ul className="space-y-2 mt-3">
                  {activeExp.highlights?.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#a1a1aa] leading-relaxed"
                    >
                      <HiOutlineCheckCircle size={16} className="text-[#a855f7] shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.07]">
                {activeExp.stack?.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </MotionReveal>

        <MotionReveal delay={0.12} className="col-span-12 grid grid-cols-2 gap-5">
          {educations.map((edu) => (
            <div
              key={edu.id}
              className="glass-card rounded-2xl p-5 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-2.5 rounded-xl bg-[#a855f7]/15 border border-[#a855f7]/30 text-[#e9d5ff] shrink-0">
                  <FaGraduationCap size={19} />
                </div>
                <div className="min-w-0">
                  <h4 className="text-sm font-bold text-white truncate">{edu.title}</h4>
                  <p className="text-xs text-[#a1a1aa] truncate">{edu.institution}</p>
                </div>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs font-bold text-white bg-[#a855f7]/25 border border-[#a855f7]/45 px-3 py-1 rounded-full">
                  {edu.score}
                </div>
                <div className="text-[11px] text-[#a1a1aa] mt-1">{edu.duration}</div>
              </div>
            </div>
          ))}
        </MotionReveal>
      </div>

      {/* MOBILE VIEW */}
      <div className="md:hidden">
        <AnimatePresence mode="wait">
          {mobileTab === "work" && (
            <motion.div
              key="m-work"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16 }}
              className="flex overflow-x-auto gap-3.5 snap-x snap-mandatory pb-2 scrollbar-hide -mx-4 px-4"
            >
              {experiences.map((item) => (
                <div
                  key={item.id}
                  className="w-[84vw] xs:w-[325px] shrink-0 snap-center glass-card rounded-2xl p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-medium text-[#e9d5ff] bg-[#a855f7]/15 border border-[#a855f7]/30 px-2.5 py-0.5 rounded-full">
                        {item.duration}
                      </span>
                      <span className="text-[11px] text-[#a1a1aa]">{item.type}</span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
                    <p className="text-xs font-medium text-[#e9d5ff] mb-2.5">{item.company}</p>
                    <ul className="space-y-1.5">
                      {item.highlights?.slice(0, 2).map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#a1a1aa]">
                          <HiOutlineCheckCircle size={14} className="text-[#a855f7] shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/[0.06]">
                    {item.stack?.slice(0, 4).map((t) => (
                      <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-zinc-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {mobileTab === "about" && (
            <motion.div
              key="m-about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16 }}
              className="glass-card rounded-2xl p-4 space-y-3"
            >
              <h3 className="text-base font-bold text-white">
                Full-Stack, RAG AI &amp; Product Builder
              </h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">
                CSIT undergraduate at <strong className="text-white">SRKR Engineering College</strong> (Class of 2027, 7.93 CGPA). Interned at <strong className="text-white">ExcelR Edtech</strong> and <strong className="text-white">Bhimavaram Digitals</strong>, qualified for <strong className="text-white">Infosys HackWithInfy R2</strong>, and captained JNTUK Cricket Finals as Vice Captain.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {["Python / FastAPI", "MERN Stack", "RAG / ChromaDB", "Docker", "Figma"].map((tag) => (
                  <span key={tag} className="text-[10px] px-2.5 py-1 rounded-full bg-[#a855f7]/15 border border-[#a855f7]/30 text-[#e9d5ff]">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          {mobileTab === "edu" && (
            <motion.div
              key="m-edu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.16 }}
              className="grid grid-cols-1 gap-3"
            >
              {educations.map((edu) => (
                <div key={edu.id} className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-white truncate">{edu.title}</h4>
                    <p className="text-xs text-[#a1a1aa] truncate">{edu.institution}</p>
                    <p className="text-[11px] text-[#a1a1aa] mt-0.5">{edu.duration}</p>
                  </div>
                  <span className="text-xs font-bold text-white bg-[#a855f7]/25 border border-[#a855f7]/45 px-3 py-1 rounded-full shrink-0">
                    {edu.score}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
