"use client";

import { useMemo, useState } from "react";
import { committeeGroups } from "@/data/committee";

const fullWidthGroups = ["International Advisors", "Technical Committee Members"];

export default function CommitteeClient() {
  const [query, setQuery] = useState("");

  const totalGroups = committeeGroups.length;
  const totalMembers = useMemo(
    () => committeeGroups.reduce((sum, g) => sum + g.members.length, 0),
    []
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return committeeGroups;
    return committeeGroups
      .map((g) => ({
        ...g,
        members: g.members.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.affiliation.toLowerCase().includes(q) ||
            g.title.toLowerCase().includes(q)
        ),
      }))
      .filter((g) => g.members.length > 0);
  }, [query]);

  const showingCount = filteredGroups.reduce((s, g) => s + g.members.length, 0);

  return (
    <main className="relative z-10 py-10 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12">
        {/* Compact Count + Search Bar */}
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10 glass rounded-full px-4 sm:px-5 py-2 border border-primary-400/30 shadow-[0_10px_35px_rgba(0,0,0,0.45)] flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-500/15 border border-primary-400/30 text-[11px] sm:text-xs font-semibold text-primary-200">
              <span className="text-gray-400 font-normal">Committees</span>
              <strong className="font-display text-sm text-white">{totalGroups}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/30 text-[11px] sm:text-xs font-semibold text-primary-200">
              <span className="text-gray-400 font-normal">Members</span>
              <strong className="font-display text-sm text-white">{totalMembers}</strong>
            </span>
          </div>

          <div className="hidden sm:block w-px h-5 bg-white/15 shrink-0" />

          <div className="relative flex-1 w-full">
            <svg
              className="w-4 h-4 text-primary-300 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z"
              />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search member, role, or institution..."
              className="w-full bg-transparent pl-8 pr-7 py-1 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors text-xs"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {query.trim() && (
          <p className="text-center text-[11px] sm:text-xs text-gray-400 -mt-5 mb-6">
            Showing <strong className="text-secondary">{showingCount}</strong>{" "}
            {showingCount === 1 ? "member" : "members"} for &ldquo;{query}&rdquo;
          </p>
        )}

        {/* Exact original committee grid */}
        {filteredGroups.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center max-w-md mx-auto border border-white/10">
            <p className="text-gray-300 text-sm sm:text-base">
              No committee members found for &ldquo;{query}&rdquo;.
            </p>
            <button
              onClick={() => setQuery("")}
              className="mt-4 px-4 py-1.5 rounded-full bg-primary-600/30 hover:bg-primary-600/50 border border-primary-400/40 text-xs text-primary-200 font-semibold"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {filteredGroups.map((group) => {
              const isFullWidth =
                fullWidthGroups.includes(group.title) || group.layout === "wide";

              return (
                <div
                  key={group.title}
                  className={`glass p-5 sm:p-8 rounded-3xl border border-white/5 relative overflow-hidden group h-full flex flex-col ${
                    fullWidthGroups.includes(group.title)
                      ? "md:col-span-2 lg:col-span-3"
                      : isFullWidth
                      ? "md:col-span-2"
                      : ""
                  }`}
                >
                  <h3 className="font-display text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-primary-400 border-b border-white/10 pb-3 flex items-center shrink-0">
                    <span className="w-1.5 h-5 sm:h-6 bg-secondary rounded-full mr-3 shrink-0" />
                    {group.title}
                  </h3>
                  <ul
                    className={`flex-1 ${
                      group.members.length > 3
                        ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 content-start"
                        : "space-y-3 sm:space-y-4"
                    }`}
                  >
                    {group.members.map((m, i) => (
                      <li key={`${m.name}-${i}`} className="text-xs sm:text-sm">
                        <strong className="text-white block font-medium">{m.name}</strong>
                        <span className="text-gray-400 text-[11px] sm:text-xs">
                          {m.affiliation}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
