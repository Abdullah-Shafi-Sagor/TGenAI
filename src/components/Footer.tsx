import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-white/10 py-12 relative z-10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <Link href="/" className="flex items-center space-x-3 group">
              <Logo className="text-primary-400 group-hover:scale-110 transition-transform duration-300" />
              <span className="font-display font-bold text-2xl tracking-tight">
                <span className="text-white">TGen</span>
                <span className="text-primary-400">AI</span> 2027
              </span>
            </Link>
            <p className="text-gray-500 text-sm mt-2">
              © 2027 International Conference on Generative AI. All rights reserved.
              <br />
              The Microsoft CMT service was used for managing the peer-reviewing process for this conference.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:gap-6 mt-4 md:mt-0">
            <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/committee" className="text-gray-400 hover:text-white transition-colors">
              Committee
            </Link>
            <Link href="/contact-us" className="text-gray-400 hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>

        {/* 👇 Organized in collaboration with — logos + names */}
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
          <p className="text-gray-500 text-sm">Organized in collaboration with</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {/* AIUB */}
            <div className="flex items-center gap-3">
              <Image
                src="/assets/aiub.png"
                alt="AIUB Logo"
                width={48}
                height={48}
                className="h-10 w-auto object-contain"
              />
              <span className="font-display font-bold text-gray-300 text-sm md:text-base">
                American International University-Bangladesh
              </span>
            </div>

            <span className="hidden md:block text-gray-600">•</span>

            {/* JU */}
            <div className="flex items-center gap-3">
              <Image
                src="/assets/ju.png"
                alt="JU Logo"
                width={72}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <span className="font-display font-bold text-gray-300 text-sm md:text-base">
                Jahangirnagar University
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
