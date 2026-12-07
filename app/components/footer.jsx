import Link from "next/link";
import { personalData } from "@/utils/data/personal-data";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdAlternateEmail } from "react-icons/md";
import { HiOutlineDocumentText } from "react-icons/hi2";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t bg-[#07060b] border-white/[0.08] text-white no-print pb-20 md:pb-0">
      <div className="flex justify-center -z-10">
        <div className="absolute top-0 h-[1px] w-2/3 bg-gradient-to-r from-transparent via-[#a855f7]/45 to-transparent" />
      </div>

      <div className="mx-auto px-5 sm:px-10 lg:max-w-[76rem] xl:max-w-[82rem] 2xl:max-w-[90rem] py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center border-b border-white/[0.06] pb-6 mb-5">
          <div className="flex flex-col items-center md:items-start space-y-1">
            <Link
              href="/"
              className="font-display text-white text-lg font-bold tracking-tight hover:text-[#e9d5ff] transition-colors"
            >
              Cheepu Sai Vikas
            </Link>
            <p className="text-xs text-[#a1a1aa]">
              Python, AI &amp; Full-Stack Engineer
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/#hub" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Profile
            </Link>
            <Link href="/#skills" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Skills
            </Link>
            <Link href="/#projects" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Projects
            </Link>
            <Link href="/#certifications" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Honors
            </Link>
            <Link href="/resume" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Resume
            </Link>
            <Link href="/#contact" className="text-xs font-medium text-[#a1a1aa] hover:text-[#e9d5ff] transition-colors">
              Contact
            </Link>
          </div>

          <div className="flex justify-center md:justify-end items-center gap-2.5">
            <Link
              target="_blank"
              href={personalData.github}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium transition-all"
            >
              <BsGithub size={13} />
              <span>GitHub</span>
            </Link>
            <Link
              target="_blank"
              href={personalData.linkedIn}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium transition-all"
            >
              <BsLinkedin size={13} />
              <span>LinkedIn</span>
            </Link>
            <Link
              href="/resume"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#a855f7]/15 border border-[#a855f7]/40 hover:bg-[#a855f7] text-white text-xs font-semibold transition-all"
            >
              <HiOutlineDocumentText size={13} />
              <span>Resume</span>
            </Link>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#a1a1aa] gap-3">
          <p>© {currentYear} {personalData.name}. Engineered with precision.</p>
          <a
            href={`mailto:${personalData.email}`}
            className="flex items-center gap-1.5 hover:text-[#e9d5ff] transition-colors"
          >
            <MdAlternateEmail size={14} className="text-[#a855f7]" />
            <span>{personalData.email}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
