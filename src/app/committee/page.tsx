import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";
import { committeeGroups } from "@/data/committee";

export const metadata: Metadata = {
  title: "Committee — TGen AI 2027",
  description: "Organizing committee and technical committees for the International Conference on Generative AI 2027.",
};

export default function CommitteePage() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <header className="relative min-h-[60vh] flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/hero_bg.png" alt="Background" className="w-full h-full object-cover opacity-30 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/80 to-dark" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8 text-sm font-medium text-primary-200 border border-primary-500/30">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>TGen AI 2027 Organizing Boards</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Our <span className="text-gradient">Committee</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10 font-light">
            Meet the global network of researchers, chairs, and technical experts leading our program and steering the future of Generative AI in healthcare.
          </p>
        </div>
      </header>
      <main className="relative z-10 py-16">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {committeeGroups.map((group) => (
              <div key={group.title} className={`glass p-8 rounded-3xl border border-white/5 relative overflow-hidden group ${group.layout === "wide" ? "md:col-span-2 lg:col-span-2" : ""}`}>
                <h3 className="font-display text-2xl font-bold mb-6 text-primary-400 border-b border-white/10 pb-3 flex items-center">
                  <span className="w-1.5 h-6 bg-secondary rounded-full mr-3" />
                  {group.title}
                </h3>
                <ul className={`${group.members.length > 3 ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}`}>
                  {group.members.map((m, i) => (
                    <li key={`${m.name}-${i}`} className="text-sm">
                      <strong className="text-white block font-medium">{m.name}</strong>
                      <span className="text-gray-400 text-xs">{m.affiliation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
