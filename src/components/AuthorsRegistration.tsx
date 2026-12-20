const paperTypes = [
  {
    num: "01",
    label: "Full Papers",
    text: "Submissions should be between 12 and 15 pages long including figures and references. Additional pages will be charged.",
  },
];

const fees = [
  { cat: "Author (Academia)", early: "$250", regular: "$350" },
  { cat: "Author (Industry)", early: "$400", regular: "$550" },
  { cat: "Student Author", early: "$100", regular: "$150" },
  { cat: "Non-Author Attendee", early: "$100", regular: "$200" },
];

const hotels = [
  {
    name: "Radisson Blu Dhaka Water Garden",
    info: "Airport Road • Approx. 15–30 min drive",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Radisson+Blu+Dhaka+Water+Garden",
    webUrl:
      "https://www.radissonhotels.com/en-us/hotels/radisson-blu-dhaka-water-garden",
  },
  {
    name: "Dhaka Regency Hotel & Resort",
    info: "Nikunja • Approx. 10–25 min drive",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Dhaka+Regency+Hotel+%26+Resort",
    webUrl: "https://dhakaregency.com/",
  },
  {
    name: "Le Méridien Dhaka",
    info: "Airport Road • Approx. 15–30 min drive",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Le+M%C3%A9ridien+Dhaka",
    webUrl:
      "https://www.marriott.com/en-us/hotels/dacmd-le-meridien-dhaka/overview/",
  },
];

