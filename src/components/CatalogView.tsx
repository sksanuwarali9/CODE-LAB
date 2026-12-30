import {useEffect, useMemo, useState} from 'react';
import {Check, Search} from 'lucide-react';
import {MODULES, SECTION_MODULES_MAP} from '../data/problems';
import {SECTION_META_MAP, SECTIONS_META} from '../data/sections';
import type {ModuleName, Problem, ProblemKind, ProblemSection} from '../types/problem';

const PAGE_SIZE = 18;

interface CatalogViewProps {
  problems: Problem[];
  solvedIds: Set<number>;
  activeSection: 'ALL' | ProblemSection;
  onChangeSection: (section: 'ALL' | ProblemSection) => void;
  onSelectProblem: (problem: Problem) => void;
}

export function CatalogView({
  problems,
  solvedIds,
  activeSection,
  onChangeSection,
  onSelectProblem,
}: CatalogViewProps) {
  const [selectedModule, setSelectedModule] = useState<ModuleName | 'All'>('All');
  const [selectedKind, setSelectedKind] = useState<ProblemKind | 'ALL'>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<'ALL' | 'SOLVED' | 'UNSOLVED'>('ALL');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const sectionCounts = useMemo(() => {
    const counts: Record<ProblemSection, number> = {
      CORE: 0,
      REGEX: 0,
      OOP: 0,
      FUNDAMENTALS: 0,
      CONTROL: 0,
      FUNCTIONS: 0,
      STRUCTURES: 0,
      STRINGS_ADV: 0,
      FILES_IO: 0,
      EXCEPTIONS: 0,
    };
    for (const p of problems) {
      const part: ProblemSection = p.section ?? 'CORE';
      counts[part] = (counts[part] ?? 0) + 1;
    }
    return counts;
  }, [problems]);

  const activeMeta = activeSection === 'ALL' ? null : SECTION_META_MAP[activeSection];

  const visibleModules = useMemo(() => {
    if (activeSection === 'ALL') return MODULES;
    return SECTION_MODULES_MAP[activeSection];
  }, [activeSection]);

  useEffect(() => {
    setSelectedModule('All');
  }, [activeSection]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return problems.filter((p) => {
      const part: ProblemSection = p.section ?? 'CORE';
      if (activeSection !== 'ALL' && part !== activeSection) return false;
      if (selectedModule !== 'All' && p.module !== selectedModule) return false;
      if (selectedKind !== 'ALL' && p.kind !== selectedKind) return false;
      const isSolved = solvedIds.has(p.id);
      if (selectedStatus === 'SOLVED' && !isSolved) return false;
      if (selectedStatus === 'UNSOLVED' && isSolved) return false;
      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.module.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          String(p.id) === q
        );
      }
      return true;
    });
  }, [problems, activeSection, selectedModule, selectedKind, selectedStatus, query, solvedIds]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [activeSection, selectedModule, selectedKind, selectedStatus, query]);

  const paginated = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, safePage]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const pct = problems.length > 0 ? Math.round((solvedIds.size / problems.length) * 100) : 0;

  return (
    <main className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      {/* Compact Hero / Progress Strip */}
      <div className="mb-8 flex flex-col justify-between gap-6 border-b-2 border-[#141414] pb-7 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-[#52524E]">
            {activeMeta ? activeMeta.subtitle : `Structured Practice Curriculum · ${SECTIONS_META.length} Parts`}
          </p>
          <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#141414] sm:text-5xl">
            {activeMeta
              ? `${activeMeta.fullTitle} — ${sectionCounts[activeMeta.id]}`
              : `${problems.length} Coding Problems`}
          </h1>
          <div className="mt-3 h-1.5 w-16 bg-[#D62828]" />
        </div>

        <div className="w-full max-w-sm">
          <div className="flex items-baseline justify-between text-xs font-semibold uppercase tracking-wider text-[#141414]">
            <span>Local Progress</span>
            <span className="tabular-nums text-[#0F766E]">
              {solvedIds.size} / {problems.length} ({pct}%)
            </span>
          </div>
          <div className="mt-2 h-3 w-full border-2 border-[#141414] bg-white">
            <div
              className="h-full bg-[#0F766E] transition-all duration-200"
              style={{width: `${pct}%`}}
            />
          </div>
        </div>
      </div>

      {/* 10-Part Switcher */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeSection('ALL')}
          className={`border-2 border-[#141414] px-3.5 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            activeSection === 'ALL'
              ? 'bg-[#141414] text-[#FBF9F2]'
              : 'bg-white text-[#141414] hover:bg-[#F4F1E6]'
          }`}
        >
          All Parts ({problems.length})
        </button>
        {SECTIONS_META.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => onChangeSection(sec.id)}
              className={`border-2 border-[#141414] px-3.5 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isActive ? sec.activeBg : 'bg-white text-[#141414] hover:bg-[#F4F1E6]'
              }`}
            >
              {sec.partLabel} · {sec.shortLabel} ({sectionCounts[sec.id]})
            </button>
          );
        })}
      </div>

      {/* Filters Toolbar */}
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52524E]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search title, topic, or problem number..."
              className="w-full border-2 border-[#141414] bg-white py-2.5 pl-10 pr-4 text-xs font-medium text-[#141414] placeholder:text-[#73736C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(['ALL', 'WRITE', 'GUESS'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedKind(k)}
                className={`border-2 border-[#141414] px-3 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedKind === k
                    ? 'bg-[#141414] text-[#FBF9F2]'
                    : 'bg-white text-[#141414] hover:bg-[#F4F1E6]'
                }`}
              >
                {k === 'ALL' ? 'All Types' : k}
              </button>
            ))}

            <span className="mx-1 hidden h-6 w-px bg-[#C9C5B6] sm:inline-block" aria-hidden="true" />

            {(['ALL', 'UNSOLVED', 'SOLVED'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setSelectedStatus(st)}
                className={`border-2 border-[#141414] px-3 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  selectedStatus === st
                    ? 'bg-[#0F766E] text-white'
                    : 'bg-white text-[#141414] hover:bg-[#F4F1E6]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Module / Subtopic Filter Row */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedModule('All')}
            className={`border-2 border-[#141414] px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              selectedModule === 'All'
                ? 'bg-[#141414] text-[#FBF9F2]'
                : 'bg-[#FBF9F2] text-[#141414] hover:bg-white'
            }`}
          >
            {activeMeta
              ? `All ${activeMeta.shortLabel} (${sectionCounts[activeMeta.id]})`
              : `All Modules (${problems.length})`}
          </button>
          {visibleModules.map((mod) => {
            const count = problems.filter(
              (p) => (activeSection === 'ALL' || (p.section ?? 'CORE') === activeSection) && p.module === mod,
            ).length;
            if (count === 0) return null;
            const active = selectedModule === mod;
            return (
              <button
                key={mod}
                type="button"
                onClick={() => setSelectedModule(mod)}
                className={`border-2 border-[#141414] px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#141414] text-[#FBF9F2]'
                    : 'bg-[#FBF9F2] text-[#141414] hover:bg-white'
                }`}
              >
                {mod} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count + Top Previous / Next */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#52524E] tabular-nums">
          Showing {paginated.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
          {(safePage - 1) * PAGE_SIZE + paginated.length} of {filtered.length} problems
          {totalPages > 1 ? ` · Page ${safePage}/${totalPages}` : ''}
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => goToPage(safePage - 1)}
            className="border-2 border-[#141414] bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#141414] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#141414] hover:text-[#FBF9F2] disabled:cursor-not-allowed disabled:border-[#C9C5B6] disabled:text-[#9C988B] disabled:hover:bg-white disabled:hover:text-[#9C988B]"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => goToPage(safePage + 1)}
            className="border-2 border-[#141414] bg-[#141414] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FBF9F2] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E2E2B] disabled:cursor-not-allowed disabled:border-[#C9C5B6] disabled:bg-[#F4F1E6] disabled:text-[#9C988B]"
          >
            Next →
          </button>
        </div>
      </div>

      {/* 3-Column Wireframe Card Grid */}
      {filtered.length === 0 ? (
        <div className="border-2 border-[#141414] bg-white p-12 text-center">
          <p className="font-display text-lg font-bold uppercase text-[#141414]">
            No Matching Problems
          </p>
          <p className="mt-2 text-sm text-[#52524E]">
            Try clearing your search or switching module filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedModule('All');
              setSelectedKind('ALL');
              setSelectedStatus('ALL');
            }}
            className="mt-5 border-2 border-[#141414] bg-[#141414] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FBF9F2] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {paginated.map((problem) => {
            const solved = solvedIds.has(problem.id);
            const part = problem.section ?? 'CORE';
            const secMeta = SECTION_META_MAP[part];
            return (
              <button
                key={problem.id}
                type="button"
                onClick={() => onSelectProblem(problem)}
                className="group flex h-full flex-col justify-between border-2 border-[#141414] bg-white p-5 text-left cursor-pointer transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#141414] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-block border-2 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          problem.kind === 'WRITE'
                            ? 'border-[#D62828] text-[#D62828]'
                            : 'border-[#0F766E] text-[#0F766E]'
                        }`}
                      >
                        {problem.kind}
                      </span>
                      {part !== 'CORE' && (
                        <span
                          className={`inline-block border-2 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${secMeta.badgeBorder} ${secMeta.badgeBg} ${secMeta.badgeText}`}
                        >
                          {secMeta.partLabel}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold tabular-nums text-[#52524E]">
                      {solved && (
                        <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                          <Check className="h-3.5 w-3.5 stroke-[3]" />
                          Done
                        </span>
                      )}
                      <span>#{String(problem.id).padStart(3, '0')}</span>
                    </div>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-black uppercase leading-snug tracking-tight text-[#141414] group-hover:text-[#D62828]">
                    {problem.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#52524E]">
                    {problem.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#E6E2D5] pt-3 text-[11px] font-medium text-[#52524E]">
                  <span className="truncate">{part !== 'CORE' ? problem.topic : problem.module}</span>
                  <span aria-hidden="true">·</span>
                  <span className="shrink-0">{part !== 'CORE' ? problem.module : `L${problem.lecture}`}</span>
                  <span aria-hidden="true">·</span>
                  <span className="shrink-0">{problem.difficulty}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Previous / Next Page Bar */}
      <nav
        aria-label="Catalog pagination"
        className="mt-10 flex flex-col items-stretch justify-between gap-4 border-t-4 border-[#141414] pt-5 sm:flex-row sm:items-center"
      >
        <div className="flex-1 text-left">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => goToPage(safePage - 1)}
            className="border-2 border-[#141414] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#141414] hover:text-[#FBF9F2] disabled:cursor-not-allowed disabled:border-[#C9C5B6] disabled:text-[#9C988B] disabled:hover:bg-white disabled:hover:text-[#9C988B]"
          >
            ← Previous Page
          </button>
        </div>

        <div className="text-center text-xs font-bold uppercase tracking-widest text-[#52524E] tabular-nums">
          Page {safePage} / {totalPages}
        </div>

        <div className="flex-1 text-right">
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => goToPage(safePage + 1)}
            className="border-2 border-[#141414] bg-[#141414] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FBF9F2] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E2E2B] disabled:cursor-not-allowed disabled:border-[#C9C5B6] disabled:bg-[#F4F1E6] disabled:text-[#9C988B]"
          >
            Next Page →
          </button>
        </div>
      </nav>
    </main>
  );
}
