"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "@/utils/data/experience";
import { BsPersonWorkspace } from "react-icons/bs";
import { HiOutlineCheckCircle } from "react-icons/hi2";
import { MotionReveal } from "../../helper/reveal";

export default function Experience() {
  const [selectedId, setSelectedId] = useState(experiences[0]?.id || 1);
  if (!experiences.length) return null;

  const activeItem = experiences.find((e) => e.id === selectedId) || experiences[0];

  return (
    <section id="experience" className="py-8 lg:py-12 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-7">
          <div>
            <span className="text-xs font-mono text-violet-400 uppercase tracking-[0.14em]">
              {"// career_&_leadership"}
            </span>
            <h2 className="text-2xl font-extrabold text-white md:text-3xl mt-1">
              Experience &amp; Engineering Leadership
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-400 md:text-right">
            Select a role to inspect impact · Swipe on mobile
          </p>
        </div>
      </MotionReveal>

      {/* DESKTOP VIEW: Compact Master-Detail Interactive Split Inspector */}
      <MotionReveal delay={0.08} className="hidden md:grid grid-cols-12 gap-5 items-stretch">
        {/* Left Role Selector Rail */}
        <div className="col-span-5 flex flex-col gap-2.5">
          {experiences.map((item) => {
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`relative text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? "border-violet-400/50 bg-[#131022]/90"
                    : "border-white/[0.07] bg-[#0d0a18]/75 hover:border-white/20"
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="exp-active-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-gradient-to-b from-violet-400 to-fuchsia-400"
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-1 pl-1">
                  <span className="text-[11px] font-mono text-violet-300">
                    {item.duration}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] text-slate-300">
                    {item.type}
                  </span>
                </div>
                <div className="text-sm font-bold text-white pl-1 truncate">
                  {item.title}
                </div>
                <div className="text-xs text-slate-400 pl-1 truncate">
                  {item.company}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Detail Stage */}
        <div className="col-span-7 glass-card rounded-2xl p-6 bg-[#0d0a18]/95 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="flex flex-col justify-between h-full gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-xs font-mono text-violet-200 bg-violet-500/15 border border-violet-400/35 px-3 py-1 rounded-full">
                    {activeItem.duration}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 uppercase">
                    {activeItem.type}
                  </span>
                </div>

                <div className="flex items-start gap-3.5 mb-5">
                  <div className="text-violet-300 p-3 rounded-xl bg-violet-500/15 border border-violet-400/25 shrink-0">
                    <BsPersonWorkspace size={20} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white leading-snug">
                      {activeItem.title}
                    </h3>
                    <p className="text-sm font-medium text-fuchsia-300/90 mt-0.5">
                      {activeItem.company}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {activeItem.highlights?.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <HiOutlineCheckCircle
                        size={16}
                        className="text-violet-400 shrink-0 mt-1"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.07]">
                {activeItem.stack?.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </MotionReveal>

      {/* MOBILE VIEW: Compact Horizontal Snap-Swipe Cards */}
      <div className="flex md:hidden overflow-x-auto gap-4 snap-x snap-mandatory pb-3 scroll-smooth scrollbar-hide -mx-4 px-4">
        {experiences.map((item) => (
          <div
            key={item.id}
            className="w-[86vw] xs:w-[330px] shrink-0 snap-center glass-card rounded-2xl p-4 bg-[#0d0a18]/95 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-mono text-violet-300 bg-violet-500/15 border border-violet-400/30 px-2.5 py-0.5 rounded-full">
                  {item.duration}
                </span>
                <span className="text-[10px] font-mono text-slate-400">{item.type}</span>
              </div>
              <h3 className="text-base font-bold text-white leading-snug">{item.title}</h3>
              <p className="text-xs font-medium text-fuchsia-300/90 mb-3">{item.company}</p>
              <ul className="space-y-1.5">
                {item.highlights?.slice(0, 2).map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                    <HiOutlineCheckCircle size={14} className="text-violet-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/[0.06]">
              {item.stack?.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
