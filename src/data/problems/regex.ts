import type {Problem} from '../../types/problem';
import {makeSolutions, makeTemplates} from './helpers';

export const regexProblems: Problem[] = [
  // =========================================================================
  // PART 2 · SUBTOPIC 1: String Processing — Indexing & Slicing (116–120)
  // =========================================================================
  {
    id: 116,
    slug: 'regex-proc-indexing',
    title: 'Character Indexing (Positive & Negative)',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Processing',
    topic: 'Indexing',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Read a string S and an integer index I (which may be negative to count from the end). Print the single character at index I, or OUT OF RANGE if I is outside valid bounds.',
    inputFormat: 'Two lines: string S, then integer I.',
    outputFormat: 'One line: the character S[I], or OUT OF RANGE.',
    templates: makeTemplates(
      `s = input()\ni = int(input())\n# Print character at index i (support negative index)\n`,
      `String s = sc.nextLine();\nint i = Integer.parseInt(sc.nextLine().trim());\n// Print character at index i (support negative index)`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst i = parseInt(lines[1].trim(), 10);\n// Print character at index i (support negative index)`,
    ),
    solutions: makeSolutions(
      `s = input()\ni = int(input())\nif -len(s) <= i < len(s):\n    print(s[i])\nelse:\n    print("OUT OF RANGE")`,
      `String s = sc.nextLine();\nint i = Integer.parseInt(sc.nextLine().trim());\nint idx = i < 0 ? s.length() + i : i;\nif (idx >= 0 && idx < s.length()) {\n    System.out.println(s.charAt(idx));\n} else {\n    System.out.println("OUT OF RANGE");\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst i = parseInt(lines[1].trim(), 10);\nconst idx = i < 0 ? s.length + i : i;\nconsole.log(idx >= 0 && idx < s.length ? s[idx] : 'OUT OF RANGE');`,
    ),
    explanation:
      'Negative index i maps to len(s) + i. Check 0 <= idx < len(s) before accessing the character.',
    tests: [
      {input: 'Python\n0', expected: 'P'},
      {input: 'Python\n-1', expected: 'n'},
      {input: 'Code\n5', expected: 'OUT OF RANGE'},
      {input: 'Hello\n-5', expected: 'H', hidden: true},
      {input: 'Hello\n-6', expected: 'OUT OF RANGE', hidden: true},
    ],
  },
  {
    id: 117,
    slug: 'regex-proc-slicing-range',
    title: 'Substring Slicing (Start to Stop)',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Processing',
    topic: 'Slicing',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Read a string S and two space-separated integers START and STOP. Print the substring starting at index START up to (but not including) index STOP.',
    inputFormat: 'Two lines: string S, then two integers START and STOP.',
    outputFormat: 'One line: S[START:STOP].',
    templates: makeTemplates(
      `s = input()\nstart, stop = map(int, input().split())\n# Print substring slice s[start:stop]\n`,
      `String s = sc.nextLine();\nint start = sc.nextInt();\nint stop = sc.nextInt();\n// Print substring from start (inclusive) to stop (exclusive)`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst [start, stop] = lines[1].trim().split(/\\s+/).map(Number);\n// Print slice from start to stop`,
    ),
    solutions: makeSolutions(
      `s = input()\nstart, stop = map(int, input().split())\nprint(s[start:stop])`,
      `String s = sc.nextLine();\nint start = sc.nextInt();\nint stop = sc.nextInt();\nint st = Math.max(0, Math.min(s.length(), start));\nint en = Math.max(st, Math.min(s.length(), stop));\nSystem.out.println(s.substring(st, en));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst [start, stop] = lines[1].trim().split(/\\s+/).map(Number);\nconsole.log(s.slice(start, stop));`,
    ),
    explanation:
      'String slicing extracts characters from index START (inclusive) to STOP (exclusive), clamping out-of-bounds indices safely.',
    tests: [
      {input: 'PROGRAMMING\n3 7', expected: 'GRAM'},
      {input: 'HelloWorld\n0 5', expected: 'Hello'},
      {input: 'Regex\n2 10', expected: 'gex'},
      {input: 'abcdef\n1 4', expected: 'bcd', hidden: true},
      {input: 'abcdef\n3 3', expected: '', hidden: true},
    ],
  },
  {
    id: 118,
    slug: 'regex-proc-step-slice',
    title: 'Step Slicing (Every K-th Character)',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Processing',
    topic: 'Step Slicing',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Read a string S and a positive integer K. Print a new string formed by taking every K-th character starting from index 0.',
    inputFormat: 'Two lines: string S, then integer K (K ≥ 1).',
    outputFormat: 'One line: S[::K].',
    templates: makeTemplates(
      `s = input()\nk = int(input())\n# Print every k-th character\n`,
      `String s = sc.nextLine();\nint k = Integer.parseInt(sc.nextLine().trim());\n// Print every k-th character`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst k = parseInt(lines[1].trim(), 10);\n// Print every k-th character`,
    ),
    solutions: makeSolutions(
      `s = input()\nk = int(input())\nprint(s[::k])`,
      `String s = sc.nextLine();\nint k = Integer.parseInt(sc.nextLine().trim());\nStringBuilder sb = new StringBuilder();\nfor (int i = 0; i < s.length(); i += k) {\n    sb.append(s.charAt(i));\n}\nSystem.out.println(sb.toString());`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst k = parseInt(lines[1].trim(), 10);\nlet res = '';\nfor (let i = 0; i < s.length; i += k) res += s[i];\nconsole.log(res);`,
    ),
    explanation:
      'Advance the index by step K on each iteration (or use Python slice s[::k]) to keep every K-th character.',
    tests: [
      {input: 'abcdefgh\n2', expected: 'aceg'},
      {input: 'abcdefgh\n3', expected: 'adg'},
      {input: 'CODE\n1', expected: 'CODE'},
      {input: '0123456789\n4', expected: '048', hidden: true},
      {input: 'Z\n5', expected: 'Z', hidden: true},
    ],
  },
  {
    id: 119,
    slug: 'regex-proc-reverse-string',
    title: 'Reverse String Using Slice',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Processing',
    topic: 'Reverse Slicing',
    lecture: 1,
    difficulty: 'Easy',
    description:
      'Read a string S and print it in reverse order.',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: reversed string S.',
    templates: makeTemplates(
      `s = input()\n# Print s reversed\n`,
      `String s = sc.nextLine();\n// Print s reversed`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Print s reversed`,
    ),
    solutions: makeSolutions(
      `s = input()\nprint(s[::-1])`,
      `String s = sc.nextLine();\nSystem.out.println(new StringBuilder(s).reverse().toString());`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(s.split('').reverse().join(''));`,
    ),
    explanation:
      'Use negative step slicing s[::-1] in Python, StringBuilder.reverse() in Java, or split/reverse/join in JavaScript.',
    tests: [
      {input: 'Python', expected: 'nohtyP'},
      {input: 'racecar', expected: 'racecar'},
      {input: '12345', expected: '54321'},
      {input: 'Hello World', expected: 'dlroW olleH', hidden: true},
      {input: 'A', expected: 'A', hidden: true},
    ],
  },
  {
    id: 120,
    slug: 'regex-proc-mask-middle',
    title: 'Mask Middle Characters by Slice',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Processing',
    topic: 'Slice Composition',
    lecture: 1,
    difficulty: 'Medium',
    description:
      'Read a string S and an integer K. Keep the first K and last K characters visible, and replace every character in the middle with "*". If len(S) <= 2 * K, print S unchanged.',
    inputFormat: 'Two lines: string S, then integer K (K ≥ 1).',
    outputFormat: 'One line: masked string.',
    templates: makeTemplates(
      `s = input()\nk = int(input())\n# Keep ends and mask middle with *\n`,
      `String s = sc.nextLine();\nint k = Integer.parseInt(sc.nextLine().trim());\n// Keep ends and mask middle with *`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst k = parseInt(lines[1].trim(), 10);\n// Keep ends and mask middle with *`,
    ),
    solutions: makeSolutions(
      `s = input()\nk = int(input())\nif len(s) <= 2 * k:\n    print(s)\nelse:\n    print(s[:k] + "*" * (len(s) - 2 * k) + s[-k:])`,
      `String s = sc.nextLine();\nint k = Integer.parseInt(sc.nextLine().trim());\nif (s.length() <= 2 * k) {\n    System.out.println(s);\n} else {\n    StringBuilder sb = new StringBuilder();\n    sb.append(s.substring(0, k));\n    for (int i = 0; i < s.length() - 2 * k; i++) sb.append("*");\n    sb.append(s.substring(s.length() - k));\n    System.out.println(sb.toString());\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst k = parseInt(lines[1].trim(), 10);\nconsole.log(s.length <= 2 * k ? s : s.slice(0, k) + '*'.repeat(s.length - 2 * k) + s.slice(s.length - k));`,
    ),
    explanation:
      'Concatenate the first K characters, (len - 2*K) asterisks, and the last K characters when the string is longer than 2*K.',
    tests: [
      {input: 'secret1234\n2', expected: 'se******34'},
      {input: 'ABCD\n2', expected: 'ABCD'},
      {input: '4111222233334444\n4', expected: '4111********4444'},
      {input: 'token\n1', expected: 't***n', hidden: true},
    ],
  },

  // =========================================================================
  // PART 2 · SUBTOPIC 2: String Formatting — %, format(), f-strings (121–126)
  // =========================================================================
  {
    id: 121,
    slug: 'regex-fmt-percent-basic',
    title: '% Formatting: Name & Age',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: '% Operator',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Read a person\'s name and integer age. Print the greeting formatted exactly as: "<name> is <age> years old." using % formatting (Python), String.format (Java), or template literal (JS).',
    inputFormat: 'Two lines: name string, then integer age.',
    outputFormat: 'One line: <name> is <age> years old.',
    templates: makeTemplates(
      `name = input().strip()\nage = int(input())\n# Use % formatting: "%s is %d years old." % (name, age)\n`,
      `String name = sc.nextLine().trim();\nint age = Integer.parseInt(sc.nextLine().trim());\n// Use String.format("%s is %d years old.", name, age)`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst name = lines[0].trim();\nconst age = parseInt(lines[1].trim(), 10);\n// Print formatted sentence`,
    ),
    solutions: makeSolutions(
      `name = input().strip()\nage = int(input())\nprint("%s is %d years old." % (name, age))`,
      `String name = sc.nextLine().trim();\nint age = Integer.parseInt(sc.nextLine().trim());\nSystem.out.println(String.format("%s is %d years old.", name, age));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst name = lines[0].trim();\nconst age = parseInt(lines[1].trim(), 10);\nconsole.log(\`\${name} is \${age} years old.\`);`,
    ),
    explanation:
      '%s formats a string placeholder and %d formats an integer placeholder.',
    tests: [
      {input: 'Aarav\n20', expected: 'Aarav is 20 years old.'},
      {input: 'Maya\n17', expected: 'Maya is 17 years old.'},
      {input: 'Rohan\n32', expected: 'Rohan is 32 years old.'},
      {input: 'Zara\n5', expected: 'Zara is 5 years old.', hidden: true},
    ],
  },
  {
    id: 122,
    slug: 'regex-fmt-percent-float',
    title: '% Formatting: Float Precision',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: '% Operator (%.2f)',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Read a decimal number X. Print it rounded to exactly 2 decimal places using the format "Value: <X>" (for example, 3.1 becomes Value: 3.10).',
    inputFormat: 'One line: decimal number X.',
    outputFormat: 'One line: Value: <X formatted to 2 decimal places>.',
    templates: makeTemplates(
      `x = float(input())\n# Print using "%.2f"\n`,
      `double x = Double.parseDouble(sc.nextLine().trim());\n// Print using String.format("Value: %.2f", x)`,
      `const x = parseFloat(require('fs').readFileSync(0, 'utf8').trim());\n// Print Value: <x to 2 decimal places>`,
    ),
    solutions: makeSolutions(
      `x = float(input())\nprint("Value: %.2f" % x)`,
      `double x = Double.parseDouble(sc.nextLine().trim());\nSystem.out.println(String.format("Value: %.2f", x));`,
      `const x = parseFloat(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(\`Value: \${x.toFixed(2)}\`);`,
    ),
    explanation:
      'The %.2f format specifier always prints two digits after the decimal point, padding trailing zeros as needed.',
    tests: [
      {input: '3.1', expected: 'Value: 3.10'},
      {input: '12.345', expected: 'Value: 12.35'},
      {input: '7', expected: 'Value: 7.00'},
      {input: '0.5', expected: 'Value: 0.50', hidden: true},
    ],
  },
  {
    id: 123,
    slug: 'regex-fmt-method-positional',
    title: '.format(): Positional Placeholders',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: '.format() Method',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Read a city name and a country name on separate lines. Using positional placeholders, print: "<city>, <country>" on line 1 and "<country> -> <city>" on line 2.',
    inputFormat: 'Two lines: city, then country.',
    outputFormat: 'Two lines with swapped placeholder order.',
    templates: makeTemplates(
      `city = input().strip()\ncountry = input().strip()\n# Use .format() with {} and {1}/{0}\n`,
      `String city = sc.nextLine().trim();\nString country = sc.nextLine().trim();\n// Print both formatted lines`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst city = lines[0].trim();\nconst country = lines[1].trim();\n// Print both formatted lines`,
    ),
    solutions: makeSolutions(
      `city = input().strip()\ncountry = input().strip()\nprint("{}, {}".format(city, country))\nprint("{1} -> {0}".format(city, country))`,
      `String city = sc.nextLine().trim();\nString country = sc.nextLine().trim();\nSystem.out.println(String.format("%s, %s", city, country));\nSystem.out.println(String.format("%s -> %s", country, city));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst city = lines[0].trim();\nconst country = lines[1].trim();\nconsole.log(\`\${city}, \${country}\`);\nconsole.log(\`\${country} -> \${city}\`);`,
    ),
    explanation:
      'Python\'s .format() supports both automatic order {} and explicit positional indices {0}, {1}.',
    tests: [
      {input: 'Kolkata\nIndia', expected: 'Kolkata, India\nIndia -> Kolkata'},
      {input: 'Tokyo\nJapan', expected: 'Tokyo, Japan\nJapan -> Tokyo'},
      {input: 'Paris\nFrance', expected: 'Paris, France\nFrance -> Paris', hidden: true},
    ],
  },
  {
    id: 124,
    slug: 'regex-fmt-method-zeropad',
    title: '.format(): Zero-Padded ID',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: '.format() Zero-Padding',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Read a prefix string, an integer N, and a digit width W. Print the ID with N zero-padded to at least W digits: "<PREFIX>-<N padded>".',
    inputFormat: 'Three lines: prefix, integer N (≥ 0), integer width W (≥ 1).',
    outputFormat: 'One line: formatted ID like ORD-00042.',
    templates: makeTemplates(
      `prefix = input().strip()\nn = int(input())\nw = int(input())\n# Print zero-padded ID using .format()\n`,
      `String prefix = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\nint w = Integer.parseInt(sc.nextLine().trim());\n// Print zero-padded ID using String.format`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst prefix = lines[0].trim();\nconst n = parseInt(lines[1].trim(), 10);\nconst w = parseInt(lines[2].trim(), 10);\n// Print zero-padded ID using padStart`,
    ),
    solutions: makeSolutions(
      `prefix = input().strip()\nn = int(input())\nw = int(input())\nprint("{}-{}".format(prefix, str(n).zfill(w)))`,
      `String prefix = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\nint w = Integer.parseInt(sc.nextLine().trim());\nSystem.out.println(String.format("%s-%0" + w + "d", prefix, n));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst prefix = lines[0].trim();\nconst n = parseInt(lines[1].trim(), 10);\nconst w = parseInt(lines[2].trim(), 10);\nconsole.log(\`\${prefix}-\${String(n).padStart(w, '0')}\`);`,
    ),
    explanation:
      'Zero-pad the integer string on the left until it reaches width W using zfill(w), %0Wd, or padStart(w, "0").',
    tests: [
      {input: 'ORD\n42\n5', expected: 'ORD-00042'},
      {input: 'INV\n7\n3', expected: 'INV-007'},
      {input: 'TX\n1234\n3', expected: 'TX-1234'},
      {input: 'ID\n0\n4', expected: 'ID-0000', hidden: true},
    ],
  },
  {
    id: 125,
    slug: 'regex-fmt-fstring-expr',
    title: 'f-strings: Inline Calculation',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: 'f-strings',
    lecture: 2,
    difficulty: 'Easy',
    description:
      'Read an item name, integer quantity Q, and decimal unit price P. Using an f-string (or template literal / String.format), print "<ITEM> x<Q> = $<TOTAL>" with TOTAL rounded to 2 decimal places.',
    inputFormat: 'Three lines: item name, integer Q, decimal P.',
    outputFormat: 'One line: <ITEM> x<Q> = $<TOTAL>.',
    templates: makeTemplates(
      `item = input().strip()\nq = int(input())\np = float(input())\n# Print using an f-string with :.2f\n`,
      `String item = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\ndouble p = Double.parseDouble(sc.nextLine().trim());\n// Print formatted invoice line`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst item = lines[0].trim();\nconst q = parseInt(lines[1].trim(), 10);\nconst p = parseFloat(lines[2].trim());\n// Print using a template literal`,
    ),
    solutions: makeSolutions(
      `item = input().strip()\nq = int(input())\np = float(input())\nprint(f"{item} x{q} = \${q * p:.2f}")`,
      `String item = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\ndouble p = Double.parseDouble(sc.nextLine().trim());\nSystem.out.println(String.format("%s x%d = $%.2f", item, q, q * p));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst item = lines[0].trim();\nconst q = parseInt(lines[1].trim(), 10);\nconst p = parseFloat(lines[2].trim());\nconsole.log(\`\${item} x\${q} = $\${(q * p).toFixed(2)}\`);`,
    ),
    explanation:
      'f-strings evaluate expressions directly inside curly braces, such as f"${q * p:.2f}".',
    tests: [
      {input: 'Apple\n3\n1.5', expected: 'Apple x3 = $4.50'},
      {input: 'Coffee\n2\n4.25', expected: 'Coffee x2 = $8.50'},
      {input: 'Book\n4\n5', expected: 'Book x4 = $20.00', hidden: true},
    ],
  },
  {
    id: 126,
    slug: 'regex-fmt-fstring-align',
    title: 'f-strings: Percentage Summary',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Formatting',
    topic: 'f-strings (Precision & %)',
    lecture: 2,
    difficulty: 'Medium',
    description:
      'Read a student name, marks obtained M, and total marks T. Print "Name: <name> | Score: <pct>%" where pct is rounded to 2 decimal places.',
    inputFormat: 'Three lines: student name, integer M, integer T (T > 0).',
    outputFormat: 'One line: Name: <name> | Score: <pct>%',
    templates: makeTemplates(
      `name = input().strip()\nm = int(input())\nt = int(input())\n# Print Name and percentage using an f-string\n`,
      `String name = sc.nextLine().trim();\nint m = Integer.parseInt(sc.nextLine().trim());\nint t = Integer.parseInt(sc.nextLine().trim());\n// Print Name and percentage using String.format`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst name = lines[0].trim();\nconst m = parseInt(lines[1].trim(), 10);\nconst t = parseInt(lines[2].trim(), 10);\n// Print Name and percentage`,
    ),
    solutions: makeSolutions(
      `name = input().strip()\nm = int(input())\nt = int(input())\npct = (m / t) * 100\nprint(f"Name: {name} | Score: {pct:.2f}%")`,
      `String name = sc.nextLine().trim();\nint m = Integer.parseInt(sc.nextLine().trim());\nint t = Integer.parseInt(sc.nextLine().trim());\ndouble pct = (m * 100.0) / t;\nSystem.out.println(String.format("Name: %s | Score: %.2f%%", name, pct));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst name = lines[0].trim();\nconst m = parseInt(lines[1].trim(), 10);\nconst t = parseInt(lines[2].trim(), 10);\nconsole.log(\`Name: \${name} | Score: \${((m / t) * 100).toFixed(2)}%\`);`,
    ),
    explanation:
      'Compute floating-point percentage (use 100.0 in Java to prevent integer division) and format to 2 decimals.',
    tests: [
      {input: 'Aarav\n45\n50', expected: 'Name: Aarav | Score: 90.00%'},
      {input: 'Maya\n2\n3', expected: 'Name: Maya | Score: 66.67%'},
      {input: 'Dev\n19\n25', expected: 'Name: Dev | Score: 76.00%', hidden: true},
    ],
  },

  // =========================================================================
  // PART 2 · SUBTOPIC 3: String Methods — 1 question per method (127–134)
  // split, join, strip, replace, find, count, upper, lower
  // =========================================================================
  {
    id: 127,
    slug: 'regex-method-split',
    title: 'split(): Split Line into Words',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'split()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a single sentence containing words separated by one or more spaces. Split the sentence into words and print each word on its own line.',
    inputFormat: 'One line: sentence S.',
    outputFormat: 'Each word printed on a separate line.',
    templates: makeTemplates(
      `s = input()\n# Split s into words and print one per line\n`,
      `String s = sc.nextLine();\n// Split s on whitespace and print each word`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Split s on whitespace and print each word`,
    ),
    solutions: makeSolutions(
      `s = input()\nfor w in s.split():\n    print(w)`,
      `String s = sc.nextLine().trim();\nif (!s.isEmpty()) {\n    for (String w : s.split("\\\\s+")) {\n        System.out.println(w);\n    }\n}`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0].trim();\nif (s) {\n  for (const w of s.split(/\\s+/)) console.log(w);\n}`,
    ),
    explanation:
      'Python\'s s.split() with no argument automatically trims surrounding spaces and splits on any run of whitespace.',
    tests: [
      {input: 'Python Java   JavaScript', expected: 'Python\nJava\nJavaScript'},
      {input: '  hello   world  ', expected: 'hello\nworld'},
      {input: 'single', expected: 'single', hidden: true},
    ],
  },
  {
    id: 128,
    slug: 'regex-method-join',
    title: 'join(): Join Words with Separator',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'join()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a separator string SEP on the first line, and space-separated words on the second line. Join the words using SEP and print the resulting string.',
    inputFormat: 'Two lines: separator SEP, then space-separated words.',
    outputFormat: 'One line: words joined by SEP.',
    templates: makeTemplates(
      `sep = input()\nwords = input().split()\n# Join words using sep\n`,
      `String sep = sc.nextLine();\nString line = sc.nextLine().trim();\n// Join words using String.join`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst sep = lines[0];\nconst words = lines[1].trim().split(/\\s+/);\n// Join words using sep`,
    ),
    solutions: makeSolutions(
      `sep = input()\nwords = input().split()\nprint(sep.join(words))`,
      `String sep = sc.nextLine();\nString[] words = sc.nextLine().trim().split("\\\\s+");\nSystem.out.println(String.join(sep, words));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst sep = lines[0];\nconst words = lines[1].trim().split(/\\s+/);\nconsole.log(words.join(sep));`,
    ),
    explanation:
      'Use sep.join(words) in Python, String.join(sep, words) in Java, or words.join(sep) in JavaScript.',
    tests: [
      {input: '-\nred green blue', expected: 'red-green-blue'},
      {input: ' | \none two three', expected: 'one | two | three'},
      {input: ',\na b c d', expected: 'a,b,c,d', hidden: true},
    ],
  },
  {
    id: 129,
    slug: 'regex-method-strip',
    title: 'strip(): Trim Surrounding Spaces',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'strip()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text S that may contain leading and trailing spaces or tabs. Remove the leading and trailing whitespace and print the result wrapped in square brackets [<trimmed>].',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: [<trimmed S>].',
    templates: makeTemplates(
      `s = input()\n# Strip whitespace and print inside brackets\n`,
      `String s = sc.nextLine();\n// Trim whitespace and print inside brackets`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Trim whitespace and print inside brackets`,
    ),
    solutions: makeSolutions(
      `s = input()\nprint("[" + s.strip() + "]")`,
      `String s = sc.nextLine();\nSystem.out.println("[" + s.trim() + "]");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log('[' + s.trim() + ']');`,
    ),
    explanation:
      'strip() / trim() removes whitespace from both ends of a string while leaving internal spaces untouched.',
    tests: [
      {input: '   hello world   ', expected: '[hello world]'},
      {input: '\tPython\t', expected: '[Python]'},
      {input: 'no-spaces', expected: '[no-spaces]', hidden: true},
      {input: '    ', expected: '[]', hidden: true},
    ],
  },
  {
    id: 130,
    slug: 'regex-method-replace',
    title: 'replace(): Replace All Occurrences',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'replace()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text T, a target substring OLD, and a replacement substring REPL. Print T after replacing every literal occurrence of OLD with REPL.',
    inputFormat: 'Three lines: text T, substring OLD, and substring REPL.',
    outputFormat: 'One line: updated text.',
    templates: makeTemplates(
      `t = input()\nold = input()\nrepl = input()\n# Replace all occurrences of old with repl\n`,
      `String t = sc.nextLine();\nString oldSub = sc.nextLine();\nString repl = sc.nextLine();\n// Replace all occurrences of oldSub with repl`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst oldSub = lines[1];\nconst repl = lines[2];\n// Replace all occurrences`,
    ),
    solutions: makeSolutions(
      `t = input()\nold = input()\nrepl = input()\nprint(t.replace(old, repl))`,
      `String t = sc.nextLine();\nString oldSub = sc.nextLine();\nString repl = sc.nextLine();\nSystem.out.println(t.replace(oldSub, repl));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst oldSub = lines[1];\nconst repl = lines[2];\nconsole.log(t.split(oldSub).join(repl));`,
    ),
    explanation:
      'In Python and Java, replace() substitutes every literal match. In JavaScript, use split(old).join(repl) or replaceAll(old, repl).',
    tests: [
      {input: 'banana bandana\nana\nOX', expected: 'bOXna bandOX'},
      {input: 'cat dog cat\ncat\nfox', expected: 'fox dog fox'},
      {input: 'hello\nxyz\n123', expected: 'hello', hidden: true},
    ],
  },
  {
    id: 131,
    slug: 'regex-method-find',
    title: 'find(): First Index of Substring',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'find()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text T and a substring SUB. Print the 0-based index of the first occurrence of SUB in T, or -1 if SUB is not present.',
    inputFormat: 'Two lines: text T, then substring SUB.',
    outputFormat: 'One line: integer index or -1.',
    templates: makeTemplates(
      `t = input()\nsub = input()\n# Print first index of sub in t\n`,
      `String t = sc.nextLine();\nString sub = sc.nextLine();\n// Print first index of sub in t`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst sub = lines[1];\n// Print first index of sub in t`,
    ),
    solutions: makeSolutions(
      `t = input()\nsub = input()\nprint(t.find(sub))`,
      `String t = sc.nextLine();\nString sub = sc.nextLine();\nSystem.out.println(t.indexOf(sub));`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst sub = lines[1];\nconsole.log(t.indexOf(sub));`,
    ),
    explanation:
      'find() in Python and indexOf() in Java/JavaScript return the first matching index, or -1 if absent.',
    tests: [
      {input: 'hello world\nworld', expected: '6'},
      {input: 'banana\nana', expected: '1'},
      {input: 'abcdef\nxyz', expected: '-1'},
      {input: 'start here\nstart', expected: '0', hidden: true},
    ],
  },
  {
    id: 132,
    slug: 'regex-method-count',
    title: 'count(): Count Substring Occurrences',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'count()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text T and a non-empty substring SUB. Print the number of non-overlapping occurrences of SUB in T.',
    inputFormat: 'Two lines: text T, then substring SUB.',
    outputFormat: 'One line: non-negative integer count.',
    templates: makeTemplates(
      `t = input()\nsub = input()\n# Print count of non-overlapping occurrences\n`,
      `String t = sc.nextLine();\nString sub = sc.nextLine();\n// Count non-overlapping occurrences of sub in t`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst sub = lines[1];\n// Count non-overlapping occurrences`,
    ),
    solutions: makeSolutions(
      `t = input()\nsub = input()\nprint(t.count(sub))`,
      `String t = sc.nextLine();\nString sub = sc.nextLine();\nint count = 0;\nint pos = 0;\nwhile (sub.length() > 0 && (pos = t.indexOf(sub, pos)) != -1) {\n    count++;\n    pos += sub.length();\n}\nSystem.out.println(count);`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst t = lines[0];\nconst sub = lines[1];\nlet count = 0;\nlet pos = 0;\nwhile (sub.length > 0 && (pos = t.indexOf(sub, pos)) !== -1) {\n  count++;\n  pos += sub.length;\n}\nconsole.log(count);`,
    ),
    explanation:
      'Python provides count() directly. In Java and JavaScript, advance the search pointer by sub.length after each match.',
    tests: [
      {input: 'aaaa\naa', expected: '2'},
      {input: 'one two one three one\none', expected: '3'},
      {input: 'hello\nzz', expected: '0'},
      {input: 'banana\nana', expected: '1', hidden: true},
    ],
  },
  {
    id: 133,
    slug: 'regex-method-upper',
    title: 'upper(): Convert to Uppercase',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'upper()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text S and convert all English letters to uppercase, keeping digits and punctuation unchanged.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: uppercase text.',
    templates: makeTemplates(
      `s = input()\n# Print s in uppercase\n`,
      `String s = sc.nextLine();\n// Print s in uppercase`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Print s in uppercase`,
    ),
    solutions: makeSolutions(
      `s = input()\nprint(s.upper())`,
      `String s = sc.nextLine();\nSystem.out.println(s.toUpperCase());`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(s.toUpperCase());`,
    ),
    explanation:
      'Use upper() in Python or toUpperCase() in Java and JavaScript.',
    tests: [
      {input: 'hello world!', expected: 'HELLO WORLD!'},
      {input: 'PyThOn 3.12', expected: 'PYTHON 3.12'},
      {input: '123-abc', expected: '123-ABC', hidden: true},
    ],
  },
  {
    id: 134,
    slug: 'regex-method-lower',
    title: 'lower(): Convert to Lowercase',
    kind: 'WRITE',
    section: 'STRINGS_ADV',
    module: 'String Methods',
    topic: 'lower()',
    lecture: 3,
    difficulty: 'Easy',
    description:
      'Read a line of text S and convert all English letters to lowercase, keeping digits and punctuation unchanged.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: lowercase text.',
    templates: makeTemplates(
      `s = input()\n# Print s in lowercase\n`,
      `String s = sc.nextLine();\n// Print s in lowercase`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Print s in lowercase`,
    ),
    solutions: makeSolutions(
      `s = input()\nprint(s.lower())`,
      `String s = sc.nextLine();\nSystem.out.println(s.toLowerCase());`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(s.toLowerCase());`,
    ),
    explanation:
      'Use lower() in Python or toLowerCase() in Java and JavaScript.',
    tests: [
      {input: 'HELLO WORLD!', expected: 'hello world!'},
      {input: 'ReGeX LaB 101', expected: 'regex lab 101'},
      {input: 'ABC_XYZ', expected: 'abc_xyz', hidden: true},
    ],
  },

  // =========================================================================
  // PART 2 · SUBTOPIC 4: Regular Expressions — re module, raw strings, metacharacters (135–142)
  // =========================================================================
  {
    id: 135,
    slug: 'regex-re-literal-check',
    title: 're Module: Detect Literal Word',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 're module basics',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a line of text S and a keyword W on the next line. Using regex search (case-sensitive), print FOUND if W appears anywhere in S, otherwise NOT FOUND.',
    inputFormat: 'Two lines: text S, then literal word W.',
    outputFormat: 'One line: FOUND or NOT FOUND.',
    templates: makeTemplates(
      `import re\ns = input()\nw = input()\n# Search for w in s using re.search\n`,
      `String s = sc.nextLine();\nString w = sc.nextLine();\n// Search for w in s using Pattern/Matcher`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst w = lines[1];\n// Search for w in s using RegExp`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nw = input()\nprint("FOUND" if re.search(w, s) else "NOT FOUND")`,
      `String s = sc.nextLine();\nString w = sc.nextLine();\nSystem.out.println(Pattern.compile(w).matcher(s).find() ? "FOUND" : "NOT FOUND");`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst s = lines[0];\nconst w = lines[1];\nconsole.log(new RegExp(w).test(s) ? 'FOUND' : 'NOT FOUND');`,
    ),
    explanation:
      're.search(pattern, text) / Matcher.find() / RegExp.test() checks if the pattern occurs anywhere inside the string.',
    tests: [
      {input: 'I love Python regex\nPython', expected: 'FOUND'},
      {input: 'I love python regex\nPython', expected: 'NOT FOUND'},
      {input: 'hello world\njava', expected: 'NOT FOUND', hidden: true},
    ],
  },
  {
    id: 136,
    slug: 'regex-raw-string-dot',
    title: 'Raw Strings: Match Literal Dot (\\.)',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Raw strings (r"...")',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a filename string S. Using a raw string pattern to escape the literal dot (r".+\\.txt$"), print TXT if S ends with a literal ".txt" (not "atxt"), otherwise NO.',
    inputFormat: 'One line: filename S.',
    outputFormat: 'One line: TXT or NO.',
    note: 'Without escaping the dot (\\.), a dot matches any single character so "fileXtxt" would wrongly match!',
    templates: makeTemplates(
      `import re\ns = input()\n# Match literal .txt at end using raw string r".+\\.txt$"\n`,
      `String s = sc.nextLine();\n// Match literal .txt at end using escaped dot \\\\.txt$`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Match literal .txt at end`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint("TXT" if re.search(r".+\\.txt$", s) else "NO")`,
      `String s = sc.nextLine();\nSystem.out.println(Pattern.compile(".+\\\\.txt$").matcher(s).find() ? "TXT" : "NO");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(/.+\\.txt$/.test(s) ? 'TXT' : 'NO');`,
    ),
    explanation:
      'Escape the dot metacharacter as \\. inside a raw string r"..." (Python) or "\\\\." (Java) so it matches only an actual period.',
    tests: [
      {input: 'notes.txt', expected: 'TXT'},
      {input: 'notesXtxt', expected: 'NO'},
      {input: '.txt', expected: 'NO'},
      {input: 'report_2026.txt', expected: 'TXT', hidden: true},
    ],
  },
  {
    id: 137,
    slug: 'regex-meta-anchors',
    title: 'Anchors (^ and $): Start & End Match',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Anchors (^ and $)',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a string S. Print YES if S starts with "start" and ends with "end" (pattern ^start.*end$), otherwise print NO.',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: YES or NO.',
    templates: makeTemplates(
      `import re\ns = input()\n# Match ^start.*end$\n`,
      `String s = sc.nextLine();\n// Match ^start.*end$`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Match /^start.*end$/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint("YES" if re.match(r"^start.*end$", s) else "NO")`,
      `String s = sc.nextLine();\nSystem.out.println(Pattern.matches("start.*end", s) ? "YES" : "NO");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(/^start.*end$/.test(s) ? 'YES' : 'NO');`,
    ),
    explanation:
      '^ anchors the match to the beginning of the string and $ anchors it to the end.',
    tests: [
      {input: 'start the game end', expected: 'YES'},
      {input: 'startend', expected: 'YES'},
      {input: 'xstart end', expected: 'NO'},
      {input: 'start end!', expected: 'NO', hidden: true},
    ],
  },
  {
    id: 138,
    slug: 'regex-meta-dot-wildcard',
    title: 'Dot Wildcard (.): 3-Char Word Match',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Dot metacharacter (.)',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a string S. Using the dot wildcard metacharacter, print all substrings matching the 3-character pattern c.t (c, any single character, t) separated by spaces, or NONE if none match.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: space-separated matches or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Find all matches of r"c.t"\n`,
      `String s = sc.nextLine();\n// Find all matches of "c.t"`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Find all matches of /c.t/g`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nfound = re.findall(r"c.t", s)\nprint(" ".join(found) if found else "NONE")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("c.t").matcher(s);\nList<String> found = new ArrayList<>();\nwhile (m.find()) found.add(m.group());\nSystem.out.println(found.isEmpty() ? "NONE" : String.join(" ", found));`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst found = s.match(/c.t/g) || [];\nconsole.log(found.length ? found.join(' ') : 'NONE');`,
    ),
    explanation:
      'The dot (.) metacharacter matches any single character (except newline), so c.t matches cat, cot, cut, c9t, etc.',
    tests: [
      {input: 'cat cot cut ct c9t', expected: 'cat cot cut c9t'},
      {input: 'dog bat rat', expected: 'NONE'},
      {input: 'c!t and c t', expected: 'c!t c t', hidden: true},
    ],
  },
  {
    id: 139,
    slug: 'regex-meta-digits-only',
    title: 'Digit Class (\\d): Digits-Only Check',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Shorthand class (\\d)',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a string S. Print VALID if S contains one or more digits and nothing else (^\\d+$), otherwise print INVALID.',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: VALID or INVALID.',
    templates: makeTemplates(
      `import re\ns = input()\n# Check ^\\d+$\n`,
      `String s = sc.nextLine();\n// Check \\\\d+`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Check /^\\d+$/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint("VALID" if re.fullmatch(r"\\d+", s) else "INVALID")`,
      `String s = sc.nextLine();\nSystem.out.println(Pattern.matches("\\\\d+", s) ? "VALID" : "INVALID");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(/^\\d+$/.test(s) ? 'VALID' : 'INVALID');`,
    ),
    explanation:
      '\\d matches a digit [0-9] and + requires one or more consecutive digits across the full string.',
    tests: [
      {input: '123456', expected: 'VALID'},
      {input: '12a34', expected: 'INVALID'},
      {input: '007', expected: 'VALID'},
      {input: '-42', expected: 'INVALID', hidden: true},
    ],
  },
  {
    id: 140,
    slug: 'regex-meta-quantifier-code',
    title: 'Quantifiers ({n}): Validate Product Code',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Quantifiers ({n})',
    lecture: 4,
    difficulty: 'Medium',
    description:
      'Read a code S. Print MATCH if S has exactly 2 uppercase letters, a hyphen "-", and exactly 4 digits (^[A-Z]{2}-\\d{4}$). Otherwise print NO MATCH.',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: MATCH or NO MATCH.',
    templates: makeTemplates(
      `import re\ns = input()\n# Match ^[A-Z]{2}-\\d{4}$\n`,
      `String s = sc.nextLine();\n// Match [A-Z]{2}-\\\\d{4}`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Match /^[A-Z]{2}-\\d{4}$/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint("MATCH" if re.match(r"^[A-Z]{2}-\\d{4}$", s) else "NO MATCH")`,
      `String s = sc.nextLine();\nSystem.out.println(Pattern.matches("[A-Z]{2}-\\\\d{4}", s) ? "MATCH" : "NO MATCH");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(/^[A-Z]{2}-\\d{4}$/.test(s) ? 'MATCH' : 'NO MATCH');`,
    ),
    explanation:
      'The {n} quantifier enforces an exact repetition count: [A-Z]{2} for two uppercase letters and \\d{4} for four digits.',
    tests: [
      {input: 'AB-1234', expected: 'MATCH'},
      {input: 'ab-1234', expected: 'NO MATCH'},
      {input: 'ABC-1234', expected: 'NO MATCH'},
      {input: 'XY-0001', expected: 'MATCH', hidden: true},
      {input: 'XY-123', expected: 'NO MATCH', hidden: true},
    ],
  },
  {
    id: 141,
    slug: 'regex-meta-alternation',
    title: 'Alternation (|): Match Color Keyword',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Alternation (|)',
    lecture: 4,
    difficulty: 'Easy',
    description:
      'Read a word S. Using regex alternation (^(red|green|blue)$), print VALID if S is exactly "red", "green", or "blue", otherwise print INVALID.',
    inputFormat: 'One line: word S.',
    outputFormat: 'One line: VALID or INVALID.',
    templates: makeTemplates(
      `import re\ns = input()\n# Match ^(red|green|blue)$\n`,
      `String s = sc.nextLine();\n// Match red|green|blue`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Match /^(red|green|blue)$/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint("VALID" if re.fullmatch(r"red|green|blue", s) else "INVALID")`,
      `String s = sc.nextLine();\nSystem.out.println(Pattern.matches("red|green|blue", s) ? "VALID" : "INVALID");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(/^(red|green|blue)$/.test(s) ? 'VALID' : 'INVALID');`,
    ),
    explanation:
      'The pipe (|) operator means logical OR between subpatterns.',
    tests: [
      {input: 'green', expected: 'VALID'},
      {input: 'yellow', expected: 'INVALID'},
      {input: 'reddish', expected: 'INVALID'},
      {input: 'blue', expected: 'VALID', hidden: true},
    ],
  },
  {
    id: 142,
    slug: 'regex-meta-char-set',
    title: 'Character Class ([A-Za-z]+): Extract Words',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regular Expressions',
    topic: 'Character class ([...])',
    lecture: 4,
    difficulty: 'Medium',
    description:
      'Read a line of text S containing letters, numbers, and punctuation. Extract all runs of ASCII letters ([A-Za-z]+) in order, separated by single spaces. Print NONE if there are no letters.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: space-separated alphabetic tokens, or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Extract all [A-Za-z]+ tokens\n`,
      `String s = sc.nextLine();\n// Extract all [A-Za-z]+ tokens`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Extract all [A-Za-z]+ tokens`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nwords = re.findall(r"[A-Za-z]+", s)\nprint(" ".join(words) if words else "NONE")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("[A-Za-z]+").matcher(s);\nList<String> words = new ArrayList<>();\nwhile (m.find()) words.add(m.group());\nSystem.out.println(words.isEmpty() ? "NONE" : String.join(" ", words));`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst words = s.match(/[A-Za-z]+/g) || [];\nconsole.log(words.length ? words.join(' ') : 'NONE');`,
    ),
    explanation:
      'Square brackets define a character set; [A-Za-z]+ matches one or more consecutive uppercase or lowercase English letters.',
    tests: [
      {input: 'Hello, world! 2026 #regex', expected: 'Hello world regex'},
      {input: '123-456 789!', expected: 'NONE'},
      {input: 'Python3+Java17=Fun!', expected: 'Python Java Fun', hidden: true},
    ],
  },

  // =========================================================================
  // PART 2 · SUBTOPIC 5: Regex Patterns — 1 question per function (143–149)
  // match, search, findall, sub, compile, split
  // =========================================================================
  {
    id: 143,
    slug: 'regex-pat-match-start',
    title: 're.match(): Match Prefix at Start Only',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'match()',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Read a line of text S. Using start-anchored match (re.match with r"ID-\\d+"), print the matched prefix if S begins with "ID-" followed by digits; otherwise print NO MATCH.',
    inputFormat: 'One line: string S.',
    outputFormat: 'One line: matched token or NO MATCH.',
    templates: makeTemplates(
      `import re\ns = input()\n# Use re.match(r"ID-\\d+", s)\n`,
      `String s = sc.nextLine();\n// Check start of s for "ID-\\\\d+"`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Check start of s for /^ID-\\d+/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nm = re.match(r"ID-\\d+", s)\nprint(m.group() if m else "NO MATCH")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("^ID-\\\\d+").matcher(s);\nSystem.out.println(m.find() ? m.group() : "NO MATCH");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst m = s.match(/^ID-\\d+/);\nconsole.log(m ? m[0] : 'NO MATCH');`,
    ),
    explanation:
      're.match() only succeeds if the pattern matches starting at index 0 of the string.',
    tests: [
      {input: 'ID-409 active', expected: 'ID-409'},
      {input: 'user ID-409', expected: 'NO MATCH'},
      {input: 'ID-abc', expected: 'NO MATCH'},
      {input: 'ID-12', expected: 'ID-12', hidden: true},
    ],
  },
  {
    id: 144,
    slug: 'regex-pat-search-first',
    title: 're.search(): First Integer Anywhere',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'search()',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Read a line of text S. Use regex search with \\d+ to find and print the first contiguous integer appearing anywhere in S, or NONE if no digits exist.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: first integer or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Use re.search(r"\\d+", s)\n`,
      `String s = sc.nextLine();\n// Use Matcher.find() with "\\\\d+"`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Search for first /\\d+/`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nm = re.search(r"\\d+", s)\nprint(m.group() if m else "NONE")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("\\\\d+").matcher(s);\nSystem.out.println(m.find() ? m.group() : "NONE");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst m = s.match(/\\d+/);\nconsole.log(m ? m[0] : 'NONE');`,
    ),
    explanation:
      'search() scans from left to right and returns the first occurrence anywhere in the text.',
    tests: [
      {input: 'Order #405 shipped in 2 days', expected: '405'},
      {input: 'No digits here!', expected: 'NONE'},
      {input: 'room A-102 floor 3', expected: '102', hidden: true},
    ],
  },
  {
    id: 145,
    slug: 'regex-pat-findall-tags',
    title: 're.findall(): Extract All Hashtags',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'findall()',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Read a post text S. Use findall with #[A-Za-z0-9_]+ to extract every hashtag in order. Print them separated by single spaces, or NONE if there are no hashtags.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: space-separated hashtags or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Use re.findall(r"#[A-Za-z0-9_]+", s)\n`,
      `String s = sc.nextLine();\n// Find all "#[A-Za-z0-9_]+" matches`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Find all /#[A-Za-z0-9_]+/g matches`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\ntags = re.findall(r"#[A-Za-z0-9_]+", s)\nprint(" ".join(tags) if tags else "NONE")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("#[A-Za-z0-9_]+").matcher(s);\nList<String> tags = new ArrayList<>();\nwhile (m.find()) tags.add(m.group());\nSystem.out.println(tags.isEmpty() ? "NONE" : String.join(" ", tags));`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst tags = s.match(/#[A-Za-z0-9_]+/g) || [];\nconsole.log(tags.length ? tags.join(' ') : 'NONE');`,
    ),
    explanation:
      'findall() returns a list of every non-overlapping match in order.',
    tests: [
      {input: 'Loving #Python and #Regex_101 today!', expected: '#Python #Regex_101'},
      {input: 'Just a regular post #', expected: 'NONE'},
      {input: '#AI #WebDev #2026.', expected: '#AI #WebDev #2026', hidden: true},
    ],
  },
  {
    id: 146,
    slug: 'regex-pat-sub-digits',
    title: 're.sub(): Mask All Digits',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'sub() (Digits)',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Read a line of text S. Using regex substitution, replace every single digit (\\d) with "#" and print the result.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: text with digits replaced by #.',
    templates: makeTemplates(
      `import re\ns = input()\n# Use re.sub(r"\\d", "#", s)\n`,
      `String s = sc.nextLine();\n// Use s.replaceAll("\\\\d", "#")`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Replace /\\d/g with '#'`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint(re.sub(r"\\d", "#", s))`,
      `String s = sc.nextLine();\nSystem.out.println(s.replaceAll("\\\\d", "#"));`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(s.replace(/\\d/g, '#'));`,
    ),
    explanation:
      're.sub(r"\\d", "#", s) replaces each individual digit character with #.',
    tests: [
      {input: 'Card 4111-2222', expected: 'Card ####-####'},
      {input: 'PIN: 0912', expected: 'PIN: ####'},
      {input: 'no digits', expected: 'no digits', hidden: true},
    ],
  },
  {
    id: 147,
    slug: 'regex-pat-sub-spaces',
    title: 're.sub(): Collapse Whitespace',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'sub() (Whitespace)',
    lecture: 5,
    difficulty: 'Easy',
    description:
      'Read a line of text S that may have tabs and multiple consecutive spaces. Replace every run of whitespace (\\s+) with a single space and trim leading/trailing spaces.',
    inputFormat: 'One line: text S.',
    outputFormat: 'One line: normalized single-spaced text.',
    templates: makeTemplates(
      `import re\ns = input()\n# Use re.sub(r"\\s+", " ", s).strip()\n`,
      `String s = sc.nextLine();\n// Use replaceAll("\\\\s+", " ").trim()`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Replace /\\s+/g with ' ' and trim`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nprint(re.sub(r"\\s+", " ", s).strip())`,
      `String s = sc.nextLine();\nSystem.out.println(s.replaceAll("\\\\s+", " ").trim());`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconsole.log(s.replace(/\\s+/g, ' ').trim());`,
    ),
    explanation:
      'Replacing \\s+ with a single space collapses spaces and tabs; trim()/strip() removes edge spaces.',
    tests: [
      {input: '  hello    world\t\tagain  ', expected: 'hello world again'},
      {input: 'one   two', expected: 'one two'},
      {input: '  clean  ', expected: 'clean', hidden: true},
    ],
  },
  {
    id: 148,
    slug: 'regex-pat-compile-count',
    title: 're.compile(): Count Valid Codes',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 'compile()',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Read an integer N followed by N lines. Compile the regex pattern ^[A-Z]+-\\d{3}$ once and count how many of the N lines match it completely.',
    inputFormat: 'First line: integer N. Next N lines: candidate strings.',
    outputFormat: 'One line: integer count of matching lines.',
    templates: makeTemplates(
      `import re\nn = int(input())\npat = re.compile(r"^[A-Z]+-\\d{3}$")\n# Count how many of the n lines match pat\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("[A-Z]+-\\\\d{3}");\n// Count matching lines`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^[A-Z]+-\\d{3}$/;\n// Count matching lines`,
    ),
    solutions: makeSolutions(
      `import re\nn = int(input())\npat = re.compile(r"^[A-Z]+-\\d{3}$")\ncnt = 0\nfor _ in range(n):\n    if pat.fullmatch(input().strip()):\n        cnt += 1\nprint(cnt)`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("[A-Z]+-\\\\d{3}");\nint cnt = 0;\nfor (int i = 0; i < n; i++) {\n    if (pat.matcher(sc.nextLine().trim()).matches()) cnt++;\n}\nSystem.out.println(cnt);`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^[A-Z]+-\\d{3}$/;\nlet cnt = 0;\nfor (let i = 1; i <= n; i++) {\n  if (pat.test((lines[i] || '').trim())) cnt++;\n}\nconsole.log(cnt);`,
    ),
    explanation:
      'Pre-compiling a regex with re.compile() / Pattern.compile() avoids re-parsing the pattern on every loop iteration.',
    tests: [
      {input: '4\nABC-123\nabc-123\nZ-009\nXY-12', expected: '2'},
      {input: '3\nTEST-999\nBAD\nA-100', expected: '2'},
      {input: '2\n123-ABC\nfoo-111', expected: '0', hidden: true},
    ],
  },
  {
    id: 149,
    slug: 'regex-pat-split-delims',
    title: 're.split(): Multiple Delimiters',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Regex Patterns',
    topic: 're.split()',
    lecture: 5,
    difficulty: 'Medium',
    description:
      'Read a line of tokens separated by commas, semicolons, or whitespace ([,;\\s]+). Split the line using regex and print the non-empty tokens separated by " | ".',
    inputFormat: 'One line: delimited tokens.',
    outputFormat: 'One line: tokens joined by " | ".',
    templates: makeTemplates(
      `import re\ns = input()\n# Split using r"[,;\\s]+" and join non-empty with " | "\n`,
      `String s = sc.nextLine().trim();\n// Split using "[,;\\\\s]+" and join non-empty with " | "`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0].trim();\n// Split using /[,;\\s]+/ and join non-empty with " | "`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nparts = [p for p in re.split(r"[,;\\s]+", s.strip()) if p]\nprint(" | ".join(parts))`,
      `String s = sc.nextLine().trim();\nString[] raw = s.split("[,;\\\\s]+");\nList<String> parts = new ArrayList<>();\nfor (String p : raw) {\n    if (!p.isEmpty()) parts.add(p);\n}\nSystem.out.println(String.join(" | ", parts));`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0].trim();\nconst parts = s.split(/[,;\\s]+/).filter((p) => p.length > 0);\nconsole.log(parts.join(' | '));`,
    ),
    explanation:
      'A character class delimiter like [,;\\s]+ splits on commas, semicolons, spaces, and tabs in a single step.',
    tests: [
      {input: 'apple, banana;  cherry  date', expected: 'apple | banana | cherry | date'},
      {input: 'a;b,c   d', expected: 'a | b | c | d'},
      {input: '  x , ; y  ', expected: 'x | y', hidden: true},
    ],
  },

  // =========================================================================
  // PART 2 · SUBTOPIC 6: Practical Applications — Separate focused problems (150–155)
  // Email validation, phone extraction, log parsing
  // =========================================================================
  {
    id: 150,
    slug: 'regex-app-email-single',
    title: 'Email Validation: Single Address',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Email Validation',
    lecture: 6,
    difficulty: 'Easy',
    description:
      'Read a single email candidate string S. Print VALID if it matches ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$, otherwise print INVALID.',
    inputFormat: 'One line: email string S.',
    outputFormat: 'One line: VALID or INVALID.',
    templates: makeTemplates(
      `import re\ns = input().strip()\n# Validate email format\n`,
      `String s = sc.nextLine().trim();\n// Validate email format`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0].trim();\n// Validate email format`,
    ),
    solutions: makeSolutions(
      `import re\ns = input().strip()\npat = r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"\nprint("VALID" if re.fullmatch(pat, s) else "INVALID")`,
      `String s = sc.nextLine().trim();\nString pat = "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}";\nSystem.out.println(Pattern.matches(pat, s) ? "VALID" : "INVALID");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0].trim();\nconsole.log(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/.test(s) ? 'VALID' : 'INVALID');`,
    ),
    explanation:
      'Validate the local part, @ symbol, domain name, dot, and 2+ letter top-level domain using start and end anchors.',
    tests: [
      {input: 'alice@example.com', expected: 'VALID'},
      {input: 'invalid@domain', expected: 'INVALID'},
      {input: 'user.1+tag@sub.site.org', expected: 'VALID'},
      {input: 'a@b.c', expected: 'INVALID', hidden: true},
    ],
  },
  {
    id: 151,
    slug: 'regex-app-email-batch',
    title: 'Email Validation: Filter Valid List',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Email Validation (Batch)',
    lecture: 6,
    difficulty: 'Medium',
    description:
      'Read an integer N followed by N email candidate strings (one per line). Print only the valid emails in their original order, one per line. If none are valid, print NONE.',
    inputFormat: 'First line: integer N. Next N lines: candidate strings.',
    outputFormat: 'Each valid email on its own line, or NONE.',
    templates: makeTemplates(
      `import re\nn = int(input())\npat = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")\n# Print only valid emails or NONE\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}");\n// Print only valid emails or NONE`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/;\n// Print only valid emails or NONE`,
    ),
    solutions: makeSolutions(
      `import re\nn = int(input())\npat = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$")\nvalid = []\nfor _ in range(n):\n    email = input().strip()\n    if pat.fullmatch(email):\n        valid.append(email)\nprint("\\n".join(valid) if valid else "NONE")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\\\.[A-Za-z]{2,}");\nboolean any = false;\nfor (int i = 0; i < n; i++) {\n    String email = sc.nextLine().trim();\n    if (pat.matcher(email).matches()) {\n        System.out.println(email);\n        any = true;\n    }\n}\nif (!any) System.out.println("NONE");`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$/;\nconst valid = [];\nfor (let i = 1; i <= n; i++) {\n  const email = (lines[i] || '').trim();\n  if (pat.test(email)) valid.push(email);\n}\nconsole.log(valid.length ? valid.join('\\n') : 'NONE');`,
    ),
    explanation:
      'Compile the email regex once, test each line in the loop, and track whether any valid email was found.',
    tests: [
      {input: '4\nalice@example.com\nbad@\nsupport@codelab.io\na@b.c', expected: 'alice@example.com\nsupport@codelab.io'},
      {input: '2\n@missing.com\nhello world@mail.com', expected: 'NONE'},
      {input: '3\ndev@site.co.in\ntest@site.123\nok@mail.net', expected: 'dev@site.co.in\nok@mail.net', hidden: true},
    ],
  },
  {
    id: 152,
    slug: 'regex-app-phone-dashed',
    title: 'Phone Extraction: XXX-XXX-XXXX Format',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Phone Extraction',
    lecture: 6,
    difficulty: 'Medium',
    description:
      'Read a line of text S and extract all dashed phone numbers matching \\d{3}-\\d{3}-\\d{4} (not attached to extra digits). Print each match on its own line, or NONE if none exist.',
    inputFormat: 'One line: text S.',
    outputFormat: 'Each phone number on its own line, or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Extract all XXX-XXX-XXXX phone numbers\n`,
      `String s = sc.nextLine();\n// Extract all XXX-XXX-XXXX phone numbers`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Extract all XXX-XXX-XXXX phone numbers`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\nfound = re.findall(r"(?<!\\d)\\d{3}-\\d{3}-\\d{4}(?!\\d)", s)\nprint("\\n".join(found) if found else "NONE")`,
      `String s = sc.nextLine();\nMatcher m = Pattern.compile("(?<!\\\\d)\\\\d{3}-\\\\d{3}-\\\\d{4}(?!\\\\d)").matcher(s);\nboolean any = false;\nwhile (m.find()) {\n    System.out.println(m.group());\n    any = true;\n}\nif (!any) System.out.println("NONE");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst found = s.match(/(?<!\\d)\\d{3}-\\d{3}-\\d{4}(?!\\d)/g) || [];\nconsole.log(found.length ? found.join('\\n') : 'NONE');`,
    ),
    explanation:
      'Negative lookbehind (?<!\\d) and lookahead (?!\\d) prevent partial matches inside longer digit sequences.',
    tests: [
      {input: 'Office: 555-123-4567, Fax: 212-987-6543', expected: '555-123-4567\n212-987-6543'},
      {input: 'Bad: 1234-555-6789 and 12-34-5678', expected: 'NONE'},
      {input: 'Call 800-555-0199 now!', expected: '800-555-0199', hidden: true},
    ],
  },
  {
    id: 153,
    slug: 'regex-app-phone-multiformat',
    title: 'Phone Extraction: Multiple Formats',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Phone Extraction (Multi-Format)',
    lecture: 6,
    difficulty: 'Hard',
    description:
      'Read a line of text S and extract all standalone 10-digit phone numbers written as XXX-XXX-XXXX, (XXX) XXX-XXXX, or XXXXXXXXXX. Print each match on its own line in order, or NONE if none exist.',
    inputFormat: 'One line: text S.',
    outputFormat: 'Each extracted phone number on its own line, or NONE.',
    templates: makeTemplates(
      `import re\ns = input()\n# Extract all 3 phone formats\n`,
      `String s = sc.nextLine();\n// Extract all 3 phone formats`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\n// Extract all 3 phone formats`,
    ),
    solutions: makeSolutions(
      `import re\ns = input()\npat = r"(?<!\\d)(?:\\(\\d{3}\\) \\d{3}-\\d{4}|\\d{3}-\\d{3}-\\d{4}|\\d{10})(?!\\d)"\nfound = re.findall(pat, s)\nprint("\\n".join(found) if found else "NONE")`,
      `String s = sc.nextLine();\nString pat = "(?<!\\\\d)(?:\\\\(\\\\d{3}\\\\) \\\\d{3}-\\\\d{4}|\\\\d{3}-\\\\d{3}-\\\\d{4}|\\\\d{10})(?!\\\\d)";\nMatcher m = Pattern.compile(pat).matcher(s);\nboolean any = false;\nwhile (m.find()) {\n    System.out.println(m.group());\n    any = true;\n}\nif (!any) System.out.println("NONE");`,
      `const s = require('fs').readFileSync(0, 'utf8').split('\\n')[0];\nconst pat = /(?<!\\d)(?:\\(\\d{3}\\) \\d{3}-\\d{4}|\\d{3}-\\d{3}-\\d{4}|\\d{10})(?!\\d)/g;\nconst found = s.match(pat) || [];\nconsole.log(found.length ? found.join('\\n') : 'NONE');`,
    ),
    explanation:
      'Combine all three formats using a non-capturing alternation group (?:...) bounded by (?<!\\d) and (?!\\d).',
    tests: [
      {input: 'Call 555-123-4567 or (212) 987-6543 today.', expected: '555-123-4567\n(212) 987-6543'},
      {input: 'Order 123456789012 invalid; dial 9876543210.', expected: '9876543210'},
      {input: 'No phones: 123-45-6789', expected: 'NONE'},
      {input: 'Fax:(415) 555-0199 Cell:4155550100', expected: '(415) 555-0199\n4155550100', hidden: true},
    ],
  },
  {
    id: 154,
    slug: 'regex-app-log-errors',
    title: 'Log Parsing: Extract ERROR Entries',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Log Parsing',
    lecture: 6,
    difficulty: 'Hard',
    description:
      'Read an integer N followed by N log lines formatted as [YYYY-MM-DD HH:MM:SS] LEVEL: message. Use capturing groups to print "HH:MM:SS | message" for every line with LEVEL equal to ERROR. If none match, print NO ERRORS.',
    inputFormat: 'First line: integer N. Next N lines: log entries.',
    outputFormat: 'Each ERROR entry as "HH:MM:SS | message", or NO ERRORS.',
    templates: makeTemplates(
      `import re\nn = int(input())\npat = re.compile(r"^\\[\\d{4}-\\d{2}-\\d{2} (\\d{2}:\\d{2}:\\d{2})\\] ERROR: (.+)$")\n# Extract ERROR timestamp and message\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("^\\\\[\\\\d{4}-\\\\d{2}-\\\\d{2} (\\\\d{2}:\\\\d{2}:\\\\d{2})\\\\] ERROR: (.+)$");\n// Extract ERROR timestamp and message`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^\\[\\d{4}-\\d{2}-\\d{2} (\\d{2}:\\d{2}:\\d{2})\\] ERROR: (.+)$/;\n// Extract ERROR timestamp and message`,
    ),
    solutions: makeSolutions(
      `import re\nn = int(input())\npat = re.compile(r"^\\[\\d{4}-\\d{2}-\\d{2} (\\d{2}:\\d{2}:\\d{2})\\] ERROR: (.+)$")\nfound = False\nfor _ in range(n):\n    m = pat.match(input().strip())\n    if m:\n        print(f"{m.group(1)} | {m.group(2)}")\n        found = True\nif not found:\n    print("NO ERRORS")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("^\\\\[\\\\d{4}-\\\\d{2}-\\\\d{2} (\\\\d{2}:\\\\d{2}:\\\\d{2})\\\\] ERROR: (.+)$");\nboolean found = false;\nfor (int i = 0; i < n; i++) {\n    Matcher m = pat.matcher(sc.nextLine().trim());\n    if (m.find()) {\n        System.out.println(m.group(1) + " | " + m.group(2));\n        found = true;\n    }\n}\nif (!found) System.out.println("NO ERRORS");`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^\\[\\d{4}-\\d{2}-\\d{2} (\\d{2}:\\d{2}:\\d{2})\\] ERROR: (.+)$/;\nlet found = false;\nfor (let i = 1; i <= n; i++) {\n  const m = (lines[i] || '').trim().match(pat);\n  if (m) {\n    console.log(\`\${m[1]} | \${m[2]}\`);\n    found = true;\n  }\n}\nif (!found) console.log('NO ERRORS');`,
    ),
    explanation:
      'Capturing groups (...) isolate the HH:MM:SS timestamp (group 1) and the error message text (group 2).',
    tests: [
      {
        input: '4\n[2026-12-29 09:15:02] INFO: Server started\n[2026-12-29 09:16:45] ERROR: DB connection failed\n[2026-12-29 09:17:10] WARN: High memory\n[2026-12-29 09:18:00] ERROR: Timeout on /api',
        expected: '09:16:45 | DB connection failed\n09:18:00 | Timeout on /api',
      },
      {
        input: '2\n[2026-01-01 00:00:01] INFO: Boot complete\n[2026-01-01 00:00:05] WARN: Retry',
        expected: 'NO ERRORS',
      },
      {
        input: '3\n[2026-03-10 14:22:09] ERROR: Disk full\n[2026-03-10 14:23:00] INFO: Cleanup\n[2026-03-10 14:24:11] ERROR: Permission denied',
        expected: '14:22:09 | Disk full\n14:24:11 | Permission denied',
        hidden: true,
      },
    ],
  },
  {
    id: 155,
    slug: 'regex-app-log-level-count',
    title: 'Log Parsing: Count by Log Level',
    kind: 'WRITE',
    section: 'REGEX',
    module: 'Practical Applications',
    topic: 'Log Parsing (Level Count)',
    lecture: 6,
    difficulty: 'Medium',
    description:
      'Read an integer N followed by N server log lines formatted as [YYYY-MM-DD HH:MM:SS] LEVEL: message. Count how many valid lines belong to INFO, WARN, and ERROR, and print "INFO: <c1> WARN: <c2> ERROR: <c3>".',
    inputFormat: 'First line: integer N. Next N lines: log entries.',
    outputFormat: 'One line: INFO: <c1> WARN: <c2> ERROR: <c3>',
    templates: makeTemplates(
      `import re\nn = int(input())\npat = re.compile(r"^\\[\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\] (INFO|WARN|ERROR): .+$")\n# Count INFO, WARN, and ERROR lines\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("^\\\\[\\\\d{4}-\\\\d{2}-\\\\d{2} \\\\d{2}:\\\\d{2}:\\\\d{2}\\\\] (INFO|WARN|ERROR): .+$");\n// Count INFO, WARN, and ERROR lines`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^\\[\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\] (INFO|WARN|ERROR): .+$/;\n// Count INFO, WARN, and ERROR lines`,
    ),
    solutions: makeSolutions(
      `import re\nn = int(input())\npat = re.compile(r"^\\[\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\] (INFO|WARN|ERROR): .+$")\ninfo = 0\nwarn = 0\nerr = 0\nfor _ in range(n):\n    m = pat.match(input().strip())\n    if m:\n        lvl = m.group(1)\n        if lvl == "INFO":\n            info += 1\n        elif lvl == "WARN":\n            warn += 1\n        elif lvl == "ERROR":\n            err += 1\nprint(f"INFO: {info} WARN: {warn} ERROR: {err}")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nPattern pat = Pattern.compile("^\\\\[\\\\d{4}-\\\\d{2}-\\\\d{2} \\\\d{2}:\\\\d{2}:\\\\d{2}\\\\] (INFO|WARN|ERROR): .+$");\nint info = 0, warn = 0, err = 0;\nfor (int i = 0; i < n; i++) {\n    Matcher m = pat.matcher(sc.nextLine().trim());\n    if (m.find()) {\n        String lvl = m.group(1);\n        if (lvl.equals("INFO")) info++;\n        else if (lvl.equals("WARN")) warn++;\n        else if (lvl.equals("ERROR")) err++;\n    }\n}\nSystem.out.println("INFO: " + info + " WARN: " + warn + " ERROR: " + err);`,
      `const lines = require('fs').readFileSync(0, 'utf8').split('\\n');\nconst n = parseInt(lines[0].trim(), 10);\nconst pat = /^\\[\\d{4}-\\d{2}-\\d{2} \\d{2}:\\d{2}:\\d{2}\\] (INFO|WARN|ERROR): .+$/;\nlet info = 0, warn = 0, err = 0;\nfor (let i = 1; i <= n; i++) {\n  const m = (lines[i] || '').trim().match(pat);\n  if (m) {\n    if (m[1] === 'INFO') info++;\n    else if (m[1] === 'WARN') warn++;\n    else if (m[1] === 'ERROR') err++;\n  }\n}\nconsole.log(\`INFO: \${info} WARN: \${warn} ERROR: \${err}\`);`,
    ),
    explanation:
      'Use a capturing alternation group (INFO|WARN|ERROR) to match valid log lines and increment the matching level counter.',
    tests: [
      {
        input: '5\n[2026-12-29 10:00:00] INFO: Started\n[2026-12-29 10:00:05] WARN: Slow query\n[2026-12-29 10:00:08] INFO: Connected\n[2026-12-29 10:00:12] ERROR: Timeout\nmalformed log line',
        expected: 'INFO: 2 WARN: 1 ERROR: 1',
      },
      {
        input: '2\nbad entry\nanother bad entry',
        expected: 'INFO: 0 WARN: 0 ERROR: 0',
      },
      {
        input: '3\n[2026-01-01 01:02:03] ERROR: Fail A\n[2026-01-01 01:02:04] ERROR: Fail B\n[2026-01-01 01:02:05] WARN: Low disk',
        expected: 'INFO: 0 WARN: 1 ERROR: 2',
        hidden: true,
      },
    ],
  },
];
