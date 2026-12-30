import type {Problem} from '../../types/problem';
import {makeJavaWithHelpers, makeSolutions, makeTemplates} from './helpers';

export const nonOopFunctionsProblems: Problem[] = [
  // =========================================================================
  // PART 6: FUNCTIONS — FUNCTIONS & PARAMETERS (#284–#288)
  // =========================================================================
  {
    id: 284,
    slug: 'fn-four-types-banner',
    title: 'Modular Greeting & Square Helper Functions',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Functions & Parameters',
    topic: 'Defining & Calling Functions',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Write two helper functions: formatGreeting(name) returning "Hello, <name>!" and square(n) returning n*n. Read name and integer n, print both results on separate lines.',
    inputFormat: 'Line 1: name. Line 2: integer n.',
    outputFormat: 'Line 1: greeting. Line 2: n squared.',
    templates: makeTemplates(
      `def format_greeting(name): return f"Hello, {name}!"\ndef square(n): return n * n\n`,
      `static String formatGreeting(String name) { return "Hello, " + name + "!"; }`,
      `function formatGreeting(name) { return \`Hello, \${name}!\`; }\n`,
    ),
    solutions: {
      python: `def format_greeting(name):\n    return f"Hello, {name}!"\n\ndef square(n):\n    return n * n\n\nname = input().strip()\nn = int(input().strip())\nprint(format_greeting(name))\nprint(square(n))`,
      java: makeJavaWithHelpers(
        `static String formatGreeting(String name) { return "Hello, " + name + "!"; }\nstatic int square(int n) { return n * n; }`,
        `String name = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\nSystem.out.println(formatGreeting(name));\nSystem.out.println(square(n));`,
      ),
      javascript: `function formatGreeting(name) { return \`Hello, \${name}!\`; }\nfunction square(n) { return n * n; }\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconsole.log(formatGreeting(lines[0].trim()));\nconsole.log(square(Number(lines[1])));`,
    },
    explanation: 'Decomposing logic into small named functions improves modularity, readability, and reuse.',
    tests: [
      {input: 'Asha\n7', expected: 'Hello, Asha!\n49'},
      {input: 'Dev\n-4', expected: 'Hello, Dev!\n16', hidden: true},
    ],
  },
  {
    id: 285,
    slug: 'fn-swap-pass-by-value',
    title: 'Pass-by-Value vs Mutating Array Elements',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Functions & Parameters',
    topic: 'Pass-by-Value vs Reference',
    lecture: 161,
    difficulty: 'Easy',
    description:
      'Demonstrate swapping two numbers inside a primitive helper (does NOT mutate caller variables) versus swapping them inside a 2-element array/list (DOES mutate caller). Read a and b and print "AFTER_PRIM=<a> <b>" and "AFTER_ARR=<b> <a>".',
    inputFormat: 'One line: integers a and b.',
    outputFormat: 'Two lines comparing primitive vs array swap.',
    templates: makeTemplates(
      `a, b = map(int, input().split())\n`,
      `int a = sc.nextInt(), b = sc.nextInt();\n`,
      `const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: {
      python: `def swap_prim(x, y):\n    x, y = y, x\n\ndef swap_arr(arr):\n    arr[0], arr[1] = arr[1], arr[0]\n\na, b = map(int, input().split())\nswap_prim(a, b)\npair = [a, b]\nswap_arr(pair)\nprint(f"AFTER_PRIM={a} {b}")\nprint(f"AFTER_ARR={pair[0]} {pair[1]}")`,
      java: makeJavaWithHelpers(
        `static void swapPrim(int x, int y) { int t = x; x = y; y = t; }\nstatic void swapArr(int[] arr) { int t = arr[0]; arr[0] = arr[1]; arr[1] = t; }`,
        `int a = sc.nextInt(), b = sc.nextInt();\nswapPrim(a, b);\nint[] pair = {a, b};\nswapArr(pair);\nSystem.out.println("AFTER_PRIM=" + a + " " + b);\nSystem.out.println("AFTER_ARR=" + pair[0] + " " + pair[1]);`,
      ),
      javascript: `function swapPrim(x, y) { const t = x; x = y; y = t; }\nfunction swapArr(arr) { const t = arr[0]; arr[0] = arr[1]; arr[1] = t; }\nconst [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nswapPrim(a, b);\nconst pair = [a, b];\nswapArr(pair);\nconsole.log(\`AFTER_PRIM=\${a} \${b}\`);\nconsole.log(\`AFTER_ARR=\${pair[0]} \${pair[1]}\`);`,
    },
    explanation: 'Reassigning parameter locals never affects caller primitives, whereas mutating elements of a passed array/list is visible outside.',
    tests: [
      {input: '3 9', expected: 'AFTER_PRIM=3 9\nAFTER_ARR=9 3'},
      {input: '10 -2', expected: 'AFTER_PRIM=10 -2\nAFTER_ARR=-2 10', hidden: true},
    ],
  },
  {
    id: 286,
    slug: 'fn-multiple-return-stats',
    title: 'Returning Min, Max & Sum From a Function',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Functions & Parameters',
    topic: 'Return Values',
    lecture: 162,
    difficulty: 'Easy',
    description:
      'Write a function that accepts a list/array of integers and returns its minimum, maximum, and sum. Print "MIN=<min> MAX=<max> SUM=<sum>".',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: '"MIN=<min> MAX=<max> SUM=<sum>".',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `int[] stats = compute(arr);\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: {
      python: `def stats(arr):\n    return [min(arr), max(arr), sum(arr)]\n\nnums = list(map(int, input().split()))\nmn, mx, sm = stats(nums)\nprint(f"MIN={mn} MAX={mx} SUM={sm}")`,
      java: makeJavaWithHelpers(
        `static int[] stats(int[] arr) {\n    int mn = arr[0], mx = arr[0], sm = 0;\n    for (int i = 0; i < arr.length; i++) {\n        if (arr[i] < mn) mn = arr[i];\n        if (arr[i] > mx) mx = arr[i];\n        sm += arr[i];\n    }\n    return new int[]{mn, mx, sm};\n}`,
        `String[] p = sc.nextLine().trim().split("\\\\s+");\nint[] arr = new int[p.length];\nfor (int i = 0; i < p.length; i++) arr[i] = Integer.parseInt(p[i]);\nint[] res = stats(arr);\nSystem.out.println("MIN=" + res[0] + " MAX=" + res[1] + " SUM=" + res[2]);`,
      ),
      javascript: `function stats(arr) {\n  let mn = arr[0], mx = arr[0], sm = 0;\n  for (const v of arr) { if (v < mn) mn = v; if (v > mx) mx = v; sm += v; }\n  return [mn, mx, sm];\n}\nconst nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst [mn, mx, sm] = stats(nums);\nconsole.log(\`MIN=\${mn} MAX=\${mx} SUM=\${sm}\`);`,
    },
    explanation: 'Returning a tuple/array bundles multiple computed aggregates into a single reusable function call.',
    tests: [
      {input: '4 9 -2 7 1', expected: 'MIN=-2 MAX=9 SUM=19'},
      {input: '5', expected: 'MIN=5 MAX=5 SUM=5', hidden: true},
    ],
  },
  {
    id: 287,
    slug: 'fn-default-params-power',
    title: 'Default Parameter Power Function',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Functions & Parameters',
    topic: 'Default Parameters',
    lecture: 33,
    difficulty: 'Easy',
    description:
      'Write a power(base, exp=2) function where exp defaults to 2 when omitted. Input has either 1 integer (base) or 2 integers (base exp). Print base^exp.',
    inputFormat: 'One line: "base" or "base exp".',
    outputFormat: 'Integer result.',
    templates: makeTemplates(
      `def power(base, exp=2): return base ** exp\n`,
      `static int power(int base, int exp) { }\n`,
      `function power(base, exp = 2) { return Math.pow(base, exp); }\n`,
    ),
    solutions: {
      python: `def power(base, exp=2):\n    res = 1\n    for _ in range(exp):\n        res *= base\n    return res\n\np = list(map(int, input().split()))\nprint(power(p[0]) if len(p) == 1 else power(p[0], p[1]))`,
      java: makeJavaWithHelpers(
        `static int power(int base, int exp) {\n    int res = 1;\n    for (int i = 0; i < exp; i++) res *= base;\n    return res;\n}\nstatic int powerSq(int base) { return power(base, 2); }`,
        `String[] p = sc.nextLine().trim().split("\\\\s+");\nif (p.length == 1) System.out.println(powerSq(Integer.parseInt(p[0])));\nelse System.out.println(power(Integer.parseInt(p[0]), Integer.parseInt(p[1])));`,
      ),
      javascript: `function power(base, exp = 2) {\n  let res = 1;\n  for (let i = 0; i < exp; i++) res *= base;\n  return res;\n}\nconst p = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(p.length === 1 ? power(p[0]) : power(p[0], p[1]));`,
    },
    explanation: 'Python and JS use default parameters directly; Java achieves the same ergonomics with method overloading.',
    tests: [
      {input: '6', expected: '36'},
      {input: '2 5', expected: '32'},
      {input: '3 4', expected: '81', hidden: true},
    ],
  },
  {
    id: 288,
    slug: 'fn-is-prime-helper',
    title: 'Composable Prime Range Counter',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Functions & Parameters',
    topic: 'Helper Composition',
    lecture: 33,
    difficulty: 'Easy',
    description:
      'Write a pure boolean function isPrime(n) and reuse it to count how many prime numbers exist in [L, R] inclusive.',
    inputFormat: 'One line: L R.',
    outputFormat: 'Integer count of primes.',
    templates: makeTemplates(
      `def is_prime(n):\n    pass\n`,
      `static boolean isPrime(int n) { return false; }\n`,
      `function isPrime(n) { return false; }\n`,
    ),
    solutions: {
      python: `def is_prime(n):\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\nl, r = map(int, input().split())\nc = 0\nfor x in range(l, r + 1):\n    if is_prime(x):\n        c += 1\nprint(c)`,
      java: makeJavaWithHelpers(
        `static boolean isPrime(int n) {\n    if (n < 2) return false;\n    for (int d = 2; d * d <= n; d++) if (n % d == 0) return false;\n    return true;\n}`,
        `int l = sc.nextInt(), r = sc.nextInt(), c = 0;\nfor (int x = l; x <= r; x++) if (isPrime(x)) c++;\nSystem.out.println(c);`,
      ),
      javascript: `function isPrime(n) {\n  if (n < 2) return false;\n  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;\n  return true;\n}\nconst [l, r] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nlet c = 0;\nfor (let x = l; x <= r; x++) if (isPrime(x)) c++;\nconsole.log(c);`,
    },
    explanation: 'Isolating primality checking inside a pure predicate keeps the range-counting loop concise and readable.',
    tests: [
      {input: '1 10', expected: '4'},
      {input: '10 30', expected: '6'},
      {input: '2 2', expected: '1', hidden: true},
    ],
  },

  // =========================================================================
  // PART 6: OVERLOADING & VARARGS (#289–#292)
  // =========================================================================
  {
    id: 289,
    slug: 'fn-overload-area',
    title: 'Overloaded Area Calculator (1, 2, or 3 Args)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Overloading & Varargs',
    topic: 'Method Overloading',
    lecture: 171,
    difficulty: 'Easy',
    description:
      'Calculate area based on argument count: 1 arg (side) -> square area; 2 args (w h) -> rectangle area; 3 args (a b h) -> trapezoid area ((a+b)*h/2). Print formatted to 2 decimals.',
    inputFormat: 'One line: 1, 2, or 3 numbers.',
    outputFormat: 'Area rounded to 2 decimals.',
    templates: makeTemplates(
      `nums = list(map(float, input().split()))\n`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: {
      python: `def area(a, b=None, h=None):\n    if b is None:\n        return a * a\n    if h is None:\n        return a * b\n    return (a + b) * h / 2.0\n\nnums = list(map(float, input().split()))\nif len(nums) == 1: res = area(nums[0])\nelif len(nums) == 2: res = area(nums[0], nums[1])\nelse: res = area(nums[0], nums[1], nums[2])\nprint(f"{res:.2f}")`,
      java: makeJavaWithHelpers(
        `static double areaSquare(double a) { return a * a; }\nstatic double areaRect(double a, double b) { return a * b; }\nstatic double areaTrap(double a, double b, double h) { return (a + b) * h / 2.0; }`,
        `String[] p = sc.nextLine().trim().split("\\\\s+");\ndouble res = 0;\nif (p.length == 1) res = areaSquare(Double.parseDouble(p[0]));\nelse if (p.length == 2) res = areaRect(Double.parseDouble(p[0]), Double.parseDouble(p[1]));\nelse res = areaTrap(Double.parseDouble(p[0]), Double.parseDouble(p[1]), Double.parseDouble(p[2]));\nSystem.out.println(String.format("%.2f", res));`,
      ),
      javascript: `function area(...args) {\n  if (args.length === 1) return args[0] * args[0];\n  if (args.length === 2) return args[0] * args[1];\n  return (args[0] + args[1]) * args[2] / 2;\n}\nconst nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(area(...nums).toFixed(2));`,
    },
    explanation: 'Dispatching by arity lets a single concept (area) accept 1, 2, or 3 arguments cleanly across languages.',
    tests: [
      {input: '5', expected: '25.00'},
      {input: '4 7', expected: '28.00'},
      {input: '3 5 4', expected: '16.00', hidden: true},
    ],
  },
  {
    id: 290,
    slug: 'fn-overload-concat',
    title: 'Overloaded Combine: Add Numbers vs Join Strings',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Overloading & Varargs',
    topic: 'Overloading by Type',
    lecture: 168,
    difficulty: 'Easy',
    description:
      'Read two tokens. If both are valid integers, add them numerically; otherwise concatenate them with "-".',
    inputFormat: 'One line: token1 token2.',
    outputFormat: 'Numeric sum or "token1-token2".',
    templates: makeTemplates(
      `a, b = input().split()\n`,
      `String a = sc.next(), b = sc.next();\n`,
      `const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n`,
    ),
    solutions: {
      python: `def is_int(s):\n    if s.startswith("-"):\n        return s[1:].isdigit()\n    return s.isdigit()\n\na, b = input().split()\nif is_int(a) and is_int(b):\n    print(int(a) + int(b))\nelse:\n    print(f"{a}-{b}")`,
      java: makeJavaWithHelpers(
        `static int combineInt(int a, int b) { return a + b; }\nstatic String combineStr(String a, String b) { return a + "-" + b; }\nstatic boolean isInt(String s) {\n    if (s.length() == 0) return false;\n    int i = s.charAt(0) == '-' ? 1 : 0;\n    if (i == s.length()) return false;\n    for (; i < s.length(); i++) {\n        char c = s.charAt(i);\n        if (c < '0' || c > '9') return false;\n    }\n    return true;\n}`,
        `String a = sc.next(), b = sc.next();\nif (isInt(a) && isInt(b)) System.out.println(combineInt(Integer.parseInt(a), Integer.parseInt(b)));\nelse System.out.println(combineStr(a, b));`,
      ),
      javascript: `const isInt = (s) => /^-?\\d+$/.test(s);\nconst [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconsole.log(isInt(a) && isInt(b) ? Number(a) + Number(b) : \`\${a}-\${b}\`);`,
    },
    explanation: 'Type-based overloading selects numeric addition vs string concatenation based on argument types.',
    tests: [
      {input: '12 8', expected: '20'},
      {input: 'code lab', expected: 'code-lab'},
      {input: '-5 15', expected: '10', hidden: true},
    ],
  },
  {
    id: 291,
    slug: 'fn-varargs-average',
    title: 'Varargs (*args / ...) Weighted Average',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Overloading & Varargs',
    topic: 'Varargs Methods',
    lecture: 205,
    difficulty: 'Easy',
    description:
      'Write a variadic function that accepts any count of integers and returns their arithmetic mean rounded to 2 decimals.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Mean rounded to 2 decimals.',
    templates: makeTemplates(
      `def avg(*nums): return sum(nums) / len(nums)\n`,
      `static double avg(int[] nums) { return 0; }\n`,
      `function avg(...nums) { return 0; }\n`,
    ),
    solutions: {
      python: `def avg(nums):\n    return sum(nums) / len(nums)\n\nvals = list(map(int, input().split()))\nprint(f"{avg(vals):.2f}")`,
      java: makeJavaWithHelpers(
        `static double avg(int[] nums) {\n    double s = 0;\n    for (int i = 0; i < nums.length; i++) s += nums[i];\n    return s / nums.length;\n}`,
        `String[] p = sc.nextLine().trim().split("\\\\s+");\nint[] nums = new int[p.length];\nfor (int i = 0; i < p.length; i++) nums[i] = Integer.parseInt(p[i]);\nSystem.out.println(String.format("%.2f", avg(nums)));`,
      ),
      javascript: `function avg(...nums) {\n  return nums.reduce((a, b) => a + b, 0) / nums.length;\n}\nconst vals = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(avg(...vals).toFixed(2));`,
    },
    explanation: 'Variadic parameters collect an arbitrary number of arguments into a sequence for uniform aggregation.',
    tests: [
      {input: '10 20 30', expected: '20.00'},
      {input: '1 2 3 4', expected: '2.50', hidden: true},
    ],
  },
  {
    id: 292,
    slug: 'fn-varargs-max',
    title: 'Varargs Maximum Finder',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Overloading & Varargs',
    topic: 'Varargs Utility',
    lecture: 205,
    difficulty: 'Easy',
    description:
      'Find and print the maximum value from a variable-length list of integers using a dedicated varargs/array helper.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Single maximum integer.',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `static int findMax(int[] nums) { return 0; }\n`,
      `function findMax(...nums) { return 0; }\n`,
    ),
    solutions: {
      python: `def find_max(nums):\n    m = nums[0]\n    for x in nums[1:]:\n        if x > m: m = x\n    return m\n\nvals = list(map(int, input().split()))\nprint(find_max(vals))`,
      java: makeJavaWithHelpers(
        `static int findMax(int[] nums) {\n    int m = nums[0];\n    for (int i = 1; i < nums.length; i++) if (nums[i] > m) m = nums[i];\n    return m;\n}`,
        `String[] p = sc.nextLine().trim().split("\\\\s+");\nint[] nums = new int[p.length];\nfor (int i = 0; i < p.length; i++) nums[i] = Integer.parseInt(p[i]);\nSystem.out.println(findMax(nums));`,
      ),
      javascript: `function findMax(...nums) {\n  let m = nums[0];\n  for (const x of nums) if (x > m) m = x;\n  return m;\n}\nconst vals = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(findMax(...vals));`,
    },
    explanation: 'Initializing the running maximum to the first argument handles negative-only inputs safely.',
    tests: [
      {input: '5 12 3 99 1', expected: '99'},
      {input: '-10 -3 -7', expected: '-3', hidden: true},
    ],
  },

  // =========================================================================
  // PART 6: SCOPE & WRAPPERS (#293–#296)
  // =========================================================================
  {
    id: 293,
    slug: 'fn-legb-scope-trace',
    title: 'Local vs Enclosing vs Global Scope (LEGB)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Scope & Wrappers',
    topic: 'Variable Scope (LEGB)',
    lecture: 35,
    difficulty: 'Easy',
    description:
      'Given an input integer g (global), define an enclosing value g + 10 and a local inner value g + 20. Print "LOCAL=<l> ENCLOSING=<e> GLOBAL=<g>".',
    inputFormat: 'One integer g.',
    outputFormat: '"LOCAL=<l> ENCLOSING=<e> GLOBAL=<g>".',
    templates: makeTemplates(
      `g = int(input().strip())\n`,
      `int g = sc.nextInt();\n`,
      `const g = Number(require('fs').readFileSync(0, 'utf8').trim());\n`,
    ),
    solutions: makeSolutions(
      `g = int(input().strip())\ndef outer():\n    e = g + 10\n    def inner():\n        l = g + 20\n        return f"LOCAL={l} ENCLOSING={e} GLOBAL={g}"\n    return inner()\nprint(outer())`,
      `int g = sc.nextInt();\nint e = g + 10;\nint l = g + 20;\nSystem.out.println("LOCAL=" + l + " ENCLOSING=" + e + " GLOBAL=" + g);`,
      `const g = Number(require('fs').readFileSync(0, 'utf8').trim());\nfunction outer() {\n  const e = g + 10;\n  function inner() {\n    const l = g + 20;\n    return \`LOCAL=\${l} ENCLOSING=\${e} GLOBAL=\${g}\`;\n  }\n  return inner();\n}\nconsole.log(outer());`,
    ),
    explanation: 'Name resolution follows Local -> Enclosing -> Global -> Built-in (LEGB) without accidentally overwriting outer variables.',
    tests: [
      {input: '5', expected: 'LOCAL=25 ENCLOSING=15 GLOBAL=5'},
      {input: '0', expected: 'LOCAL=20 ENCLOSING=10 GLOBAL=0', hidden: true},
    ],
  },
  {
    id: 294,
    slug: 'fn-shadowing-check',
    title: 'Parameter Shadowing Output Check',
    kind: 'GUESS',
    section: 'FUNCTIONS',
    module: 'Scope & Wrappers',
    topic: 'Variable Shadowing',
    lecture: 35,
    difficulty: 'Easy',
    description:
      'A function receives parameter x (shadowing outer x) and doubles its local copy, returning it. Read outer x and print "INNER=<2*x> OUTER=<x>".',
    inputFormat: 'One integer x.',
    outputFormat: '"INNER=<2*x> OUTER=<x>".',
    templates: makeTemplates(
      `x = int(input().strip())\n`,
      `int x = sc.nextInt();\n`,
      `const x = Number(require('fs').readFileSync(0, 'utf8').trim());\n`,
    ),
    solutions: {
      python: `x = int(input().strip())\ndef dbl(x):\n    x = x * 2\n    return x\ninner = dbl(x)\nprint(f"INNER={inner} OUTER={x}")`,
      java: makeJavaWithHelpers(
        `static int dbl(int x) { x = x * 2; return x; }`,
        `int x = sc.nextInt();\nint inner = dbl(x);\nSystem.out.println("INNER=" + inner + " OUTER=" + x);`,
      ),
      javascript: `const x = Number(require('fs').readFileSync(0, 'utf8').trim());\nfunction dbl(x) { x = x * 2; return x; }\nconst inner = dbl(x);\nconsole.log(\`INNER=\${inner} OUTER=\${x}\`);`,
    },
    explanation: 'Shadowing binds a new local variable inside the function so the outer variable remains untouched.',
    tests: [
      {input: '7', expected: 'INNER=14 OUTER=7'},
      {input: '-4', expected: 'INNER=-8 OUTER=-4', hidden: true},
    ],
  },
  {
    id: 295,
    slug: 'fn-autoboxing-sum',
    title: 'Wrapper Class Boxing & Parse Sum',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Scope & Wrappers',
    topic: 'Wrapper Classes & Boxing',
    lecture: 175,
    difficulty: 'Easy',
    description:
      'Parse space-separated numeric strings using wrapper conversions (Integer.parseInt / int / Number), ignore "null" tokens, and print the sum of valid integers.',
    inputFormat: 'One line: integers mixed with "null".',
    outputFormat: 'Integer sum.',
    templates: makeTemplates(
      `toks = input().split()\n`,
      `String[] toks = sc.nextLine().trim().split("\\\\s+");\n`,
      `const toks = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n`,
    ),
    solutions: makeSolutions(
      `toks = input().split()\ns = 0\nfor t in toks:\n    if t != "null":\n        s += int(t)\nprint(s)`,
      `String[] toks = sc.nextLine().trim().split("\\\\s+");\nint s = 0;\nfor (int i = 0; i < toks.length; i++) {\n    if (!toks[i].equals("null")) {\n        s += Integer.parseInt(toks[i]);\n    }\n}\nSystem.out.println(s);`,
      `const toks = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nlet s = 0;\nfor (const t of toks) if (t !== 'null') s += parseInt(t, 10);\nconsole.log(s);`,
    ),
    explanation: 'Unlike primitives, wrapper objects (Integer) can represent nullability and provide parsing helpers.',
    tests: [
      {input: '10 null 20 null 5', expected: '35'},
      {input: 'null null', expected: '0', hidden: true},
    ],
  },
  {
    id: 296,
    slug: 'fn-integer-cache-trap',
    title: 'Integer Cache Equality (== vs equals)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Scope & Wrappers',
    topic: 'Wrapper Equality',
    lecture: 177,
    difficulty: 'Easy',
    description:
      'Java caches boxed Integer instances in [-128, 127]. Given two equal integers (input N), print "CACHED" if N is in [-128, 127] (where == is true for boxed Integers), else "NEW_OBJ" (always use .equals!).',
    inputFormat: 'One integer N.',
    outputFormat: '"CACHED" or "NEW_OBJ".',
    templates: makeTemplates(
      `n = int(input().strip())\n`,
      `int n = sc.nextInt();\n`,
      `const n = Number(require('fs').readFileSync(0, 'utf8').trim());\n`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nprint("CACHED" if -128 <= n <= 127 else "NEW_OBJ")`,
      `int n = sc.nextInt();\nSystem.out.println(n >= -128 && n <= 127 ? "CACHED" : "NEW_OBJ");`,
      `const n = Number(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(n >= -128 && n <= 127 ? 'CACHED' : 'NEW_OBJ');`,
    ),
    explanation: 'Always compare boxed wrapper values with .equals() because reference equality (==) only coincides inside the -128..127 cache.',
    tests: [
      {input: '127', expected: 'CACHED'},
      {input: '128', expected: 'NEW_OBJ'},
      {input: '-128', expected: 'CACHED', hidden: true},
    ],
  },

  // =========================================================================
  // PART 6: LAMBDA MAP / FILTER / REDUCE (#297–#300)
  // =========================================================================
  {
    id: 297,
    slug: 'fn-map-square-all',
    title: 'Transform List With map() (Squares)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Lambda Map/Filter/Reduce',
    topic: 'map()',
    lecture: 37,
    difficulty: 'Easy',
    description:
      'Apply a transformation (x -> x * x) to every integer on the input line and print the space-separated squares.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Space-separated squares.',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: makeSolutions(
      `nums = list(map(int, input().split()))\nsq = [str(x * x) for x in nums]\nprint(" ".join(sq))`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\nString out = "";\nfor (int i = 0; i < p.length; i++) {\n    int x = Integer.parseInt(p[i]);\n    out += (i > 0 ? " " : "") + (x * x);\n}\nSystem.out.println(out);`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(nums.map((x) => x * x).join(' '));`,
    ),
    explanation: 'map() applies a pure function to every element of a sequence and produces a transformed sequence of equal length.',
    tests: [
      {input: '1 2 3 4', expected: '1 4 9 16'},
      {input: '-3 0 5', expected: '9 0 25', hidden: true},
    ],
  },
  {
    id: 298,
    slug: 'fn-filter-evens-positive',
    title: 'Filter Positive Even Numbers With filter()',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Lambda Map/Filter/Reduce',
    topic: 'filter()',
    lecture: 37,
    difficulty: 'Easy',
    description:
      'Keep only integers that are both positive (> 0) and even (% 2 == 0). Print them space-separated, or "NONE" if empty.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Filtered values or "NONE".',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: makeSolutions(
      `nums = list(map(int, input().split()))\nkept = [str(x) for x in nums if x > 0 and x % 2 == 0]\nprint(" ".join(kept) if kept else "NONE")`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\nString out = "";\nfor (int i = 0; i < p.length; i++) {\n    int x = Integer.parseInt(p[i]);\n    if (x > 0 && x % 2 == 0) out += (out.length() > 0 ? " " : "") + x;\n}\nSystem.out.println(out.length() == 0 ? "NONE" : out);`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst kept = nums.filter((x) => x > 0 && x % 2 === 0);\nconsole.log(kept.length ? kept.join(' ') : 'NONE');`,
    ),
    explanation: 'filter() retains only elements for which a predicate returns true.',
    tests: [
      {input: '-4 0 3 2 7 8', expected: '2 8'},
      {input: '-2 1 3 5', expected: 'NONE', hidden: true},
    ],
  },
  {
    id: 299,
    slug: 'fn-reduce-product',
    title: 'Fold Product of Array With reduce()',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Lambda Map/Filter/Reduce',
    topic: 'reduce()',
    lecture: 37,
    difficulty: 'Easy',
    description:
      'Compute the product of all integers on the line using a reduction/fold starting from identity value 1.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Single product integer.',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: makeSolutions(
      `nums = list(map(int, input().split()))\nprod = 1\nfor x in nums:\n    prod *= x\nprint(prod)`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\nint prod = 1;\nfor (int i = 0; i < p.length; i++) prod *= Integer.parseInt(p[i]);\nSystem.out.println(prod);`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(nums.reduce((acc, x) => acc * x, 1));`,
    ),
    explanation: 'reduce() collapses a collection into a single value by repeatedly applying a binary accumulator function.',
    tests: [
      {input: '2 3 4', expected: '24'},
      {input: '5 -2 3', expected: '-30', hidden: true},
    ],
  },
  {
    id: 300,
    slug: 'fn-map-filter-reduce-pipeline',
    title: 'Pipeline: Filter Odd -> Square -> Sum',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Lambda Map/Filter/Reduce',
    topic: 'Chained Pipeline',
    lecture: 38,
    difficulty: 'Easy',
    description:
      'Chain filter, map, and reduce: keep odd numbers, square each, and print the total sum.',
    inputFormat: 'One line: space-separated integers.',
    outputFormat: 'Single integer sum.',
    templates: makeTemplates(
      `nums = list(map(int, input().split()))\n`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\n`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n`,
    ),
    solutions: makeSolutions(
      `nums = list(map(int, input().split()))\nprint(sum(x * x for x in nums if x % 2 != 0))`,
      `String[] p = sc.nextLine().trim().split("\\\\s+");\nint s = 0;\nfor (int i = 0; i < p.length; i++) {\n    int x = Integer.parseInt(p[i]);\n    if (x % 2 != 0) s += x * x;\n}\nSystem.out.println(s);`,
      `const nums = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(nums.filter((x) => x % 2 !== 0).map((x) => x * x).reduce((a, b) => a + b, 0));`,
    ),
    explanation: 'Composing filter -> map -> reduce expresses data transformations declaratively without intermediate mutation.',
    tests: [
      {input: '1 2 3 4 5', expected: '35'},
      {input: '2 4 6', expected: '0', hidden: true},
    ],
  },

  // =========================================================================
  // PART 6: RECURSION (#301–#307)
  // =========================================================================
  {
    id: 301,
    slug: 'fn-rec-factorial',
    title: 'Recursive Factorial',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Base Case & Factorial',
    lecture: 39,
    difficulty: 'Easy',
    description:
      'Compute N! recursively where 0! = 1 and N! = N * (N - 1)! for N <= 15.',
    inputFormat: 'One non-negative integer N.',
    outputFormat: 'Factorial N!.',
    templates: makeTemplates(
      `def fact(n):\n    if n <= 1: return 1\n    return n * fact(n - 1)\n`,
      `static long fact(int n) { return n <= 1 ? 1 : n * fact(n - 1); }`,
      `function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }\n`,
    ),
    solutions: {
      python: `def fact(n):\n    if n <= 1: return 1\n    return n * fact(n - 1)\n\nprint(fact(int(input().strip())))`,
      java: makeJavaWithHelpers(
        `static double fact(int n) {\n    if (n <= 1) return 1;\n    return n * fact(n - 1);\n}`,
        `int n = sc.nextInt();\nSystem.out.println((int) fact(n));`,
      ),
      javascript: `function fact(n) {\n  if (n <= 1) return 1;\n  return n * fact(n - 1);\n}\nconsole.log(fact(parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10)));`,
    },
    explanation: 'Every recursive function needs a terminating base case (n <= 1) and a smaller subproblem call.',
    tests: [
      {input: '5', expected: '120'},
      {input: '0', expected: '1'},
      {input: '7', expected: '5040', hidden: true},
    ],
  },
  {
    id: 302,
    slug: 'fn-rec-fibonacci',
    title: 'Recursive Nth Fibonacci Number',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Fibonacci Recursion',
    lecture: 39,
    difficulty: 'Easy',
    description:
      'Compute the Nth Fibonacci number recursively with fib(0) = 0 and fib(1) = 1 (0 <= N <= 25).',
    inputFormat: 'One integer N.',
    outputFormat: 'fib(N).',
    templates: makeTemplates(
      `def fib(n):\n    if n <= 1: return n\n    return fib(n - 1) + fib(n - 2)\n`,
      `static int fib(int n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }`,
      `function fib(n) { return n <= 1 ? n : fib(n - 1) + fib(n - 2); }\n`,
    ),
    solutions: {
      python: `def fib(n):\n    if n <= 1: return n\n    return fib(n - 1) + fib(n - 2)\n\nprint(fib(int(input().strip())))`,
      java: makeJavaWithHelpers(
        `static int fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}`,
        `System.out.println(fib(sc.nextInt()));`,
      ),
      javascript: `function fib(n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}\nconsole.log(fib(parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10)));`,
    },
    explanation: 'Fibonacci demonstrates branching recursion with two recursive calls per non-base step.',
    tests: [
      {input: '0', expected: '0'},
      {input: '7', expected: '13'},
      {input: '10', expected: '55', hidden: true},
    ],
  },
  {
    id: 303,
    slug: 'fn-rec-binary-search',
    title: 'Recursive Binary Search',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Binary Search Recursion',
    lecture: 40,
    difficulty: 'Medium',
    description:
      'Given a sorted array of N integers and target T, find the 0-based index of T using recursive binary search (print -1 if not found).',
    inputFormat: 'Line 1: N T. Line 2: N sorted integers.',
    outputFormat: '0-based index or -1.',
    templates: makeTemplates(
      `def bsearch(arr, t, lo, hi):\n    pass\n`,
      `static int bsearch(int[] arr, int t, int lo, int hi) { return -1; }`,
      `function bsearch(arr, t, lo, hi) { return -1; }\n`,
    ),
    solutions: {
      python: `def bsearch(arr, t, lo, hi):\n    if lo > hi:\n        return -1\n    mid = (lo + hi) // 2\n    if arr[mid] == t:\n        return mid\n    if arr[mid] < t:\n        return bsearch(arr, t, mid + 1, hi)\n    return bsearch(arr, t, lo, mid - 1)\n\nn, t = map(int, input().split())\narr = list(map(int, input().split()))\nprint(bsearch(arr, t, 0, n - 1))`,
      java: makeJavaWithHelpers(
        `static int bsearch(int[] arr, int t, int lo, int hi) {\n    if (lo > hi) return -1;\n    int mid = (int) ((lo + hi) / 2);\n    if (arr[mid] == t) return mid;\n    if (arr[mid] < t) return bsearch(arr, t, mid + 1, hi);\n    return bsearch(arr, t, lo, mid - 1);\n}`,
        `int n = sc.nextInt(), t = sc.nextInt();\nint[] arr = new int[n];\nfor (int i = 0; i < n; i++) arr[i] = sc.nextInt();\nSystem.out.println(bsearch(arr, t, 0, n - 1));`,
      ),
      javascript: `function bsearch(arr, t, lo, hi) {\n  if (lo > hi) return -1;\n  const mid = Math.floor((lo + hi) / 2);\n  if (arr[mid] === t) return mid;\n  if (arr[mid] < t) return bsearch(arr, t, mid + 1, hi);\n  return bsearch(arr, t, lo, mid - 1);\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst [n, t] = lines[0].trim().split(/\\s+/).map(Number);\nconst arr = lines[1].trim().split(/\\s+/).map(Number);\nconsole.log(bsearch(arr, t, 0, n - 1));`,
    },
    explanation: 'Recursive binary search halves the search interval on each call for O(log N) lookup.',
    tests: [
      {input: '6 14\n2 5 8 14 21 30', expected: '3'},
      {input: '5 7\n1 3 5 9 11', expected: '-1', hidden: true},
    ],
  },
  {
    id: 304,
    slug: 'fn-rec-gcd',
    title: 'Recursive Euclidean GCD',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Euclidean Recursion',
    lecture: 40,
    difficulty: 'Easy',
    description:
      'Compute the Greatest Common Divisor of two non-negative integers a and b using Euclid’s recursive rule: gcd(a, 0) = a, gcd(a, b) = gcd(b, a % b).',
    inputFormat: 'One line: integers a and b.',
    outputFormat: 'GCD integer.',
    templates: makeTemplates(
      `def gcd(a, b): return a if b == 0 else gcd(b, a % b)\n`,
      `static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`,
      `function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }\n`,
    ),
    solutions: {
      python: `def gcd(a, b):\n    if b == 0: return a\n    return gcd(b, a % b)\n\na, b = map(int, input().split())\nprint(gcd(abs(a), abs(b)))`,
      java: makeJavaWithHelpers(
        `static int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }`,
        `int a = Math.abs(sc.nextInt()), b = Math.abs(sc.nextInt());\nSystem.out.println(gcd(a, b));`,
      ),
      javascript: `function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }\nconst [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconsole.log(gcd(Math.abs(a), Math.abs(b)));`,
    },
    explanation: 'Euclid’s algorithm shrinks the problem rapidly by replacing (a, b) with (b, a % b).',
    tests: [
      {input: '48 18', expected: '6'},
      {input: '17 13', expected: '1', hidden: true},
    ],
  },
  {
    id: 305,
    slug: 'fn-rec-sum-digits',
    title: 'Recursive Sum of Digits',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Digit Decomposition',
    lecture: 39,
    difficulty: 'Easy',
    description:
      'Compute the sum of digits of integer N (use absolute value) recursively.',
    inputFormat: 'One integer N.',
    outputFormat: 'Sum of digits.',
    templates: makeTemplates(
      `def digit_sum(n): return 0 if n == 0 else n % 10 + digit_sum(n // 10)\n`,
      `static int digitSum(int n) { return n == 0 ? 0 : (n % 10) + digitSum(n / 10); }`,
      `function digitSum(n) { return n === 0 ? 0 : (n % 10) + digitSum(Math.trunc(n / 10)); }\n`,
    ),
    solutions: {
      python: `def digit_sum(n):\n    if n == 0: return 0\n    return (n % 10) + digit_sum(n // 10)\n\nprint(digit_sum(abs(int(input().strip()))))`,
      java: makeJavaWithHelpers(
        `static int digitSum(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + digitSum((int) (n / 10));\n}`,
        `System.out.println(digitSum(Math.abs(sc.nextInt())));`,
      ),
      javascript: `function digitSum(n) {\n  if (n === 0) return 0;\n  return (n % 10) + digitSum(Math.trunc(n / 10));\n}\nconsole.log(digitSum(Math.abs(parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10))));`,
    },
    explanation: 'Peeling off the last digit with n % 10 and recursing on n / 10 terminates cleanly at 0.',
    tests: [
      {input: '12345', expected: '15'},
      {input: '-409', expected: '13', hidden: true},
    ],
  },
  {
    id: 306,
    slug: 'fn-rec-reverse-string',
    title: 'Recursive String Reversal',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'String Recursion',
    lecture: 40,
    difficulty: 'Easy',
    description:
      'Reverse a given string recursively without loops or built-in reverse().',
    inputFormat: 'One line: string s.',
    outputFormat: 'Reversed string.',
    templates: makeTemplates(
      `def rev(s): return s if len(s) <= 1 else rev(s[1:]) + s[0]\n`,
      `static String rev(String s) { return s.length() <= 1 ? s : rev(s.substring(1)) + s.charAt(0); }`,
      `function rev(s) { return s.length <= 1 ? s : rev(s.slice(1)) + s[0]; }\n`,
    ),
    solutions: {
      python: `def rev(s):\n    if len(s) <= 1: return s\n    return rev(s[1:]) + s[0]\n\nprint(rev(input().strip()))`,
      java: makeJavaWithHelpers(
        `static String rev(String s) {\n    if (s.length() <= 1) return s;\n    return rev(s.substring(1)) + s.charAt(0);\n}`,
        `System.out.println(rev(sc.nextLine().trim()));`,
      ),
      javascript: `function rev(s) {\n  if (s.length <= 1) return s;\n  return rev(s.slice(1)) + s[0];\n}\nconsole.log(rev(require('fs').readFileSync(0, 'utf8').trim()));`,
    },
    explanation: 'Moving the first character to the end of the recursively reversed suffix builds the reversed string from the stack unwind.',
    tests: [
      {input: 'recursion', expected: 'noisrucer'},
      {input: 'abc', expected: 'cba', hidden: true},
    ],
  },
  {
    id: 307,
    slug: 'fn-rec-hanoi-moves',
    title: 'Tower of Hanoi Move Count (Recursive)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Recursion',
    topic: 'Classic Recurrence',
    lecture: 40,
    difficulty: 'Medium',
    description:
      'Compute the minimum number of moves required to solve Tower of Hanoi with N disks recursively: hanoi(1) = 1, hanoi(n) = 2 * hanoi(n - 1) + 1.',
    inputFormat: 'One positive integer N (1 <= N <= 25).',
    outputFormat: 'Minimum move count.',
    templates: makeTemplates(
      `def hanoi(n): return 1 if n == 1 else 2 * hanoi(n - 1) + 1\n`,
      `static int hanoi(int n) { return n == 1 ? 1 : 2 * hanoi(n - 1) + 1; }`,
      `function hanoi(n) { return n === 1 ? 1 : 2 * hanoi(n - 1) + 1; }\n`,
    ),
    solutions: {
      python: `def hanoi(n):\n    if n == 1: return 1\n    return 2 * hanoi(n - 1) + 1\n\nprint(hanoi(int(input().strip())))`,
      java: makeJavaWithHelpers(
        `static int hanoi(int n) {\n    if (n == 1) return 1;\n    return 2 * hanoi(n - 1) + 1;\n}`,
        `System.out.println(hanoi(sc.nextInt()));`,
      ),
      javascript: `function hanoi(n) {\n  if (n === 1) return 1;\n  return 2 * hanoi(n - 1) + 1;\n}\nconsole.log(hanoi(parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10)));`,
    },
    explanation: 'Moving N disks requires moving N-1 disks to aux, moving the largest disk once, and moving N-1 disks back: 2^N - 1.',
    tests: [
      {input: '3', expected: '7'},
      {input: '4', expected: '15'},
      {input: '1', expected: '1', hidden: true},
    ],
  },
];
