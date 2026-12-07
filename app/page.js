import { personalData } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import Blog from "./components/homepage/blog";
import ContactSection from "./components/homepage/contact";
import EngineeringHub from "./components/homepage/engineering-hub";
import GitHubShowcase from "./components/homepage/github-showcase";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import TechMarquee from "./components/homepage/tech-marquee";
import Certifications from "./components/homepage/certifications";

async function getBlogs() {
  try {
    const res = await fetch(
      `https://dev.to/api/articles?username=${personalData.devUsername}`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data.filter((item) => item?.cover_image) : [];
  } catch {
    return [];
  }
}

async function getGitHubData() {
  try {
    const headers = { "User-Agent": "Cheepu-Sai-Vikas-Portfolio" };
    const [profileRes, reposRes] = await Promise.all([
      fetch("https://api.github.com/users/saivikas1278", {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch("https://api.github.com/users/saivikas1278/repos?per_page=30&sort=updated", {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);

    const profile = profileRes.ok ? await profileRes.json() : null;
    const repos = reposRes.ok ? await reposRes.json() : [];
    return {
      profile,
      repos: Array.isArray(repos) ? repos : [],
    };
  } catch {
    return { profile: null, repos: [] };
  }
}

export default async function Home() {
  const [blogs, githubData] = await Promise.all([getBlogs(), getGitHubData()]);

  return (
    <div suppressHydrationWarning>
      <HeroSection />
      <TechMarquee />
      <EngineeringHub />
      <Skills />
      <Projects projects={projectsData} />
      <Certifications />
      <GitHubShowcase profile={githubData.profile} repos={githubData.repos} />
      {blogs.length > 0 && <Blog blogs={blogs} />}
      <ContactSection />
    </div>
  );
}
