import Link from "next/link";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 py-12">
      <div className="relative mb-5">
        <h1 className="font-display text-8xl md:text-9xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-[#e9d5ff] to-[#a855f7] select-none">
          404
        </h1>
      </div>

      <p className="text-xl md:text-2xl font-bold text-white">
        Page Not Found
      </p>

      <p className="mt-2.5 text-sm md:text-base text-[#a1a1aa] max-w-md mx-auto leading-relaxed">
        The route you requested doesn&apos;t exist. Head back to the main portfolio or open my interactive resume.
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="px-6 py-2.5 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-[0_8px_24px_-6px_rgba(168,85,247,0.65)]"
        >
          Back to Home
        </Link>
        <Link
          href="/resume"
          className="px-6 py-2.5 rounded-full bg-[#12101b] border border-white/[0.12] hover:border-[#a855f7]/50 text-white text-xs font-semibold uppercase tracking-wider transition-all"
        >
          View Resume
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
