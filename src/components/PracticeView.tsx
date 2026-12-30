import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Lock,
  Trees,
  Unlock,
  X,
} from 'lucide-react';
import {SECTION_META_MAP} from '../data/sections';
import {getNatureSceneForProblem} from '../lib/natureScenes';
import {executeCode, formatNormalizedOutput, outputsMatch} from '../lib/runner';
import type {Language, Problem, TestResult} from '../types/problem';
import {CodeEditor} from './CodeEditor';

interface PracticeViewProps {
  problem: Problem;
  problemIndex: number;
  totalProblems: number;
  prevProblem: Problem | null;
  nextProblem: Problem | null;
  language: Language;
  code: string;
  isSolved: boolean;
  isSolutionUnlocked: boolean;
  onChangeLanguage: (lang: Language) => void;
  onChangeCode: (nextCode: string) => void;
  onResetCode: () => void;
  onMarkSolved: (problemId: number) => void;
  onUnlockSolution: (problemId: number) => void;
  onNavigateProblem: (problem: Problem) => void;
}

const LANG_META: Record<Language, {label: string; file: string; ready: string}> = {
  python: {label: 'Python', file: 'MAIN.PY', ready: 'PYTHON READY'},
  java: {label: 'Java', file: 'MAIN.JAVA', ready: 'JAVA READY'},
  javascript: {label: 'JavaScript', file: 'MAIN.JS', ready: 'JS READY'},
};