export default function AuthorsRegistration() {
  return (
    <section
      id="authors"
      className="relative py-12 sm:py-16 bg-white/5 border-t border-white/10 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 space-y-10 sm:space-y-14">
        {/* =========================================================
            PART 1: Information for Authors & Registration Fees
            Both cards have EXACT equal height (items-stretch + h-full)
        ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left: Information for Authors */}
          <div className="glass rounded-2xl p-5 sm:p-6 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between">
            <div>
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary-500/60 to-transparent" />

              <h2 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-primary-500/20 border border-primary-400/30 flex items-center justify-center text-primary-400 shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </span>
                Information for Authors
              </h2>

              <div className="space-y-4 text-gray-300">
                <p className="leading-relaxed text-xs sm:text-sm">
                  We invite original, unpublished research papers relevant to the conference tracks. Submissions must not be concurrently under review elsewhere.{" "}
                  <strong className="text-white">The experiments must be reproducible.</strong> Codes and datasets need to be available in public repositories. If they are copyrighted, they must be mentioned accordingly.
                </p>

                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-white mb-2">
                    Paper Submission Information:
                  </h3>
                  {paperTypes.map((p) => (
                    <div
                      key={p.num}
                      className="flex items-start p-3 rounded-xl bg-white/5 border border-white/10 hover:border-primary-400/40 transition-colors"
                    >
                      <span className="flex items-center justify-center font-bold rounded-lg w-6 h-6 mr-2.5 shrink-0 text-xs bg-primary-600/20 text-primary-400">
                        {p.num}
                      </span>
                      <div className="text-xs sm:text-sm">
                        <strong className="block mb-0.5 text-white">{p.label}:</strong>
                        {p.text}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg p-3 bg-primary-950/40 border border-primary-500/25 flex items-center space-x-2.5">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shrink-0" />
                  <span className="text-xs sm:text-sm font-medium text-primary-200">
                    Paper submission link will be made available soon.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10">
              <h3 className="font-display text-sm sm:text-base font-bold text-white mb-1.5">Paper Format</h3>
              <p className="text-xs sm:text-sm mb-3">
                All paper submissions <strong className="text-white">MUST</strong> follow Springer LNCS Proceedings format. Read the official{" "}
                <a
                  href="https://www.springer.com/us/computer-science/lncs/conference-proceedings-guidelines"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:underline font-semibold"
                >
                  Springer LNCS Guidelines
                </a>.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href="/downloads/Author-template-Springer-LNCS.dotm"
                  className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-white/5 hover:bg-primary-600/30 border border-white/10 rounded-lg text-xs font-medium text-white transition-all"
                >
                  <svg className="w-3.5 h-3.5 mr-1.5 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Word Template
                </a>
                <a
                  href="https://www.overleaf.com/latex/templates/springer-lecture-notes-in-computer-science/kzwwpvhwnvfj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center px-3 py-2 bg-white/5 hover:bg-primary-600/30 border border-white/10 rounded-lg text-xs font-medium text-white transition-all"
                >
                  <svg className="w-3.5 h-3.5 mr-1.5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Overleaf Template
                </a>
              </div>
            </div>
          </div>

          {/* Right: Registration Fees */}
          <div id="registration" className="glass rounded-2xl p-5 sm:p-6 border border-white/10 relative overflow-hidden h-full flex flex-col justify-between">
            <div>
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-secondary/60 to-transparent" />

              <h2 className="font-display text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
                  </svg>
                </span>
                Registration Fees
              </h2>

              <div className="rounded-xl overflow-x-auto border border-white/10 mb-4">
                <table className="w-full text-left border-collapse min-w-[400px]">
                  <thead>
                    <tr className="bg-primary-900/60 border-b border-white/10">
                      <th className="p-3 font-semibold text-white text-xs sm:text-sm">Category</th>
                      <th className="p-3 font-semibold text-secondary text-xs sm:text-sm">Early Bird (By March 31)</th>
                      <th className="p-3 font-semibold text-gray-300 text-xs sm:text-sm">Regular</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {fees.map((f) => (
                      <tr key={f.cat} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 text-gray-200 text-xs sm:text-sm font-medium">{f.cat}</td>
                        <td className="p-3 text-primary-300 font-bold text-xs sm:text-sm">{f.early}</td>
                        <td className="p-3 text-white text-xs sm:text-sm">{f.regular}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-lg p-3 bg-primary-950/40 border border-primary-500/25 flex items-start sm:items-center space-x-2.5 text-xs sm:text-sm">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="text-gray-300">
                  <strong className="text-white">Notice:</strong> The online registration link and payment portal will be opened soon.
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10">
              <h4 className="font-display text-[11px] font-bold uppercase tracking-wider text-primary-400 mb-1">
                Questions & Suggestions?
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Concerning paper submissions, conference registrations, or program inquiries, please contact{" "}
                <a href="/contact-us" className="text-secondary hover:underline font-semibold">
                  TGenAI 2027 chairs
                </a>.
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================
            PART 2: Venue Map & Accommodation (50/50 Full Width)
        ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left: Conference Venue */}
          <div id="venue" className="glass rounded-2xl p-5 sm:p-6 border border-white/10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-400/35 flex items-center justify-center text-purple-400 shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Conference Venue
                  </h3>
                  <p className="text-emerald-400 font-semibold text-xs">
                    American International University-Bangladesh (AIUB)
                  </p>
                </div>
              </div>
              <p className="text-gray-300 text-xs sm:text-sm mb-4">
                408/1, Kuratoli, Khilkhet, Dhaka 1229, Bangladesh
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-white/15 shadow-xl h-56 sm:h-64 w-full bg-dark/80 mb-4">
              <iframe
                title="TGenAI 2027 Conference Venue — AIUB"
                src="https://www.google.com/maps?q=American+International+University-Bangladesh,+408/1+Kuratoli,+Khilkhet,+Dhaka+1229,+Bangladesh&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=American+International+University-Bangladesh+408/1+Kuratoli+Khilkhet+Dhaka+1229"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary-600/25 hover:bg-primary-600/45 border border-primary-400/40 text-white text-xs sm:text-sm font-semibold transition-all"
            >
              Open in Google Maps
            </a>
          </div>

          {/* Right: Accommodation */}
          <div id="accommodation" className="glass rounded-2xl p-5 sm:p-6 border border-white/10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-primary-500/20 border border-primary-400/35 flex items-center justify-center text-primary-400 shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    Accommodation
                  </h3>
                  <p className="text-gray-400 text-xs">
                    Suggested hotels near AIUB (drive time varies by traffic).
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {hotels.map((h) => (
                  <div
                    key={h.name}
                    className="rounded-xl p-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-primary-400/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                  >
                    <div>
                      <h4 className="font-display font-bold text-white text-xs sm:text-sm">
                        {h.name}
                      </h4>
                      <p className="text-gray-400 text-[11px] mt-0.5">{h.info}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={h.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-md bg-primary-600/80 hover:bg-primary-500 text-white text-[11px] font-semibold transition-colors"
                      >
                        Map
                      </a>
                      <a
                        href={h.webUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-gray-200 text-[11px] font-semibold transition-colors"
                      >
                        Website
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-gray-500 text-[10px] sm:text-[11px] mt-4 leading-relaxed">
              Note: Participants book accommodation independently. Any negotiated conference rates (if available) will be announced here.
            </p>
          </div>
        </div>

        {/* =========================================================
            PART 3: Supporting TGenAI 2027 — AIUB Only
        ========================================================= */}
        <div className="pt-6 border-t border-white/10">
          <div className="text-center mb-6">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold mb-0.5">
              Supporting TGenAI 2027
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-gradient">
              Organized &amp; Supported By
            </h3>
          </div>

          <div className="glass rounded-2xl p-6 sm:p-10 text-center relative overflow-hidden border border-primary-400/30 hover:border-primary-400/60 transition-all max-w-2xl mx-auto">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 via-secondary to-primary-400" />
            <p className="text-[11px] sm:text-xs font-bold text-primary-300 uppercase tracking-widest mb-4">
              Host &amp; Collaborating Institution
            </p>

            <div className="bg-white/95 rounded-2xl px-8 sm:px-12 py-5 sm:py-6 shadow-xl inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/aiub.png"
                alt="AIUB Logo"
                className="h-16 sm:h-20 w-auto object-contain shrink-0"
              />
              <div className="text-center sm:text-left">
                <span className="font-display text-lg sm:text-2xl font-extrabold text-[#0b3c87] block leading-tight">
                  American International University-Bangladesh
                </span>
                <span className="text-xs sm:text-sm font-semibold text-[#1d4ed8] tracking-wide block mt-1">
                  AIUB · Dhaka, Bangladesh
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
