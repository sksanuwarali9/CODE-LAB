import type {ModuleName, Problem, ProblemSection} from '../../types/problem';
import {arrays1dProblems} from './arrays1d';
import {bitManipulationProblems} from './bitManipulation';
import {expansionPartAProblems} from './expansionPartA';
import {expansionPartBProblems} from './expansionPartB';
import {introAndIfElseProblems} from './introAndIfElse';
import {loopsMathsProblems} from './loopsMaths';
import {loopsPatternsProblems} from './loopsPatterns';
import {matrices2dProblems} from './matrices2d';
import {nonOopControlProblems} from './nonOopControl';
import {nonOopExceptionsProblems} from './nonOopExceptions';
import {nonOopFilesIoProblems} from './nonOopFilesIo';
import {nonOopFunctionsProblems} from './nonOopFunctions';
import {nonOopFundamentalsProblems} from './nonOopFundamentals';
import {nonOopStringsAdvProblems} from './nonOopStringsAdv';
import {nonOopStructuresProblems} from './nonOopStructures';
import {oopCoreProblems} from './oopCore';
import {oopEcosystemProblems} from './oopEcosystem';
import {oopRealWorldAProblems} from './oopRealWorldA';
import {oopRealWorldBProblems} from './oopRealWorldB';
import {regexProblems} from './regex';
import {stringsProblems} from './strings';

export const CORE_MODULES: ModuleName[] = [
  'Intro',
  'If Else',
  'Loops & Patterns',
  'Loops & Maths',
  'Bit Manipulation',
  '1D Arrays',
  '2D Matrices',
  'Strings',
];

export const REGEX_MODULES: ModuleName[] = [
  'Regular Expressions',
  'Regex Patterns',
  'Practical Applications',
];

export const OOP_MODULES: ModuleName[] = [
  'OOP Basics',
  'Static & Class Members',
  'Inheritance & Association',
  'Polymorphism & Abstraction',
];

export const FUNDAMENTALS_MODULES: ModuleName[] = [
  'Tokens & CLI Args',
  'Integer & Float Types',
  'Chars & Booleans',
  'Type Casting & Overflow',
  'Operators & Precedence',
];

export const CONTROL_MODULES: ModuleName[] = [
  'Conditionals & Ternary',
  'Switch & Short-Circuit',
  'Loops & Jumps',
  'Labelled Jumps',
];

export const FUNCTIONS_MODULES: ModuleName[] = [
  'Functions & Parameters',
  'Overloading & Varargs',
  'Scope & Wrappers',
  'Lambda Map/Filter/Reduce',
  'Modules & Standard Lib',
  'Recursion',
];

export const STRUCTURES_MODULES: ModuleName[] = [
  'Lists & Dynamic Arrays',
  'Tuples & Unpacking',
  'Sets & Set Ops',
  'Dictionaries & Nesting',
  'Comprehensions',
  'Java Arrays Utility',
];

export const STRINGS_ADV_MODULES: ModuleName[] = [
  'String Processing',
  'String Formatting',
  'String Methods',
  'Immutable Strings',
  'Mutable Buffers',
  'Conversions & Input',
];

export const FILES_IO_MODULES: ModuleName[] = [
  'File Read & Write',
  'CSV Processing',
  'JSON Processing',
  'Context & Seek',
];

export const EXCEPTIONS_MODULES: ModuleName[] = [
  'Try-Except-Finally',
  'Built-in Exceptions',
  'Logging & Severity',
];

export const SECTION_MODULES_MAP: Record<ProblemSection, ModuleName[]> = {
  CORE: CORE_MODULES,
  REGEX: REGEX_MODULES,
  OOP: OOP_MODULES,
  FUNDAMENTALS: FUNDAMENTALS_MODULES,
  CONTROL: CONTROL_MODULES,
  FUNCTIONS: FUNCTIONS_MODULES,
  STRUCTURES: STRUCTURES_MODULES,
  STRINGS_ADV: STRINGS_ADV_MODULES,
  FILES_IO: FILES_IO_MODULES,
  EXCEPTIONS: EXCEPTIONS_MODULES,
};

export const MODULES: ModuleName[] = [
  ...CORE_MODULES,
  ...REGEX_MODULES,
  ...OOP_MODULES,
  ...FUNDAMENTALS_MODULES,
  ...CONTROL_MODULES,
  ...FUNCTIONS_MODULES,
  ...STRUCTURES_MODULES,
  ...STRINGS_ADV_MODULES,
  ...FILES_IO_MODULES,
  ...EXCEPTIONS_MODULES,
];

export const PROBLEMS: Problem[] = [
  ...introAndIfElseProblems,
  ...loopsPatternsProblems,
  ...loopsMathsProblems,
  ...bitManipulationProblems,
  ...arrays1dProblems,
  ...matrices2dProblems,
  ...stringsProblems,
  ...regexProblems,
  ...oopCoreProblems,
  ...oopEcosystemProblems,
  ...oopRealWorldAProblems,
  ...oopRealWorldBProblems,
  ...nonOopFundamentalsProblems,
  ...nonOopControlProblems,
  ...nonOopFunctionsProblems,
  ...nonOopStructuresProblems,
  ...nonOopStringsAdvProblems,
  ...nonOopFilesIoProblems,
  ...nonOopExceptionsProblems,
  ...expansionPartAProblems,
  ...expansionPartBProblems,
];
