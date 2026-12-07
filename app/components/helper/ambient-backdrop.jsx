"use client";

import { motion } from "framer-motion";

export default function AmbientBackdrop() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10 no-print bg-[#07060b]">
      {/* Minimalist Architectural Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-65" />

      {/* Mobile Static Noir Halo */}
      <div className="md:hidden absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#a855f7]/14 blur-[95px]" />
      <div className="md:hidden absolute bottom-10 -right-24 w-72 h-72 rounded-full bg-[#e9d5ff]/8 blur-[95px]" />

      {/* Desktop Subtle Single-Hue Electric Purple & Soft Lavender Halo */}
      <motion.div
        animate={{
          x: [0, 36, -18, 0],
          y: [0, -24, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute -top-36 -left-32 w-[520px] h-[520px] rounded-full bg-[#a855f7]/12 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, -36, 20, 0],
          y: [0, 28, -20, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute top-[35%] -right-40 w-[480px] h-[480px] rounded-full bg-[#e9d5ff]/6 blur-[140px]"
      />
    </div>
  );
}
