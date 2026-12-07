"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { certifications, achievements } from "@/utils/data/certifications";
import GlowCard from "../../helper/glow-card";
import { MotionReveal, StaggerGrid, StaggerCard } from "../../helper/reveal";
import {
  FaDatabase,
  FaUsers,
  FaBullhorn,
  FaShieldAlt,
  FaCode,
  FaAward,
  FaTrophy,
  FaMedal,
  FaRobot,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const iconMap = {
  ai: <FaRobot size={18} className="text-[#a855f7]" />,
  mern: <FaCode size={18} className="text-[#e9d5ff]" />,
  code: <FaCode size={18} className="text-[#a855f7]" />,
  cybersecurity: <FaShieldAlt size={18} className="text-[#e9d5ff]" />,
  data: <FaDatabase size={18} className="text-[#a855f7]" />,
  leadership: <FaUsers size={18} className="text-[#e9d5ff]" />,
  outreach: <FaBullhorn size={18} className="text-[#a855f7]" />,
};

const achievementIconMap = {
  trophy: <FaTrophy size={20} className="text-[#e9d5ff]" />,
  code: <FaCode size={20} className="text-[#a855f7]" />,
  medal: <FaMedal size={20} className="text-[#e9d5ff]" />,
};

export default function Certifications() {
  const [mobileTab, setMobileTab] = useState("honors");
  const sliderRef = useRef(null);

  const scrollSlider = (dir) => {
    if (!sliderRef.current) return;
    const width = sliderRef.current.clientWidth;
    sliderRef.current.scrollBy({
      left: dir * Math.max(300, width * 0.65),
      behavior: "smooth",
    });
  };

  return (
    <section id="certifications" className="py-6 lg:py-10 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
              Achievements &amp; Credentials
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              Honors, Coding &amp; Certifications
            </h2>
          </div>

          <div className="inline-flex md:hidden items-center p-1 rounded-full bg-[#12101b] border border-white/[0.08] self-start">
            <button
              onClick={() => setMobileTab("honors")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                mobileTab === "honors" ? "bg-[#a855f7] text-white" : "text-[#a1a1aa]"
              }`}
            >
              Honors ({achievements.length})
            </button>
            <button
              onClick={() => setMobileTab("certs")}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                mobileTab === "certs" ? "bg-[#a855f7] text-white" : "text-[#a1a1aa]"
              }`}
            >
              Certs ({certifications.length})
            </button>
          </div>
        </div>
      </MotionReveal>

      {/* MOBILE VIEW */}
      <div className="md:hidden">
        {mobileTab === "honors" ? (
          <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory pb-3 scrollbar-hide -mx-4 px-4">
            {achievements.map((item) => (
              <div key={item.id} className="w-[84vw] xs:w-[320px] shrink-0 snap-center flex">
                <GlowCard identifier={`m-ach-${item.id}`}>
                  <div className="p-4 flex flex-col justify-between h-full gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                          {achievementIconMap[item.icon] || <FaTrophy size={18} className="text-[#e9d5ff]" />}
                        </div>
                        <span className="text-[11px] font-semibold text-white bg-[#a855f7]/25 border border-[#a855f7]/45 px-2.5 py-0.5 rounded-full">
                          {item.metric}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white leading-snug mb-1">{item.title}</h3>
                      <p className="text-xs font-medium text-[#e9d5ff] mb-2">{item.subtitle}</p>
                      <p className="text-xs text-[#a1a1aa] leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex overflow-x-auto gap-4 snap-x snap-mandatory pb-3 scrollbar-hide -mx-4 px-4">
            {certifications.map((cert) => (
              <div key={cert.id} className="w-[82vw] xs:w-[310px] shrink-0 snap-center flex">
                <GlowCard identifier={`m-cert-${cert.id}`}>
                  <div className="p-4 flex flex-col justify-between h-full gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08]">
                          {iconMap[cert.icon] || <FaAward size={18} className="text-[#a855f7]" />}
                        </div>
                        <span className="text-[11px] font-medium text-[#e9d5ff] bg-[#a855f7]/15 border border-[#a855f7]/35 px-2.5 py-0.5 rounded-full">
                          {cert.institution}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white mb-1.5 leading-snug">{cert.title}</h4>
                      <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-3">{cert.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/[0.06]">
                      {cert.skills.map((s, idx) => (
                        <span key={idx} className="text-[11px] text-zinc-300 bg-white/[0.04] border border-white/[0.07] px-2.5 py-0.5 rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DESKTOP VIEW */}
      <div className="hidden md:block">
        <StaggerGrid className="grid grid-cols-3 gap-5 mb-8 glow-container">
          {achievements.map((item) => (
            <StaggerCard key={item.id} className="h-full">
              <GlowCard identifier={`achievement-${item.id}`}>
                <div className="p-5 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08]">
                        {achievementIconMap[item.icon] || <FaTrophy size={20} className="text-[#e9d5ff]" />}
                      </div>
                      <span className="text-[11px] font-semibold text-white bg-[#a855f7]/25 border border-[#a855f7]/45 px-3 py-0.5 rounded-full">
                        {item.metric}
                      </span>
                    </div>

                    <div className="text-[11px] font-medium text-[#a1a1aa] mb-0.5">
                      {item.badge}
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-[#e9d5ff] mb-2">
                      {item.subtitle}
                    </p>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </GlowCard>
            </StaggerCard>
          ))}
        </StaggerGrid>

        <div className="flex items-center justify-between gap-4 mb-4 px-1">
          <div className="flex items-center gap-2.5">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FaAward className="text-[#a855f7]" />
              <span>Verified Certifications ({certifications.length})</span>
            </h3>
            <span className="text-xs text-[#a1a1aa]">· Slide to explore</span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => scrollSlider(-1)}
              className="p-2 rounded-full bg-[#12101b] border border-white/[0.1] hover:border-[#a855f7]/50 text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Slide certifications left"
            >
              <FaChevronLeft size={12} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={() => scrollSlider(1)}
              className="p-2 rounded-full bg-[#12101b] border border-white/[0.1] hover:border-[#a855f7]/50 text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Slide certifications right"
            >
              <FaChevronRight size={12} />
            </motion.button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-5 snap-x snap-mandatory pb-3 scroll-smooth scrollbar-hide glow-container"
        >
          {certifications.map((cert) => (
            <div key={cert.id} className="w-[345px] shrink-0 snap-start flex">
              <GlowCard identifier={`certifications-${cert.id}`}>
                <div className="p-5 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] shrink-0">
                        {iconMap[cert.icon] || <FaAward size={18} className="text-[#a855f7]" />}
                      </div>
                      <span className="text-[11px] font-medium text-[#e9d5ff] bg-[#a855f7]/15 border border-[#a855f7]/35 px-2.5 py-0.5 rounded-full">
                        {cert.institution}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1.5 leading-snug">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed mb-4">
                      {cert.description}
                    </p>
                  </div>

                  <div className="border-t border-white/[0.06] pt-3 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] text-zinc-300 bg-white/[0.04] border border-white/[0.07] px-2.5 py-0.5 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlowCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
