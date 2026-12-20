import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";
import CommitteeClient from "@/components/CommitteeClient";

export const metadata: Metadata = {
  title: "Committee — TGen AI 2027",
  description:
    "Organizing committee and technical committees for the International Conference on Generative AI 2027.",
};

export default function CommitteePage() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />

      <header className="relative pt-28 sm:pt-32 pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/hero_bg.png"
            alt="Background"
            className="w-full h-full object-cover opacity-20 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/85 to-dark" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
          <div className="inline-flex items-center gap-2 glass px-4 py-1.5 rounded-full mb-5 text-xs sm:text-sm font-medium text-primary-200 border border-primary-500/30">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>TGen AI 2027 Organizing Boards</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 leading-tight">
            Our <span className="text-gradient">Committee</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto font-light">
            Meet the global network of researchers, chairs, and technical experts leading our program and steering the future of Generative AI in healthcare.
          </p>
        </div>
      </header>

      <CommitteeClient />

      <Footer />
    </>
  );
}
