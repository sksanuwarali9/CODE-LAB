import React, {useRef, useState} from 'react';
import {Download, RotateCcw, Upload} from 'lucide-react';
import type {StoredProgress} from '../lib/storage';
import {exportProgressJson, importProgressJson} from '../lib/storage';

interface GuideViewProps {
  progress: StoredProgress;
  totalProblems: number;
  onImportProgress: (next: StoredProgress) => void;
  onResetAllProgress: () => void;
  onOpenCatalog: () => void;
  onStartPractice: () => void;
}

export function GuideView({
  progress,
  totalProblems,
  onImportProgress,
  onResetAllProgress,
  onOpenCatalog,
  onStartPractice,
}: GuideViewProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportProgressJson(progress);
    const blob = new Blob([json], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codelab-115-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Progress backup downloaded.');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = importProgressJson(String(reader.result ?? ''));
      if (parsed) {
        onImportProgress(parsed);
        setNotice(`Imported ${parsed.solvedIds.length} solved problems and saved drafts.`);
      } else {
        setNotice('Could not read backup file. Please choose a valid JSON export.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <main className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="mb-8">
        <p className="text-xs font-semibold tracking-widest uppercase text-[#52524E]">
          Local Setup &amp; Workflow
        </p>
        <h1 className="mt-2 font-display text-4xl font-black uppercase tracking-tight text-[#141414] sm:text-5xl">
          How It Works
        </h1>
        <div className="mt-4 h-1.5 w-16 bg-[#D62828]" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="border-2 border-[#141414] bg-white p-6">
          <h2 className="font-display text-lg font-extrabold uppercase tracking-tight text-[#141414]">
            Zero Backend Required
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#52524E]">
            Every Python, Java, and JavaScript solution executes locally inside your browser tab
            with no remote server, API key, or database required. Once built or running locally on
            your Mac, all {totalProblems} problems work completely offline.
          </p>
          <div className="mt-5 border-2 border-[#141414] bg-[#141414] p-4 font-mono text-xs leading-6 text-[#FBF9F2]">
            <div>npm install</div>
            <div>npm run dev</div>
            <div className="mt-2 text-[#9CA3AF]"># Or build static files for local server:</div>
            <div>npm run build</div>
            <div>npx serve dist</div>
          </div>
        </section>

        <section className="border-2 border-[#141414] bg-white p-6">
          <h2 className="font-display text-lg font-extrabold uppercase tracking-tight text-[#141414]">
            Keyboard Shortcuts
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between border-b border-[#E5E2D5] pb-2">
              <dt className="text-[#52524E]">Run sample tests</dt>
              <dd className="font-bold text-[#141414]">Cmd / Ctrl + Enter</dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#E5E2D5] pb-2">
              <dt className="text-[#52524E]">Indent / Dedent</dt>
              <dd className="font-bold text-[#141414]">Tab / Shift + Tab</dd>
            </div>
            <div className="flex items-center justify-between border-b border-[#E5E2D5] pb-2">
              <dt className="text-[#52524E]">Switch language</dt>
              <dd className="font-bold text-[#141414]">Python · Java · JS</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-[#52524E]">Auto-save drafts</dt>
              <dd className="font-bold text-[#0F766E]">Browser localStorage</dd>
            </div>
          </dl>
        </section>
      </div>

      <section className="mt-6 border-2 border-[#141414] bg-[#EAF1EC] p-6">
        <h2 className="font-display text-lg font-extrabold uppercase tracking-tight text-[#141414]">
          Progress Backup ({progress.solvedIds.length} / {totalProblems} Solved)
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#34403A]">
          All solved statuses, unlocked solutions, and code drafts per language are stored in your
          browser&apos;s localStorage. Export a JSON file anytime to back up or move your progress.
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 border-2 border-[#141414] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] cursor-pointer hover:bg-[#141414] hover:text-[#FBF9F2]"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 border-2 border-[#141414] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] cursor-pointer hover:bg-[#141414] hover:text-[#FBF9F2]"
          >
            <Upload className="h-3.5 w-3.5" />
            Import JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 border-2 border-[#D62828] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#D62828] cursor-pointer hover:bg-[#D62828] hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Data
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                  setNotice('All local progress and drafts cleared.');
                }}
                className="border-2 border-[#D62828] bg-[#D62828] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white cursor-pointer"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="border-2 border-[#141414] bg-white px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {notice && (
          <p className="mt-4 text-xs font-semibold text-[#0F766E]">{notice}</p>
        )}
      </section>

      <nav
        aria-label="Guide page navigation"
        className="mt-12 flex flex-col items-stretch justify-between gap-4 border-t-4 border-[#141414] pt-5 sm:flex-row sm:items-center"
      >
        <div className="flex-1 text-left">
          <button
            type="button"
            onClick={onOpenCatalog}
            className="border-2 border-[#141414] bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#141414] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#141414] hover:text-[#FBF9F2]"
          >
            ← Previous: All Problems
          </button>
        </div>

        <div className="text-center text-xs font-bold uppercase tracking-widest text-[#52524E]">
          Local Guide
        </div>

        <div className="flex-1 text-right">
          <button
            type="button"
            onClick={onStartPractice}
            className="border-2 border-[#141414] bg-[#141414] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FBF9F2] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#2E2E2B]"
          >
            Next: Workspace →
          </button>
        </div>
      </nav>
    </main>
  );
}
