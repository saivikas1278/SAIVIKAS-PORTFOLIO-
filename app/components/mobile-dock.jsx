"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
  HiOutlineHome,
  HiOutlineBriefcase,
  HiOutlineCodeBracket,
  HiOutlineRocketLaunch,
  HiOutlineDocumentText,
} from "react-icons/hi2";

const DOCK_ITEMS = [
  { id: "top", label: "Home", href: "/", icon: HiOutlineHome },
  { id: "hub", label: "Profile", href: "/#hub", icon: HiOutlineBriefcase },
  { id: "skills", label: "Stack", href: "/#skills", icon: HiOutlineCodeBracket },
  { id: "projects", label: "Builds", href: "/#projects", icon: HiOutlineRocketLaunch },
  { id: "resume", label: "CV", href: "/resume", icon: HiOutlineDocumentText },
];

export default function MobileDock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = ["hub", "skills", "projects", "certifications", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const onScroll = () => {
      if (window.scrollY < 160) setActive("top");
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden w-[92vw] max-w-sm no-print">
      <nav
        aria-label="Mobile Quick Dock"
        className="flex items-center justify-around px-2 py-2 rounded-2xl bg-[#12101b]/95 backdrop-blur-2xl border border-white/[0.1] shadow-[0_12px_40px_-8px_rgba(168,85,247,0.4)]"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-[#a855f7]/25 text-[#e9d5ff] border border-[#a855f7]/50"
                  : "text-[#a1a1aa] hover:text-white border border-transparent"
              }`}
            >
              <Icon size={18} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
