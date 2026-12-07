import { GoogleTagManager } from "@next/third-parties/google";
import { JetBrains_Mono, Plus_Jakarta_Sans, Space_Grotesk, Syne } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import AmbientBackdrop from "./components/helper/ambient-backdrop";
import ScrollToTop from "./components/helper/scroll-to-top";
import ScrollProgress from "./components/helper/scroll-progress";
import Navbar from "./components/navbar";
import MobileDock from "./components/mobile-dock";
import "./css/card.css";
import "./css/globals.css";

const syne = Syne({ subsets: ["latin"], variable: "--font-display" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });
const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata = {
  title: "Cheepu Sai Vikas | Python, AI & Full-Stack Engineer",
  description:
    "Portfolio of Cheepu Sai Vikas — Full-Stack Software Engineer specializing in Python (FastAPI), React, Next.js, Node.js, and AI/RAG applications. Infosys HackWithInfy Round 2 Qualifier.",
  keywords: [
    "Cheepu Sai Vikas",
    "Full-Stack Developer",
    "Python FastAPI",
    "MERN Stack",
    "AI RAG Engineer",
    "Next.js Portfolio",
    "SRKR Engineering College",
  ],
  openGraph: {
    title: "Cheepu Sai Vikas | Python, AI & Full-Stack Engineer",
    description:
      "Building scalable full-stack platforms, resilient REST APIs, and AI-powered RAG systems.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <AmbientBackdrop />
        <ScrollProgress />
        <ToastContainer theme="dark" position="bottom-right" />
        <Navbar />
        <main className="min-h-screen relative mx-auto px-4 sm:px-8 lg:max-w-[76rem] xl:max-w-[82rem] 2xl:max-w-[90rem] text-slate-100 overflow-x-clip pb-24 md:pb-6">
          {children}
          <ScrollToTop />
        </main>
        <MobileDock />
        <Footer />
      </body>
      {process.env.NEXT_PUBLIC_GTM && (
        <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />
      )}
    </html>
  );
}
