import Image from "next/image";
import { speakers } from "@/data/speakers";

export default function Speakers() {
  return (
    <section id="speakers" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-transparent to-primary-950/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Keynote Speakers</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Visionaries leading the intersection of artificial intelligence, neuroengineering, and semiconductor metrology.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
          {speakers.map((s) => (
            <div key={s.name} className="glass p-1 rounded-3xl group">
              <div className="bg-dark/50 rounded-[22px] overflow-hidden flex flex-col h-full">
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={s.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-85" />
                  <div className="absolute bottom-0 left-0 w-full p-4">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-0.5">{s.name}</h3>
                    <p className="text-primary-300 font-medium text-[11px] sm:text-xs">{s.title}</p>
                  </div>
                </div>
                <div className="p-4 sm:p-5 flex-grow">
                  <p className="text-gray-300 text-xs leading-relaxed">{s.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
