import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";

export const metadata: Metadata = {
  title: "Contact Us — TGen AI 2027",
  description: "Contact information for the International Conference on Generative AI 2027.",
};

export default function ContactPage() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <header className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/hero_bg.png" alt="Background" className="w-full h-full object-cover opacity-30 mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/80 to-dark" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8 text-sm font-medium text-primary-200 border border-primary-500/30">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>Contact the Organizing Committee • TGen AI 2027</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-tight">Contact Us</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light">
            Reach out with questions about registration, speaking, sponsorship, or paper submissions.
          </p>
        </div>
      </header>
      <main className="relative z-10 py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="glass p-10 rounded-3xl">
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-bold mb-4">Email</h2>
                <a href="mailto:saef@aiub.edu" className="text-primary-300 hover:underline leading-relaxed">saef@aiub.edu</a>
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold mb-4">Phone</h2>
                <a href="tel:+88015111456106" className="text-primary-300 hover:underline leading-relaxed">+88015111456106</a>
              </div>
            </div>
            <section className="mt-10">
              <h2 className="font-display text-4xl font-bold mb-4">How Can We Help?</h2>
              <p className="text-gray-300 leading-relaxed">For questions about speakers, submissions, sponsorship, or attendance, get in touch and our team will respond within 1-2 business days.</p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
