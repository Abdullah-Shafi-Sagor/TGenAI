const features = [
  { title: "Reproducibility as a Standard", description: "Every accepted paper must provide open-access code and datasets. We enforce reproducibility mandates — not as a suggestion, but as a core submission requirement — setting a new benchmark for scientific integrity in AI.", iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { title: "Bridging Clinicians & Technologists", description: "TGenAI uniquely convenes medical doctors, bioinformaticians, AI engineers, and ethicists at the same table. Our curated cross-disciplinary program ensures research solves real clinical problems — not just benchmark scores.", iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0" },
  { title: "Spotlight on Emerging & Global Voices", description: "We actively champion researchers from developing nations and early-career scholars. Short paper tracks, dedicated mentorship sessions, and reduced student fees reflect our commitment to building a truly global, inclusive scientific community.", iconPath: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
  { title: "Ethics & Responsible AI First", description: "TGenAI dedicates an entire track to the ethics of AI in healthcare — from bias in generative models to patient data privacy. Responsible innovation is not an afterthought; it is woven into every session and review criterion.", iconPath: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" },
  { title: "Interdisciplinary Track Design", description: "Our 6 focused tracks span from neurodegenerative disease diagnostics to bioinformatics and AI security — each co-designed with domain specialists. This ensures submitted research is evaluated by the right experts, not just AI generalists.", iconPath: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" },
  { title: "From Lab to Clinic: Translational Focus", description: "Papers are evaluated not only on technical merit but also on their potential real-world clinical impact. Accepted works are showcased to hospital systems, health-tech startups, and regulatory bodies attending the conference.", iconPath: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" },
];

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-5 sm:mb-6">
            Revolutionizing Healthcare with <span className="text-primary-400">GenAI</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed mb-6 sm:mb-8">
            The 2027 International Conference on Trends in Generative AI is the premier forum for researchers, practitioners, and healthcare professionals. This year&apos;s theme, <strong>Generative AI for Healthcare</strong>, explores the profound impact of synthesis models, LLMs, and synthetic data on the future of medical science, patient care, and drug discovery.
          </p>
        </div>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <span className="inline-block px-3 sm:px-4 py-1.5 rounded-full bg-primary-500/15 border border-primary-500/30 text-primary-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4">
              Why TGenAI 2027 Stands Apart
            </span>
            <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold text-white">
              A Conference Built Differently — For Impact, Not Just Publication
            </h3>
            <p className="text-gray-400 mt-3 sm:mt-4 max-w-3xl mx-auto text-sm sm:text-base">
              Unlike traditional AI conferences focused purely on theoretical novelty, TGenAI 2027 is designed from the ground up around real-world clinical translation, open science, and cross-disciplinary collaboration.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {features.map((f) => (
              <div key={f.title} className="glass glass-hover p-6 sm:p-7 rounded-2xl flex flex-col">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-500/20 flex items-center justify-center mb-4 sm:mb-5 flex-shrink-0">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={f.iconPath} />
                  </svg>
                </div>
                <h4 className="font-display text-base sm:text-lg font-bold text-white mb-2">{f.title}</h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
