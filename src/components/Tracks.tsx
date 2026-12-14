import { tracks } from "@/data/tracks";

export default function Tracks() {
  return (
    <section id="tracks" className="py-24">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Tracks & Scopes</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">We invite submissions across 6 specialized, multidisciplinary tracks focusing on the application of Generative AI in healthcare.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tracks.map((t) => (
            <div key={t.title} className="glass glass-hover p-8 rounded-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
              <h3 className="text-xl font-bold mb-3 text-white">{t.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{t.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
