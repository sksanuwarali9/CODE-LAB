import type {Problem} from '../../types/problem';
import {makeJavaWithHelpers, makeSolutions, makeTemplates} from './helpers';

export const oopEcosystemProblems: Problem[] = [
  // =========================================================================
  // PART 3 · MODULE 5: Standard Libraries (187–190) — 4 Single-Topic Problems
  // =========================================================================
  {
    id: 187,
    slug: 'oop-stdlib-math-distance',
    title: 'Math Library: Distance & Hypotenuse',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Modules & Standard Lib',
    topic: 'math Module',
    lecture: 6,
    difficulty: 'Easy',
    description:
      'Use the standard math library (math.sqrt / Math.hypot) to compute the Euclidean distance between two 2D points (x1, y1) and (x2, y2). Print the distance rounded to 2 decimal places.',
    inputFormat: 'Two lines: "x1 y1" and "x2 y2".',
    outputFormat: 'One line: Euclidean distance to 2 decimal places.',
    templates: makeTemplates(
      `import math\n\nx1, y1 = map(float, input().split())\nx2, y2 = map(float, input().split())\n# Print Euclidean distance to 2 decimal places\n`,
      `double x1 = sc.nextDouble(), y1 = sc.nextDouble();\ndouble x2 = sc.nextDouble(), y2 = sc.nextDouble();\n// Print Euclidean distance to 2 decimal places`,
      `const t = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\n// Print Euclidean distance to 2 decimal places`,
    ),
    solutions: makeSolutions(
      `import math\n\nx1, y1 = map(float, input().split())\nx2, y2 = map(float, input().split())\nd = math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)\nprint(f"{d:.2f}")`,
      `double x1 = sc.nextDouble(), y1 = sc.nextDouble();\ndouble x2 = sc.nextDouble(), y2 = sc.nextDouble();\ndouble d = Math.hypot(x2 - x1, y2 - y1);\nSystem.out.println(String.format("%.2f", d));`,
      `const t = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\nconst d = Math.hypot(t[2] - t[0], t[3] - t[1]);\nconsole.log(d.toFixed(2));`,
    ),
    explanation:
      'Standard math helpers compute sqrt((x2-x1)^2 + (y2-y1)^2) cleanly across Python, Java, and JavaScript.',
    tests: [
      {input: '0 0\n3 4', expected: '5.00'},
      {input: '1 2\n4 6', expected: '5.00'},
      {input: '-1 -1\n2 3', expected: '5.00', hidden: true},
      {input: '0 0\n1 1', expected: '1.41', hidden: true},
    ],
  },
  {
    id: 188,
    slug: 'oop-stdlib-counter-top-word',
    title: 'Collections Counter: Most Frequent Word',
    kind: 'WRITE',
    section: 'STRUCTURES',
    module: 'Dictionaries & Nesting',
    topic: 'collections.Counter',
    lecture: 6,
    difficulty: 'Easy',
    description:
      'Read a line of space-separated words (case-insensitive). Use a frequency map / Counter to find the most frequent word (break ties alphabetically) and print "<word>:<count>".',
    inputFormat: 'One line: space-separated words.',
    outputFormat: 'One line: "<word>:<count>" in lowercase.',
    templates: makeTemplates(
      `from collections import Counter\n\nwords = input().lower().split()\n# Find most common word (tie -> alphabetical)\n`,
      `String[] words = sc.nextLine().toLowerCase().trim().split("\\\\s+");\n// Count frequencies and print top word`,
      `const words = require('fs').readFileSync(0, 'utf8').trim().toLowerCase().split(/\\s+/);\n// Count frequencies and print top word`,
    ),
    solutions: makeSolutions(
      `words = input().lower().split()\nfreq = {}\nfor w in words:\n    freq[w] = freq.get(w, 0) + 1\nbest_w = ""\nbest_c = -1\nfor w in sorted(freq.keys()):\n    if freq[w] > best_c:\n        best_c = freq[w]\n        best_w = w\nprint(f"{best_w}:{best_c}")`,
      `String[] words = sc.nextLine().toLowerCase().trim().split("\\\\s+");\nArrays.sort(words);\nString bestW = words[0];\nint bestC = 0;\nint i = 0;\nwhile (i < words.length) {\n    int j = i;\n    while (j < words.length && words[j].equals(words[i])) j++;\n    int count = j - i;\n    if (count > bestC) {\n        bestC = count;\n        bestW = words[i];\n    }\n    i = j;\n}\nSystem.out.println(bestW + ":" + bestC);`,
      `const words = require('fs').readFileSync(0, 'utf8').trim().toLowerCase().split(/\\s+/);\nconst freq = {};\nfor (const w of words) freq[w] = (freq[w] || 0) + 1;\nlet bestW = '', bestC = -1;\nfor (const w of Object.keys(freq).sort()) {\n  if (freq[w] > bestC) {\n    bestC = freq[w];\n    bestW = w;\n  }\n}\nconsole.log(\`\${bestW}:\${bestC}\`);`,
    ),
    explanation:
      'Iterating keys in sorted order while keeping strictly greater counts ensures alphabetical tie-breaking automatically.',
    tests: [
      {input: 'Apple banana apple Orange BANANA apple', expected: 'apple:3'},
      {input: 'cat dog dog cat', expected: 'cat:2'},
      {input: 'Hello', expected: 'hello:1', hidden: true},
    ],
  },
  {
    id: 189,
    slug: 'oop-stdlib-date-difference',
    title: 'Date Difference (Days Between Dates)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Modules & Standard Lib',
    topic: 'datetime / Calendar Math',
    lecture: 6,
    difficulty: 'Medium',
    description:
      'Read two calendar dates in YYYY-MM-DD format and print the absolute number of days between them (accounting for leap years).',
    inputFormat: 'Two lines: YYYY-MM-DD and YYYY-MM-DD.',
    outputFormat: 'One integer: absolute days difference.',
    templates: makeTemplates(
      `d1 = input().strip()\nd2 = input().strip()\n# Compute absolute difference in days (including leap years)\n`,
      `String d1 = sc.nextLine().trim();\nString d2 = sc.nextLine().trim();\n// Compute absolute difference in days`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Compute absolute difference in days`,
    ),
    solutions: {
      python: `def is_leap(y):\n    return (y % 4 == 0 and y % 100 != 0) or (y % 400 == 0)\n\ndef to_days(s):\n    parts = list(map(int, s.split("-")))\n    y, m, d = parts[0], parts[1], parts[2]\n    mdays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]\n    total = d\n    for yr in range(1, y):\n        total += 366 if is_leap(yr) else 365\n    for mo in range(1, m):\n        total += mdays[mo - 1]\n        if mo == 2 and is_leap(y):\n            total += 1\n    return total\n\nd1 = input().strip()\nd2 = input().strip()\nprint(abs(to_days(d1) - to_days(d2)))`,
      java: makeJavaWithHelpers(
        `static boolean isLeap(int y) {\n    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);\n}\nstatic int toDays(String s) {\n    String[] p = s.split("-");\n    int y = Integer.parseInt(p[0]);\n    int m = Integer.parseInt(p[1]);\n    int d = Integer.parseInt(p[2]);\n    int[] mdays = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};\n    int total = d;\n    for (int yr = 1; yr < y; yr++) total += isLeap(yr) ? 366 : 365;\n    for (int mo = 1; mo < m; mo++) {\n        total += mdays[mo - 1];\n        if (mo == 2 && isLeap(y)) total += 1;\n    }\n    return total;\n}`,
        `String d1 = sc.nextLine().trim();\nString d2 = sc.nextLine().trim();\nSystem.out.println(Math.abs(toDays(d1) - toDays(d2)));`,
      ),
      javascript: `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst t1 = Date.UTC(...lines[0].trim().split('-').map((v, i) => i === 1 ? Number(v) - 1 : Number(v)));\nconst t2 = Date.UTC(...lines[1].trim().split('-').map((v, i) => i === 1 ? Number(v) - 1 : Number(v)));\nconsole.log(Math.round(Math.abs(t2 - t1) / 86400000));`,
    },
    explanation:
      'Converting each date to an absolute day count (or UTC epoch milliseconds in JS) guarantees leap years like 2024 are handled accurately.',
    tests: [
      {input: '2024-02-28\n2024-03-01', expected: '2'},
      {input: '2023-02-28\n2023-03-01', expected: '1'},
      {input: '2025-01-01\n2025-01-31', expected: '30', hidden: true},
    ],
  },
  {
    id: 190,
    slug: 'oop-stdlib-modular-calc',
    title: 'Modular Namespace (CalcOps)',
    kind: 'WRITE',
    section: 'FUNCTIONS',
    module: 'Modules & Standard Lib',
    topic: 'Modules & Namespaces',
    lecture: 6,
    difficulty: 'Easy',
    description:
      'Group related arithmetic helpers (add, sub, mul, div) inside a single CalcOps module/class namespace. Read an operation name and two integers, and print the result (for DIV print to 2 decimals or "DIV_ZERO" if b is 0).',
    inputFormat: 'One line: "<OP> <a> <b>" where OP is ADD, SUB, MUL, or DIV.',
    outputFormat: 'One line: computed result (or "DIV_ZERO").',
    templates: makeTemplates(
      `class CalcOps:\n    @staticmethod\n    def add(a, b): return a + b\n    @staticmethod\n    def sub(a, b): return a - b\n    @staticmethod\n    def mul(a, b): return a * b\n    @staticmethod\n    def div(a, b): return None if b == 0 else a / b\n\nop, a, b = input().split()\n# Dispatch through CalcOps\n`,
      `String op = sc.next();\nint a = sc.nextInt(), b = sc.nextInt();\n// Implement CalcOps helpers and print result`,
      `const [op, aStr, bStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\n// Group helpers inside CalcOps object`,
    ),
    solutions: {
      python: `class CalcOps:\n    @staticmethod\n    def add(a, b): return a + b\n    @staticmethod\n    def sub(a, b): return a - b\n    @staticmethod\n    def mul(a, b): return a * b\n    @staticmethod\n    def div(a, b): return None if b == 0 else a / b\n\nop, a, b = input().split()\nx, y = int(a), int(b)\nif op == "ADD":\n    print(CalcOps.add(x, y))\nelif op == "SUB":\n    print(CalcOps.sub(x, y))\nelif op == "MUL":\n    print(CalcOps.mul(x, y))\nelse:\n    res = CalcOps.div(x, y)\n    print("DIV_ZERO" if res is None else f"{res:.2f}")`,
      java: makeJavaWithHelpers(
        `static class CalcOps {\n    static int add(int a, int b) { return a + b; }\n    static int sub(int a, int b) { return a - b; }\n    static int mul(int a, int b) { return a * b; }\n    static double div(int a, int b) { return (double) a / b; }\n}`,
        `String op = sc.next();\nint a = sc.nextInt(), b = sc.nextInt();\nif (op.equals("ADD")) System.out.println(CalcOps.add(a, b));\nelse if (op.equals("SUB")) System.out.println(CalcOps.sub(a, b));\nelse if (op.equals("MUL")) System.out.println(CalcOps.mul(a, b));\nelse if (b == 0) System.out.println("DIV_ZERO");\nelse System.out.println(String.format("%.2f", CalcOps.div(a, b)));`,
      ),
      javascript: `const CalcOps = {\n  add: (a, b) => a + b,\n  sub: (a, b) => a - b,\n  mul: (a, b) => a * b,\n  div: (a, b) => (b === 0 ? null : a / b),\n};\nconst [op, aStr, bStr] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/);\nconst a = Number(aStr), b = Number(bStr);\nif (op === 'ADD') console.log(CalcOps.add(a, b));\nelse if (op === 'SUB') console.log(CalcOps.sub(a, b));\nelse if (op === 'MUL') console.log(CalcOps.mul(a, b));\nelse {\n  const r = CalcOps.div(a, b);\n  console.log(r === null ? 'DIV_ZERO' : r.toFixed(2));\n}`,
    },
    explanation:
      'Modules organize pure utility functions into a clean namespace so callers invoke CalcOps.add() instead of polluting global scope.',
    tests: [
      {input: 'ADD 7 5', expected: '12'},
      {input: 'DIV 7 2', expected: '3.50'},
      {input: 'DIV 5 0', expected: 'DIV_ZERO'},
      {input: 'MUL 6 8', expected: '48', hidden: true},
    ],
  },

  // =========================================================================
  // PART 3 · MODULE 6: Files, CSV & JSON (191–195) — 5 Single-Topic Problems
  // =========================================================================
  {
    id: 191,
    slug: 'oop-file-buffer-io',
    title: 'Simulated File Buffer (Write, Append, Read)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'File Read & Write',
    topic: 'File Modes (w / a / r)',
    lecture: 7,
    difficulty: 'Easy',
    description:
      'Simulate file I/O modes on an in-memory FileBuffer: WRITE <text> overwrites the buffer, APPEND <text> adds a line (separated by "\\n"), and READ prints the buffer contents (or "<EMPTY>" if empty).',
    inputFormat: 'Line 1: Q commands. Next Q lines: WRITE <text>, APPEND <text>, or READ.',
    outputFormat: 'Buffer snapshot printed for each READ command.',
    templates: makeTemplates(
      `class FileBuffer:\n    def __init__(self): self.content = ""\n    def write(self, text): self.content = text\n    def append(self, text):\n        pass\n    def read(self):\n        return self.content if self.content else "<EMPTY>"\n\nq = int(input().strip())\nfb = FileBuffer()\n# Process commands\n`,
      `int q = Integer.parseInt(sc.nextLine().trim());\nString content = "";\n// Process WRITE, APPEND, READ`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Process WRITE, APPEND, READ`,
    ),
    solutions: {
      python: `class FileBuffer:\n    def __init__(self):\n        self.content = ""\n    def write(self, text):\n        self.content = text\n    def append(self, text):\n        self.content = text if self.content == "" else self.content + "\\n" + text\n    def read(self):\n        return self.content if self.content != "" else "<EMPTY>"\n\nq = int(input().strip())\nfb = FileBuffer()\nfor _ in range(q):\n    line = input()\n    if line.startswith("WRITE "):\n        fb.write(line[6:])\n    elif line.startswith("APPEND "):\n        fb.append(line[7:])\n    elif line.strip() == "READ":\n        print(fb.read())`,
      java: makeJavaWithHelpers(
        `static class FileBuffer {\n    String content = "";\n    void write(String text) { content = text; }\n    void append(String text) { content = content.isEmpty() ? text : content + "\\n" + text; }\n    String read() { return content.isEmpty() ? "<EMPTY>" : content; }\n}`,
        `int q = Integer.parseInt(sc.nextLine().trim());\nFileBuffer fb = new FileBuffer();\nfor (int i = 0; i < q; i++) {\n    String line = sc.nextLine();\n    if (line.startsWith("WRITE ")) fb.write(line.substring(6));\n    else if (line.startsWith("APPEND ")) fb.append(line.substring(7));\n    else if (line.trim().equals("READ")) System.out.println(fb.read());\n}`,
      ),
      javascript: `class FileBuffer {\n  constructor() { this.content = ''; }\n  write(text) { this.content = text; }\n  append(text) { this.content = this.content ? this.content + '\\n' + text : text; }\n  read() { return this.content || '<EMPTY>'; }\n}\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst q = parseInt(lines[0], 10);\nconst fb = new FileBuffer();\nfor (let i = 0; i < q; i++) {\n  const line = lines[1 + i];\n  if (line.startsWith('WRITE ')) fb.write(line.slice(6));\n  else if (line.startsWith('APPEND ')) fb.append(line.slice(7));\n  else if (line.trim() === 'READ') console.log(fb.read());\n}`,
    },
    explanation:
      'Mode w (WRITE) truncates and replaces existing content, mode a (APPEND) preserves existing lines and adds to the end, and mode r (READ) inspects content without mutation.',
    tests: [
      {
        input: '5\nREAD\nWRITE hello\nAPPEND world\nREAD\nWRITE reset',
        expected: '<EMPTY>\nhello\nworld',
      },
      {
        input: '4\nAPPEND first\nAPPEND second\nWRITE only\nREAD',
        expected: 'only',
      },
      {
        input: '3\nWRITE alpha\nAPPEND beta\nREAD',
        expected: 'alpha\nbeta',
        hidden: true,
      },
    ],
  },
  {
    id: 192,
    slug: 'oop-csv-total-revenue',
    title: 'CSV Parsing: Total Sales Revenue',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'CSV Module',
    lecture: 7,
    difficulty: 'Easy',
    description:
      'Given CSV input with header "item,qty,price" followed by N data rows, parse each row and print the total sales revenue (sum of qty * price) to 2 decimal places.',
    inputFormat: 'Line 1: N. Line 2: header. Next N lines: "item,qty,price".',
    outputFormat: 'One line: total revenue formatted to 2 decimals.',
    templates: makeTemplates(
      `n = int(input().strip())\nheader = input()\n# Parse CSV rows and sum qty * price\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nsc.nextLine(); // skip header\n// Parse CSV rows and sum qty * price`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Parse CSV rows and sum qty * price`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nheader = input()\ntotal = 0.0\nfor _ in range(n):\n    parts = input().strip().split(",")\n    total += int(parts[1]) * float(parts[2])\nprint(f"{total:.2f}")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nsc.nextLine();\ndouble total = 0.0;\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split(",");\n    total += Integer.parseInt(p[1]) * Double.parseDouble(p[2]);\n}\nSystem.out.println(String.format("%.2f", total));`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nlet total = 0;\nfor (let i = 0; i < n; i++) {\n  const p = lines[2 + i].trim().split(',');\n  total += parseInt(p[1], 10) * parseFloat(p[2]);\n}\nconsole.log(total.toFixed(2));`,
    ),
    explanation:
      'Skip the CSV header row, split each record by comma, convert numeric fields, and accumulate qty * price.',
    tests: [
      {input: '2\nitem,qty,price\nPen,3,10\nBook,2,50.5', expected: '131.00'},
      {input: '1\nitem,qty,price\nMug,4,12.25', expected: '49.00'},
      {input: '3\nitem,qty,price\nA,1,5\nB,2,2.5\nC,10,1', expected: '20.00', hidden: true},
    ],
  },
  {
    id: 193,
    slug: 'oop-csv-filter-rows',
    title: 'CSV Filtering by Category & Threshold',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'CSV Filtering',
    lecture: 7,
    difficulty: 'Easy',
    description:
      'Read a target category and minimum price, then N CSV rows ("name,category,price"). Print the names of all matching products (one per line), or "NONE" if no row matches.',
    inputFormat: 'Line 1: "<category> <min_price>". Line 2: N. Next N lines: "name,category,price".',
    outputFormat: 'Matching product names, or "NONE".',
    templates: makeTemplates(
      `target_cat, min_price = input().split()\nmin_p = float(min_price)\nn = int(input().strip())\n# Filter matching rows\n`,
      `String targetCat = sc.next();\ndouble minP = sc.nextDouble();\nsc.nextLine();\nint n = Integer.parseInt(sc.nextLine().trim());\n// Filter matching rows`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Filter matching rows`,
    ),
    solutions: makeSolutions(
      `target_cat, min_price = input().split()\nmin_p = float(min_price)\nn = int(input().strip())\nfound = []\nfor _ in range(n):\n    name, cat, price = input().strip().split(",")\n    if cat == target_cat and float(price) >= min_p:\n        found.append(name)\nif found:\n    for f in found:\n        print(f)\nelse:\n    print("NONE")`,
      `String targetCat = sc.next();\ndouble minP = sc.nextDouble();\nsc.nextLine();\nint n = Integer.parseInt(sc.nextLine().trim());\nint count = 0;\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split(",");\n    if (p[1].equals(targetCat) && Double.parseDouble(p[2]) >= minP) {\n        System.out.println(p[0]);\n        count++;\n    }\n}\nif (count == 0) System.out.println("NONE");`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst [targetCat, minStr] = lines[0].trim().split(/\\s+/);\nconst minP = parseFloat(minStr);\nconst n = parseInt(lines[1], 10);\nconst found = [];\nfor (let i = 0; i < n; i++) {\n  const [name, cat, price] = lines[2 + i].trim().split(',');\n  if (cat === targetCat && parseFloat(price) >= minP) found.push(name);\n}\nconsole.log(found.length ? found.join('\\n') : 'NONE');`,
    ),
    explanation:
      'Filter parsed CSV records by matching category equality and numeric threshold comparison.',
    tests: [
      {
        input: 'tech 500\n3\nLaptop,tech,900\nMouse,tech,25\nPhone,tech,600',
        expected: 'Laptop\nPhone',
      },
      {
        input: 'books 100\n2\nNovel,books,20\nPen,office,5',
        expected: 'NONE',
      },
      {
        input: 'food 10\n2\nTea,food,10\nCoffee,food,15',
        expected: 'Tea\nCoffee',
        hidden: true,
      },
    ],
  },
  {
    id: 194,
    slug: 'oop-json-extract-profile',
    title: 'JSON Parsing: Extract User Profile',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'JSON Processing',
    topic: 'JSON Module',
    lecture: 7,
    difficulty: 'Easy',
    description:
      'Parse a single-line JSON object containing "name", "role", and "score" keys. Print "<name> (<role>) -> <score>".',
    inputFormat: 'One line: valid JSON object string.',
    outputFormat: 'One line: "<name> (<role>) -> <score>".',
    templates: makeTemplates(
      `import json\n\ndata = json.loads(input().strip())\n# Print formatted profile\n`,
      `String raw = sc.nextLine().trim();\n// Extract name, role, score from JSON object`,
      `const data = JSON.parse(require('fs').readFileSync(0, 'utf8').trim());\n// Print formatted profile`,
    ),
    solutions: {
      python: `import json\n\ndata = json.loads(input().strip())\nprint(f"{data['name']} ({data['role']}) -> {data['score']}")`,
      java: makeJavaWithHelpers(
        `static String extractVal(String json, String key) {\n    String token = "\\"" + key + "\\"";\n    int idx = json.indexOf(token);\n    int colon = json.indexOf(":", idx);\n    int start = colon + 1;\n    while (start < json.length() && (json.charAt(start) == ' ' || json.charAt(start) == '\\t')) start++;\n    if (json.charAt(start) == '"') {\n        int end = json.indexOf('"', start + 1);\n        return json.substring(start + 1, end);\n    }\n    int end = start;\n    while (end < json.length() && json.charAt(end) != ',' && json.charAt(end) != '}') end++;\n    return json.substring(start, end).trim();\n}`,
        `String raw = sc.nextLine().trim();\nSystem.out.println(extractVal(raw, "name") + " (" + extractVal(raw, "role") + ") -> " + extractVal(raw, "score"));`,
      ),
      javascript: `const data = JSON.parse(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(\`\${data.name} (\${data.role}) -> \${data.score}\`);`,
    },
    explanation:
      'Use json.loads() in Python, JSON.parse() in JavaScript, or a key extractor in dependency-free Java to deserialize structured JSON fields.',
    tests: [
      {
        input: '{"name":"Asha","role":"admin","score":95}',
        expected: 'Asha (admin) -> 95',
      },
      {
        input: '{"role":"student","score":88,"name":"Kiran"}',
        expected: 'Kiran (student) -> 88',
      },
      {
        input: '{"name":"Zoya","role":"editor","score":72}',
        expected: 'Zoya (editor) -> 72',
        hidden: true,
      },
    ],
  },
  {
    id: 195,
    slug: 'oop-context-manager-lifecycle',
    title: 'Context Manager Lifecycle (with / Cleanup)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'Context & Seek',
    topic: 'Context Managers',
    lecture: 7,
    difficulty: 'Medium',
    description:
      'Simulate a context manager (like Python’s "with open(...) as f:") that guarantees OPEN -> PROCESS -> CLOSE order even when an error occurs during processing. If input is "OK <msg>", print OPEN, "READ <msg>", CLOSE. If input is "ERR", print OPEN, "ERROR", CLOSE.',
    inputFormat: 'One line: "OK <msg>" or "ERR".',
    outputFormat: 'Three lines tracing guaranteed cleanup.',
    templates: makeTemplates(
      `line = input().strip()\nprint("OPEN")\ntry:\n    # Process line or raise error\n    pass\nexcept Exception:\n    print("ERROR")\nfinally:\n    print("CLOSE")`,
      `String line = sc.nextLine().trim();\nSystem.out.println("OPEN");\ntry {\n    // Process line or throw\n} catch (Exception e) {\n    System.out.println("ERROR");\n} finally {\n    System.out.println("CLOSE");\n}`,
      `const line = require('fs').readFileSync(0, 'utf8').trim();\nconsole.log('OPEN');\ntry {\n  // Process line or throw\n} catch (e) {\n  console.log('ERROR');\n} finally {\n  console.log('CLOSE');\n}`,
    ),
    solutions: makeSolutions(
      `line = input().strip()\nprint("OPEN")\ntry:\n    if line == "ERR":\n        raise ValueError("boom")\n    print("READ " + line[3:])\nexcept ValueError:\n    print("ERROR")\nfinally:\n    print("CLOSE")`,
      `String line = sc.nextLine().trim();\nSystem.out.println("OPEN");\ntry {\n    if (line.equals("ERR")) throw new RuntimeException("boom");\n    System.out.println("READ " + line.substring(3));\n} catch (Exception e) {\n    System.out.println("ERROR");\n} finally {\n    System.out.println("CLOSE");\n}`,
      `const line = require('fs').readFileSync(0, 'utf8').trim();\nconsole.log('OPEN');\ntry {\n  if (line === 'ERR') throw new Error('boom');\n  console.log('READ ' + line.slice(3));\n} catch (e) {\n  console.log('ERROR');\n} finally {\n  console.log('CLOSE');\n}`,
    ),
    explanation:
      'Context managers and try-finally blocks guarantee resource cleanup (CLOSE) runs whether processing succeeded or threw an exception.',
    tests: [
      {input: 'OK report.txt', expected: 'OPEN\nREAD report.txt\nCLOSE'},
      {input: 'ERR', expected: 'OPEN\nERROR\nCLOSE'},
      {input: 'OK data.csv', expected: 'OPEN\nREAD data.csv\nCLOSE', hidden: true},
    ],
  },

  // =========================================================================
  // PART 3 · MODULE 7: Exceptions & Logging (196–201) — 6 Single-Topic Problems
  // =========================================================================
  {
    id: 196,
    slug: 'oop-exception-parse-int',
    title: 'Safe Integer Parsing (ValueError)',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Built-in Exceptions',
    topic: 'Built-in Exceptions',
    lecture: 8,
    difficulty: 'Easy',
    description:
      'Read N strings. Attempt to convert each to an integer using try/except (ValueError) or try/catch (NumberFormatException). Print the integer multiplied by 2, or "BAD_INT" if parsing fails.',
    inputFormat: 'Line 1: N. Next N lines: strings.',
    outputFormat: 'N lines: doubled integer or "BAD_INT".',
    templates: makeTemplates(
      `n = int(input().strip())\nfor _ in range(n):\n    s = input().strip()\n    # Try parsing s as int\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String s = sc.nextLine().trim();\n    // Try parsing s as int\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Try parsing each line as integer`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nfor _ in range(n):\n    s = input().strip()\n    try:\n        if not (s.isdigit() or (s.startswith("-") and s[1:].isdigit())):\n            raise ValueError("not int")\n        print(int(s) * 2)\n    except ValueError:\n        print("BAD_INT")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String s = sc.nextLine().trim();\n    try {\n        int v = Integer.parseInt(s);\n        System.out.println(v * 2);\n    } catch (NumberFormatException e) {\n        System.out.println("BAD_INT");\n    }\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = parseInt(lines[0], 10);\nfor (let i = 0; i < n; i++) {\n  const s = lines[1 + i].trim();\n  try {\n    if (!/^-?\\d+$/.test(s)) throw new Error('not int');\n    console.log(parseInt(s, 10) * 2);\n  } catch (e) {\n    console.log('BAD_INT');\n  }\n}`,
    ),
    explanation:
      'Validating and catching ValueError / NumberFormatException lets programs handle malformed input gracefully instead of crashing.',
    tests: [
      {input: '4\n10\nabc\n-5\n3.14', expected: '20\nBAD_INT\n-10\nBAD_INT'},
      {input: '2\n0\n42', expected: '0\n84', hidden: true},
    ],
  },
  {
    id: 197,
    slug: 'oop-exception-safe-division',
    title: 'Safe Division (ZeroDivisionError + finally)',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Try-Except-Finally',
    topic: 'try / catch / finally',
    lecture: 8,
    difficulty: 'Easy',
    description:
      'Read two integers a and b. In a try block divide a by b (print to 2 decimals); on b == 0 raise/catch ZeroDivisionError and print "ZERO_DIV". Always print "DONE" inside finally.',
    inputFormat: 'One line: two integers a and b.',
    outputFormat: 'Line 1: quotient or "ZERO_DIV". Line 2: "DONE".',
    templates: makeTemplates(
      `# Safe Division (ZeroDivisionError + finally)\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Read input with sc and solve: Safe Division (ZeroDivisionError + finally)`,
      `// Safe Division (ZeroDivisionError + finally)\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeSolutions(
      `a, b = map(int, input().split())\ntry:\n    if b == 0:\n        raise ZeroDivisionError("zero")\n    print(f"{a / b:.2f}")\nexcept ZeroDivisionError:\n    print("ZERO_DIV")\nfinally:\n    print("DONE")`,
      `int a = sc.nextInt(), b = sc.nextInt();\ntry {\n    if (b == 0) throw new ArithmeticException("div by zero");\n    System.out.println(String.format("%.2f", (double) a / b));\n} catch (ArithmeticException e) {\n    System.out.println("ZERO_DIV");\n} finally {\n    System.out.println("DONE");\n}`,
      `const [a, b] = require('fs').readFileSync(0, 'utf8').trim().split(/\\s+/).map(Number);\ntry {\n  if (b === 0) throw new Error('zero');\n  console.log((a / b).toFixed(2));\n} catch (e) {\n  console.log('ZERO_DIV');\n} finally {\n  console.log('DONE');\n}`,
    ),
    explanation:
      'Catching division-by-zero prevents unexpected termination, and finally executes regardless of whether an exception occurred.',
    tests: [
      {input: '10 4', expected: '2.50\nDONE'},
      {input: '10 0', expected: 'ZERO_DIV\nDONE'},
      {input: '-9 3', expected: '-3.00\nDONE', hidden: true},
    ],
  },
  {
    id: 198,
    slug: 'oop-exception-index-bounds',
    title: 'Safe Array Indexing (IndexError)',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Built-in Exceptions',
    topic: 'Bounds Exceptions',
    lecture: 8,
    difficulty: 'Easy',
    description:
      'Read an array of integers and Q index queries. For each index idx (0-based, negative indices treated as out of bounds), print the element or "OUT_OF_BOUNDS" using exception handling.',
    inputFormat: 'Line 1: space-separated integers. Line 2: Q. Next Q lines: integer index.',
    outputFormat: 'Q lines: value or "OUT_OF_BOUNDS".',
    templates: makeTemplates(
      `arr = list(map(int, input().split()))\nq = int(input().strip())\nfor _ in range(q):\n    idx = int(input().strip())\n    # Handle out of bounds\n`,
      `String[] toks = sc.nextLine().trim().split("\\\\s+");\nint[] arr = new int[toks.length];\nfor (int i = 0; i < toks.length; i++) arr[i] = Integer.parseInt(toks[i]);\nint q = Integer.parseInt(sc.nextLine().trim());\n// Query indices safely`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Query indices safely`,
    ),
    solutions: makeSolutions(
      `arr = list(map(int, input().split()))\nq = int(input().strip())\nfor _ in range(q):\n    idx = int(input().strip())\n    try:\n        if idx < 0 or idx >= len(arr):\n            raise IndexError("oob")\n        print(arr[idx])\n    except IndexError:\n        print("OUT_OF_BOUNDS")`,
      `String[] toks = sc.nextLine().trim().split("\\\\s+");\nint[] arr = new int[toks.length];\nfor (int i = 0; i < toks.length; i++) arr[i] = Integer.parseInt(toks[i]);\nint q = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < q; i++) {\n    int idx = Integer.parseInt(sc.nextLine().trim());\n    try {\n        if (idx < 0 || idx >= arr.length) throw new ArrayIndexOutOfBoundsException("oob");\n        System.out.println(arr[idx]);\n    } catch (ArrayIndexOutOfBoundsException e) {\n        System.out.println("OUT_OF_BOUNDS");\n    }\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst arr = lines[0].trim().split(/\\s+/).map(Number);\nconst q = parseInt(lines[1], 10);\nfor (let i = 0; i < q; i++) {\n  const idx = parseInt(lines[2 + i], 10);\n  try {\n    if (idx < 0 || idx >= arr.length) throw new RangeError('oob');\n    console.log(arr[idx]);\n  } catch (e) {\n    console.log('OUT_OF_BOUNDS');\n  }\n}`,
    ),
    explanation:
      'Checking bounds and raising/catching IndexError (or ArrayIndexOutOfBoundsException) keeps array lookup safe for any user-supplied index.',
    tests: [
      {input: '10 20 30\n3\n1\n5\n-1', expected: '20\nOUT_OF_BOUNDS\nOUT_OF_BOUNDS'},
      {input: '7 8\n2\n0\n2', expected: '7\nOUT_OF_BOUNDS', hidden: true},
    ],
  },
  {
    id: 199,
    slug: 'oop-exception-raise-validation',
    title: 'Raising Custom Validation Error',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Try-Except-Finally',
    topic: 'raise / throw',
    lecture: 8,
    difficulty: 'Easy',
    description:
      'Write a validate_age(age) function that raises/throws an error with message "Age cannot be negative" if age < 0, or "Age exceeds limit" if age > 120. Call it in try/catch and print "VALID" or "ERROR: <message>".',
    inputFormat: 'One integer: age.',
    outputFormat: 'One line: "VALID" or "ERROR: <message>".',
    templates: makeTemplates(
      `def validate_age(age):\n    # Raise ValueError for invalid age\n    pass\n\nage = int(input().strip())\ntry:\n    validate_age(age)\n    print("VALID")\nexcept ValueError as e:\n    print(f"ERROR: {e}")`,
      `int age = sc.nextInt();\n// Call validateAge(age) inside try/catch`,
      `const age = parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10);\n// Call validateAge(age) inside try/catch`,
    ),
    solutions: {
      python: `def validate_age(age):\n    if age < 0:\n        raise ValueError("Age cannot be negative")\n    if age > 120:\n        raise ValueError("Age exceeds limit")\n\nage = int(input().strip())\ntry:\n    validate_age(age)\n    print("VALID")\nexcept ValueError as e:\n    print(f"ERROR: {e}")`,
      java: makeJavaWithHelpers(
        `static void validateAge(int age) {\n    if (age < 0) throw new IllegalArgumentException("Age cannot be negative");\n    if (age > 120) throw new IllegalArgumentException("Age exceeds limit");\n}`,
        `int age = sc.nextInt();\ntry {\n    validateAge(age);\n    System.out.println("VALID");\n} catch (IllegalArgumentException e) {\n    System.out.println("ERROR: " + e.getMessage());\n}`,
      ),
      javascript: `function validateAge(age) {\n  if (age < 0) throw new Error('Age cannot be negative');\n  if (age > 120) throw new Error('Age exceeds limit');\n}\nconst age = parseInt(require('fs').readFileSync(0, 'utf8').trim(), 10);\ntry {\n  validateAge(age);\n  console.log('VALID');\n} catch (e) {\n  console.log('ERROR: ' + e.message);\n}`,
    },
    explanation:
      'Explicitly raising/throwing validation errors separates business rule checks from caller error-handling policy.',
    tests: [
      {input: '25', expected: 'VALID'},
      {input: '-3', expected: 'ERROR: Age cannot be negative'},
      {input: '150', expected: 'ERROR: Age exceeds limit'},
      {input: '0', expected: 'VALID', hidden: true},
    ],
  },
  {
    id: 200,
    slug: 'oop-exception-else-finally-trace',
    title: 'try / except / else / finally Execution Trace',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Try-Except-Finally',
    topic: 'Full Exception Flow',
    lecture: 8,
    difficulty: 'Medium',
    description:
      'Trace the full try / except / else / finally flow: read "OK" or "FAIL". Always print "TRY". If "FAIL", raise an error and print "EXCEPT". If no error, print "ELSE". Always print "FINALLY".',
    inputFormat: 'One line: "OK" or "FAIL".',
    outputFormat: 'Three lines tracing the executed blocks.',
    templates: makeTemplates(
      `# try / except / else / finally Execution Trace\n# Read input using input() and write your solution here\nline = input().strip()`,
      `// Read input with sc and solve: try / except / else / finally Execution Trace`,
      `// try / except / else / finally Execution Trace\nconst raw = require('fs').readFileSync(0, 'utf8').trim();\n// Write your solution here`,
    ),
    solutions: makeSolutions(
      `mode = input().strip()\ntry:\n    print("TRY")\n    if mode == "FAIL":\n        raise ValueError("fail")\nexcept ValueError:\n    print("EXCEPT")\nelse:\n    print("ELSE")\nfinally:\n    print("FINALLY")`,
      `String mode = sc.nextLine().trim();\nboolean ok = false;\ntry {\n    System.out.println("TRY");\n    if (mode.equals("FAIL")) throw new RuntimeException("fail");\n    ok = true;\n} catch (Exception e) {\n    System.out.println("EXCEPT");\n}\nif (ok) System.out.println("ELSE");\nSystem.out.println("FINALLY");`,
      `const mode = require('fs').readFileSync(0, 'utf8').trim();\nlet ok = false;\ntry {\n  console.log('TRY');\n  if (mode === 'FAIL') throw new Error('fail');\n  ok = true;\n} catch (e) {\n  console.log('EXCEPT');\n}\nif (ok) console.log('ELSE');\nconsole.log('FINALLY');`,
    ),
    explanation:
      'In Python, the else block runs only when the try block raises no exception, while finally runs unconditionally in every path.',
    tests: [
      {input: 'OK', expected: 'TRY\nELSE\nFINALLY'},
      {input: 'FAIL', expected: 'TRY\nEXCEPT\nFINALLY'},
      {input: 'FAIL ', expected: 'TRY\nEXCEPT\nFINALLY', hidden: true},
    ],
  },
  {
    id: 201,
    slug: 'oop-logging-severity-filter',
    title: 'Logging Severity Level Filter',
    kind: 'WRITE',
    section: 'EXCEPTIONS',
    module: 'Logging & Severity',
    topic: 'Logging Levels',
    lecture: 8,
    difficulty: 'Easy',
    description:
      'Standard logging defines severity order: DEBUG (1) < INFO (2) < WARNING (3) < ERROR (4) < CRITICAL (5). Read a minimum level and N log lines ("<LEVEL> <message>"). Print only logs whose severity is >= the minimum level, or "NO_LOGS" if none match.',
    inputFormat: 'Line 1: minimum level. Line 2: N. Next N lines: "<LEVEL> <message>".',
    outputFormat: 'Matching log lines as "[<LEVEL>] <message>", or "NO_LOGS".',
    templates: makeTemplates(
      `LEVELS = {"DEBUG": 1, "INFO": 2, "WARNING": 3, "ERROR": 4, "CRITICAL": 5}\nmin_lvl = input().strip()\nn = int(input().strip())\n# Filter logs with severity >= LEVELS[min_lvl]\n`,
      `String minLvl = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\n// Filter logs by severity level`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n// Filter logs by severity level`,
    ),
    solutions: {
      python: `LEVELS = {"DEBUG": 1, "INFO": 2, "WARNING": 3, "ERROR": 4, "CRITICAL": 5}\nmin_val = LEVELS[input().strip()]\nn = int(input().strip())\nemitted = 0\nfor _ in range(n):\n    line = input().strip()\n    sp = line.find(" ")\n    lvl = line[:sp]\n    msg = line[sp + 1:]\n    if LEVELS[lvl] >= min_val:\n        print(f"[{lvl}] {msg}")\n        emitted += 1\nif emitted == 0:\n    print("NO_LOGS")`,
      java: makeJavaWithHelpers(
        `static int rank(String lvl) {\n    if (lvl.equals("DEBUG")) return 1;\n    if (lvl.equals("INFO")) return 2;\n    if (lvl.equals("WARNING")) return 3;\n    if (lvl.equals("ERROR")) return 4;\n    return 5;\n}`,
        `int minVal = rank(sc.nextLine().trim());\nint n = Integer.parseInt(sc.nextLine().trim());\nint emitted = 0;\nfor (int i = 0; i < n; i++) {\n    String line = sc.nextLine().trim();\n    int sp = line.indexOf(" ");\n    String lvl = line.substring(0, sp);\n    String msg = line.substring(sp + 1);\n    if (rank(lvl) >= minVal) {\n        System.out.println("[" + lvl + "] " + msg);\n        emitted++;\n    }\n}\nif (emitted == 0) System.out.println("NO_LOGS");`,
      ),
      javascript: `const LEVELS = { DEBUG: 1, INFO: 2, WARNING: 3, ERROR: 4, CRITICAL: 5 };\nconst lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst minVal = LEVELS[lines[0].trim()];\nconst n = parseInt(lines[1], 10);\nconst out = [];\nfor (let i = 0; i < n; i++) {\n  const line = lines[2 + i].trim();\n  const sp = line.indexOf(' ');\n  const lvl = line.slice(0, sp);\n  const msg = line.slice(sp + 1);\n  if (LEVELS[lvl] >= minVal) out.push(\`[\${lvl}] \${msg}\`);\n}\nconsole.log(out.length ? out.join('\\n') : 'NO_LOGS');`,
    },
    explanation:
      'Mapping each log level name to a numeric rank allows fast severity threshold filtering just like Python’s logging module and Java’s Logger.',
    tests: [
      {
        input: 'WARNING\n4\nDEBUG init\nINFO started\nWARNING disk high\nERROR crash',
        expected: '[WARNING] disk high\n[ERROR] crash',
      },
      {
        input: 'CRITICAL\n2\nINFO ok\nERROR retry',
        expected: 'NO_LOGS',
      },
      {
        input: 'DEBUG\n2\nDEBUG trace\nCRITICAL down',
        expected: '[DEBUG] trace\n[CRITICAL] down',
        hidden: true,
      },
    ],
  },
];
