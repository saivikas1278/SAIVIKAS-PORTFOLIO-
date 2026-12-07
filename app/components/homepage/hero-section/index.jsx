"use client";

import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import {
  HiOutlineDocumentText,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiOutlineCommandLine,
  HiOutlineSparkles,
  HiOutlineArrowRight,
} from "react-icons/hi2";
import { toast } from "react-toastify";
import TiltCard from "../../helper/tilt-card";

const TYPING_ROLES = [
  "Python & Full-Stack Engineer",
  "AI & RAG Systems Builder",
  "MERN Stack Developer",
  "HackWithInfy R2 Qualifier",
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [cardMode, setCardMode] = useState("spotlight");
  const [copied, setCopied] = useState(false);

  const [cmdInput, setCmdInput] = useState("");
  const [terminalHistory, setTerminalHistory] = useState([
    { text: "saivikas-os v2.0 — interactive shell", type: "system" },
    { text: "Type 'help' for commands (skills, projects, awards...).", type: "system" },
  ]);
  const terminalBottomRef = useRef(null);
  const terminalInputRef = useRef(null);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      containerRef.current.style.setProperty("--x", `${e.clientX - rect.left}px`);
      containerRef.current.style.setProperty("--y", `${e.clientY - rect.top}px`);
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(personalData.email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    let timer;
    const currentRole = TYPING_ROLES[roleIndex];
    const typingSpeed = isDeleting ? 35 : 70;

    if (!isDeleting && displayedText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && displayedText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      }, 150);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentRole.slice(0, displayedText.length - 1)
            : currentRole.slice(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  useEffect(() => {
    if (terminalBottomRef.current) {
      terminalBottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalHistory]);

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    const cleanCmd = cmdInput.trim().toLowerCase();
    if (!cleanCmd) return;

    const newHistory = [
      ...terminalHistory,
      { text: `$ ${cmdInput}`, type: "command" },
    ];

    switch (cleanCmd) {
      case "help":
        newHistory.push({
          text: "Commands: about · experience · skills · projects · awards · education · contact · clear",
          type: "output",
        });
        break;
      case "experience":
        newHistory.push({
          text: "1. Full Stack Web Dev Intern @ ExcelR Edtech (May–Jul 2026)\n2. Video Graphic Designer @ Bhimavaram Digitals (Jul 2025–Jan 2026)\n3. Full-Stack Lead @ Smart Timetable System (2024–Present)",
          type: "output",
        });
        break;
      case "contact":
        newHistory.push({
          text: `${personalData.email} | github.com/saivikas1278`,
          type: "output",
        });
        break;
      case "about":
        newHistory.push({
          text: "Cheepu Sai Vikas — B.Tech CSIT '27 (7.93 CGPA). Building FastAPI + RAG AI & MERN apps.",
          type: "output",
        });
        break;
      case "skills":
        newHistory.push({
          text: "Python, FastAPI, React, Next.js, Node.js, TypeScript, ChromaDB, Gemini AI, Docker, MongoDB, PostgreSQL",
          type: "output",
        });
        break;
      case "projects":
        newHistory.push({
          text: "1. AI PDF Study Assistant (RAG)\n2. Eclipsera Premium E-Commerce\n3. Sports Asset & Finance Manager\n4. Explainable ML Task Allocator",
          type: "output",
        });
        break;
      case "awards":
      case "achievements":
        newHistory.push({
          text: "HackWithInfy R2 Qualifier · TCS CodeVita S13 · JNTUK Cricket '26 Finalist (VC)",
          type: "output",
        });
        break;
      case "education":
        newHistory.push({
          text: "SRKR B.Tech CSIT (7.93 CGPA) · Tirumala MPC (958/1000)",
          type: "output",
        });
        break;
      case "clear":
        setTerminalHistory([]);
        setCmdInput("");
        return;
      default:
        newHistory.push({ text: `Unknown: ${cleanCmd}. Try 'help'.`, type: "error" });
    }

    setTerminalHistory(newHistory);
    setCmdInput("");
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="spotlight-container relative pt-3 pb-6 lg:py-10"
    >
      <div className="spotlight-glow" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 24 }}
          className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* Mobile Spinning Halo Avatar */}
          <div className="relative mb-4 lg:hidden">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#a855f7] via-[#e9d5ff] to-[#9333ea] animate-spin-slow blur-[2px] opacity-90" />
            <div className="relative h-20 w-20 rounded-full overflow-hidden border-2 border-[#07060b] bg-[#12101b]">
              <Image
                src={personalData.profile || "/profile.png"}
                alt={personalData.name}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#e9d5ff] mb-3.5 bg-[#a855f7]/12 px-3.5 py-1.5 rounded-full border border-[#a855f7]/30">
            <HiOutlineSparkles size={14} className="text-[#a855f7]" />
            <span>Open to Full-Stack &amp; AI Engineer Roles · Class of 2027</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold leading-[1.03] text-white mb-3">
            Cheepu{" "}
            <span className="animate-gradient-text bg-gradient-to-r from-white via-[#e9d5ff] to-[#a855f7] bg-clip-text text-transparent">
              Sai Vikas
            </span>
          </h1>

          <div className="text-base sm:text-xl lg:text-2xl font-semibold text-[#e9d5ff]/90 mb-4 min-h-[1.75rem]">
            <span>{displayedText}</span>
            <span className="blink ml-0.5" />
          </div>

          <p className="text-[#a1a1aa] text-sm md:text-base mb-6 leading-relaxed max-w-xl">
            Engineering scalable <strong className="text-white font-semibold">Python (FastAPI)</strong>,{" "}
            <strong className="text-white font-semibold">RAG AI</strong>, and{" "}
            <strong className="text-white font-semibold">MERN Stack</strong> applications. Infosys HackWithInfy Round 2 qualifier &amp; JNTUK Cricket Finalist Vice Captain.
          </p>

          {/* Compact Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-5 w-full sm:w-auto">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-white text-sm font-semibold transition-all shadow-[0_8px_30px_-6px_rgba(168,85,247,0.7)]"
              >
                <span>Let&apos;s Collaborate</span>
                <HiOutlineArrowRight size={15} />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/[0.14] hover:border-[#a855f7]/60 bg-[#12101b] hover:bg-[#a855f7]/12 text-sm font-semibold text-white transition-all"
              >
                <HiOutlineDocumentText size={16} className="text-[#e9d5ff]" />
                <span>Resume PDF</span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Compact 2x2 Stats */}
          <div className="grid grid-cols-2 gap-2.5 w-full max-w-sm lg:hidden mb-4">
            {personalData.highlights.map((item) => (
              <div key={item.label} className="glass-card rounded-xl px-3 py-2.5 text-left">
                <div className="text-base font-bold text-white">{item.value}</div>
                <div className="text-[11px] text-[#e9d5ff] font-medium">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
            <Link
              href={personalData.github}
              target="_blank"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#12101b] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium text-[#a1a1aa] transition-all"
            >
              <BsGithub size={14} />
              <span>GitHub</span>
            </Link>
            <Link
              href={personalData.linkedIn}
              target="_blank"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#12101b] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium text-[#a1a1aa] transition-all"
            >
              <BsLinkedin size={14} />
              <span>LinkedIn</span>
            </Link>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#12101b] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium text-[#a1a1aa] transition-all cursor-pointer"
            >
              {copied ? (
                <HiOutlineCheck size={14} className="text-[#a855f7]" />
              ) : (
                <HiOutlineClipboardDocument size={14} />
              )}
              <span>{copied ? "Copied Email" : personalData.email}</span>
            </button>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (Desktop 3D Spotlight Card) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 24, delay: 0.08 }}
          className="hidden lg:block lg:col-span-5 w-full relative"
        >
          <TiltCard>
            <div className="absolute -inset-3 rounded-3xl bg-[#a855f7]/18 blur-2xl pointer-events-none" />
            <div className="relative glass-card rounded-3xl p-5 flex flex-col justify-between h-[390px] overflow-hidden">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a855f7] animate-pulse" />
                  <span className="text-xs font-semibold text-zinc-200">
                    Developer Spotlight
                  </span>
                </div>

                <div className="inline-flex p-0.5 rounded-full bg-[#07060b] border border-white/[0.1]">
                  <button
                    onClick={() => setCardMode("spotlight")}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      cardMode === "spotlight"
                        ? "bg-[#a855f7] text-white"
                        : "text-[#a1a1aa] hover:text-white"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setCardMode("shell")}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                      cardMode === "shell"
                        ? "bg-[#a855f7] text-white"
                        : "text-[#a1a1aa] hover:text-white"
                    }`}
                  >
                    <HiOutlineCommandLine size={12} />
                    <span>Shell</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {cardMode === "spotlight" ? (
                  <motion.div
                    key="spotlight"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex-1 flex flex-col justify-between pt-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#a855f7] via-[#e9d5ff] to-[#9333ea] animate-spin-slow blur-[2px] opacity-80" />
                        <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-[#07060b] bg-[#12101b]">
                          <Image
                            src={personalData.profile || "/profile.png"}
                            alt={personalData.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white leading-tight">
                          {personalData.name}
                        </h3>
                        <p className="text-xs text-[#e9d5ff] font-medium mt-0.5">
                          Python, AI &amp; Full-Stack Engineer
                        </p>
                        <p className="text-[11px] text-[#a1a1aa] mt-0.5">
                          SRKR Engineering College · Bhimavaram
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 my-3">
                      {personalData.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5"
                        >
                          <div className="text-lg font-bold text-white leading-tight">
                            {item.value}
                          </div>
                          <div className="text-[11px] text-[#e9d5ff] font-medium">
                            {item.label}
                          </div>
                          <div className="text-[10px] text-[#a1a1aa]">{item.sub}</div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#a1a1aa] pt-2 border-t border-white/[0.07]">
                      <span>Press ⌘K for quick navigation</span>
                      <span className="text-[#e9d5ff] font-medium">Ready to Ship</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="shell"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex-1 flex flex-col pt-3 font-mono text-xs overflow-hidden"
                    onClick={() => terminalInputRef.current?.focus()}
                  >
                    <div className="flex-1 overflow-y-auto space-y-1.5 pb-2">
                      {terminalHistory.map((item, idx) => (
                        <div
                          key={idx}
                          className={`whitespace-pre-wrap ${
                            item.type === "command"
                              ? "text-white font-semibold"
                              : item.type === "error"
                              ? "text-rose-400"
                              : item.type === "system"
                              ? "text-zinc-500"
                              : "text-[#e9d5ff]"
                          }`}
                        >
                          {item.text}
                        </div>
                      ))}
                      <div ref={terminalBottomRef} />
                    </div>

                    <form
                      onSubmit={handleTerminalSubmit}
                      className="flex items-center border-t border-white/[0.08] pt-2.5"
                    >
                      <span className="text-[#a855f7] mr-2 shrink-0">$</span>
                      <input
                        ref={terminalInputRef}
                        type="text"
                        value={cmdInput}
                        onChange={(e) => setCmdInput(e.target.value)}
                        placeholder="help, skills, projects..."
                        className="bg-transparent border-none outline-none text-white flex-1 min-w-0 font-mono text-xs placeholder:text-zinc-600"
                        autoFocus
                        autoComplete="off"
                        spellCheck="false"
                      />
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}
