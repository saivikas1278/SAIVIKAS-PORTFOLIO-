"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import { HiOutlineDocumentText, HiOutlineMagnifyingGlass } from "react-icons/hi2";
import CommandPalette from "./command-palette";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  useEffect(() => {
    const sections = ["hub", "skills", "projects", "certifications", "github", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { root: null, rootMargin: "-30% 0px -50% 0px", threshold: 0.1 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: "Profile & Work", href: "/#hub", id: "hub" },
    { label: "Skills", href: "/#skills", id: "skills" },
    { label: "Projects", href: "/#projects", id: "projects" },
    { label: "Honors", href: "/#certifications", id: "certifications" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pt-3 pointer-events-none no-print">
        <nav
          className={`pointer-events-auto transition-all duration-300 w-full ${
            scrolled
              ? "max-w-5xl rounded-full bg-[#12101b]/90 backdrop-blur-2xl border border-white/[0.1] px-4 sm:px-6 py-2 shadow-[0_12px_40px_-10px_rgba(168,85,247,0.28)]"
              : "max-w-[90rem] rounded-2xl bg-transparent px-2 sm:px-4 py-2.5"
          }`}
        >
          <div className="flex items-center justify-between h-11">
            <Link href="/" className="group flex items-center gap-2.5 whitespace-nowrap">
              <span className="h-8 w-8 rounded-full bg-[#a855f7] flex items-center justify-center text-xs font-bold text-white shadow-[0_0_20px_-2px_rgba(168,85,247,0.65)] group-hover:scale-105 transition-transform">
                SV
              </span>
              <span className="font-display text-white text-sm sm:text-base font-bold tracking-tight group-hover:text-[#e9d5ff] transition-colors">
                Sai Vikas
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              <ul className="flex items-center">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.href}
                      className={`nav-link px-3.5 py-2 text-[13px] font-medium no-underline transition-colors duration-200 ${
                        activeSection === link.id
                          ? "text-[#e9d5ff] font-semibold nav-link-active"
                          : "text-[#a1a1aa] hover:text-white"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setPaletteOpen(true)}
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] hover:border-[#a855f7]/50 text-[#a1a1aa] hover:text-white text-xs transition-all cursor-pointer"
                title="Quick Command Palette (Ctrl+K)"
              >
                <HiOutlineMagnifyingGlass size={13} className="text-[#a855f7]" />
                <span className="text-[11px]">⌘K</span>
              </button>

              <Link
                href="/resume"
                className="ml-1.5 flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-white text-xs font-semibold transition-all duration-200 active:scale-95 shadow-[0_0_20px_-4px_rgba(168,85,247,0.65)]"
              >
                <HiOutlineDocumentText size={14} />
                <span>Resume</span>
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={() => setPaletteOpen(true)}
                className="p-2 rounded-full bg-white/[0.05] border border-white/[0.09] text-[#e9d5ff] cursor-pointer"
                aria-label="Search"
              >
                <HiOutlineMagnifyingGlass size={15} />
              </button>
              <Link
                href="/resume"
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#a855f7] text-white text-[11px] font-semibold"
              >
                <HiOutlineDocumentText size={13} />
                <span>CV</span>
              </Link>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-zinc-200 hover:text-[#e9d5ff] p-1.5 focus:outline-none cursor-pointer"
                aria-label="Toggle menu"
              >
                {isOpen ? <IoClose size={22} /> : <IoMenu size={22} />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      <div className="h-18 no-print" />

      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-[#12101b]/98 backdrop-blur-2xl border-l border-white/[0.08] p-6 transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/[0.08]">
          <span className="font-display text-[#e9d5ff] text-base font-bold">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-[#a1a1aa] hover:text-white p-1 cursor-pointer"
            aria-label="Close menu"
          >
            <IoClose size={24} />
          </button>
        </div>

        <ul className="flex flex-col space-y-5">
          {navLinks.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block text-base font-medium transition-colors duration-200 ${
                  activeSection === link.id
                    ? "text-[#e9d5ff] font-semibold pl-3 border-l-2 border-[#a855f7]"
                    : "text-[#a1a1aa] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-4 border-t border-white/[0.08]">
            <Link
              href="/resume"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#a855f7] text-white text-sm font-semibold"
            >
              <HiOutlineDocumentText size={16} />
              <span>View / Print Resume</span>
            </Link>
          </li>
        </ul>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

export default Navbar;
