import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

const conferenceLinks = [
  { href: "/#about", label: "About Conference" },
  { href: "/#tracks", label: "Tracks & Scopes" },
  { href: "/#speakers", label: "Keynote Speakers" },
  { href: "/#authors", label: "For Authors" },
];

const participantLinks = [
  { href: "/#registration", label: "Registration Fees" },
  { href: "/#venue", label: "Venue & Map" },
  { href: "/#accommodation", label: "Accommodation" },
];

const quickLinks = [
  { href: "/committee", label: "Committee" },
  { href: "/contact-us", label: "Contact Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-dark via-[#070b14] to-[#04070e] border-t border-white/10 pt-14 pb-8 overflow-hidden z-10">
      {/* Ambient glow effects */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 bg-primary-600/15 rounded-full blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-72 h-72 bg-secondary/10 rounded-full blur-[110px]" />
      {/* Glowing top border line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/70 to-transparent" />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-12">
        {/* Top Grid: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand & About (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-primary-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Logo className="relative text-primary-400 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight">
                <span className="text-white">TGen</span>
                <span className="bg-gradient-to-r from-primary-400 via-secondary to-primary-400 bg-clip-text text-transparent">
                  AI
                </span>
                <span className="ml-1.5 text-primary-300">2027</span>
              </span>
            </Link>

            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed mt-4 max-w-sm">
              International Conference on Trends in Generative AI 2027 —{" "}
              <span className="text-primary-300 font-medium">
                Generative AI for Healthcare
              </span>
              . Bringing together researchers, clinicians, and engineers for real-world clinical impact.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span>April 09–10, 2027 · Virtual & In-Person</span>
            </div>
          </div>

          {/* Column 2: Conference */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-400 mb-4">
              Conference
            </h3>
            <ul className="space-y-2.5">
              {conferenceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-500/0 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: For Participants */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-400 mb-4">
              For Participants
            </h3>
            <ul className="space-y-2.5">
              {participantLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-500/0 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick Links / Legal */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <h3 className="font-display text-xs sm:text-sm font-bold uppercase tracking-widest text-primary-400 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-xs sm:text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary-500/0 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Organized in collaboration with */}
        <div className="py-8 border-b border-white/10 flex flex-col items-center gap-5">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold">
            Organized in Collaboration With
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-10">
            {/* AIUB */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-primary-400/40 transition-all">
              <div className="bg-white rounded-lg p-1.5 flex items-center justify-center shrink-0">
                <Image
                  src="/assets/aiub.png"
                  alt="AIUB Logo"
                  width={40}
                  height={40}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <span className="font-display font-bold text-gray-200 text-xs sm:text-sm">
                American International University-Bangladesh
              </span>
            </div>

            {/* JU */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-primary-400/40 transition-all">
              <div className="bg-white rounded-lg p-1.5 flex items-center justify-center shrink-0">
                <Image
                  src="/assets/ju.png"
                  alt="JU Logo"
                  width={56}
                  height={32}
                  className="h-8 w-auto object-contain"
                />
              </div>
              <span className="font-display font-bold text-gray-200 text-xs sm:text-sm">
                Jahangirnagar University
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500 text-center md:text-left">
          <p>
            © 2027 International Conference on Generative AI. All rights reserved.
            <br className="sm:hidden" />{" "}
            <span className="text-gray-600">
              Peer review managed via Microsoft CMT.
            </span>
          </p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-gray-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/committee" className="hover:text-white transition-colors">
              Committee
            </Link>
            <Link href="/contact-us" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-primary-600/30 border border-white/10 hover:border-primary-400/40 text-gray-300 hover:text-white transition-all"
          >
            <span>Back to top</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
