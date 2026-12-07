import Link from "next/link";
import { BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt, FaCodeBranch } from "react-icons/fa";
import { MotionReveal, StaggerGrid, StaggerCard } from "../../helper/reveal";

const LANG_COLORS = {
  Python: "bg-[#a855f7]",
  JavaScript: "bg-[#e9d5ff]",
  TypeScript: "bg-zinc-300",
  Kotlin: "bg-[#c084fc]",
  HTML: "bg-zinc-400",
  CSS: "bg-zinc-500",
};

export default function GitHubShowcase({ profile, repos = [] }) {
  const publicRepos = profile?.public_repos ?? 21;
  const followers = profile?.followers ?? 3;
  const recentRepos = repos.filter((r) => r.name !== "saivikas1278" && r.name !== "MY-RESUME").slice(0, 6);

  const langCounts = {};
  repos.forEach((r) => {
    if (r.language) {
      langCounts[r.language] = (langCounts[r.language] || 0) + 1;
    }
  });
  const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const topLanguages = Object.entries(langCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([lang, count]) => ({
      lang,
      count,
      pct: Math.round((count / totalLangRepos) * 100),
    }));

  return (
    <section id="github" className="py-6 lg:py-10 relative">
      <MotionReveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
              Open Source
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
              GitHub Shipping Velocity
            </h2>
          </div>
          <Link
            href="https://github.com/saivikas1278"
            target="_blank"
            className="text-xs font-medium text-[#e9d5ff] hover:underline flex items-center gap-1.5"
          >
            <BsGithub size={14} />
            <span>@saivikas1278 · {publicRepos} Public Repos</span>
            <FaExternalLinkAlt size={9} />
          </Link>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <MotionReveal className="lg:col-span-4">
          <div className="glass-card rounded-3xl p-5 flex flex-col justify-between gap-5 h-full">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="text-2xl font-extrabold text-white">{publicRepos}</div>
                <div className="text-xs text-[#a1a1aa] mt-0.5">Public Repos</div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3.5">
                <div className="text-2xl font-extrabold text-[#e9d5ff]">{followers}+</div>
                <div className="text-xs text-[#a1a1aa] mt-0.5">Collaborators</div>
              </div>
            </div>

            {topLanguages.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-white/[0.07]">
                <div className="text-xs font-medium text-zinc-300">Language Mix</div>
                <div className="h-2 w-full rounded-full overflow-hidden flex bg-white/[0.06]">
                  {topLanguages.map((item) => (
                    <div
                      key={item.lang}
                      style={{ width: `${item.pct}%` }}
                      className={`${LANG_COLORS[item.lang] || "bg-zinc-500"} h-full`}
                      title={`${item.lang}: ${item.pct}%`}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {topLanguages.map((item) => (
                    <div key={item.lang} className="flex items-center gap-1.5 text-[11px] text-zinc-300">
                      <span
                        className={`h-2 w-2 rounded-full ${LANG_COLORS[item.lang] || "bg-zinc-500"}`}
                      />
                      <span>{item.lang}</span>
                      <span className="text-[#a1a1aa]">{item.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </MotionReveal>

        {/* Mobile Horizontal Snap Repos */}
        <div className="flex md:hidden overflow-x-auto gap-3.5 snap-x snap-mandatory pb-2 scrollbar-hide -mx-4 px-4">
          {recentRepos.map((repo) => (
            <div
              key={repo.id || repo.name}
              className="w-[74vw] xs:w-[270px] shrink-0 snap-center glass-card rounded-2xl p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <Link
                    href={repo.html_url}
                    target="_blank"
                    className="text-xs font-bold text-white truncate flex items-center gap-1.5"
                  >
                    <FaCodeBranch size={11} className="text-[#a855f7] shrink-0" />
                    <span className="truncate">{repo.name}</span>
                  </Link>
                  {repo.language && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] text-zinc-300 shrink-0">
                      {repo.language}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#a1a1aa] line-clamp-2">
                  {repo.description || "Production repository & full-stack codebase."}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/[0.06] text-[11px]">
                <Link href={repo.html_url} target="_blank" className="text-zinc-300">
                  Repo →
                </Link>
                {repo.homepage && (
                  <Link href={repo.homepage} target="_blank" className="text-[#e9d5ff] font-medium">
                    Live ↗
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Compact Grid */}
        <StaggerGrid className="hidden md:grid lg:col-span-8 grid-cols-2 sm:grid-cols-3 gap-3.5">
          {recentRepos.map((repo) => (
            <StaggerCard key={repo.id || repo.name}>
              <div className="glass-card rounded-2xl p-4 flex flex-col justify-between gap-3 h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <Link
                      href={repo.html_url}
                      target="_blank"
                      className="text-xs sm:text-sm font-bold text-white hover:text-[#e9d5ff] transition-colors flex items-center gap-1.5 truncate"
                    >
                      <FaCodeBranch size={11} className="text-[#a855f7] shrink-0" />
                      <span className="truncate">{repo.name}</span>
                    </Link>
                    {repo.language && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-300 shrink-0">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#a1a1aa] line-clamp-2 leading-relaxed">
                    {repo.description || "Production repository & engineering codebase."}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.06] text-[11px]">
                  <Link
                    href={repo.html_url}
                    target="_blank"
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    Repo →
                  </Link>
                  {repo.homepage && (
                    <Link
                      href={repo.homepage}
                      target="_blank"
                      className="text-[#e9d5ff] font-medium hover:underline flex items-center gap-1"
                    >
                      <span>Live</span>
                      <FaExternalLinkAlt size={9} />
                    </Link>
                  )}
                </div>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
