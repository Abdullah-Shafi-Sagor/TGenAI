"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AnimatedLogo from "./AnimatedLogo";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#tracks", label: "Tracks" },
  { href: "/#speakers", label: "Speakers" },
  { href: "/committee", label: "Committee" },
  { href: "/#authors", label: "For Authors" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 glass border-b-0 border-white/5 py-5 transition-all duration-300 ${
        scrolled ? "bg-dark/80" : ""
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* 🎨 Animated brand */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-primary-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <AnimatedLogo
              size={52}
              className="relative text-primary-400 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            />
          </div>

          <span className="font-display font-extrabold text-3xl tracking-tight relative">
            <span className="text-white group-hover:text-primary-100 transition-colors duration-300">
              TGen
            </span>
            <span className="bg-gradient-to-r from-primary-400 via-secondary to-primary-400 bg-[length:200%_100%] bg-clip-text text-transparent animate-shimmer">
              AI
            </span>
            <span className="ml-1.5 text-primary-300 group-hover:text-secondary transition-colors duration-300">
              2027
            </span>

            <span className="absolute -bottom-1 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-primary-400 via-secondary to-primary-400 transition-all duration-500 rounded-full" />
          </span>
        </Link>

        <div className="hidden md:flex space-x-7 items-center text-base font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-gray-300 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}

          {/* Year dropdown — visual only */}
          <div className="relative group">
            <button
              type="button"
              className="flex items-center space-x-1.5 text-gray-300 hover:text-white transition-colors text-base font-medium px-3 py-1.5 rounded-lg hover:bg-white/5"
            >
              <span>2027</span>
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div className="absolute top-full right-0 mt-2 w-44 glass rounded-xl overflow-hidden shadow-xl border border-white/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
              <div className="px-4 py-3 text-base text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">2027</div>
              <div className="px-4 py-3 text-base text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">2028</div>
              <div className="px-4 py-3 text-base text-gray-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">2029</div>
            </div>
          </div>

          {/* 🟢 PRIMARY: Submit Paper */}
          <Link
            href="/#authors"
            className="bg-primary-600 hover:bg-primary-500 text-white px-6 py-2.5 rounded-full text-base transition-all shadow-[0_0_18px_rgba(37,99,235,0.55)] hover:shadow-[0_0_28px_rgba(37,99,235,0.75)] font-semibold"
          >
            Submit Paper
          </Link>

          {/* ⚪ SECONDARY: Register Now */}
          <Link
            href="/#registration"
            className="text-gray-300 hover:text-white border border-white/20 hover:border-white/40 px-6 py-2.5 rounded-full text-base transition-all"
          >
            Register Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
