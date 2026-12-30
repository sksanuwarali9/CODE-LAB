export type AppViewMode = 'catalog' | 'practice' | 'guide' | 'ojt-catalog' | 'ojt-practice';

interface HeaderProps {
  activeView: AppViewMode;
  codingSolvedCount: number;
  codingTotalCount: number;
  ojtSolvedCount: number;
  ojtTotalCount: number;
  onNavigateCodingCatalog: () => void;
  onNavigateCodingPractice: () => void;
  onNavigateOjtCatalog: () => void;
  onNavigateOjtPractice: () => void;
  onNavigateGuide: () => void;
}

export function Header({
  activeView,
  codingSolvedCount,
  codingTotalCount,
  ojtSolvedCount,
  ojtTotalCount,
  onNavigateCodingCatalog,
  onNavigateCodingPractice,
  onNavigateOjtCatalog,
  onNavigateOjtPractice,
  onNavigateGuide,
}: HeaderProps) {
  const isOjt = activeView === 'ojt-catalog' || activeView === 'ojt-practice';
  const isCoding = activeView === 'catalog' || activeView === 'practice';

  const handleRightCta = () => {
    if (activeView === 'ojt-catalog') onNavigateOjtPractice();
    else if (activeView === 'ojt-practice') onNavigateOjtCatalog();
    else if (activeView === 'catalog') onNavigateCodingPractice();
    else onNavigateCodingCatalog();
  };

  const rightCtaLabel =
    activeView === 'ojt-catalog'
      ? 'Open OJT Lab'
      : activeView === 'ojt-practice'
        ? 'All OJT Projects'
        : activeView === 'catalog'
          ? 'Open Workspace'
          : 'All Problems';

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[#1B2E24] bg-[#F5F8F3]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-6 lg:px-8">
        <button
          type="button"
          onClick={isOjt ? onNavigateOjtCatalog : onNavigateCodingCatalog}
          className="font-display text-xl font-black tracking-tight text-[#141414] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141414]"
        >
          CODE*LAB
        </button>

        <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold tracking-wider uppercase text-[#52524E]">
          <button
            type="button"
            onClick={onNavigateCodingCatalog}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-[#141414] ${
              isCoding ? 'text-[#141414] border-b-2 border-[#141414]' : ''
            }`}
          >
            Coding ({codingTotalCount})
          </button>
          <button
            type="button"
            onClick={onNavigateOjtCatalog}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-[#0F766E] ${
              isOjt ? 'text-[#0F766E] border-b-2 border-[#0F766E]' : ''
            }`}
          >
            OJT Web ({ojtTotalCount})
          </button>
          <button
            type="button"
            onClick={isOjt ? onNavigateOjtPractice : onNavigateCodingPractice}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-[#141414] ${
              activeView === 'practice' || activeView === 'ojt-practice'
                ? 'text-[#141414] border-b-2 border-[#141414]'
                : ''
            }`}
          >
            Workspace
          </button>
          <button
            type="button"
            onClick={onNavigateGuide}
            className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors hover:text-[#141414] ${
              activeView === 'guide' ? 'text-[#141414] border-b-2 border-[#141414]' : ''
            }`}
          >
            Local Guide
          </button>
          <span className="whitespace-nowrap shrink-0 tabular-nums text-[#0F766E]">
            {isOjt
              ? `${ojtSolvedCount}/${ojtTotalCount} Done`
              : `${codingSolvedCount}/${codingTotalCount} Solved`}
          </span>
        </nav>

        <button
          type="button"
          onClick={handleRightCta}
          className="border-2 border-[#141414] bg-white px-4 py-2 text-xs font-bold tracking-wider uppercase text-[#141414] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#141414] hover:text-[#FBF9F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141414]"
        >
          {rightCtaLabel}
        </button>
      </div>

      {/* Compact mobile / narrow-screen 2-part track bar */}
      <div className="flex items-center justify-center gap-2 border-t border-[#CBD5CC] bg-[#EAF1EC]/95 px-3 py-1.5 lg:hidden">
        <button
          type="button"
          onClick={onNavigateCodingCatalog}
          className={`flex-1 border-2 border-[#1B2E24] px-2 py-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
            isCoding ? 'bg-[#1B2E24] text-[#F5F8F3]' : 'bg-white text-[#141414]'
          }`}
        >
          Coding ({codingTotalCount})
        </button>
        <button
          type="button"
          onClick={onNavigateOjtCatalog}
          className={`flex-1 border-2 border-[#1B2E24] px-2 py-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer ${
            isOjt ? 'bg-[#0F766E] text-white' : 'bg-white text-[#141414]'
          }`}
        >
          OJT Web ({ojtTotalCount})
        </button>
      </div>
    </header>
  );
}
