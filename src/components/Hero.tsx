import Link from "next/link";
import Countdown from "./Countdown";

const CONFERENCE_DATE = "2027-04-09T09:00:00";

export default function Hero() {
  return (
    <header
      className="relative min-h-[100svh] flex items-center justify-center pt-20 sm:pt-24 pb-8 sm:pb-10"
      id="home"
    >
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/hero_bg.png"
          alt="Futuristic AI Background"
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-dark/75" />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/55 via-dark/80 to-dark" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 relative z-10 text-center animate-fade-in-up">
        {/* Date Badge */}
        <div className="inline-flex items-center gap-2 sm:gap-2.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full mb-5 sm:mb-6 text-xs sm:text-sm font-semibold bg-gradient-to-r from-primary-600/25 via-primary-500/15 to-secondary/15 border border-primary-400/40 backdrop-blur-md shadow-[0_0_22px_rgba(37,99,235,0.3)]">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary" />
          </span>
          <span className="tracking-wide">
            <span className="text-white">APRIL 09-10, 2027</span>
            <span className="mx-1.5 sm:mx-2 text-secondary">•</span>
            <span className="text-primary-200">Virtual & In-Person</span>
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3 sm:mb-4 leading-[1.12] max-w-4xl mx-auto">
          International Conference on{" "}
          <span className="block text-gradient mt-1">
            Trends in Generative AI 2027
          </span>
        </h1>

        {/* Theme */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto mb-6 sm:mb-7 font-light">
          Theme:{" "}
          <strong className="text-white font-medium">
            Generative AI for Healthcare
          </strong>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-4">
          <Link
            href="/#registration"
            className="w-full sm:w-auto bg-primary-600 hover:bg-primary-500 text-white px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all shadow-[0_0_18px_rgba(37,99,235,0.45)] hover:shadow-[0_0_28px_rgba(37,99,235,0.65)] transform hover:-translate-y-0.5"
          >
            Secure Your Spot
          </Link>
          <Link
            href="/#authors"
            className="w-full sm:w-auto glass hover:bg-white/10 text-white px-6 sm:px-7 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-medium transition-all transform hover:-translate-y-0.5"
          >
            Call for Papers
          </Link>
        </div>

        {/* Calendar Flip Countdown */}
        <Countdown targetDate={CONFERENCE_DATE} />
      </div>
    </header>
  );
}
