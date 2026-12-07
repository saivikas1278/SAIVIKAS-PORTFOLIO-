import { personalData } from "@/utils/data/personal-data";
import BlogCard from "../components/homepage/blog/blog-card";
import Link from "next/link";

async function getBlogs() {
  try {
    const res = await fetch(
      `https://dev.to/api/articles?username=${personalData.devUsername}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const blogs = await getBlogs();
  const published = blogs.filter((blog) => blog?.cover_image);

  return (
    <div className="py-12">
      <div className="space-y-2 mb-12 text-center">
        <span className="text-xs font-mono text-primary uppercase tracking-[0.14em]">
          {"// publication_feed"}
        </span>
        <h1 className="text-3xl font-extrabold text-white md:text-4xl">
          Technical Articles &amp; Notes
        </h1>
      </div>

      {published.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {published.map((blog, i) => (
            <BlogCard blog={blog} key={i} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-10 text-center max-w-xl mx-auto space-y-4">
          <p className="text-slate-300 text-sm">
            No Dev.to articles published yet—check out my active engineering repositories on GitHub or view my full portfolio.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/"
              className="px-5 py-2.5 rounded-full bg-[#a855f7] hover:bg-[#9333ea] text-white text-xs font-bold uppercase"
            >
              Back Home
            </Link>
            <Link
              href={personalData.github}
              target="_blank"
              className="px-5 py-2.5 rounded-lg bg-white/[0.05] border border-white/[0.1] text-white font-mono text-xs uppercase"
            >
              GitHub Repos
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
