export type Language = 'python' | 'java' | 'javascript';

export type ProblemKind = 'WRITE' | 'GUESS';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type ProblemSection =
  | 'CORE'
  | 'REGEX'
  | 'OOP'
  | 'FUNDAMENTALS'
  | 'CONTROL'
  | 'FUNCTIONS'
  | 'STRUCTURES'
  | 'STRINGS_ADV'
  | 'FILES_IO'
  | 'EXCEPTIONS';

export type ModuleName =
  // Part 1: CORE
  | 'Intro'
  | 'If Else'
  | 'Loops & Patterns'
  | 'Loops & Maths'
  | 'Bit Manipulation'
  | '1D Arrays'
  | '2D Matrices'
  | 'Strings'
  // Part 2: REGEX
  | 'String Processing'
  | 'String Formatting'
  | 'String Methods'
  | 'Regular Expressions'
  | 'Regex Patterns'
  | 'Practical Applications'
  // Part 3: OOP
  | 'OOP Basics'
  | 'Static & Class Members'
  | 'Inheritance & Association'
  | 'Polymorphism & Abstraction'
  | 'Standard Libraries'
  | 'Files, CSV & JSON'
  | 'Exceptions & Logging'
  // Part 4: FUNDAMENTALS (Types, Casting & Operators)
  | 'Tokens & CLI Args'
  | 'Integer & Float Types'
  | 'Chars & Booleans'
  | 'Type Casting & Overflow'
  | 'Operators & Precedence'
  // Part 5: CONTROL (Control Constructs & Loops)
  | 'Conditionals & Ternary'
  | 'Switch & Short-Circuit'
  | 'Loops & Jumps'
  | 'Labelled Jumps'
  // Part 6: FUNCTIONS (Functions, Lambdas & Recursion)
  | 'Functions & Parameters'
  | 'Overloading & Varargs'
  | 'Scope & Wrappers'
  | 'Lambda Map/Filter/Reduce'
  | 'Modules & Standard Lib'
  | 'Recursion'
  // Part 7: STRUCTURES (Lists, Tuples, Sets, Dicts & Java Arrays)
  | 'Lists & Dynamic Arrays'
  | 'Tuples & Unpacking'
  | 'Sets & Set Ops'
  | 'Dictionaries & Nesting'
  | 'Comprehensions'
  | 'Java Arrays Utility'
  // Part 8: STRINGS_ADV (Strings, Mutable Buffers & Encoding)
  | 'Immutable Strings'
  | 'Mutable Buffers'
  | 'Conversions & Input'
  // Part 9: FILES_IO (File Handling, CSV, JSON & Contexts)
  | 'File Read & Write'
  | 'CSV Processing'
  | 'JSON Processing'
  | 'Context & Seek'
  // Part 10: EXCEPTIONS (Exception Handling & Logging)
  | 'Try-Except-Finally'
  | 'Built-in Exceptions'
  | 'Logging & Severity';

export interface TestCase {
  input: string;
  expected: string;
  hidden?: boolean;
}

export interface Problem {
  id: number;
  slug: string;
  title: string;
  kind: ProblemKind;
  module: ModuleName;
  section?: ProblemSection;
  topic: string;
  lecture: number;
  difficulty: Difficulty;
  description: string;
  inputFormat: string;
  outputFormat: string;
  note?: string;
  templates: Record<Language, string>;
  solutions: Record<Language, string>;
  explanation: string;
  tests: TestCase[];
}

export interface TestResult {
  index: number;
  hidden: boolean;
  input: string;
  expected: string;
  actual: string;
  passed: boolean;
  error?: string;
}

export interface RunExecution {
  stdout: string;
  error?: string;
  elapsedMs: number;
}
