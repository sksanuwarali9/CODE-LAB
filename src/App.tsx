import {useEffect, useMemo, useState} from 'react';
import {CatalogView} from './components/CatalogView';
import {GuideView} from './components/GuideView';
import {Header, type AppViewMode} from './components/Header';
import {OjtCatalogView} from './components/OjtCatalogView';
import {OjtPracticeView} from './components/OjtPracticeView';
import {PracticeView} from './components/PracticeView';
import {OJT_PROJECTS} from './data/ojt';
import {PROBLEMS} from './data/problems';
import {
  loadOjtProgress,
  ojtDraftKey,
  saveOjtProgress,
} from './lib/ojtStorage';
import {
  draftKey,
  loadProgress,
  saveProgress,
  type StoredProgress,
} from './lib/storage';
import type {OjtDraft, OjtProject, OjtSectionId, StoredOjtProgress} from './types/ojt';
import type {Language, Problem, ProblemSection} from './types/problem';

export default function App() {
  const [progress, setProgress] = useState<StoredProgress>(() => loadProgress());
  const [ojtProgress, setOjtProgress] = useState<StoredOjtProgress>(() => loadOjtProgress());
  const [activeView, setActiveView] = useState<AppViewMode>('practice');
  const [catalogSection, setCatalogSection] = useState<'ALL' | ProblemSection>('ALL');
  const [ojtSection, setOjtSection] = useState<'ALL' | OjtSectionId>('ALL');

  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const initial = loadProgress().lastProblemSlug;
    if (initial && PROBLEMS.some((p) => p.slug === initial)) return initial;
    return PROBLEMS[0].slug;
  });

  const [activeOjtSlug, setActiveOjtSlug] = useState<string>(() => {
    const initial = loadOjtProgress().lastProjectSlug;
    if (initial && OJT_PROJECTS.some((p) => p.slug === initial)) return initial;
    return OJT_PROJECTS[0].slug;
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    saveOjtProgress(ojtProgress);
  }, [ojtProgress]);

  const solvedSet = useMemo(() => new Set(progress.solvedIds), [progress.solvedIds]);
  const unlockedSet = useMemo(
    () => new Set(progress.unlockedSolutionIds),
    [progress.unlockedSolutionIds],
  );

  const ojtSolvedSet = useMemo(() => new Set(ojtProgress.solvedIds), [ojtProgress.solvedIds]);
  const ojtUnlockedSet = useMemo(
    () => new Set(ojtProgress.unlockedSolutionIds),
    [ojtProgress.unlockedSolutionIds],
  );

  const activeProblem = useMemo(() => {
    return PROBLEMS.find((p) => p.slug === activeSlug) ?? PROBLEMS[0];
  }, [activeSlug]);

  const activeProblemList = useMemo(() => {
    if (catalogSection !== 'ALL') {
      const subset = PROBLEMS.filter((p) => (p.section ?? 'CORE') === catalogSection);
      if (subset.some((p) => p.slug === activeProblem.slug)) return subset;
    }
    return PROBLEMS;
  }, [catalogSection, activeProblem.slug]);

  const problemIndex = useMemo(() => {
    const idx = activeProblemList.findIndex((p) => p.slug === activeProblem.slug);
    return idx >= 0 ? idx : 0;
  }, [activeProblemList, activeProblem.slug]);

  const prevProblem = problemIndex > 0 ? activeProblemList[problemIndex - 1] : null;
  const nextProblem =
    problemIndex < activeProblemList.length - 1 ? activeProblemList[problemIndex + 1] : null;
  const language = progress.preferredLanguage;

  const rawDraft = progress.drafts[draftKey(activeProblem.id, language)];
  const isStalePlaceholderDraft =
    rawDraft !== undefined &&
    [1, 2, 3, 7, 10, 13, 92].includes(activeProblem.id) &&
    /^(#\s*(Predict the output and print it|Print the exact (predicted )?output( lines)?)|\/\/\s*(Predict the output and print it|Print the exact (predicted )?output( lines)?))/m.test(
      rawDraft.trim(),
    );
  const currentCode =
    rawDraft !== undefined && !isStalePlaceholderDraft
      ? rawDraft
      : activeProblem.templates[language];

  // OJT active project + scoped list
  const activeOjtProject = useMemo(() => {
    return OJT_PROJECTS.find((p) => p.slug === activeOjtSlug) ?? OJT_PROJECTS[0];
  }, [activeOjtSlug]);

  const activeOjtList = useMemo(() => {
    if (ojtSection !== 'ALL') {
      const subset = OJT_PROJECTS.filter((p) => p.section === ojtSection);
      if (subset.some((p) => p.slug === activeOjtProject.slug)) return subset;
    }
    return OJT_PROJECTS;
  }, [ojtSection, activeOjtProject.slug]);

  const ojtIndex = useMemo(() => {
    const idx = activeOjtList.findIndex((p) => p.slug === activeOjtProject.slug);
    return idx >= 0 ? idx : 0;
  }, [activeOjtList, activeOjtProject.slug]);

  const prevOjtProject = ojtIndex > 0 ? activeOjtList[ojtIndex - 1] : null;
  const nextOjtProject = ojtIndex < activeOjtList.length - 1 ? activeOjtList[ojtIndex + 1] : null;

  const currentOjtDraft: OjtDraft = useMemo(() => {
    const saved = ojtProgress.drafts[ojtDraftKey(activeOjtProject.id)];
    if (saved) return saved;
    return {
      html: activeOjtProject.starterHtml,
      css: activeOjtProject.starterCss,
      js: activeOjtProject.starterJs,
    };
  }, [ojtProgress.drafts, activeOjtProject]);

  // Coding Lab handlers
  const handleSelectProblem = (problem: Problem) => {
    setActiveSlug(problem.slug);
    setActiveView('practice');
    setProgress((prev) => ({...prev, lastProblemSlug: problem.slug}));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleChangeLanguage = (lang: Language) => {
    setProgress((prev) => ({...prev, preferredLanguage: lang}));
  };

  const handleChangeCode = (nextCode: string) => {
    const key = draftKey(activeProblem.id, language);
    setProgress((prev) => ({
      ...prev,
      drafts: {...prev.drafts, [key]: nextCode},
    }));
  };

  const handleResetCode = () => {
    const key = draftKey(activeProblem.id, language);
    setProgress((prev) => {
      const nextDrafts = {...prev.drafts};
      delete nextDrafts[key];
      return {...prev, drafts: nextDrafts};
    });
  };

  const handleMarkSolved = (problemId: number) => {
    setProgress((prev) => ({
      ...prev,
      solvedIds: prev.solvedIds.includes(problemId)
        ? prev.solvedIds
        : [...prev.solvedIds, problemId],
      unlockedSolutionIds: prev.unlockedSolutionIds.includes(problemId)
        ? prev.unlockedSolutionIds
        : [...prev.unlockedSolutionIds, problemId],
    }));
  };

  const handleUnlockSolution = (problemId: number) => {
    setProgress((prev) => ({
      ...prev,
      unlockedSolutionIds: prev.unlockedSolutionIds.includes(problemId)
        ? prev.unlockedSolutionIds
        : [...prev.unlockedSolutionIds, problemId],
    }));
  };

  const handleResetAllProgress = () => {
    setProgress({
      solvedIds: [],
      unlockedSolutionIds: [],
      drafts: {},
      preferredLanguage: 'python',
      lastProblemSlug: PROBLEMS[0].slug,
    });
  };

  // OJT Web Lab handlers
  const handleSelectOjtProject = (project: OjtProject) => {
    setActiveOjtSlug(project.slug);
    setActiveView('ojt-practice');
    setOjtProgress((prev) => ({...prev, lastProjectSlug: project.slug}));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleChangeOjtDraft = (next: OjtDraft) => {
    const key = ojtDraftKey(activeOjtProject.id);
    setOjtProgress((prev) => ({
      ...prev,
      drafts: {...prev.drafts, [key]: next},
    }));
  };

  const handleResetOjtDraft = () => {
    const key = ojtDraftKey(activeOjtProject.id);
    setOjtProgress((prev) => {
      const nextDrafts = {...prev.drafts};
      delete nextDrafts[key];
      return {...prev, drafts: nextDrafts};
    });
  };

  const handleMarkOjtSolved = (projectId: number) => {
    setOjtProgress((prev) => ({
      ...prev,
      solvedIds: prev.solvedIds.includes(projectId)
        ? prev.solvedIds
        : [...prev.solvedIds, projectId],
      unlockedSolutionIds: prev.unlockedSolutionIds.includes(projectId)
        ? prev.unlockedSolutionIds
        : [...prev.unlockedSolutionIds, projectId],
    }));
  };

  const handleUnlockOjtSolution = (projectId: number) => {
    setOjtProgress((prev) => ({
      ...prev,
      unlockedSolutionIds: prev.unlockedSolutionIds.includes(projectId)
        ? prev.unlockedSolutionIds
        : [...prev.unlockedSolutionIds, projectId],
    }));
  };

  const isScenicView = activeView === 'practice' || activeView === 'ojt-practice';

  return (
    <div
      className={`min-h-screen overflow-x-hidden text-[#141414] flex flex-col ${
        isScenicView ? 'bg-[#1B3328]' : 'bg-[#FBF9F2]'
      }`}
    >
      <Header
        activeView={activeView}
        codingSolvedCount={solvedSet.size}
        codingTotalCount={PROBLEMS.length}
        ojtSolvedCount={ojtSolvedSet.size}
        ojtTotalCount={OJT_PROJECTS.length}
        onNavigateCodingCatalog={() => {
          setActiveView('catalog');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onNavigateCodingPractice={() => {
          setActiveView('practice');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onNavigateOjtCatalog={() => {
          setActiveView('ojt-catalog');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onNavigateOjtPractice={() => {
          setActiveView('ojt-practice');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
        onNavigateGuide={() => {
          setActiveView('guide');
          window.scrollTo({top: 0, behavior: 'smooth'});
        }}
      />

      <div className="flex-1">
        {activeView === 'catalog' && (
          <CatalogView
            problems={PROBLEMS}
            solvedIds={solvedSet}
            activeSection={catalogSection}
            onChangeSection={setCatalogSection}
            onSelectProblem={handleSelectProblem}
          />
        )}

        {activeView === 'practice' && (
          <PracticeView
            problem={activeProblem}
            problemIndex={problemIndex}
            totalProblems={activeProblemList.length}
            prevProblem={prevProblem}
            nextProblem={nextProblem}
            language={language}
            code={currentCode}
            isSolved={solvedSet.has(activeProblem.id)}
            isSolutionUnlocked={
              solvedSet.has(activeProblem.id) || unlockedSet.has(activeProblem.id)
            }
            onChangeLanguage={handleChangeLanguage}
            onChangeCode={handleChangeCode}
            onResetCode={handleResetCode}
            onMarkSolved={handleMarkSolved}
            onUnlockSolution={handleUnlockSolution}
            onNavigateProblem={handleSelectProblem}
          />
        )}

        {activeView === 'ojt-catalog' && (
          <OjtCatalogView
            projects={OJT_PROJECTS}
            solvedIds={ojtSolvedSet}
            activeSection={ojtSection}
            onChangeSection={setOjtSection}
            onSelectProject={handleSelectOjtProject}
          />
        )}

        {activeView === 'ojt-practice' && (
          <OjtPracticeView
            project={activeOjtProject}
            projectIndex={ojtIndex}
            totalProjects={activeOjtList.length}
            prevProject={prevOjtProject}
            nextProject={nextOjtProject}
            draft={currentOjtDraft}
            isSolved={ojtSolvedSet.has(activeOjtProject.id)}
            isSolutionUnlocked={
              ojtSolvedSet.has(activeOjtProject.id) || ojtUnlockedSet.has(activeOjtProject.id)
            }
            onChangeDraft={handleChangeOjtDraft}
            onResetDraft={handleResetOjtDraft}
            onMarkSolved={handleMarkOjtSolved}
            onUnlockSolution={handleUnlockOjtSolution}
            onNavigateProject={handleSelectOjtProject}
          />
        )}

        {activeView === 'guide' && (
          <GuideView
            progress={progress}
            totalProblems={PROBLEMS.length}
            onImportProgress={(next) => setProgress(next)}
            onResetAllProgress={handleResetAllProgress}
            onOpenCatalog={() => {
              setActiveView('catalog');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            onStartPractice={() => {
              setActiveView('practice');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
          />
        )}
      </div>
    </div>
  );
}
