import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";

export const metadata: Metadata = { title: "Terms of Service — TGen AI 2027" };

export default function TermsPage() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <main className="relative z-10 pt-32 pb-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <h1 className="font-display text-5xl font-bold mb-8 text-gradient">Terms of Service</h1>
          <div className="glass p-8 rounded-2xl text-gray-300 space-y-4">
            <p>Terms of service for the TGen AI 2027 conference will be published here. All participants agree to adhere to the conference code of conduct and submission guidelines.</p>
            <p>For immediate questions, please contact <a href="mailto:saef@aiub.edu" className="text-secondary hover:underline">saef@aiub.edu</a>.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
