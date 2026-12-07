import { personalData } from "@/utils/data/personal-data";
import Link from "next/link";
import { BiLogoLinkedin } from "react-icons/bi";
import { CiLocationOn } from "react-icons/ci";
import { IoLogoGithub, IoMdCall } from "react-icons/io";
import { MdAlternateEmail } from "react-icons/md";
import { HiOutlineDocumentText } from "react-icons/hi2";
import ContactForm from "./contact-form";
import { MotionReveal } from "../../helper/reveal";

export default function ContactSection() {
  return (
    <section id="contact" className="py-6 lg:py-12 relative">
      <MotionReveal>
        <div className="space-y-1.5 mb-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#a855f7]">
            Get In Touch
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Let&apos;s Build Something Impactful
          </h2>
          <p className="text-sm text-[#a1a1aa] max-w-xl mx-auto">
            Open to Software Engineer, Python Full-Stack, MERN, and AI Engineering opportunities.
          </p>
        </div>
      </MotionReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <MotionReveal className="lg:col-span-7">
          <ContactForm />
        </MotionReveal>

        <MotionReveal delay={0.1} className="lg:col-span-5 w-full flex flex-col gap-5">
          <div className="glass-card rounded-3xl p-6 space-y-5">
            <h4 className="text-xs font-semibold text-[#a855f7] uppercase tracking-widest">
              Direct Channels
            </h4>

            <div className="space-y-4">
              <a
                href={`mailto:${personalData.email}`}
                className="flex items-center gap-4 text-zinc-300 hover:text-white group transition duration-200"
              >
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-[#a855f7]/50 group-hover:bg-[#a855f7]/15 text-[#e9d5ff] transition-colors">
                  <MdAlternateEmail size={18} />
                </div>
                <span className="text-sm truncate">{personalData.email}</span>
              </a>

              {personalData.phone && (
                <a
                  href={`tel:${personalData.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-4 text-zinc-300 hover:text-white group transition duration-200"
                >
                  <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-[#a855f7]/50 group-hover:bg-[#a855f7]/15 text-[#e9d5ff] transition-colors">
                    <IoMdCall size={18} />
                  </div>
                  <span className="text-sm">{personalData.phone}</span>
                </a>
              )}

              <div className="flex items-center gap-4 text-zinc-300">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-[#a1a1aa]">
                  <CiLocationOn size={18} />
                </div>
                <span className="text-sm">{personalData.address}</span>
              </div>
            </div>

            <div className="h-[1px] bg-white/[0.08]" />

            <div className="space-y-3">
              <h5 className="text-xs font-medium text-[#a1a1aa]">Profiles &amp; Resume</h5>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={personalData.github}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium text-zinc-200 transition-all"
                >
                  <IoLogoGithub size={16} />
                  <span>GitHub</span>
                </Link>
                <Link
                  href={personalData.linkedIn}
                  target="_blank"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#a855f7]/50 hover:text-[#e9d5ff] text-xs font-medium text-zinc-200 transition-all"
                >
                  <BiLogoLinkedin size={16} />
                  <span>LinkedIn</span>
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#a855f7]/20 border border-[#a855f7]/45 hover:bg-[#a855f7] text-xs font-semibold text-white transition-all"
                >
                  <HiOutlineDocumentText size={15} />
                  <span>Resume</span>
                </Link>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
