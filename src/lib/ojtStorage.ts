import type {StoredOjtProgress} from '../types/ojt';

const STORAGE_KEY = 'codelab_ojt_state_v1';

export const DEFAULT_OJT_PROGRESS: StoredOjtProgress = {
  solvedIds: [],
  unlockedSolutionIds: [],
  drafts: {},
  lastProjectSlug: '',
};

export function loadOjtProgress(): StoredOjtProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {...DEFAULT_OJT_PROGRESS};
    const parsed = JSON.parse(raw) as Partial<StoredOjtProgress>;
    return {
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      unlockedSolutionIds: Array.isArray(parsed.unlockedSolutionIds)
        ? parsed.unlockedSolutionIds
        : [],
      drafts: parsed.drafts && typeof parsed.drafts === 'object' ? parsed.drafts : {},
      lastProjectSlug: typeof parsed.lastProjectSlug === 'string' ? parsed.lastProjectSlug : '',
    };
  } catch {
    return {...DEFAULT_OJT_PROGRESS};
  }
}

export function saveOjtProgress(progress: StoredOjtProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function ojtDraftKey(projectId: number): string {
  return `ojt_${projectId}`;
}
