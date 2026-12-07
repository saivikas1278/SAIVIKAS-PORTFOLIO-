"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { personalData } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import { toast } from "react-toastify";
import {
  HiOutlineMagnifyingGlass,
  HiOutlineDocumentText,
  HiOutlineClipboardDocument,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineCommandLine,
} from "react-icons/hi2";

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const router = useRouter();

  const commands = useMemo(() => {
    const navItems = [
      { id: "nav-hub", group: "Navigate", label: "About, Experience & Education Hub", hint: "#hub", action: () => router.push("/#hub") },
      { id: "nav-skills", group: "Navigate", label: "Skills & Live Code Studio", hint: "#skills", action: () => router.push("/#skills") },
      { id: "nav-projects", group: "Navigate", label: "Featured Engineering Builds", hint: "#projects", action: () => router.push("/#projects") },
      { id: "nav-cred", group: "Navigate", label: "Honors & Certifications", hint: "#certifications", action: () => router.push("/#certifications") },
      { id: "nav-gh", group: "Navigate", label: "GitHub Shipping Velocity", hint: "#github", action: () => router.push("/#github") },
      { id: "nav-contact", group: "Navigate", label: "Contact & Direct Channels", hint: "#contact", action: () => router.push("/#contact") },
    ];

    const actionItems = [
      {
        id: "act-resume",
        group: "Actions",
        label: "Open ATS Resume (Print / Save PDF)",
        hint: "/resume",
        icon: "doc",
        action: () => router.push("/resume"),
      },
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${personalData.email})`,
        hint: "Clipboard",
        icon: "copy",
        action: () => {
          navigator.clipboard?.writeText(personalData.email);
          toast.success("Email copied to clipboard!");
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile (@saivikas1278)",
        hint: "External",
        icon: "ext",
        action: () => window.open(personalData.github, "_blank", "noopener,noreferrer"),
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile (saivikascheepu)",
        hint: "External",
        icon: "ext",
        action: () => window.open(personalData.linkedIn, "_blank", "noopener,noreferrer"),
      },
    ];

    const projectItems = projectsData.slice(0, 6).map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.name,
      hint: p.demo ? "Live Demo" : "GitHub",
      icon: "ext",
      action: () => window.open(p.demo || p.code, "_blank", "noopener,noreferrer"),
    }));

    return [...actionItems, ...navItems, ...projectItems];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => {
        setQuery("");
        setSelectedIndex(0);
        inputRef.current?.focus();
      }, 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/75 backdrop-blur-sm no-print"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="w-full max-w-xl rounded-2xl bg-[#12101b] border border-white/[0.12] shadow-[0_25px_80px_-15px_rgba(168,85,247,0.35)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08] bg-[#07060b]">
              <HiOutlineMagnifyingGlass size={18} className="text-[#a855f7] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, open resume, copy email, launch project..."
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
              />
              <button
                onClick={onClose}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-[#a1a1aa] hover:text-white cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#a1a1aa]">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        item.action();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#a855f7]/20 border border-[#a855f7]/45 text-white"
                          : "border border-transparent text-zinc-300 hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="text-[#a855f7] shrink-0">
                          {item.icon === "doc" ? (
                            <HiOutlineDocumentText size={16} />
                          ) : item.icon === "copy" ? (
                            <HiOutlineClipboardDocument size={16} />
                          ) : item.icon === "ext" ? (
                            <HiOutlineArrowTopRightOnSquare size={16} />
                          ) : (
                            <HiOutlineCommandLine size={16} />
                          )}
                        </span>
                        <div className="truncate">
                          <span className="text-xs sm:text-sm font-medium">{item.label}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] uppercase tracking-wider text-zinc-500">
                          {item.group}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] text-[#e9d5ff]">
                          {item.hint}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/[0.07] bg-[#07060b] flex items-center justify-between text-[10px] text-zinc-500">
              <span>↑↓ Navigate · ↵ Select</span>
              <span className="text-[#e9d5ff]">Cheepu Sai Vikas · Quick Palette</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
