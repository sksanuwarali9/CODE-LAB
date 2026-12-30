export type OjtSectionId =
  | 'WEB_BASICS'
  | 'HTML_SEMANTICS'
  | 'HTML_ELEMENTS'
  | 'HTML_MEDIA_LINKS'
  | 'HTML_TABLES'
  | 'HTML_FORMS'
  | 'BOOTSTRAP_UI'
  | 'CSS_SELECTORS'
  | 'CSS_BOX_MODEL'
  | 'CSS_LAYOUTS'
  | 'CSS_ANIMATIONS'
  | 'JS_BASICS_DOM'
  | 'JS_EVENTS_FORMS'
  | 'JS_APPS_STORAGE';

export type OjtEditorTab = 'html' | 'css' | 'js';

export type OjtDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface OjtCheck {
  label: string;
  target: 'html' | 'css' | 'js' | 'any';
  pattern: string;
  isRegex?: boolean;
}

export interface OjtProject {
  id: number;
  slug: string;
  section: OjtSectionId;
  module: string;
  topic: string;
  difficulty: OjtDifficulty;
  title: string;
  brief: string;
  tasks: string[];
  starterHtml: string;
  starterCss: string;
  starterJs: string;
  solutionHtml: string;
  solutionCss: string;
  solutionJs: string;
  includeBootstrapHelper?: boolean;
  explanation: string;
  checks: OjtCheck[];
}

export interface OjtSectionMeta {
  id: OjtSectionId;
  partLabel: string;
  shortLabel: string;
  fullTitle: string;
  subtitle: string;
  syllabusModule: string;
  activeBg: string;
  badgeBorder: string;
  badgeBg: string;
  badgeText: string;
}

export interface OjtDraft {
  html: string;
  css: string;
  js: string;
}

export interface StoredOjtProgress {
  solvedIds: number[];
  unlockedSolutionIds: number[];
  drafts: Record<string, OjtDraft>;
  lastProjectSlug: string;
}
