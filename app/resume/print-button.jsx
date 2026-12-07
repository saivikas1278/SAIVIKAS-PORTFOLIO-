"use client";

import { HiOutlinePrinter, HiOutlineArrowLeft } from "react-icons/hi2";
import Link from "next/link";

export default function ResumeActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#12101b] border border-white/[0.1] hover:border-[#a855f7]/50 text-xs font-medium text-zinc-300 hover:text-white transition-all"
      >
        <HiOutlineArrowLeft size={15} />
        <span>Back to Portfolio</span>
      </Link>

      <button
        onClick={() => window.print()}
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_24px_-4px_rgba(168,85,247,0.65)] cursor-pointer active:scale-95"
      >
        <HiOutlinePrinter size={16} />
        <span>Print / Save as PDF</span>
      </button>
    </div>
  );
}
