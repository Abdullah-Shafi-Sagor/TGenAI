import Image from "next/image";

export default function Partners() {
  return (
    <div className="border-y border-white/10 bg-white/5 backdrop-blur-sm py-10 relative z-10">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <p className="text-xs md:text-sm text-gray-400 uppercase tracking-widest mb-8 font-semibold">In Collaboration With</p>
        <div className="flex justify-center items-center space-x-12 opacity-90">
          <Image src="/assets/aiub.png" alt="AIUB Logo" width={100} height={80} className="h-16 md:h-20 w-auto object-contain hover:scale-105 transition-transform duration-300" />
          <div className="w-px h-12 bg-white/20" />
          <Image src="/assets/ju.png" alt="JU Logo" width={180} height={60} className="h-16 md:h-20 w-auto object-contain hover:scale-105 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );
}
