"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projectsData } from "@/utils/data/projects-data";
import ProjectCard from "./project-card";
import {
  FaChevronDown,
  FaChevronUp,
  FaChevronLeft,
  FaChevronRight,
  FaCode,
  FaExternalLinkAlt,
} from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { HiOutlineCpuChip, HiOutlineSquares2X2, HiOutlineViewColumns } from "react-icons/hi2";
import { MotionReveal } from "../../helper/reveal";

const CATEGORIES = ["All", "AI & RAG", "Full-Stack", "Systems & Mobile", "Frontend"];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 110 : -110,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -110 : 110,
    opacity: 0,
    scale: 0.97,
  }),
};

const Projects = ({ projects = [] }) => {
  const displayProjects = projects.length > 0 ? projects : projectsData;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [slideIndex, setSlideIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return displayProjects;
    return displayProjects.filter((p) => p.category === selectedCategory);
  }, [displayProjects, selectedCategory]);

  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  const safeSlideIdx = filteredProjects.length ? slideIndex % filteredProjects.length : 0;
  const currentSlideProject = filteredProjects[safeSlideIdx];

  const paginate = (newDir) => {
    if (!filteredProjects.length) return;
    setDirection(newDir);
    setSlideIndex((prev) => (prev + newDir + filteredProjects.length) % filteredProjects.length);
  };

  useEffect(() => {
    if (!activeProject) return;
    const onEsc = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [activeProject]);

  useEffect(() => {
    if (viewMode !== "slide" || activeProject || !filteredProjects.length) return;
    const onArrow = (e) => {
      if (e.key === "ArrowRight") {
        setDirection(1);
        setSlideIndex((prev) => (prev + 1) % filteredProjects.length);
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setSlideIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
      }
    };
    window.addEventListener("keydown", onArrow);
    return () => window.removeEventListener("keydown", onArrow);
  }, [viewMode, activeProject, filteredProjects.length]);

  return (
    <section id="projects" className="py-6 lg:py-10 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
              Selected Works
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              Featured Engineering Builds
            </h2>
          </div>
          <p className="text-xs text-[#a1a1aa]">
            Click <span className="text-[#e9d5ff] font-medium">Pipeline</span> to inspect system architecture
          </p>
        </div>
      </MotionReveal>

      {/* Filter Pills + Desktop View Switcher */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-6">
        <div className="flex overflow-x-auto max-w-full gap-1.5 pb-1 scrollbar-hide">
          {CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? displayProjects.length
                : displayProjects.filter((p) => p.category === category).length;
            const isActive = selectedCategory === category;

            return (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                  setSlideIndex(0);
                }}
                className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors duration-200 cursor-pointer border shrink-0 ${
                  isActive
                    ? "text-white border-[#a855f7]"
                    : "bg-[#12101b] border-white/[0.08] text-[#a1a1aa] hover:border-[#a855f7]/45 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#a855f7] shadow-[0_0_20px_-4px_rgba(168,85,247,0.6)]"
                  />
                )}
                <span className="relative z-10">{category}</span>
                <span
                  className={`relative z-10 text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-white/[0.06] text-[#a1a1aa]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Grid vs Slide Deck Switcher */}
        <div className="hidden md:inline-flex items-center p-1 rounded-full bg-[#12101b] border border-white/[0.08] shrink-0">
          <button
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#a855f7] text-white"
                : "text-[#a1a1aa] hover:text-white"
            }`}
          >
            <HiOutlineSquares2X2 size={14} />
            <span>Grid</span>
          </button>
          <button
            onClick={() => setViewMode("slide")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              viewMode === "slide"
                ? "bg-[#a855f7] text-white"
                : "text-[#a1a1aa] hover:text-white"
            }`}
          >
            <HiOutlineViewColumns size={14} />
            <span>Slide Deck</span>
          </button>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="flex md:hidden overflow-x-auto gap-4 snap-x snap-mandatory pb-3 scroll-smooth scrollbar-hide -mx-4 px-4">
        {filteredProjects.map((project, index) => (
          <div
            key={project.id || index}
            className="w-[84vw] xs:w-[325px] shrink-0 snap-center flex"
          >
            <ProjectCard project={project} onInspect={setActiveProject} />
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW */}
      <div className="hidden md:block">
        {viewMode === "grid" && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.id || index}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                    delay: Math.min(index, 5) * 0.04,
                  }}
                  whileHover={{ y: -4 }}
                  className="w-full flex"
                >
                  <ProjectCard project={project} onInspect={setActiveProject} />
                </motion.div>
              ))}
            </div>

            {filteredProjects.length > 6 && (
              <div className="flex justify-center mt-8">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setShowAll(!showAll)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] border border-white/[0.1] hover:border-[#a855f7]/50 hover:bg-[#a855f7]/12 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>
                    {showAll
                      ? "Show Fewer Projects"
                      : `View All ${filteredProjects.length} Projects`}
                  </span>
                  {showAll ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                </motion.button>
              </div>
            )}
          </>
        )}

        {viewMode === "slide" && currentSlideProject && (
          <div className="space-y-5">
            <div className="relative overflow-hidden rounded-3xl">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentSlideProject.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 280, damping: 28 }}
                  className="max-w-3xl mx-auto"
                >
                  <ProjectCard project={currentSlideProject} onInspect={setActiveProject} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => paginate(-1)}
                className="p-2.5 rounded-full bg-[#12101b] border border-white/[0.1] hover:border-[#a855f7]/50 text-white cursor-pointer"
                aria-label="Previous project"
              >
                <FaChevronLeft size={13} />
              </motion.button>

              <div className="flex items-center gap-2">
                {filteredProjects.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setDirection(idx > safeSlideIdx ? 1 : -1);
                      setSlideIndex(idx);
                    }}
                    aria-label={`Slide to ${p.name}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === safeSlideIdx
                        ? "w-7 bg-[#a855f7] shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                        : "w-2 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => paginate(1)}
                className="p-2.5 rounded-full bg-[#12101b] border border-white/[0.1] hover:border-[#a855f7]/50 text-white cursor-pointer"
                aria-label="Next project"
              >
                <FaChevronRight size={13} />
              </motion.button>

              <span className="text-xs font-medium text-[#a1a1aa] ml-2">
                {safeSlideIdx + 1} / {filteredProjects.length}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Architecture Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="w-full max-w-2xl rounded-3xl bg-[#12101b] border border-white/[0.12] shadow-[0_25px_80px_-15px_rgba(168,85,247,0.4)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-white/[0.08] bg-[#07060b] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#e9d5ff] uppercase tracking-wider">
                  <HiOutlineCpuChip size={16} className="text-[#a855f7]" />
                  <span>System Architecture Blueprint</span>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  className="p-1 text-[#a1a1aa] hover:text-white cursor-pointer"
                  aria-label="Close modal"
                >
                  <IoClose size={22} />
                </button>
              </div>

              <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#a855f7]/20 border border-[#a855f7]/35 text-[#e9d5ff]">
                      {activeProject.category}
                    </span>
                    <span className="text-xs text-[#a1a1aa]">
                      {activeProject.role} · {activeProject.year}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                    {activeProject.name}
                  </h3>
                  <p className="text-sm text-[#a1a1aa] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                {activeProject.architecture && (
                  <div className="space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#e9d5ff]">
                      Execution Pipeline
                    </div>
                    <div className="space-y-2">
                      {activeProject.architecture.map((step, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]"
                        >
                          <span className="h-6 w-6 rounded-md bg-[#a855f7] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                            0{i + 1}
                          </span>
                          <span className="text-xs sm:text-sm text-zinc-200">{step}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {activeProject.tools.map((tool, i) => (
                    <span
                      key={i}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap justify-end gap-3">
                  {activeProject.code && (
                    <a
                      href={activeProject.code}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.1] hover:border-[#a855f7]/45 text-xs font-semibold text-white transition-colors"
                    >
                      <FaCode size={13} className="text-[#a855f7]" />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                  {activeProject.demo && (
                    <a
                      href={activeProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-xs font-bold text-white transition-colors shadow-[0_0_20px_-4px_rgba(168,85,247,0.5)]"
                    >
                      <span>Launch Live Demo</span>
                      <FaExternalLinkAlt size={10} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
