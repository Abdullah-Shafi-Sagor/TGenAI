import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";

export const metadata: Metadata = { title: "Privacy Policy — TGen AI 2027" };

export default function PrivacyPage() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <h1 className="font-display text-5xl font-bold mb-8 text-gradient">Privacy Policy</h1>
          <div className="glass p-8 rounded-2xl text-gray-300 space-y-4">
            <p>Your privacy is important to us. This page will be updated with detailed information on how TGen AI 2027 collects, uses, and protects your data.</p>
            <p>For immediate questions, please contact <a href="mailto:saef@aiub.edu" className="text-secondary hover:underline">saef@aiub.edu</a>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
