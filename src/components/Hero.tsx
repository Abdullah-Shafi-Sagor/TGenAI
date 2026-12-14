import Link from "next/link";
import Countdown from "./Countdown";

const CONFERENCE_DATE = "2027-04-09T09:00:00";

export default function Hero() {
  return (
    <header className="relative min-h-screen flex items-center justify-center pt-24 pb-16" id="home">
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hero_bg.png"
          alt="Futuristic AI Background"
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/50 via-dark/80 to-dark" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-10 text-sm md:text-base font-semibold bg-gradient-to-r from-primary-600/25 via-primary-500/15 to-secondary/15 border border-primary-400/40 backdrop-blur-md shadow-[0_0_25px_rgba(37,99,235,0.35)] transition-all duration-300">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary" />
          </span>
          <span className="tracking-wide">
            <span className="text-white">APRIL 09-10, 2027</span>
            <span className="mx-2 text-secondary">•</span>
            <span className="text-primary-200">Virtual & In-Person</span>
          </span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight mb-6 leading-tight max-w-5xl mx-auto">
          International Conference on{" "}
          <span className="block text-gradient mt-2">
            Trends in Generative AI 2027
          </span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto mb-10 font-light">
          Theme: <strong className="text-white font-medium">Generative AI for Healthcare</strong>
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Link
            href="/#registration"
            className="w-full sm:w-auto bg-primary-600 hover:bg-primary-500 text-white px-8 py-4 rounded-full font-medium transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] transform hover:-translate-y-1"
          >
            Secure Your Spot
          </Link>
          <Link
            href="/#authors"
            className="w-full sm:w-auto glass hover:bg-white/10 text-white px-8 py-4 rounded-full font-medium transition-all transform hover:-translate-y-1"
          >
            Call for Papers
          </Link>
        </div>

        <Countdown targetDate={CONFERENCE_DATE} />
      </div>
    </header>
  );
}
