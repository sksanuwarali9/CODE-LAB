import {useEffect, useMemo, useRef, useState} from 'react';
import {
  Check,
  Copy,
  Lock,
  Monitor,
  RefreshCw,
  Smartphone,
  Tablet,
  Terminal,
  Trees,
  Unlock,
  X,
} from 'lucide-react';
import {OJT_SECTION_META_MAP} from '../data/ojt/sections';
import {getNatureSceneForProblem} from '../lib/natureScenes';
import {buildOjtSrcDoc} from '../lib/ojtOfflineBootstrap';
import type {OjtDraft, OjtEditorTab, OjtProject} from '../types/ojt';

interface ConsoleEntry {
  level: 'log' | 'info' | 'warn' | 'error' | 'debug';
  text: string;
}

type ViewportMode = 'desktop' | 'tablet' | 'mobile';

interface OjtPracticeViewProps {
  project: OjtProject;
  projectIndex: number;
  totalProjects: number;
  prevProject: OjtProject | null;
  nextProject: OjtProject | null;
  draft: OjtDraft;
  isSolved: boolean;
  isSolutionUnlocked: boolean;
  onChangeDraft: (next: OjtDraft) => void;
  onResetDraft: () => void;
  onMarkSolved: (projectId: number) => void;
  onUnlockSolution: (projectId: number) => void;
  onNavigateProject: (project: OjtProject) => void;
}

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export function OjtPracticeView({
  project,
  projectIndex,
  totalProjects,
  prevProject,
  nextProject,
  draft,
  isSolved,
  isSolutionUnlocked,
  onChangeDraft,
  onResetDraft,
  onMarkSolved,
  onUnlockSolution,
  onNavigateProject,
}: OjtPracticeViewProps) {
  const [activeTab, setActiveTab] = useState<OjtEditorTab>('html');
  const [solutionTab, setSolutionTab] = useState<OjtEditorTab>('html');
  const [showSolution, setShowSolution] = useState(isSolutionUnlocked);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const [viewport, setViewport] = useState<ViewportMode>('desktop');
  const [previewNonce, setPreviewNonce] = useState(1);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [checkResults, setCheckResults] = useState<{label: string; passed: boolean}[] | null>(null);
  const [shuffleStep, setShuffleStep] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [debouncedDraft, setDebouncedDraft] = useState<OjtDraft>(draft);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const gutterRef = useRef<HTMLDivElement>(null);

  const secMeta = OJT_SECTION_META_MAP[project.section];
  const activeScene = useMemo(
    () => getNatureSceneForProblem(1000 + project.id, shuffleStep),
    [project.id, shuffleStep],
  );

  // Reset UI state when moving to another mini-project
  useEffect(() => {
    setActiveTab('html');
    setSolutionTab('html');
    setShowSolution(isSolutionUnlocked);
    setCopiedSolution(false);
    setConsoleLogs([]);
    setCheckResults(null);
    setShuffleStep(0);
    setImgFailed(false);
    setDebouncedDraft(draft);
    setPreviewNonce((n) => n + 1);
  }, [project.id]);

  useEffect(() => {
    if (isSolutionUnlocked) setShowSolution(true);
  }, [isSolutionUnlocked]);

  // Debounce live preview updates so typing stays buttery smooth
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedDraft(draft);
      setConsoleLogs([]);
      setPreviewNonce((n) => n + 1);
    }, 220);
    return () => window.clearTimeout(timer);
  }, [draft.html, draft.css, draft.js]);

  // Listen to safe postMessage console logs from our preview iframe only
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const data = event.data as {type?: string; level?: ConsoleEntry['level']; text?: string};
      if (data?.type !== 'OJT_CONSOLE') return;
      const level = data.level ?? 'log';
      setConsoleLogs((prev) => [...prev.slice(-49), {level, text: String(data.text ?? '')}]);
      if (level === 'error') setConsoleOpen(true);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const srcDoc = useMemo(
    () =>
      buildOjtSrcDoc({
        html: debouncedDraft.html,
        css: debouncedDraft.css,
        js: debouncedDraft.js,
        includeBootstrapHelper: project.includeBootstrapHelper,
        nonce: previewNonce,
      }),
    [debouncedDraft, project.includeBootstrapHelper, previewNonce],
  );

  const activeCode = draft[activeTab];
  const lineCount = Math.max(activeCode.split('\n').length, 15);

  const handleCodeChange = (value: string) => {
    onChangeDraft({...draft, [activeTab]: value});
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunNow();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const indent = '  ';
      const next = activeCode.slice(0, start) + indent + activeCode.slice(end);
      handleCodeChange(next);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + indent.length;
      });
    }
  };

  const handleRunNow = () => {
    setConsoleLogs([]);
    setDebouncedDraft(draft);
    setPreviewNonce((n) => n + 1);
  };

  const handleVerifyProject = () => {
    const combined = `${draft.html}\n${draft.css}\n${draft.js}`;
    const evaluated = project.checks.map((chk) => {
      const hay =
        chk.target === 'html'
          ? draft.html
          : chk.target === 'css'
            ? draft.css
            : chk.target === 'js'
              ? draft.js
              : combined;
      const passed = chk.isRegex
        ? new RegExp(chk.pattern, 'i').test(hay)
        : hay.toLowerCase().includes(chk.pattern.toLowerCase());
      return {label: chk.label, passed};
    });
    setCheckResults(evaluated);
    if (evaluated.every((r) => r.passed)) {
      onMarkSolved(project.id);
    }
  };

  const handleApplySolution = () => {
    const sol: OjtDraft = {
      html: project.solutionHtml,
      css: project.solutionCss,
      js: project.solutionJs,
    };
    onChangeDraft(sol);
    setDebouncedDraft(sol);
    setPreviewNonce((n) => n + 1);
    setConsoleLogs([]);
  };

  const handleCopySolution = async () => {
    const text =
      solutionTab === 'html'
        ? project.solutionHtml
        : solutionTab === 'css'
          ? project.solutionCss
          : project.solutionJs;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSolution(true);
      window.setTimeout(() => setCopiedSolution(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const solutionContent =
    solutionTab === 'html'
      ? project.solutionHtml || '<!-- No extra HTML -->'
      : solutionTab === 'css'
        ? project.solutionCss || '/* No extra CSS needed */'
        : project.solutionJs || '// No JavaScript required for this project';

  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-x-hidden">
      {/* Full-bleed unique nature scenery backdrop */}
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
        <div className="absolute inset-0" style={{backgroundImage: activeScene.sunGlowBackground}} />
        <div className="absolute inset-0" style={{backgroundImage: activeScene.scrimBackground}} />
      </div>

      <main className="relative z-10 mx-auto max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {/* Top Project Question Paper Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 border-2 border-[#1B2E24] bg-[#F7FAF5]/88 p-5 backdrop-blur-md lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#32493D]">
              <span className={`font-bold ${secMeta.badgeText}`}>
                {secMeta.partLabel} · {secMeta.shortLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{project.topic}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">P-{String(project.id).padStart(3, '0')}</span>
              <span aria-hidden="true">·</span>
              <span>{project.difficulty}</span>
              {project.includeBootstrapHelper && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-bold text-[#6D28D9]">Offline Bootstrap Kit On</span>
                </>
              )}
              {isSolved && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#0F766E]">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                    Done
                  </span>
                </>
              )}
            </div>

            <h1 className="mt-2 font-display text-2xl font-black uppercase leading-tight tracking-tight text-[#14241C] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#2D4237]">{project.brief}</p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[#1B3A2D]">
              {project.tasks.map((task, idx) => (
                <span key={idx}>
                  <strong>{idx + 1}.</strong> {task}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setImgFailed(false);
                setShuffleStep((s) => s + 1);
              }}
              className="inline-flex max-w-[240px] items-center gap-1.5 border-2 border-[#1B2E24] bg-[#EAF2EC]/90 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#1B3A2D] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1B3A2D] hover:text-[#F5F8F3]"
              title="Change nature backdrop"
            >
              <Trees className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{activeScene.label}</span>
            </button>
            <button
              type="button"
              disabled={!prevProject}
              onClick={() => prevProject && onNavigateProject(prevProject)}
              className="border-2 border-[#1B2E24] bg-white/95 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#14241C] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#1B2E24] hover:text-[#F5F8F3] disabled:cursor-not-allowed disabled:border-[#B6C5BA] disabled:text-[#7E9285]"
            >
              ← Prev
            </button>
            <span className="px-1 text-xs font-bold text-[#2D4237] tabular-nums whitespace-nowrap shrink-0">
              {projectIndex + 1}/{totalProjects}
            </span>
            <button
              type="button"
              disabled={!nextProject}
              onClick={() => nextProject && onNavigateProject(nextProject)}
              className="border-2 border-[#1B2E24] bg-[#1B2E24] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F8F3] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2B4638] disabled:cursor-not-allowed disabled:border-[#B6C5BA] disabled:bg-[#E7EFE9] disabled:text-[#7E9285]"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Side-by-Side Split Workspace: Code Editor (Left) | Live In-App Browser (Right) */}
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-2">
          {/* LEFT: Multi-Tab Code Editor + Checks + Solution */}
          <div className="min-w-0 space-y-4">
            {/* HTML / CSS / JS Tab Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-2 border-[#1B2E24] bg-[#F7FAF5]/90 px-3 py-2 backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                {(['html', 'css', 'js'] as OjtEditorTab[]).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`border-2 border-[#1B2E24] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      activeTab === tab
                        ? 'bg-[#1B2E24] text-[#F5F8F3]'
                        : 'bg-white text-[#14241C] hover:bg-[#E5F0E8]'
                    }`}
                  >
                    {tab === 'html' ? 'index.html' : tab === 'css' ? 'style.css' : 'script.js'}
                  </button>
                ))}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#0F766E]">
                Live Auto-Preview
              </span>
            </div>

            {/* Dark Forest Code Editor */}
            <div className="relative flex border-2 border-[#1B2E24] bg-[#14201A] text-[#F4F8F2]">
              <div
                ref={gutterRef}
                aria-hidden="true"
                className="select-none overflow-hidden border-r border-[#26392F] bg-[#101A15] px-3 py-4 text-right font-mono text-xs leading-6 text-[#6D8576] tabular-nums"
              >
                {Array.from({length: lineCount}, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
              <textarea
                value={activeCode}
                onChange={(e) => handleCodeChange(e.target.value)}
                onScroll={(e) => {
                  if (gutterRef.current) gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                }}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoCapitalize="off"
                autoComplete="off"
                autoCorrect="off"
                aria-label={`${activeTab} editor`}
                className="code-scroll h-[380px] w-full resize-y bg-[#14201A] px-4 py-4 font-mono text-[13px] leading-6 text-[#F4F8F2] outline-none placeholder:text-[#6D8576]"
                placeholder={`Write your ${activeTab.toUpperCase()} code here...`}
              />
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRunNow}
                className="border-2 border-[#1B2E24] bg-[#F7FAF5]/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14241C] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#E5F0E8]"
              >
                Run Preview
              </button>
              <button
                type="button"
                onClick={handleVerifyProject}
                className="border-2 border-[#1B2E24] bg-[#0F766E] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#0D625B]"
              >
                Check Tasks
              </button>
              <button
                type="button"
                onClick={() => {
                  onMarkSolved(project.id);
                }}
                className="border-2 border-[#1B2E24] bg-[#1B2E24] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#F5F8F3] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#2B4638]"
              >
                {isSolved ? '✓ Completed' : 'Mark Done'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetDraft();
                  setCheckResults(null);
                }}
                className="border-2 border-[#1B2E24] bg-[#F7FAF5]/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#14241C] whitespace-nowrap shrink-0 cursor-pointer hover:border-[#B91C1C] hover:text-[#B91C1C]"
              >
                Reset
              </button>
            </div>

            {/* Automated Check Results */}
            {checkResults && (
              <div className="border-2 border-[#1B2E24] bg-[#F7FAF5]/92 p-4 backdrop-blur-md space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14241C]">
                  Task Checklist ({checkResults.filter((r) => r.passed).length}/{checkResults.length} Passed)
                </p>
                {checkResults.map((res, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 text-xs font-semibold ${
                      res.passed ? 'text-[#0F766E]' : 'text-[#B91C1C]'
                    }`}
                  >
                    {res.passed ? (
                      <Check className="h-3.5 w-3.5 stroke-[3] shrink-0" />
                    ) : (
                      <X className="h-3.5 w-3.5 stroke-[3] shrink-0" />
                    )}
                    <span>{res.label}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Reference Solution Panel */}
            <section className="border-2 border-[#1B2E24] bg-[#F7FAF5]/92 backdrop-blur-md">
              {!showSolution ? (
                <div className="flex flex-col items-start justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#32493D]">
                    <Lock className="h-4 w-4 text-[#B45309]" />
                    <span>Reference Solution Hidden</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowSolution(true);
                      onUnlockSolution(project.id);
                    }}
                    className="border-2 border-[#1B2E24] bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#14241C] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#1B2E24] hover:text-[#F5F8F3]"
                  >
                    Show Solution
                  </button>
                </div>
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1B2E24] bg-[#EAF1EC]/95 px-4 py-2.5">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                      <Unlock className="h-4 w-4" />
                      <span>Solution</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {(['html', 'css', 'js'] as OjtEditorTab[]).map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setSolutionTab(tab)}
                          className={`border-2 border-[#1B2E24] px-2.5 py-1 text-[10px] font-bold uppercase cursor-pointer ${
                            solutionTab === tab
                              ? 'bg-[#1B2E24] text-[#F5F8F3]'
                              : 'bg-white text-[#14241C]'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={handleApplySolution}
                        className="border-2 border-[#0F766E] bg-[#0F766E] px-2.5 py-1 text-[10px] font-bold uppercase text-white cursor-pointer hover:bg-[#0D625B]"
                      >
                        Load into Editor
                      </button>
                    </div>
                  </div>
                  <div className="relative bg-[#14201A]">
                    <button
                      type="button"
                      onClick={handleCopySolution}
                      className="absolute right-3 top-3 inline-flex items-center gap-1 border border-[#3E584A] bg-[#1F3128] px-2 py-1 text-[10px] font-bold uppercase text-[#F4F8F2] cursor-pointer hover:bg-[#2C4639]"
                    >
                      {copiedSolution ? <Check className="h-3 w-3 text-[#2DD4BF]" /> : <Copy className="h-3 w-3" />}
                      {copiedSolution ? 'Copied' : 'Copy'}
                    </button>
                    <pre className="code-scroll max-h-60 overflow-auto p-4 pr-20 font-mono text-xs leading-5 text-[#F4F8F2]">
                      {solutionContent}
                    </pre>
                  </div>
                  <div className="border-t-2 border-[#1B2E24] bg-[#EFF5F0] px-4 py-2.5 text-xs leading-5 text-[#2D4237]">
                    <strong className="uppercase text-[#14241C]">Why it works: </strong>
                    {project.explanation}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT: In-App Live Browser Preview */}
          <div className="min-w-0 xl:sticky xl:top-20">
            <div className="overflow-hidden border-2 border-[#1B2E24] bg-[#F7FAF5]/95 shadow-[6px_6px_0px_rgba(20,36,28,0.28)] backdrop-blur-md">
              {/* Browser Window Chrome / Address Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1B2E24] bg-[#EAF1EC] px-3 py-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D62828]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0F766E]" />
                  </div>
                  <div className="min-w-0 flex-1 truncate border-2 border-[#1B2E24] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#2D4237]">
                    local://ojt/{project.slug}.html
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewport('desktop')}
                    title="Desktop width"
                    className={`border-2 border-[#1B2E24] p-1.5 cursor-pointer ${
                      viewport === 'desktop' ? 'bg-[#1B2E24] text-white' : 'bg-white text-[#14241C]'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('tablet')}
                    title="Tablet width (768px)"
                    className={`border-2 border-[#1B2E24] p-1.5 cursor-pointer ${
                      viewport === 'tablet' ? 'bg-[#1B2E24] text-white' : 'bg-white text-[#14241C]'
                    }`}
                  >
                    <Tablet className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport('mobile')}
                    title="Mobile width (390px)"
                    className={`border-2 border-[#1B2E24] p-1.5 cursor-pointer ${
                      viewport === 'mobile' ? 'bg-[#1B2E24] text-white' : 'bg-white text-[#14241C]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRunNow}
                    title="Reload preview"
                    className="border-2 border-[#1B2E24] bg-white p-1.5 text-[#14241C] cursor-pointer hover:bg-[#1B2E24] hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Sandboxed Live Preview Surface */}
              <div className="flex justify-center overflow-x-auto bg-[#DCE5DF] p-2 sm:p-3">
                <iframe
                  ref={iframeRef}
                  key={previewNonce}
                  title={`Live preview for ${project.title}`}
                  sandbox="allow-scripts allow-modals allow-forms"
                  srcDoc={srcDoc}
                  style={{width: VIEWPORT_WIDTHS[viewport], maxWidth: '100%'}}
                  className="h-[470px] border-2 border-[#1B2E24] bg-white transition-all duration-150"
                />
              </div>

              {/* Collapsible Console Output Drawer */}
              <div className="border-t-2 border-[#1B2E24] bg-[#14201A] text-[#F4F8F2]">
                <button
                  type="button"
                  onClick={() => setConsoleOpen((o) => !o)}
                  className="flex w-full items-center justify-between px-3.5 py-2 text-left text-[11px] font-bold uppercase tracking-wider cursor-pointer hover:bg-[#1D2E25]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-[#86EFAC]" />
                    Browser Console ({consoleLogs.length})
                  </span>
                  <span className="text-[#86EFAC]">{consoleOpen ? 'Hide' : 'Show'}</span>
                </button>
                {consoleOpen && (
                  <div className="code-scroll max-h-36 overflow-y-auto border-t border-[#26392F] px-3.5 py-2 font-mono text-xs leading-5">
                    {consoleLogs.length === 0 ? (
                      <p className="text-[#7F9487]">No console logs yet. Use console.log() in script.js.</p>
                    ) : (
                      consoleLogs.map((entry, idx) => (
                        <div
                          key={idx}
                          className={
                            entry.level === 'error'
                              ? 'text-[#FCA5A5]'
                              : entry.level === 'warn'
                                ? 'text-[#FDE68A]'
                                : 'text-[#86EFAC]'
                          }
                        >
                          [{entry.level}] {entry.text}
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
            <p className="mt-2 inline-block bg-[#14241C]/72 px-3 py-1 text-[11px] text-[#EEF5EF] backdrop-blur-sm">
              100% offline preview inside your browser · Draft auto-saved locally.
            </p>
          </div>
        </div>

        {/* Bottom Prev / Next Project Navigation */}
        <nav
          aria-label="OJT project navigation"
          className="mt-10 flex flex-col items-stretch justify-between gap-4 border-2 border-[#1B2E24] bg-[#F7FAF5]/88 px-5 py-4 backdrop-blur-md sm:flex-row sm:items-center"
        >
          <div className="flex-1 text-left">
            {prevProject ? (
              <button
                type="button"
                onClick={() => onNavigateProject(prevProject)}
                className="text-xs font-bold uppercase tracking-wider text-[#14241C] cursor-pointer hover:text-[#0F766E] sm:text-sm"
              >
                ← {prevProject.title}
              </button>
            ) : (
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6A8072]">
                First OJT Project
              </span>
            )}
          </div>

          <div className="text-center text-xs font-bold uppercase tracking-widest text-[#32493D] tabular-nums">
            {projectIndex + 1} / {totalProjects}
          </div>

          <div className="flex-1 text-right">
            {nextProject ? (
              <button
                type="button"
                onClick={() => onNavigateProject(nextProject)}
                className="text-xs font-bold uppercase tracking-wider text-[#14241C] cursor-pointer hover:text-[#0F766E] sm:text-sm"
              >
                {nextProject.title} →
              </button>
            ) : (
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6A8072]">
                Last OJT Project
              </span>
            )}
          </div>
        </nav>
      </main>
    </div>
  );
}
