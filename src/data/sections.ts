import type {ProblemSection} from '../types/problem';

export interface SectionMeta {
  id: ProblemSection;
  partLabel: string;
  shortLabel: string;
  fullTitle: string;
  subtitle: string;
  activeBg: string;
  badgeBorder: string;
  badgeBg: string;
  badgeText: string;
}

export const SECTIONS_META: SectionMeta[] = [
  {
    id: 'CORE',
    partLabel: 'Part 1',
    shortLabel: 'Core',
    fullTitle: 'Core Programming Problems',
    subtitle: 'Part 1 · Core Programming Curriculum',
    activeBg: 'bg-[#141414] text-[#FBF9F2]',
    badgeBorder: 'border-[#141414]',
    badgeBg: 'bg-[#FBF9F2]',
    badgeText: 'text-[#141414]',
  },
  {
    id: 'REGEX',
    partLabel: 'Part 2',
    shortLabel: 'Regex',
    fullTitle: 'Regular Expressions',
    subtitle: 'Part 2 · Pure Regular Expressions, Patterns & Parsing',
    activeBg: 'bg-[#D62828] text-white',
    badgeBorder: 'border-[#141414]',
    badgeBg: 'bg-[#FBF9F2]',
    badgeText: 'text-[#141414]',
  },
  {
    id: 'OOP',
    partLabel: 'Part 3',
    shortLabel: 'OOP',
    fullTitle: 'Object-Oriented Programming',
    subtitle: 'Part 3 · Pure Classes, Inheritance, Composition & Polymorphism',
    activeBg: 'bg-[#0F766E] text-white',
    badgeBorder: 'border-[#0F766E]',
    badgeBg: 'bg-[#EAF1EC]',
    badgeText: 'text-[#0F766E]',
  },
  {
    id: 'FUNDAMENTALS',
    partLabel: 'Part 4',
    shortLabel: 'Types & Ops',
    fullTitle: 'Types, Casting & Operators',
    subtitle: 'Part 4 · Tokens, CLI, Data Types, Casting & Operators',
    activeBg: 'bg-[#B45309] text-white',
    badgeBorder: 'border-[#B45309]',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#92400E]',
  },
  {
    id: 'CONTROL',
    partLabel: 'Part 5',
    shortLabel: 'Control Flow',
    fullTitle: 'Control Constructs & Loops',
    subtitle: 'Part 5 · Conditionals, Switch, Short-Circuit & Jumps',
    activeBg: 'bg-[#1D4ED8] text-white',
    badgeBorder: 'border-[#1D4ED8]',
    badgeBg: 'bg-[#DBEAFE]',
    badgeText: 'text-[#1E40AF]',
  },
  {
    id: 'FUNCTIONS',
    partLabel: 'Part 6',
    shortLabel: 'Functions',
    fullTitle: 'Functions, Lambdas & Stdlib',
    subtitle: 'Part 6 · Methods, Overloading, Varargs, Lambdas, Stdlib & Recursion',
    activeBg: 'bg-[#7E22CE] text-white',
    badgeBorder: 'border-[#7E22CE]',
    badgeBg: 'bg-[#F3E8FF]',
    badgeText: 'text-[#6B21A8]',
  },
  {
    id: 'STRUCTURES',
    partLabel: 'Part 7',
    shortLabel: 'Data Structures',
    fullTitle: 'Lists, Tuples, Sets, Dicts & Arrays',
    subtitle: 'Part 7 · Python Collections, Frequency Maps, Comprehensions & Java Arrays',
    activeBg: 'bg-[#047857] text-white',
    badgeBorder: 'border-[#047857]',
    badgeBg: 'bg-[#D1FAE5]',
    badgeText: 'text-[#065F46]',
  },
  {
    id: 'STRINGS_ADV',
    partLabel: 'Part 8',
    shortLabel: 'Strings & Buffers',
    fullTitle: 'Strings, Formatting & Buffers',
    subtitle: 'Part 8 · Slicing, Formatting, Methods, Immutability & StringBuilder',
    activeBg: 'bg-[#BE123C] text-white',
    badgeBorder: 'border-[#BE123C]',
    badgeBg: 'bg-[#FFE4E6]',
    badgeText: 'text-[#9F1239]',
  },
  {
    id: 'FILES_IO',
    partLabel: 'Part 9',
    shortLabel: 'Files & JSON',
    fullTitle: 'File Handling, CSV & JSON',
    subtitle: 'Part 9 · Read/Write/Append, CSV, JSON, Ledger & Contexts',
    activeBg: 'bg-[#0369A1] text-white',
    badgeBorder: 'border-[#0369A1]',
    badgeBg: 'bg-[#E0F2FE]',
    badgeText: 'text-[#075985]',
  },
  {
    id: 'EXCEPTIONS',
    partLabel: 'Part 10',
    shortLabel: 'Exceptions & Log',
    fullTitle: 'Exceptions & Logging',
    subtitle: 'Part 10 · Try/Except/Finally, Built-in Errors & Log Levels',
    activeBg: 'bg-[#991B1B] text-white',
    badgeBorder: 'border-[#991B1B]',
    badgeBg: 'bg-[#FEE2E2]',
    badgeText: 'text-[#7F1D1D]',
  },
];

export const SECTION_META_MAP: Record<ProblemSection, SectionMeta> = SECTIONS_META.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ProblemSection, SectionMeta>,
);
