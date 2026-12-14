import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackgroundGlow from "@/components/BackgroundGlow";
import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import About from "@/components/About";
import Deadlines from "@/components/Deadlines";
import Speakers from "@/components/Speakers";
import Tracks from "@/components/Tracks";
import AuthorsRegistration from "@/components/AuthorsRegistration";

export default function Home() {
  return (
    <>
      <BackgroundGlow />
      <Navbar />
      <Hero />
      <Partners />
      <main className="relative z-10">
        <About />
        <Deadlines />
        <Speakers />
        <Tracks />
        <AuthorsRegistration />
      </main>
      <Footer />
    </>
  );
}
