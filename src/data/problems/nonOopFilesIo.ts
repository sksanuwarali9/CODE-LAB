import type {Problem} from '../../types/problem';
import {makeJavaWithHelpers, makeSolutions, makeTemplates} from './helpers';

export const nonOopFilesIoProblems: Problem[] = [
  // =========================================================================
  // PART 9: FILES_IO — FILE READ & WRITE (#349–#352)
  // =========================================================================
  {
    id: 349,
    slug: 'io-file-write-append-sim',
    title: 'Virtual File Buffer: WRITE vs APPEND Mode',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'File Read & Write',
    topic: 'Open, Write, Append',
    lecture: 74,
    difficulty: 'Easy',
    description:
      'Simulate file open modes "WRITE <text>" (overwrites entire file) and "APPEND <text>" (adds text on a new line). Process Q operations and print the final file content (or "EMPTY").',
    inputFormat: 'Line 1: Q. Next Q lines: "<WRITE|APPEND> <text>".',
    outputFormat: 'Final file lines or "EMPTY".',
    templates: makeTemplates(
      `q = int(input().strip())\nlines_out = []\n`,
      `int q = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `q = int(input().strip())\nbuf = []\nfor _ in range(q):\n    raw = input().strip()\n    sp = raw.find(" ")\n    mode = raw[:sp]\n    txt = raw[sp + 1:]\n    if mode == "WRITE":\n        buf = [txt]\n    else:\n        buf.append(txt)\nprint("\\n".join(buf) if buf else "EMPTY")`,
      `int q = Integer.parseInt(sc.nextLine().trim());\nString[] buf = new String[q];\nint len = 0;\nfor (int i = 0; i < q; i++) {\n    String raw = sc.nextLine().trim();\n    int sp = raw.indexOf(" ");\n    String mode = raw.substring(0, sp);\n    String txt = raw.substring(sp + 1);\n    if (mode.equals("WRITE")) {\n        len = 0;\n        buf[len++] = txt;\n    } else {\n        buf[len++] = txt;\n    }\n}\nfor (int i = 0; i < len; i++) System.out.println(buf[i]);`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst q = Number(lines[0]);\nlet buf = [];\nfor (let i = 0; i < q; i++) {\n  const raw = lines[1 + i].trim();\n  const sp = raw.indexOf(' ');\n  const mode = raw.slice(0, sp), txt = raw.slice(sp + 1);\n  if (mode === 'WRITE') buf = [txt];\n  else buf.push(txt);\n}\nconsole.log(buf.length ? buf.join('\\n') : 'EMPTY');`,
    ),
    explanation: 'Opening a file in "w" mode truncates previous content, while "a" mode preserves existing data and writes at EOF.',
    tests: [
      {input: '3\nWRITE first\nAPPEND second\nAPPEND third', expected: 'first\nsecond\nthird'},
      {input: '3\nWRITE old\nAPPEND tmp\nWRITE fresh', expected: 'fresh', hidden: true},
    ],
  },
  {
    id: 350,
    slug: 'io-file-wc-stats',
    title: 'File Statistics (Lines, Words, Characters)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'File Read & Write',
    topic: 'Reading & Counting',
    lecture: 74,
    difficulty: 'Easy',
    description:
      'Given N lines representing a text file, print "LINES=<L> WORDS=<W> CHARS=<C>" where CHARS excludes newline characters.',
    inputFormat: 'Line 1: N. Next N lines: file content.',
    outputFormat: '"LINES=<L> WORDS=<W> CHARS=<C>".',
    templates: makeTemplates(
      `n = int(input().strip())\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nwords = 0\nchars = 0\nfor _ in range(n):\n    line = input()\n    chars += len(line)\n    words += len(line.split())\nprint(f"LINES={n} WORDS={words} CHARS={chars}")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nint words = 0, chars = 0;\nfor (int i = 0; i < n; i++) {\n    String line = sc.nextLine();\n    chars += line.length();\n    String t = line.trim();\n    if (t.length() > 0) words += t.split("\\\\s+").length;\n}\nSystem.out.println("LINES=" + n + " WORDS=" + words + " CHARS=" + chars);`,
      `const lines = require('fs').readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\nconst n = Number(lines[0]);\nlet words = 0, chars = 0;\nfor (let i = 0; i < n; i++) {\n  const line = lines[1 + i] || '';\n  chars += line.length;\n  const t = line.trim();\n  if (t) words += t.split(/\\s+/).length;\n}\nconsole.log(\`LINES=\${n} WORDS=\${words} CHARS=\${chars}\`);`,
    ),
    explanation: 'Streaming line-by-line computes wc-style counts in O(1) extra memory regardless of file size.',
    tests: [
      {input: '2\nhello world\ncode lab', expected: 'LINES=2 WORDS=4 CHARS=19'},
      {input: '1\nPython', expected: 'LINES=1 WORDS=1 CHARS=6', hidden: true},
    ],
  },
  {
    id: 351,
    slug: 'io-file-grep-lines',
    title: 'Line-Numbered Text Search (File Grep)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'File Read & Write',
    topic: 'Filtering File Lines',
    lecture: 75,
    difficulty: 'Easy',
    description:
      'Read keyword K and N file lines. Print each matching line prefixed with its 1-based line number as "<num>: <line>" (case-insensitive), or "NO_MATCH".',
    inputFormat: 'Line 1: K. Line 2: N. Next N lines: file lines.',
    outputFormat: 'Matching lines or "NO_MATCH".',
    templates: makeTemplates(
      `kw = input().strip().lower()\nn = int(input().strip())\n`,
      `String kw = sc.nextLine().trim().toLowerCase();\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `kw = input().strip().lower()\nn = int(input().strip())\nhits = []\nfor i in range(1, n + 1):\n    line = input()\n    if kw in line.lower():\n        hits.append(f"{i}: {line}")\nprint("\\n".join(hits) if hits else "NO_MATCH")`,
      `String kw = sc.nextLine().trim().toLowerCase();\nint n = Integer.parseInt(sc.nextLine().trim());\nint found = 0;\nfor (int i = 1; i <= n; i++) {\n    String line = sc.nextLine();\n    if (line.toLowerCase().indexOf(kw) != -1) {\n        System.out.println(i + ": " + line);\n        found++;\n    }\n}\nif (found == 0) System.out.println("NO_MATCH");`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst kw = lines[0].trim().toLowerCase();\nconst n = Number(lines[1]);\nconst hits = [];\nfor (let i = 1; i <= n; i++) {\n  const line = lines[1 + i];\n  if (line.toLowerCase().includes(kw)) hits.push(\`\${i}: \${line}\`);\n}\nconsole.log(hits.length ? hits.join('\\n') : 'NO_MATCH');`,
    ),
    explanation: 'Scanning lines with a 1-based counter reproduces grep -in line-search functionality.',
    tests: [
      {input: 'error\n3\nINFO started\nERROR disk full\nerror timeout', expected: '2: ERROR disk full\n3: error timeout'},
      {input: 'warn\n2\nINFO ok\nINFO done', expected: 'NO_MATCH', hidden: true},
    ],
  },
  {
    id: 352,
    slug: 'io-file-remove-blanks',
    title: 'Strip Blank & Comment Lines From Config File',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'File Read & Write',
    topic: 'Text Cleaning Pipeline',
    lecture: 75,
    difficulty: 'Easy',
    description:
      'Given N lines from a config file, remove empty/whitespace-only lines and lines whose trimmed text starts with "#". Print remaining lines trimmed.',
    inputFormat: 'Line 1: N. Next N lines: config file lines.',
    outputFormat: 'Cleaned lines.',
    templates: makeTemplates(
      `n = int(input().strip())\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nfor _ in range(n):\n    t = input().strip()\n    if t and not t.startswith("#"):\n        print(t)`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nfor (int i = 0; i < n; i++) {\n    String t = sc.nextLine().trim();\n    if (t.length() > 0 && !t.startsWith("#")) System.out.println(t);\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').replace(/\\r/g, '').split('\\n');\nconst n = Number(lines[0]);\nfor (let i = 0; i < n; i++) {\n  const t = (lines[1 + i] || '').trim();\n  if (t && !t.startsWith('#')) console.log(t);\n}`,
    ),
    explanation: 'Filtering out blank and #-prefixed comment lines leaves only active configuration directives.',
    tests: [
      {input: '4\n# DB config\n\nhost=localhost\n  port=5432  ', expected: 'host=localhost\nport=5432'},
      {input: '3\n# a\n  \nkey=val', expected: 'key=val', hidden: true},
    ],
  },

  // =========================================================================
  // PART 9: CSV PROCESSING (#353–#356)
  // =========================================================================
  {
    id: 353,
    slug: 'io-csv-column-sum',
    title: 'CSV Column Sum by Header Name',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'DictReader Header Lookup',
    lecture: 76,
    difficulty: 'Easy',
    description:
      'Read target column name, N data rows, a CSV header row, and N CSV data rows. Sum all integer values under that column header.',
    inputFormat: 'Line 1: targetCol. Line 2: N. Line 3: header CSV. Next N lines: data rows.',
    outputFormat: 'Integer sum.',
    templates: makeTemplates(
      `col = input().strip()\nn = int(input().strip())\n`,
      `String col = sc.nextLine().trim();\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `col = input().strip()\nn = int(input().strip())\nheaders = input().strip().split(",")\nidx = headers.index(col)\ntotal = 0\nfor _ in range(n):\n    row = input().strip().split(",")\n    total += int(row[idx])\nprint(total)`,
      `String col = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\nString[] headers = sc.nextLine().trim().split(",");\nint idx = 0;\nfor (int i = 0; i < headers.length; i++) if (headers[i].equals(col)) idx = i;\nint total = 0;\nfor (int i = 0; i < n; i++) {\n    String[] row = sc.nextLine().trim().split(",");\n    total += Integer.parseInt(row[idx]);\n}\nSystem.out.println(total);`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst col = lines[0].trim();\nconst n = Number(lines[1]);\nconst headers = lines[2].trim().split(',');\nconst idx = headers.indexOf(col);\nlet total = 0;\nfor (let i = 0; i < n; i++) total += Number(lines[3 + i].trim().split(',')[idx]);\nconsole.log(total);`,
    ),
    explanation: 'Resolving column position from the header row avoids brittle hard-coded indices when CSV columns are reordered.',
    tests: [
      {input: 'qty\n3\nitem,qty,price\nPen,4,10\nBook,2,50\nBag,1,300', expected: '7'},
      {input: 'price\n2\nitem,price\nA,15\nB,25', expected: '40', hidden: true},
    ],
  },
  {
    id: 354,
    slug: 'io-csv-filter-dept',
    title: 'Filter CSV Rows by Department',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'CSV Row Filtering',
    lecture: 76,
    difficulty: 'Easy',
    description:
      'Read target department D and N CSV rows "name,dept,salary". Print matching employee names in order (one per line), or "NONE".',
    inputFormat: 'Line 1: D. Line 2: N. Next N lines: "name,dept,salary".',
    outputFormat: 'Matching names or "NONE".',
    templates: makeTemplates(
      `dept = input().strip()\nn = int(input().strip())\n`,
      `String dept = sc.nextLine().trim();\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `dept = input().strip()\nn = int(input().strip())\nout = []\nfor _ in range(n):\n    name, d, _ = input().strip().split(",")\n    if d == dept:\n        out.append(name)\nprint("\\n".join(out) if out else "NONE")`,
      `String dept = sc.nextLine().trim();\nint n = Integer.parseInt(sc.nextLine().trim());\nint found = 0;\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split(",");\n    if (p[1].equals(dept)) { System.out.println(p[0]); found++; }\n}\nif (found == 0) System.out.println("NONE");`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst dept = lines[0].trim();\nconst n = Number(lines[1]);\nconst out = [];\nfor (let i = 0; i < n; i++) {\n  const [name, d] = lines[2 + i].trim().split(',');\n  if (d === dept) out.push(name);\n}\nconsole.log(out.length ? out.join('\\n') : 'NONE');`,
    ),
    explanation: 'Row filtering selects only CSV records matching a target categorical column value.',
    tests: [
      {input: 'ENG\n3\nAsha,ENG,70000\nBen,HR,50000\nCara,ENG,80000', expected: 'Asha\nCara'},
      {input: 'OPS\n2\nAsha,ENG,70000\nBen,HR,50000', expected: 'NONE', hidden: true},
    ],
  },
  {
    id: 355,
    slug: 'io-csv-to-json-kv',
    title: 'Convert CSV Row to JSON Object String',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'CSV -> JSON Serialization',
    lecture: 77,
    difficulty: 'Easy',
    description:
      'Given a CSV row of "name,age,city", serialize it into a compact JSON string with exact key order: {"name":"<name>","age":<age>,"city":"<city>"}.',
    inputFormat: 'One line: "name,age,city".',
    outputFormat: 'Compact JSON object line.',
    templates: makeTemplates(
      `name, age, city = input().strip().split(",")\n`,
      `String[] p = sc.nextLine().trim().split(",");\n`,
      `const [name, age, city] = require('fs').readFileSync(0, 'utf8').trim().split(',');\n`,
    ),
    solutions: makeSolutions(
      `import json\nname, age, city = input().strip().split(",")\nprint(json.dumps({"name": name, "age": int(age), "city": city}, separators=(",", ":")))`,
      `String[] p = sc.nextLine().trim().split(",");\nSystem.out.println("{\\"name\\":\\"" + p[0] + "\\",\\"age\\":" + Integer.parseInt(p[1]) + ",\\"city\\":\\"" + p[2] + "\\"}");`,
      `const [name, age, city] = require('fs').readFileSync(0, 'utf8').trim().split(',');\nconsole.log(JSON.stringify({ name, age: Number(age), city }));`,
    ),
    explanation: 'Converting flat CSV rows into typed JSON objects preserves numeric types like age without quotes.',
    tests: [
      {input: 'Riya,21,Delhi', expected: '{"name":"Riya","age":21,"city":"Delhi"}'},
      {input: 'Sam,30,Pune', expected: '{"name":"Sam","age":30,"city":"Pune"}', hidden: true},
    ],
  },
  {
    id: 356,
    slug: 'io-csv-escape-commas',
    title: 'Join Values Safely Into CSV (Quoting Commas)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'CSV Processing',
    topic: 'CSV Writer Quoting',
    lecture: 77,
    difficulty: 'Easy',
    description:
      'Read N field strings (one per line). Format them into one CSV row, wrapping any field that contains a comma in double quotes.',
    inputFormat: 'Line 1: N. Next N lines: field values.',
    outputFormat: 'Single CSV row.',
    templates: makeTemplates(
      `n = int(input().strip())\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `n = int(input().strip())\nout = []\nfor _ in range(n):\n    f = input().strip()\n    out.append(f'"{f}"' if "," in f else f)\nprint(",".join(out))`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nString out = "";\nfor (int i = 0; i < n; i++) {\n    String f = sc.nextLine().trim();\n    if (f.indexOf(",") != -1) f = "\\"" + f + "\\"";\n    out += (i > 0 ? "," : "") + f;\n}\nSystem.out.println(out);`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = Number(lines[0]);\nconst out = [];\nfor (let i = 0; i < n; i++) {\n  const f = lines[1 + i].trim();\n  out.push(f.includes(',') ? \`"\${f}"\` : f);\n}\nconsole.log(out.join(','));`,
    ),
    explanation: 'Fields containing commas must be enclosed in double quotes so CSV parsers do not split them across columns.',
    tests: [
      {input: '3\nAlice\nBengaluru, KA\n95', expected: 'Alice,"Bengaluru, KA",95'},
      {input: '2\nBob\nMumbai', expected: 'Bob,Mumbai', hidden: true},
    ],
  },

  // =========================================================================
  // PART 9: JSON PROCESSING (#357–#359)
  // =========================================================================
  {
    id: 357,
    slug: 'io-json-nested-get',
    title: 'Read Field From JSON Object Safely',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'JSON Processing',
    topic: 'json.loads & Lookup',
    lecture: 77,
    difficulty: 'Easy',
    description:
      'Given a JSON object on line 1 and a key name on line 2, print the value for that key or "MISSING" if absent.',
    inputFormat: 'Line 1: valid flat JSON object. Line 2: key name.',
    outputFormat: 'Value string or "MISSING".',
    templates: makeTemplates(
      `import json\nd = json.loads(input().strip())\nk = input().strip()\n`,
      `String raw = sc.nextLine().trim();\nString key = sc.nextLine().trim();\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: {
      python: `import json\nd = json.loads(input().strip())\nk = input().strip()\nprint(d[k] if k in d else "MISSING")`,
      java: makeJavaWithHelpers(
        `static String getJsonVal(String json, String key) {\n    String tok = "\\"" + key + "\\"";\n    int idx = json.indexOf(tok);\n    if (idx == -1) return "MISSING";\n    int s = json.indexOf(":", idx) + 1;\n    while (s < json.length() && json.charAt(s) == ' ') s++;\n    if (json.charAt(s) == '"') return json.substring(s + 1, json.indexOf('"', s + 1));\n    int e = s;\n    while (e < json.length() && json.charAt(e) != ',' && json.charAt(e) != '}') e++;\n    return json.substring(s, e).trim();\n}`,
        `String raw = sc.nextLine().trim();\nString key = sc.nextLine().trim();\nSystem.out.println(getJsonVal(raw, key));`,
      ),
      javascript: `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst d = JSON.parse(lines[0].trim());\nconst k = lines[1].trim();\nconsole.log(Object.prototype.hasOwnProperty.call(d, k) ? d[k] : 'MISSING');`,
    },
    explanation: 'Checking key existence before access prevents KeyError/undefined bugs on optional JSON attributes.',
    tests: [
      {input: '{"host":"db.local","port":5432}\nport', expected: '5432'},
      {input: '{"host":"db.local"}\ntimeout', expected: 'MISSING', hidden: true},
    ],
  },
  {
    id: 358,
    slug: 'io-json-sum-array',
    title: 'Sum Integer JSON Array',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'JSON Processing',
    topic: 'JSON Array Parsing',
    lecture: 77,
    difficulty: 'Easy',
    description:
      'Parse a JSON integer array like "[10, 20, -5]" and print the sum of its elements.',
    inputFormat: 'One line: JSON array of integers.',
    outputFormat: 'Integer sum.',
    templates: makeTemplates(
      `import json\narr = json.loads(input().strip())\n`,
      `String raw = sc.nextLine().trim();\n`,
      `const arr = JSON.parse(require('fs').readFileSync(0, 'utf8').trim());\n`,
    ),
    solutions: makeSolutions(
      `import json\narr = json.loads(input().strip())\nprint(sum(arr))`,
      `String raw = sc.nextLine().trim();\nString inner = raw.substring(1, raw.length() - 1).trim();\nint s = 0;\nif (inner.length() > 0) {\n    String[] p = inner.split(",");\n    for (int i = 0; i < p.length; i++) s += Integer.parseInt(p[i].trim());\n}\nSystem.out.println(s);`,
      `const arr = JSON.parse(require('fs').readFileSync(0, 'utf8').trim());\nconsole.log(arr.reduce((a, b) => a + b, 0));`,
    ),
    explanation: 'JSON arrays deserialize straight into native lists/arrays ready for numeric aggregation.',
    tests: [
      {input: '[10, 20, -5, 15]', expected: '40'},
      {input: '[]', expected: '0', hidden: true},
    ],
  },
  {
    id: 359,
    slug: 'io-json-build-record',
    title: 'Serialize Key=Value Lines to JSON',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'JSON Processing',
    topic: 'json.dumps Serialization',
    lecture: 77,
    difficulty: 'Easy',
    description:
      'Read N lines of "key=value" strings and output a compact JSON object sorted by key.',
    inputFormat: 'Line 1: N. Next N lines: "key=value".',
    outputFormat: 'Sorted compact JSON object.',
    templates: makeTemplates(
      `import json\nn = int(input().strip())\n`,
      `int n = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `import json\nn = int(input().strip())\nd = {}\nfor _ in range(n):\n    k, v = input().strip().split("=")\n    d[k] = v\nparts = []\nfor k in sorted(d.keys()):\n    parts.append('"' + k + '":"' + d[k] + '"')\nprint("{" + ",".join(parts) + "}")`,
      `int n = Integer.parseInt(sc.nextLine().trim());\nString[] ks = new String[n];\nString[] vs = new String[n];\nfor (int i = 0; i < n; i++) {\n    String[] p = sc.nextLine().trim().split("=");\n    ks[i] = p[0]; vs[i] = p[1];\n}\nfor (int i = 0; i < n; i++) {\n    for (int j = i + 1; j < n; j++) {\n        if (ks[j].compareTo(ks[i]) < 0) {\n            String tk = ks[i]; ks[i] = ks[j]; ks[j] = tk;\n            String tv = vs[i]; vs[i] = vs[j]; vs[j] = tv;\n        }\n    }\n}\nString out = "{";\nfor (int i = 0; i < n; i++) {\n    out += (i > 0 ? "," : "") + "\\"" + ks[i] + "\\":\\"" + vs[i] + "\\"";\n}\nSystem.out.println(out + "}");`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst n = Number(lines[0]);\nconst d = {};\nfor (let i = 0; i < n; i++) { const [k, v] = lines[1 + i].trim().split('='); d[k] = v; }\nconst sorted = {};\nfor (const k of Object.keys(d).sort()) sorted[k] = d[k];\nconsole.log(JSON.stringify(sorted));`,
    ),
    explanation: 'Sorting keys before JSON serialization produces deterministic output useful for caching and snapshot tests.',
    tests: [
      {input: '2\nenv=prod\napp=codelab', expected: '{"app":"codelab","env":"prod"}'},
      {input: '2\nz=last\na=first', expected: '{"a":"first","z":"last"}', hidden: true},
    ],
  },

  // =========================================================================
  // PART 9: CONTEXT & SEEK (#360–#362)
  // =========================================================================
  {
    id: 360,
    slug: 'io-ctx-resource-lifecycle',
    title: 'Context Manager (with) Open/Use/Close Guarantee',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'Context & Seek',
    topic: 'with Statement Lifecycle',
    lecture: 78,
    difficulty: 'Easy',
    description:
      'Simulate a context manager operating on a resource: always print "OPEN", then either "OK: <val>" or "ERR: <reason>" (if input is "FAIL"), and ALWAYS finish by printing "CLOSE".',
    inputFormat: 'One line: payload string (or "FAIL").',
    outputFormat: 'Three lines: OPEN, status, CLOSE.',
    templates: makeTemplates(
      `msg = input().strip()\n`,
      `String msg = sc.nextLine().trim();\n`,
      `const msg = require('fs').readFileSync(0, 'utf8').trim();\n`,
    ),
    solutions: makeSolutions(
      `msg = input().strip()\nprint("OPEN")\ntry:\n    if msg == "FAIL":\n        raise ValueError("ABORTED")\n    print(f"OK: {msg}")\nexcept ValueError as e:\n    print(f"ERR: {str(e)}")\nfinally:\n    print("CLOSE")`,
      `String msg = sc.nextLine().trim();\nSystem.out.println("OPEN");\ntry {\n    if (msg.equals("FAIL")) throw new IllegalStateException("ABORTED");\n    System.out.println("OK: " + msg);\n} catch (IllegalStateException e) {\n    System.out.println("ERR: " + e.getMessage());\n} finally {\n    System.out.println("CLOSE");\n}`,
      `const msg = require('fs').readFileSync(0, 'utf8').trim();\nconsole.log('OPEN');\ntry {\n  if (msg === 'FAIL') throw new Error('ABORTED');\n  console.log(\`OK: \${msg}\`);\n} catch (e) {\n  console.log(\`ERR: \${e.message}\`);\n} finally {\n  console.log('CLOSE');\n}`,
    ),
    explanation: 'Context managers (with / try-with-resources / finally) guarantee cleanup even when an exception aborts processing.',
    tests: [
      {input: 'data.csv', expected: 'OPEN\nOK: data.csv\nCLOSE'},
      {input: 'FAIL', expected: 'OPEN\nERR: ABORTED\nCLOSE', hidden: true},
    ],
  },
  {
    id: 361,
    slug: 'io-ctx-seek-tell-cursor',
    title: 'File Cursor Navigation (seek, read, tell)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'Context & Seek',
    topic: 'seek() & tell() Simulation',
    lecture: 78,
    difficulty: 'Medium',
    description:
      'Simulate a cursor over string S starting at position 0. Handle Q commands: "SEEK <pos>" (clamp to 0..len(S)), "READ <k>" (prints next k chars and advances cursor), "TELL" (prints cursor position).',
    inputFormat: 'Line 1: S. Line 2: Q. Next Q lines: commands.',
    outputFormat: 'One output line per READ and TELL.',
    templates: makeTemplates(
      `s = input().strip()\nq = int(input().strip())\n`,
      `String s = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `s = input().strip()\nq = int(input().strip())\npos = 0\nfor _ in range(q):\n    p = input().split()\n    if p[0] == "SEEK":\n        pos = max(0, min(len(s), int(p[1])))\n    elif p[0] == "READ":\n        k = int(p[1])\n        end = min(len(s), pos + k)\n        print(s[pos:end])\n        pos = end\n    elif p[0] == "TELL":\n        print(pos)`,
      `String s = sc.nextLine().trim();\nint q = Integer.parseInt(sc.nextLine().trim());\nint pos = 0;\nfor (int i = 0; i < q; i++) {\n    String[] p = sc.nextLine().trim().split("\\\\s+");\n    if (p[0].equals("SEEK")) {\n        pos = Math.max(0, Math.min(s.length(), Integer.parseInt(p[1])));\n    } else if (p[0].equals("READ")) {\n        int k = Integer.parseInt(p[1]);\n        int end = Math.min(s.length(), pos + k);\n        System.out.println(s.substring(pos, end));\n        pos = end;\n    } else if (p[0].equals("TELL")) {\n        System.out.println(pos);\n    }\n}`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst s = lines[0].trim();\nconst q = Number(lines[1]);\nlet pos = 0;\nfor (let i = 0; i < q; i++) {\n  const p = lines[2 + i].trim().split(/\\s+/);\n  if (p[0] === 'SEEK') pos = Math.max(0, Math.min(s.length, Number(p[1])));\n  else if (p[0] === 'READ') { const end = Math.min(s.length, pos + Number(p[1])); console.log(s.slice(pos, end)); pos = end; }\n  else if (p[0] === 'TELL') console.log(pos);\n}`,
    ),
    explanation: 'seek() repositions the file offset, read(k) advances it by up to k bytes, and tell() reports the current offset.',
    tests: [
      {input: 'ABCDEFGHIJ\n4\nREAD 3\nTELL\nSEEK 6\nREAD 2', expected: 'ABC\n3\nGH'},
      {input: 'HELLO\n2\nSEEK 10\nTELL', expected: '5', hidden: true},
    ],
  },
  {
    id: 362,
    slug: 'io-ctx-tail-n-lines',
    title: 'Read Last K Lines (File tail -n)',
    kind: 'WRITE',
    section: 'FILES_IO',
    module: 'Context & Seek',
    topic: 'File Tail Navigation',
    lecture: 79,
    difficulty: 'Easy',
    description:
      'Given N file lines and integer K, print only the last K lines in order (or all N lines if K >= N).',
    inputFormat: 'Line 1: N K. Next N lines: file lines.',
    outputFormat: 'Last min(K, N) lines.',
    templates: makeTemplates(
      `n, k = map(int, input().split())\n`,
      `int n = sc.nextInt(), k = sc.nextInt();\n`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\n`,
    ),
    solutions: makeSolutions(
      `n, k = map(int, input().split())\narr = [input() for _ in range(n)]\nstart = max(0, n - k)\nfor line in arr[start:]:\n    print(line)`,
      `int n = sc.nextInt(), k = sc.nextInt();\nsc.nextLine();\nString[] arr = new String[n];\nfor (int i = 0; i < n; i++) arr[i] = sc.nextLine();\nint start = Math.max(0, n - k);\nfor (int i = start; i < n; i++) System.out.println(arr[i]);`,
      `const lines = require('fs').readFileSync(0, 'utf8').trim().split('\\n');\nconst [n, k] = lines[0].trim().split(/\\s+/).map(Number);\nconst start = Math.max(0, n - k);\nfor (let i = start; i < n; i++) console.log(lines[1 + i]);`,
    ),
    explanation: 'Slicing from max(0, N - K) retrieves the trailing K records safely even for short files.',
    tests: [
      {input: '4 2\nline1\nline2\nline3\nline4', expected: 'line3\nline4'},
      {input: '2 5\na\nb', expected: 'a\nb', hidden: true},
    ],
  },
];
