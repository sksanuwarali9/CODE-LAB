import type {Language} from '../types/problem';

const STORAGE_KEY = 'codelab_115_state_v1';

export interface StoredProgress {
  solvedIds: number[];
  unlockedSolutionIds: number[];
  drafts: Record<string, string>;
  preferredLanguage: Language;
  lastProblemSlug: string | null;
}

const DEFAULT_PROGRESS: StoredProgress = {
  solvedIds: [],
  unlockedSolutionIds: [],
  drafts: {},
  preferredLanguage: 'python',
  lastProblemSlug: null,
};

export function draftKey(problemId: number, language: Language): string {
  return `${problemId}:${language}`;
}

export function loadProgress(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {...DEFAULT_PROGRESS};
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    return {
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      unlockedSolutionIds: Array.isArray(parsed.unlockedSolutionIds)
        ? parsed.unlockedSolutionIds
        : [],
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      preferredLanguage:
        parsed.preferredLanguage === 'python' ||
        parsed.preferredLanguage === 'java' ||
        parsed.preferredLanguage === 'javascript'
          ? parsed.preferredLanguage
          : 'python',
      lastProblemSlug:
        typeof parsed.lastProblemSlug === 'string' ? parsed.lastProblemSlug : null,
    };
  } catch {
    return {...DEFAULT_PROGRESS};
  }
}

export function saveProgress(progress: StoredProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function exportProgressJson(progress: StoredProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(raw: string): StoredProgress | null {
  try {
    const parsed = JSON.parse(raw) as Partial<StoredProgress>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      solvedIds: Array.isArray(parsed.solvedIds)
        ? parsed.solvedIds.filter((n) => typeof n === 'number')
        : [],
      unlockedSolutionIds: Array.isArray(parsed.unlockedSolutionIds)
        ? parsed.unlockedSolutionIds.filter((n) => typeof n === 'number')
        : [],
      drafts:
        parsed.drafts && typeof parsed.drafts === 'object'
          ? Object.fromEntries(
              Object.entries(parsed.drafts).filter(
                ([k, v]) => typeof k === 'string' && typeof v === 'string',
              ),
            )
          : {},
      preferredLanguage:
        parsed.preferredLanguage === 'python' ||
        parsed.preferredLanguage === 'java' ||
        parsed.preferredLanguage === 'javascript'
          ? parsed.preferredLanguage
          : 'python',
      lastProblemSlug:
        typeof parsed.lastProblemSlug === 'string' ? parsed.lastProblemSlug : null,
    };
  } catch {
    return null;
  }
}