export function PracticeView({
  problem,
  problemIndex,
  totalProblems,
  prevProblem,
  nextProblem,
  language,
  code,
  isSolved,
  isSolutionUnlocked,
  onChangeLanguage,
  onChangeCode,
  onResetCode,
  onMarkSolved,
  onUnlockSolution,
  onNavigateProblem,
}: PracticeViewProps) {
  const [rightTab, setRightTab] = useState<'results' | 'custom'>('results');
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [submittedRun, setSubmittedRun] = useState(false);
  const [expandedTests, setExpandedTests] = useState<Set<number>>(new Set([0, 1, 2]));
  const [customInput, setCustomInput] = useState('');
  const [customOutput, setCustomOutput] = useState<{stdout: string; error?: string; elapsedMs: number} | null>(null);
  const [solutionLang, setSolutionLang] = useState<Language>(language);
  const [showSolution, setShowSolution] = useState(false);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const [shuffleStep, setShuffleStep] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const activeScene = useMemo(
    () => getNatureSceneForProblem(problem.id, shuffleStep),
    [problem.id, shuffleStep],
  );

  const sampleTests = useMemo(
    () => problem.tests.filter((t) => !t.hidden),
    [problem.tests],
  );
  const hiddenCount = problem.tests.length - sampleTests.length;

  // Reset run state cleanly when navigating to a different problem
  useEffect(() => {
    setResults(null);
    setSubmittedRun(false);
    setExpandedTests(new Set([0, 1, 2]));
    setCustomInput(sampleTests[0]?.input ?? '');
    setCustomOutput(null);
    setShowSolution(isSolutionUnlocked);
    setCopiedSolution(false);
    setShuffleStep(0);
    setImgFailed(false);
  }, [problem.id]);

  // Keep solution preview tab synced when switching active editor language
  useEffect(() => {
    setSolutionLang(language);
  }, [language]);

  // Reveal solution automatically when unlocked via passing all tests
  useEffect(() => {
    if (isSolutionUnlocked) {
      setShowSolution(true);
    }
  }, [isSolutionUnlocked]);

  const executeTests = (includeHidden: boolean) => {
    setRightTab('results');
    const testsToRun = problem.tests;
    const computed: TestResult[] = testsToRun.map((t, index) => {
      if (t.hidden && !includeHidden) {
        return {
          index,
          hidden: true,
          input: t.input,
          expected: t.expected,
          actual: '',
          passed: false,
        };
      }
      const exec = executeCode(language, code, t.input);
      const passed = !exec.error && outputsMatch(exec.stdout, t.expected);
      return {
        index,
        hidden: Boolean(t.hidden),
        input: t.input,
        expected: t.expected,
        actual: exec.error ? `Error: ${exec.error}` : formatNormalizedOutput(exec.stdout),
        passed,
        error: exec.error,
      };
    });

    setResults(computed);
    setSubmittedRun(includeHidden);

    const openSet = new Set<number>();
    computed.forEach((r) => {
      if (!r.hidden || (!r.passed && includeHidden)) {
        if (!r.hidden) openSet.add(r.index);
      }
    });
    // Auto-expand first failing hidden test if any
    if (includeHidden) {
      const firstHiddenFail = computed.find((r) => r.hidden && !r.passed);
      if (firstHiddenFail) openSet.add(firstHiddenFail.index);
    }
    setExpandedTests(openSet);

    if (includeHidden && computed.every((r) => r.passed)) {
      onMarkSolved(problem.id);
    }
  };

  const handleRunCustom = () => {
    const exec = executeCode(language, code, customInput);
    setCustomOutput(exec);
  };

  const handleCopySolution = async () => {
    try {
      await navigator.clipboard.writeText(problem.solutions[solutionLang]);
      setCopiedSolution(true);
      setTimeout(() => setCopiedSolution(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const toggleExpand = (idx: number) => {
    setExpandedTests((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const passedCount = results
    ? results.filter((r) => (submittedRun ? true : !r.hidden) && r.passed).length
    : 0;
  const totalEvaluated = results
    ? submittedRun
      ? results.length
      : sampleTests.length
    : 0;
  const allPassed = Boolean(results && totalEvaluated > 0 && passedCount === totalEvaluated);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-hidden">
      {/* Full-bleed unique nature scenery backdrop (CSS gradient fallback if image fails) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{backgroundImage: activeScene.fallbackGradient}}
      >
        {!imgFailed && (
          <img
            key={activeScene.key}
            src={activeScene.src}
            alt={activeScene.alt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={activeScene.imageStyle}
            className="h-full w-full object-cover transition-opacity duration-200"
          />
        )}
        {/* Gentle sky glow + atmospheric mist scrim keeps nature vivid while cards stay legible */}
        <div className="absolute inset-0" style={{backgroundImage: activeScene.sunGlowBackground}} />
        <div className="absolute inset-0" style={{backgroundImage: activeScene.scrimBackground}} />
      </div>

      <main className="relative z-10 mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        {/* Problem Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-2 border-[#1B2E24] bg-[#F7FAF5]/86 p-6 backdrop-blur-md lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#32493D]">
              <span>{problem.kind === 'WRITE' ? 'Write the Code' : 'Guess the Output'}</span>
              {(problem.section ?? 'CORE') !== 'CORE' && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className={`font-bold ${SECTION_META_MAP[problem.section!].badgeText}`}>
                    {SECTION_META_MAP[problem.section!].partLabel} · {SECTION_META_MAP[problem.section!].shortLabel}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{problem.module}</span>
              <span aria-hidden="true">·</span>
              <span>{problem.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Problem {String(problem.id).padStart(3, '0')}</span>
              <span aria-hidden="true">·</span>
              <span>{problem.difficulty}</span>
              {isSolved && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                    Solved
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-3xl font-black uppercase leading-tight tracking-tight text-[#14241C] sm:text-5xl text-balance">
              {problem.title}
            </h1>
            <div className="mt-4 h-1.5 w-16 bg-[#0F766E]" />
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setImgFailed(false);
                setShuffleStep((prev) => prev + 1);
              }}
              className="inline-flex max-w-[260px] items-center gap-1.5 border-2 border-[#1B2E24] bg-[#EAF2EC]/90 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#1B3A2D] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1B3A2D] hover:text-[#F5F8F3]"
              title="Change nature scene for this question"
            >
              <Trees className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{activeScene.label}</span>
            </button>
            <button
              type="button"
              disabled={!prevProblem}
              onClick={() => prevProblem && onNavigateProblem(prevProblem)}
              className="border-2 border-[#1B2E24] bg-white/95 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#14241C] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1B2E24] hover:text-[#F5F8F3] disabled:cursor-not-allowed disabled:border-[#B6C5BA] disabled:text-[#7E9285] disabled:hover:bg-white/95 disabled:hover:text-[#7E9285]"
            >
              ← Previous
            </button>
            <span className="px-1 text-xs font-bold text-[#2D4237] tabular-nums whitespace-nowrap shrink-0">
              {problemIndex + 1}/{totalProblems}
            </span>
            <button
              type="button"
              disabled={!nextProblem}
              onClick={() => nextProblem && onNavigateProblem(nextProblem)}
              className="border-2 border-[#1B2E24] bg-[#1B2E24] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F8F3] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2B4638] disabled:cursor-not-allowed disabled:border-[#B6C5BA] disabled:bg-[#E7EFE9] disabled:text-[#7E9285]"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          {/* LEFT COLUMN: Prompt, Sample Tests, Solutions */}
          <div className="min-w-0 space-y-6">
            <div className="border-2 border-[#1B2E24] bg-[#F7FAF5]/88 p-5 backdrop-blur-md space-y-5">
              <p className="text-sm leading-7 text-[#14241C]">{problem.description}</p>

              {problem.note && (
                <div className="border-2 border-[#1B2E24] bg-[#E5F0E8]/95 p-4 text-xs leading-6 text-[#1C3328]">
                  <p className="font-bold uppercase tracking-wider text-[#0F766E]">Topic Note</p>
                  <p className="mt-1">{problem.note}</p>
                </div>
              )}

              {/* Input / Output Spec Box */}
              <div className="border-2 border-[#1B2E24] bg-[#EFF5F0]/92 p-4 text-xs leading-6">
                <p>
                  <span className="font-bold uppercase tracking-wider text-[#14241C]">Input: </span>
                  <span className="text-[#2D4237]">{problem.inputFormat}</span>
                </p>
                <p className="mt-1.5">
                  <span className="font-bold uppercase tracking-wider text-[#14241C]">Output: </span>
                  <span className="text-[#2D4237]">{problem.outputFormat}</span>
                </p>
              </div>
            </div>

            {/* Sample Tests */}
            <section className="border-2 border-[#1B2E24] bg-[#F7FAF5]/88 p-5 backdrop-blur-md">
              <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-[#14241C]">
                Sample Tests
              </h2>
              <div className="space-y-4">
                {sampleTests.map((t, idx) => (
                  <div key={idx} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="min-w-0">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#32493D]">
                        Input {idx + 1}
                      </div>
                      <pre className="code-scroll overflow-x-auto bg-[#14201A] px-4 py-3 font-mono text-xs leading-5 text-[#F4F8F2]">
                        {t.input || '(no input)'}
                      </pre>
                    </div>
                    <div className="min-w-0">
                      <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#32493D]">
                        Expected {idx + 1}
                      </div>
                      <pre className="code-scroll overflow-x-auto bg-[#14201A] px-4 py-3 font-mono text-xs leading-5 text-[#F4F8F2]">
                        {t.expected || '(empty output)'}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
              {hiddenCount > 0 && (
                <p className="mt-3 text-xs text-[#32493D]">
                  + {hiddenCount} hidden {hiddenCount === 1 ? 'test' : 'tests'} checked on submit.
                </p>
              )}
            </section>

            {/* Solution Box (Locked or Unlocked with Python / Java / JS switcher) */}
            <section className="border-2 border-[#1B2E24] bg-[#F7FAF5]/90 backdrop-blur-md">
            {!showSolution ? (
              <div className="flex flex-col items-start justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#52524E]">
                  <Lock className="h-4 w-4 text-[#B45309]" />
                  <span>Solution Locked — Pass All Tests to Unlock</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution(true);
                    onUnlockSolution(problem.id);
                  }}
                  className="border-2 border-[#141414] bg-[#FBF9F2] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#141414] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#141414] hover:text-[#FBF9F2]"
                >
                  Show Solution
                </button>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#1B2E24] bg-[#EAF1EC]/95 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                    <Unlock className="h-4 w-4" />
                    <span>Reference Solution</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {(['python', 'java', 'javascript'] as Language[]).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => setSolutionLang(lang)}
                        className={`border-2 border-[#1B2E24] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-colors ${
                          solutionLang === lang
                            ? 'bg-[#1B2E24] text-[#F5F8F3]'
                            : 'bg-white/95 text-[#14241C] hover:bg-[#E7EFE9]'
                        }`}
                      >
                        {LANG_META[lang].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative bg-[#14201A]">
                  <button
                    type="button"
                    onClick={handleCopySolution}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 border border-[#3E584A] bg-[#1F3128] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#F4F8F2] cursor-pointer hover:bg-[#2C4639]"
                  >
                    {copiedSolution ? <Check className="h-3 w-3 text-[#2DD4BF]" /> : <Copy className="h-3 w-3" />}
                    {copiedSolution ? 'Copied' : 'Copy'}
                  </button>
                  <pre className="code-scroll overflow-x-auto p-4 pr-24 font-mono text-xs leading-6 text-[#F4F8F2]">
                    {problem.solutions[solutionLang]}
                  </pre>
                </div>

                <div className="border-t-2 border-[#1B2E24] bg-[#EFF5F0]/92 px-4 py-3 text-xs leading-6 text-[#2D4237]">
                  <span className="font-bold uppercase tracking-wider text-[#14241C]">Approach: </span>
                  {problem.explanation}
                </div>
              </div>
            )}
          </section>
        </div>

          {/* RIGHT COLUMN: Language Picker, Code Editor, Buttons, Results / Custom Input */}
          <div className="min-w-0 space-y-4">
            {/* Editor Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-[#1B2E24] bg-[#F7FAF5]/88 px-3.5 py-2.5 backdrop-blur-md">
              <div className="flex items-center gap-2">
                {(['python', 'java', 'javascript'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => onChangeLanguage(lang)}
                    className={`border-2 border-[#1B2E24] px-3 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      language === lang
                        ? 'bg-[#1B2E24] text-[#F5F8F3]'
                        : 'bg-white/95 text-[#14241C] hover:bg-[#E7EFE9]'
                    }`}
                  >
                    {LANG_META[lang].label}
                  </button>
                ))}
                <span className="ml-1 hidden text-xs font-bold uppercase tracking-wider text-[#32493D] sm:inline">
                  {LANG_META[language].file}
                </span>
              </div>

              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0F766E]">
                {LANG_META[language].ready}
              </span>
            </div>

          {/* Code Editor */}
          <CodeEditor
            value={code}
            onChange={onChangeCode}
            language={language}
            onRunShortcut={() => executeTests(false)}
          />

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => executeTests(false)}
              className="border-2 border-[#1B2E24] bg-[#F7FAF5]/92 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14241C] backdrop-blur-md whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#E5F0E8]"
            >
              Run Samples
            </button>
            <button
              type="button"
              onClick={() => executeTests(true)}
              className="border-2 border-[#1B2E24] bg-[#1B2E24] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F8F3] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2B4638]"
            >
              Submit →
            </button>
            <button
              type="button"
              onClick={onResetCode}
              className="border-2 border-[#1B2E24] bg-[#F7FAF5]/92 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#14241C] backdrop-blur-md whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-[#B91C1C] hover:text-[#B91C1C]"
            >
              Reset
            </button>
          </div>

          {/* Summary Result Banner */}
          {results && (
            <div
              className={`border-2 border-[#1B2E24] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white ${
                allPassed ? 'bg-[#0F766E]' : 'bg-[#B91C1C]'
              }`}
            >
              {allPassed
                ? submittedRun
                  ? `${passedCount}/${totalEvaluated} Tests Passed — Solution Unlocked`
                  : `${passedCount}/${totalEvaluated} Sample Tests Passed — Ready to Submit`
                : `${passedCount}/${totalEvaluated} Tests Passed — Keep Trying`}
            </div>
          )}

          {/* Tab Switch: Test Results | Custom Input */}
          <div className="inline-flex border-2 border-[#1B2E24]">
            <button
              type="button"
              onClick={() => setRightTab('results')}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                rightTab === 'results'
                  ? 'bg-[#1B2E24] text-[#F5F8F3]'
                  : 'bg-[#F7FAF5]/90 text-[#14241C] backdrop-blur-md hover:bg-[#E5F0E8]'
              }`}
            >
              Test Results
            </button>
            <button
              type="button"
              onClick={() => setRightTab('custom')}
              className={`border-l-2 border-[#1B2E24] px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                rightTab === 'custom'
                  ? 'bg-[#1B2E24] text-[#F5F8F3]'
                  : 'bg-[#F7FAF5]/90 text-[#14241C] backdrop-blur-md hover:bg-[#E5F0E8]'
              }`}
            >
              Custom Input
            </button>
          </div>

          {/* Tab Body */}
          {rightTab === 'results' ? (
            <div className="space-y-3">
              {!results ? (
                <div className="border-2 border-[#1B2E24] bg-[#F7FAF5]/90 px-4 py-5 text-xs leading-6 text-[#2D4237] backdrop-blur-md">
                  Choose a language, write your code, then click Run Samples or Submit (or press
                  Cmd/Ctrl + Enter).
                </div>
              ) : (
                results.map((r) => {
                  const notRunHidden = r.hidden && !submittedRun;
                  const isOpen = expandedTests.has(r.index);
                  if (notRunHidden) {
                    return (
                      <div
                        key={r.index}
                        className="border-2 border-[#1B2E24] bg-[#F7FAF5]/90 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#32493D] backdrop-blur-md"
                      >
                        Test {r.index + 1} — Hidden (Submit to Run)
                      </div>
                    );
                  }
                  return (
                    <div key={r.index} className="border-2 border-[#1B2E24] bg-[#F7FAF5]/92 backdrop-blur-md">
                      <button
                        type="button"
                        onClick={() => toggleExpand(r.index)}
                        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-bold uppercase tracking-wider cursor-pointer hover:bg-[#FBF9F2]"
                      >
                        <span
                          className={`inline-flex items-center gap-2 ${
                            r.passed ? 'text-[#0F766E]' : 'text-[#D62828]'
                          }`}
                        >
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5" />
                          )}
                          Test {r.index + 1}
                          {r.hidden ? ' (Hidden)' : ''} — {r.passed ? 'Pass' : 'Fail'}
                          {r.passed ? (
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          ) : (
                            <X className="h-3.5 w-3.5 stroke-[3]" />
                          )}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="grid grid-cols-1 gap-3 border-t border-[#E6E2D5] p-4 sm:grid-cols-3">
                          <div className="min-w-0">
                            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#52524E]">
                              Input
                            </div>
                            <pre className="code-scroll max-h-36 overflow-auto bg-[#141414] px-3 py-2.5 font-mono text-xs leading-5 text-[#FBF9F2]">
                              {r.input || '(no input)'}
                            </pre>
                          </div>
                          <div className="min-w-0">
                            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#52524E]">
                              Expected
                            </div>
                            <pre className="code-scroll max-h-36 overflow-auto bg-[#141414] px-3 py-2.5 font-mono text-xs leading-5 text-[#FBF9F2]">
                              {r.expected || '(empty)'}
                            </pre>
                          </div>
                          <div className="min-w-0">
                            <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[#52524E]">
                              Yours
                            </div>
                            <pre
                              className={`code-scroll max-h-36 overflow-auto bg-[#141414] px-3 py-2.5 font-mono text-xs leading-5 ${
                                r.error ? 'text-[#FCA5A5]' : 'text-[#FBF9F2]'
                              }`}
                            >
                              {r.actual || '(empty)'}
                            </pre>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="border-2 border-[#1B2E24] bg-[#F7FAF5]/90 p-4 backdrop-blur-md space-y-4">
              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#32493D]">
                  Custom Stdin
                </label>
                <textarea
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  rows={4}
                  placeholder="Enter custom test input here..."
                  className="code-scroll w-full border-2 border-[#1B2E24] bg-[#14201A] p-3 font-mono text-xs leading-5 text-[#F4F8F2] outline-none placeholder:text-[#7F9487]"
                />
              </div>

              <button
                type="button"
                onClick={handleRunCustom}
                className="border-2 border-[#1B2E24] bg-[#1B2E24] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F8F3] cursor-pointer hover:bg-[#2B4638]"
              >
                Run Custom Input
              </button>

              {customOutput && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#32493D]">
                    <span>{customOutput.error ? 'Output / Error' : 'Output'}</span>
                    <span className="tabular-nums">{customOutput.elapsedMs} ms</span>
                  </div>
                  <pre className="code-scroll max-h-56 overflow-auto bg-[#14201A] p-3 font-mono text-xs leading-5 text-[#F4F8F2]">
                    {customOutput.stdout}
                    {customOutput.error ? `\nError: ${customOutput.error}` : ''}
                    {!customOutput.stdout && !customOutput.error ? '(empty output)' : ''}
                  </pre>
                </div>
              )}
            </div>
          )}

          <p className="inline-block bg-[#14241C]/72 px-3 py-1.5 text-xs text-[#EEF5EF] backdrop-blur-sm">
            Your draft is saved in this browser for each problem and language.
          </p>
        </div>
      </div>

      {/* Bottom Previous / Next Navigation Bar */}
      <nav
        aria-label="Problem navigation"
        className="mt-12 flex flex-col items-stretch justify-between gap-4 border-2 border-[#1B2E24] bg-[#F7FAF5]/88 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center"
      >
        <div className="flex-1 text-left">
          {prevProblem ? (
            <button
              type="button"
              onClick={() => onNavigateProblem(prevProblem)}
              className="text-xs font-bold uppercase tracking-wider text-[#14241C] cursor-pointer hover:text-[#0F766E] sm:text-sm"
            >
              ← {prevProblem.title}
            </button>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6A8072]">
              First Problem
            </span>
          )}
        </div>

        <div className="text-center text-xs font-bold uppercase tracking-widest text-[#32493D] tabular-nums">
          {problemIndex + 1} / {totalProblems}
        </div>

        <div className="flex-1 text-right">
          {nextProblem ? (
            <button
              type="button"
              onClick={() => onNavigateProblem(nextProblem)}
              className="text-xs font-bold uppercase tracking-wider text-[#14241C] cursor-pointer hover:text-[#0F766E] sm:text-sm"
            >
              {nextProblem.title} →
            </button>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6A8072]">
              Last Problem
            </span>
          )}
        </div>
      </nav>
      </main>
    </div>
  );
}
