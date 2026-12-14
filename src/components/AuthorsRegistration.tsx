const paperTypes = [
  { num: 1, label: "Full papers", text: "Submissions should be between 12 and 15 pages long including figures and references. Additional pages will be charged." },
  { num: 2, label: "Short papers", text: "High quality papers between 6 and 11 pages are also welcome and will be accepted as short papers based on their originality, significance of contribution to the field, technical merit, and presentation quality." },
  { num: 3, label: "Note on Short Papers", text: "The number of accepted short papers can only be at most 10% of the total accepted papers. Hence, we encourage full paper submissions.", warning: true },
];

const fees = [
  { cat: "Author (Academia)", early: "$250", regular: "$350" },
  { cat: "Author (Industry)", early: "$400", regular: "$550" },
  { cat: "Student Author", early: "$100", regular: "$150" },
  { cat: "Non-Author Attendee", early: "$100", regular: "$200" },
];

export default function AuthorsRegistration() {
  return (
    <section id="authors" className="py-16 sm:py-20 lg:py-24 bg-white/5 border-t border-white/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 flex items-center">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 mr-3 text-primary-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              Information for Authors
            </h2>
            <div className="prose prose-invert max-w-none text-gray-300 space-y-5 sm:space-y-6">
              <p className="leading-relaxed text-sm sm:text-base">
                We invite original, unpublished research papers relevant to the conference tracks. Submissions must not be concurrently under review elsewhere. <strong className="text-white">The experiments must be reproducible.</strong> Codes and datasets need to be available in public repositories. If they are copyrighted, they must be mentioned accordingly.
              </p>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-4">Paper Submission Information:</h3>
                <ol className="space-y-3 sm:space-y-4 list-none pl-0">
                  {paperTypes.map((p) => (
                    <li key={p.num} className={`flex items-start p-3 sm:p-4 rounded-xl border ${p.warning ? "bg-yellow-500/10 border-yellow-500/20" : "bg-white/5 border-white/5"}`}>
                      <span className={`flex items-center justify-center font-bold rounded-lg w-7 h-7 sm:w-8 sm:h-8 mr-3 shrink-0 text-sm ${p.warning ? "bg-yellow-500/20 text-yellow-400" : "bg-primary-600/20 text-primary-400"}`}>{p.num}</span>
                      <div className="text-sm sm:text-base">
                        <strong className={`block mb-1 ${p.warning ? "text-yellow-400" : "text-white"}`}>{p.label}:</strong>
                        {p.text}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="glass p-3 sm:p-4 rounded-xl border border-primary-500/20 flex items-center space-x-3">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-primary-200">Paper submission link will be made available soon.</span>
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-3">Paper Format</h3>
                <p className="text-xs sm:text-sm mb-4">
                  All paper submissions <strong className="text-white">MUST</strong> follow Springer LNCS Proceedings format. Read the official{" "}
                  <a href="https://www.springer.com/us/computer-science/lncs/conference-proceedings-guidelines" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline font-semibold">Springer LNCS Guidelines</a>.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-2">
                  <a href="/downloads/Author-template-Springer-LNCS.dotm" className="inline-flex items-center justify-center px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs sm:text-sm font-medium text-white transition-all">
                    <svg className="w-4 h-4 mr-2 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Microsoft Word Template
                  </a>
                  <a href="https://www.overleaf.com/latex/templates/springer-lecture-notes-in-computer-science/kzwwpvhwnvfj" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs sm:text-sm font-medium text-white transition-all">
                    <svg className="w-4 h-4 mr-2 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    Overleaf LaTeX Template
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div id="registration">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-6 flex items-center">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 mr-3 text-primary-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" />
              </svg>
              Registration Fees
            </h2>
            <div className="glass rounded-2xl overflow-x-auto mb-6">
              <table className="w-full text-left border-collapse min-w-[480px]">
                <thead>
                  <tr className="bg-primary-900/50 border-b border-white/10">
                    <th className="p-3 sm:p-4 font-semibold text-white text-sm sm:text-base">Category</th>
                    <th className="p-3 sm:p-4 font-semibold text-white text-sm sm:text-base">Early Bird (By Sep 1)</th>
                    <th className="p-3 sm:p-4 font-semibold text-white text-sm sm:text-base">Regular</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {fees.map((f) => (
                    <tr key={f.cat} className="hover:bg-white/5 transition-colors">
                      <td className="p-3 sm:p-4 text-gray-300 text-sm sm:text-base">{f.cat}</td>
                      <td className="p-3 sm:p-4 text-primary-300 font-medium text-sm sm:text-base">{f.early}</td>
                      <td className="p-3 sm:p-4 text-white text-sm sm:text-base">{f.regular}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="glass border border-primary-500/30 bg-primary-950/20 p-4 rounded-xl flex items-start sm:items-center space-x-3 text-xs sm:text-sm">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center text-primary-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-gray-300">
                <strong className="text-white">Notice:</strong> The online registration link and payment portal will be opened soon.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
