import type {Language, RunExecution} from '../types/problem';

function normalizeOutput(s: string): string {
  return s
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .trimEnd();
}

export function outputsMatch(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected);
}

export function formatNormalizedOutput(s: string): string {
  return normalizeOutput(s);
}

const MAX_STEPS = 250000;

/* ============================================================
   JAVASCRIPT RUNNER
   ============================================================ */
function runJavaScript(code: string, stdin: string): RunExecution {
  const start = performance.now();
  const output: string[] = [];
  const rawLines = stdin.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let lineIdx = 0;

  const consoleMock = {
    log: (...args: unknown[]) => {
      output.push(args.map((a) => (a === null ? 'null' : a === undefined ? 'undefined' : typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '));
    },
    error: (...args: unknown[]) => {
      output.push(args.map(String).join(' '));
    },
    warn: (...args: unknown[]) => {
      output.push(args.map(String).join(' '));
    },
  };

  const fsMock = {
    readFileSync: (_fd?: unknown, _enc?: unknown) => stdin,
  };

  const requireMock = (mod: string) => {
    if (mod === 'fs' || mod === 'node:fs') return fsMock;
    throw new Error(`Module '${mod}' is not available in the browser sandbox.`);
  };

  const processMock = {
    stdout: {
      write: (s: unknown) => {
        const text = String(s);
        if (output.length === 0) output.push(text);
        else output[output.length - 1] += text;
      },
    },
    stdin: {
      readFileSync: () => stdin,
    },
  };

  const inputFn = () => (lineIdx < rawLines.length ? rawLines[lineIdx++] : '');
  const readAllFn = () => stdin;

  let stepCount = 0;
  const __guard = () => {
    if (++stepCount > MAX_STEPS) throw new Error('Execution timed out (possible infinite loop).');
  };

  // Inject lightweight loop guard outside string literals / comments
  const guarded = injectLoopGuard(code);

  try {
    // Merge stdout.write chunks with console.log lines accurately
    const linesBuf: string[] = [];
    let currentLine = '';
    const smartConsole = {
      log: (...args: unknown[]) => {
        const line = args
          .map((a) =>
            a === null
              ? 'null'
              : a === undefined
                ? 'undefined'
                : typeof a === 'object'
                  ? JSON.stringify(a)
                  : String(a),
          )
          .join(' ');
        linesBuf.push(currentLine + line);
        currentLine = '';
      },
      error: consoleMock.error,
      warn: consoleMock.warn,
    };
    const smartProcess = {
      stdout: {
        write: (s: unknown) => {
          const text = String(s);
          const parts = text.split('\n');
          for (let i = 0; i < parts.length - 1; i++) {
            linesBuf.push(currentLine + parts[i]);
            currentLine = '';
          }
          currentLine += parts[parts.length - 1];
        },
      },
      stdin: processMock.stdin,
    };

    const fn = new Function(
      'console',
      'require',
      'process',
      'input',
      'readline',
      'readAll',
      '__STDIN__',
      '__guard',
      `"use strict";\n${guarded}`,
    );
    fn(smartConsole, requireMock, smartProcess, inputFn, inputFn, readAllFn, stdin, __guard);
    if (currentLine.length > 0) linesBuf.push(currentLine);

    return {
      stdout: linesBuf.join('\n'),
      elapsedMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      stdout: output.join('\n'),
      error: err instanceof Error ? err.message : String(err),
      elapsedMs: Math.round(performance.now() - start),
    };
  }
}

function injectLoopGuard(src: string): string {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    // Strings
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      out += ch;
      i++;
      while (i < src.length) {
        out += src[i];
        if (src[i] === '\\' && i + 1 < src.length) {
          out += src[i + 1];
          i += 2;
          continue;
        }
        if (src[i] === quote) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    // Line comment
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') out += src[i++];
      continue;
    }
    // Block comment
    if (ch === '/' && src[i + 1] === '*') {
      out += '/*';
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) out += src[i++];
      if (i < src.length) {
        out += '*/';
        i += 2;
      }
      continue;
    }
    // Loop header: while (...) { or for (...) {
    if (
      (src.startsWith('while', i) && !isIdChar(src[i - 1]) && !isIdChar(src[i + 5])) ||
      (src.startsWith('for', i) && !isIdChar(src[i - 1]) && !isIdChar(src[i + 3]))
    ) {
      const kw = src.startsWith('while', i) ? 'while' : 'for';
      let j = i + kw.length;
      while (j < src.length && /\s/.test(src[j])) j++;
      if (src[j] === '(') {
        const closeParen = findMatchingParen(src, j);
        if (closeParen !== -1) {
          let k = closeParen + 1;
          while (k < src.length && /\s/.test(src[k])) k++;
          if (src[k] === '{') {
            out += src.slice(i, k + 1) + ' __guard();';
            i = k + 1;
            continue;
          }
        }
      }
    }
    out += ch;
    i++;
  }
  return out;
}

function isIdChar(c: string | undefined): boolean {
  return !!c && /[A-Za-z0-9_$]/.test(c);
}

function findMatchingParen(src: string, openIdx: number): number {
  let depth = 0;
  let i = openIdx;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch;
      i++;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(') depth++;
    else if (ch === ')') {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

/* ============================================================
   PYTHON RUNNER (Offline Client-Side Transpiler)
   ============================================================ */
function splitTopLevel(expr: string, sep = ','): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if (ch === '"' || ch === "'") {
      const triple = expr.slice(i, i + 3) === ch.repeat(3);
      const q = triple ? ch.repeat(3) : ch;
      cur += q;
      i += q.length;
      while (i < expr.length) {
        if (expr[i] === '\\' && i + 1 < expr.length) {
          cur += expr.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (expr.slice(i, i + q.length) === q) {
          cur += q;
          i += q.length;
          break;
        }
        cur += expr[i++];
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (depth === 0 && ch === sep) {
      parts.push(cur.trim());
      cur = '';
      i++;
      continue;
    }
    cur += ch;
    i++;
  }
  if (cur.trim().length > 0) parts.push(cur.trim());
  return parts;
}

function stripPyComment(line: string): string {
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '"' || ch === "'") {
      const q = line.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (line.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '#') return line.slice(0, i);
    i++;
  }
  return line;
}

function joinLogicalLines(code: string): Array<{indent: number; text: string}> {
  const rawLines = code.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  const result: Array<{indent: number; text: string}> = [];
  let buf = '';
  let bufIndent = 0;
  let parenDepth = 0;

  for (const raw of rawLines) {
    const expanded = raw.replace(/\t/g, '    ');
    const withoutComment = stripPyComment(expanded);
    const trimmed = withoutComment.trim();

    if (parenDepth === 0) {
      if (trimmed.length === 0) continue;
      bufIndent = withoutComment.match(/^ */)?.[0].length ?? 0;
      buf = trimmed;
    } else {
      buf += ' ' + trimmed;
    }

    // Track bracket depth outside strings
    let i = 0;
    while (i < withoutComment.length) {
      const ch = withoutComment[i];
      if (ch === '"' || ch === "'") {
        const q = withoutComment.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
        i += q.length;
        while (i < withoutComment.length) {
          if (withoutComment[i] === '\\') {
            i += 2;
            continue;
          }
          if (withoutComment.slice(i, i + q.length) === q) {
            i += q.length;
            break;
          }
          i++;
        }
        continue;
      }
      if (ch === '(' || ch === '[' || ch === '{') parenDepth++;
      else if (ch === ')' || ch === ']' || ch === '}') parenDepth = Math.max(0, parenDepth - 1);
      i++;
    }

    if (parenDepth === 0 && buf.length > 0) {
      result.push({indent: bufIndent, text: buf});
      buf = '';
    }
  }
  if (buf.trim().length > 0) result.push({indent: bufIndent, text: buf.trim()});
  return result;
}

function findTopLevelColon(line: string): number {
  let depth = 0;
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '"' || ch === "'") {
      const q = line.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (line.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0 && ch === ':') return i;
    i++;
  }
  return -1;
}

function findTopLevelAssign(line: string): {op: string; idx: number} | null {
  let depth = 0;
  let i = 0;
  while (i < line.length) {
    const ch = line[i];
    if (ch === '"' || ch === "'") {
      const q = line.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < line.length) {
        if (line[i] === '\\') {
          i += 2;
          continue;
        }
        if (line.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0) {
      const three = line.slice(i, i + 3);
      if (['//=', '**=', '<<=', '>>='].includes(three)) return {op: three, idx: i};
      const two = line.slice(i, i + 2);
      if (['==', '!=', '<=', '>='].includes(two)) {
        i += 2;
        continue;
      }
      if (['+=', '-=', '*=', '/=', '%=', '&=', '|=', '^='].includes(two)) return {op: two, idx: i};
      if (ch === '=' && line[i + 1] !== '=') return {op: '=', idx: i};
    }
    i++;
  }
  return null;
}

function translatePyFString(rawContent: string): string {
  let out = '`';
  let i = 0;
  while (i < rawContent.length) {
    if (rawContent[i] === '{' && rawContent[i + 1] === '{') {
      out += '{';
      i += 2;
      continue;
    }
    if (rawContent[i] === '}' && rawContent[i + 1] === '}') {
      out += '}';
      i += 2;
      continue;
    }
    if (rawContent[i] === '{') {
      let depth = 1;
      let j = i + 1;
      while (j < rawContent.length && depth > 0) {
        if (rawContent[j] === '{') depth++;
        else if (rawContent[j] === '}') depth--;
        if (depth > 0) j++;
      }
      const inner = rawContent.slice(i + 1, j);
      const colonIdx = findTopLevelColon(inner);
      if (colonIdx !== -1) {
        const expr = inner.slice(0, colonIdx).trim();
        const spec = inner.slice(colonIdx + 1).trim();
        out += '${__pyFormat(' + translatePyExpr(expr) + ',' + JSON.stringify(spec) + ')}';
      } else {
        out += '${__pyStr(' + translatePyExpr(inner.trim()) + ')}';
      }
      i = j + 1;
      continue;
    }
    if (rawContent[i] === '`' || rawContent[i] === '$') {
      out += '\\' + rawContent[i++];
      continue;
    }
    if (rawContent[i] === '\\' && i + 1 < rawContent.length) {
      out += rawContent[i] + rawContent[i + 1];
      i += 2;
      continue;
    }
    out += rawContent[i++];
  }
  return out + '`';
}

function translatePyExpr(expr: string): string {
  const s = expr.trim();
  if (!s) return '';

  // Handle Python conditional expression: A if COND else B (top-level)
  const ternary = findTopLevelIfElse(s);
  if (ternary) {
    return `(__pyBool(${translatePyExpr(ternary.cond)}) ? (${translatePyExpr(ternary.trueExpr)}) : (${translatePyExpr(ternary.falseExpr)}))`;
  }

  // Handle list comprehension: [expr for target in iter (if cond)?]
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    const comp = parsePyComprehension(inner);
    if (comp) {
      const iterExpr = translatePyExpr(comp.iter);
      const condPart = comp.cond ? `if (!__pyBool(${translatePyExpr(comp.cond)})) continue; ` : '';
      const targetBind = comp.target.includes(',')
        ? `const [${comp.target}] = __it;`
        : `const ${comp.target} = __it;`;
      return `(() => { const __r = []; for (const __it of __pyIter(${iterExpr})) { ${targetBind} ${condPart}__r.push(${translatePyExpr(comp.body)}); } return __r; })()`;
    }
    // Check if generator-like not present, normal list literal
    const elems = splitTopLevel(inner).map((e) => translatePyExpr(e));
    return `[${elems.join(', ')}]`;
  }

  // Handle generator expression passed to sum/any/all/min/max/join/list/set/tuple
  const callMatch = s.match(/^([A-Za-z_][A-Za-z0-9_]*)\(([\s\S]*)\)$/);
  if (callMatch && isBalancedWrap(s, callMatch[1].length)) {
    const fnName = callMatch[1];
    const argStr = callMatch[2].trim();
    const comp = parsePyComprehension(argStr);
    if (comp) {
      const iterExpr = translatePyExpr(comp.iter);
      const condPart = comp.cond ? `if (!__pyBool(${translatePyExpr(comp.cond)})) continue; ` : '';
      const targetBind = comp.target.includes(',')
        ? `const [${comp.target}] = __it;`
        : `const ${comp.target} = __it;`;
      const arrExpr = `(() => { const __r = []; for (const __it of __pyIter(${iterExpr})) { ${targetBind} ${condPart}__r.push(${translatePyExpr(comp.body)}); } return __r; })()`;
      return translatePyCall(fnName, [arrExpr], {});
    }
  }

  // Handle .join(gen_expr) only when the whole expression is obj.join(...)
  const joinDotIdx = s.indexOf('.join(');
  if (joinDotIdx > 0 && isBalancedWrap(s, joinDotIdx + 5)) {
    const objRaw = s.slice(0, joinDotIdx).trim();
    const argRaw = s.slice(joinDotIdx + 6, -1).trim();
    const comp = parsePyComprehension(argRaw);
    if (comp) {
      const iterExpr = translatePyExpr(comp.iter);
      const condPart = comp.cond ? `if (!__pyBool(${translatePyExpr(comp.cond)})) continue; ` : '';
      const targetBind = comp.target.includes(',')
        ? `const [${comp.target}] = __it;`
        : `const ${comp.target} = __it;`;
      const arrExpr = `(() => { const __r = []; for (const __it of __pyIter(${iterExpr})) { ${targetBind} ${condPart}__r.push(${translatePyExpr(comp.body)}); } return __r; })()`;
      return `Array.from(${arrExpr}).map(__pyStr).join(${translatePyExpr(objRaw)})`;
    }
  }

  // Boolean operators: or, and, not (lowest precedence)
  const orParts = splitByKeywordOp(s, 'or');
  if (orParts.length > 1) {
    return orParts
      .map((p) => `(${translatePyExpr(p)})`)
      .reduce((a, b) => `((__pyBool(${a})) ? (${a}) : (${b}))`);
  }
  const andParts = splitByKeywordOp(s, 'and');
  if (andParts.length > 1) {
    return andParts
      .map((p) => `(${translatePyExpr(p)})`)
      .reduce((a, b) => `((__pyBool(${a})) ? (${b}) : (${a}))`);
  }
  if (/^not\s+/.test(s)) {
    return `(!__pyBool(${translatePyExpr(s.replace(/^not\s+/, ''))}))`;
  }

  // Chained comparisons (supports ==, !=, <=, >=, <, >, in, not in, is, is not)
  const cmpParts = splitComparisons(s);
  if (cmpParts && cmpParts.ops.length >= 1) {
    const pieces: string[] = [];
    for (let i = 0; i < cmpParts.ops.length; i++) {
      const l = translatePyExpr(cmpParts.terms[i]);
      const r = translatePyExpr(cmpParts.terms[i + 1]);
      const op = cmpParts.ops[i];
      if (op === 'in') pieces.push(`__pyIn(${l}, ${r})`);
      else if (op === 'not in') pieces.push(`(!__pyIn(${l}, ${r}))`);
      else if (op === 'is') pieces.push(`(${l} === ${r})`);
      else if (op === 'is not') pieces.push(`(${l} !== ${r})`);
      else if (op === '==') pieces.push(`__pyEq(${l}, ${r})`);
      else if (op === '!=') pieces.push(`(!__pyEq(${l}, ${r}))`);
      else pieces.push(`(${l} ${op} ${r})`);
    }
    return pieces.length === 1 ? pieces[0] : `(${pieces.join(' && ')})`;
  }

  // Tokenize expression for literals, calls, indexing, slicing, binary operators
  return translatePyArith(s);
}

function findTopLevelIfElse(s: string): {trueExpr: string; cond: string; falseExpr: string} | null {
  let depth = 0;
  let ifIdx = -1;
  let elseIdx = -1;
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = s.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2;
          continue;
        }
        if (s.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0) {
      if (ifIdx === -1 && s.startsWith('if', i) && !isIdChar(s[i - 1]) && !isIdChar(s[i + 2])) {
        ifIdx = i;
        i += 2;
        continue;
      }
      if (ifIdx !== -1 && s.startsWith('else', i) && !isIdChar(s[i - 1]) && !isIdChar(s[i + 4])) {
        elseIdx = i;
        break;
      }
    }
    i++;
  }
  if (ifIdx !== -1 && elseIdx !== -1) {
    return {
      trueExpr: s.slice(0, ifIdx).trim(),
      cond: s.slice(ifIdx + 2, elseIdx).trim(),
      falseExpr: s.slice(elseIdx + 4).trim(),
    };
  }
  return null;
}

function parsePyComprehension(inner: string): {body: string; target: string; iter: string; cond?: string} | null {
  let depth = 0;
  let forIdx = -1;
  let inIdx = -1;
  let ifIdx = -1;
  let i = 0;
  while (i < inner.length) {
    const ch = inner[i];
    if (ch === '"' || ch === "'") {
      const q = inner.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < inner.length) {
        if (inner[i] === '\\') {
          i += 2;
          continue;
        }
        if (inner.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0) {
      if (forIdx === -1 && inner.startsWith('for', i) && !isIdChar(inner[i - 1]) && !isIdChar(inner[i + 3])) {
        forIdx = i;
        i += 3;
        continue;
      }
      if (forIdx !== -1 && inIdx === -1 && inner.startsWith('in', i) && !isIdChar(inner[i - 1]) && !isIdChar(inner[i + 2])) {
        inIdx = i;
        i += 2;
        continue;
      }
      if (inIdx !== -1 && ifIdx === -1 && inner.startsWith('if', i) && !isIdChar(inner[i - 1]) && !isIdChar(inner[i + 2])) {
        ifIdx = i;
        break;
      }
    }
    i++;
  }
  if (forIdx === -1 || inIdx === -1) return null;
  const body = inner.slice(0, forIdx).trim();
  const target = inner.slice(forIdx + 3, inIdx).trim();
  // Avoid matching `else` inside ternary expression before `for`
  if (/\belse\b/.test(body) && !/\bif\b/.test(body)) return null;
  const iter = (ifIdx !== -1 ? inner.slice(inIdx + 2, ifIdx) : inner.slice(inIdx + 2)).trim();
  const cond = ifIdx !== -1 ? inner.slice(ifIdx + 2).trim() : undefined;
  if (!body || !target || !iter) return null;
  return {body, target, iter, cond};
}

function isBalancedWrap(s: string, openIdx: number): boolean {
  if (s[openIdx] !== '(') return false;
  return findMatchingParen(s, openIdx) === s.length - 1;
}

function splitByKeywordOp(s: string, kw: 'and' | 'or'): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = s.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      cur += q;
      i += q.length;
      while (i < s.length) {
        if (s[i] === '\\' && i + 1 < s.length) {
          cur += s.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (s.slice(i, i + q.length) === q) {
          cur += q;
          i += q.length;
          break;
        }
        cur += s[i++];
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (depth === 0 && s.startsWith(kw, i) && !isIdChar(s[i - 1]) && !isIdChar(s[i + kw.length])) {
      parts.push(cur.trim());
      cur = '';
      i += kw.length;
      continue;
    }
    cur += s[i++];
  }
  parts.push(cur.trim());
  return parts;
}

function splitComparisons(s: string): {terms: string[]; ops: string[]} | null {
  const terms: string[] = [];
  const ops: string[] = [];
  let cur = '';
  let depth = 0;
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = s.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      cur += q;
      i += q.length;
      while (i < s.length) {
        if (s[i] === '\\' && i + 1 < s.length) {
          cur += s.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (s.slice(i, i + q.length) === q) {
          cur += q;
          i += q.length;
          break;
        }
        cur += s[i++];
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    if (depth === 0) {
      const two = s.slice(i, i + 2);
      if (['==', '!=', '<=', '>='].includes(two)) {
        terms.push(cur.trim());
        ops.push(two);
        cur = '';
        i += 2;
        continue;
      }
      if ((ch === '<' && s[i + 1] !== '<') || (ch === '>' && s[i + 1] !== '>')) {
        terms.push(cur.trim());
        ops.push(ch);
        cur = '';
        i += 1;
        continue;
      }
      if (s.startsWith('<<', i) || s.startsWith('>>', i)) {
        cur += s.slice(i, i + 2);
        i += 2;
        continue;
      }
      if (!isIdChar(s[i - 1])) {
        const rest = s.slice(i);
        const m = rest.match(/^(not\s+in|is\s+not|in|is)\b/);
        if (m) {
          terms.push(cur.trim());
          ops.push(m[1].replace(/\s+/g, ' '));
          cur = '';
          i += m[0].length;
          continue;
        }
      }
    }
    cur += s[i++];
  }
  if (ops.length === 0) return null;
  terms.push(cur.trim());
  return {terms, ops};
}

function splitBinaryTop(s: string, ops: string[]): {left: string; op: string; right: string} | null {
  let depth = 0;
  let lastIdx = -1;
  let lastOp = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = s.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2;
          continue;
        }
        if (s.slice(i, i + q.length) === q) {
          i += q.length;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0) {
      for (const op of ops) {
        if (s.startsWith(op, i)) {
          // Skip unary +/- or ** inside *
          if (op === '*' && (s[i + 1] === '*' || s[i - 1] === '*')) continue;
          if (op === '/' && (s[i + 1] === '/' || s[i - 1] === '/')) continue;
          if (op === '<' && s[i + 1] === '<') continue;
          if (op === '>' && s[i + 1] === '>') continue;
          if ((op === '+' || op === '-') && i === 0) continue;
          if (op === '+' || op === '-') {
            const prev = s.slice(0, i).trimEnd();
            const lastCh = prev[prev.length - 1];
            if (!prev || ['(', '[', '{', ',', '+', '-', '*', '/', '%', '&', '|', '^', '~', 'e', 'E'].includes(lastCh) && (lastCh !== 'e' && lastCh !== 'E' || !/\d/.test(prev[prev.length - 2] ?? ''))) {
              // likely unary sign
              if (!lastCh || ['(', '[', '{', ',', '+', '-', '*', '/', '%', '&', '|', '^', '~'].includes(lastCh)) {
                continue;
              }
            }
          }
          lastIdx = i;
          lastOp = op;
          i += op.length - 1;
          break;
        }
      }
    }
    i++;
  }
  if (lastIdx === -1) return null;
  const left = s.slice(0, lastIdx).trim();
  const right = s.slice(lastIdx + lastOp.length).trim();
  if (!left || !right) return null;
  return {left, op: lastOp, right};
}

function translatePyArith(raw: string): string {
  const s = raw.trim();
  if (!s) return '';

  // Bitwise |
  const bitOr = splitBinaryTop(s, ['|']);
  if (bitOr) return `(${translatePyArith(bitOr.left)} | ${translatePyArith(bitOr.right)})`;
  // Bitwise ^
  const bitXor = splitBinaryTop(s, ['^']);
  if (bitXor) return `(${translatePyArith(bitXor.left)} ^ ${translatePyArith(bitXor.right)})`;
  // Bitwise &
  const bitAnd = splitBinaryTop(s, ['&']);
  if (bitAnd) return `(${translatePyArith(bitAnd.left)} & ${translatePyArith(bitAnd.right)})`;
  // Shifts << >>
  const shift = splitBinaryTop(s, ['<<', '>>']);
  if (shift) return `__pyShift(${translatePyArith(shift.left)}, ${translatePyArith(shift.right)}, ${JSON.stringify(shift.op)})`;
  // + -
  const addSub = splitBinaryTop(s, ['+', '-']);
  if (addSub) {
    if (addSub.op === '+') return `__pyAdd(${translatePyArith(addSub.left)}, ${translatePyArith(addSub.right)})`;
    return `(${translatePyArith(addSub.left)} - ${translatePyArith(addSub.right)})`;
  }
  // * / // %
  const mulDiv = splitBinaryTop(s, ['//', '*', '/', '%']);
  if (mulDiv) {
    if (mulDiv.op === '//') return `__pyFloorDiv(${translatePyArith(mulDiv.left)}, ${translatePyArith(mulDiv.right)})`;
    if (mulDiv.op === '%') return `__pyMod(${translatePyArith(mulDiv.left)}, ${translatePyArith(mulDiv.right)})`;
    if (mulDiv.op === '*') return `__pyMul(${translatePyArith(mulDiv.left)}, ${translatePyArith(mulDiv.right)})`;
    return `(${translatePyArith(mulDiv.left)} / ${translatePyArith(mulDiv.right)})`;
  }
  // Unary ~ + -
  if (s[0] === '~') return `(~(${translatePyArith(s.slice(1))}))`;
  if (s[0] === '-') return `(-(${translatePyArith(s.slice(1))}))`;
  if (s[0] === '+') return `(+(${translatePyArith(s.slice(1))}))`;

  // Power ** (right-associative)
  const powSplit = splitBinaryTop(s, ['**']);
  if (powSplit) return `(${translatePyArith(powSplit.left)} ** ${translatePyArith(powSplit.right)})`;

  // Atom / postfix (calls, indexing, slicing, attributes)
  return translatePyPostfix(s);
}

function translatePyPostfix(s: string): string {
  // Literals
  if (s === 'True') return 'true';
  if (s === 'False') return 'false';
  if (s === 'None') return 'null';
  if (/^\d+(\.\d+)?([eE][+-]?\d+)?$/.test(s)) return s;

  // f-string
  if (/^[fF](["'])/.test(s)) {
    const qChar = s[1];
    const q = s.slice(1, 4) === qChar.repeat(3) ? qChar.repeat(3) : qChar;
    if (s.endsWith(q) && s.length >= 1 + 2 * q.length) {
      return translatePyFString(s.slice(1 + q.length, s.length - q.length));
    }
  }
  // String literal
  if (s[0] === '"' || s[0] === "'") {
    const q = s.slice(0, 3) === s[0].repeat(3) ? s[0].repeat(3) : s[0];
    if (isSingleStringLiteral(s, q)) {
      if (q.length === 3) {
        return JSON.stringify(s.slice(3, -3));
      }
      return s;
    }
  }
  // Dict or set literal
  if (s.startsWith('{') && s.endsWith('}') && findMatchingBrace(s, 0) === s.length - 1) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return '({})';
    const items = splitTopLevel(inner);
    if (findTopLevelColon(items[0]) !== -1) {
      const pairs = items.map((p) => {
        const ci = findTopLevelColon(p);
        return `[${translatePyExpr(p.slice(0, ci))}]: ${translatePyExpr(p.slice(ci + 1))}`;
      });
      return `({${pairs.join(', ')}})`;
    }
    return `new Set([${items.map(translatePyExpr).join(', ')}])`;
  }
  // Parenthesized expr or tuple
  if (s.startsWith('(') && findMatchingParen(s, 0) === s.length - 1) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return '[]';
    const parts = splitTopLevel(inner);
    if (parts.length > 1) return `[${parts.map(translatePyExpr).join(', ')}]`;
    return `(${translatePyExpr(inner)})`;
  }
  // List literal
  if (s.startsWith('[') && findMatchingBracket(s, 0) === s.length - 1) {
    return translatePyExpr(s);
  }

  // Find postfix boundary from the right: (), [], .attr
  const postfix = splitLastPostfix(s);
  if (postfix) {
    const {base, kind, content} = postfix;
    if (kind === 'index') {
      const b = translatePyPostfix(base);
      const colonIdx = findTopLevelColon(content);
      if (colonIdx !== -1) {
        // Slice: a[start:stop:step]
        const sliceParts = splitTopLevel(content, ':');
        const st = sliceParts[0] ? translatePyExpr(sliceParts[0]) : 'null';
        const en = sliceParts[1] ? translatePyExpr(sliceParts[1]) : 'null';
        const step = sliceParts[2] ? translatePyExpr(sliceParts[2]) : 'null';
        return `__pySlice(${b}, ${st}, ${en}, ${step})`;
      }
      return `__pyGet(${b}, ${translatePyExpr(content)})`;
    }
    if (kind === 'call') {
      const rawArgs = splitTopLevel(content);
      const posArgs: string[] = [];
      const kwArgs: Record<string, string> = {};
      for (const a of rawArgs) {
        const eq = findTopLevelAssign(a);
        if (eq && eq.op === '=') {
          kwArgs[a.slice(0, eq.idx).trim()] = translatePyExpr(a.slice(eq.idx + 1));
        } else {
          posArgs.push(translatePyExpr(a));
        }
      }
      // Method call: obj.method(...)
      const dotIdx = findLastTopLevelDot(base);
      if (dotIdx !== -1) {
        const objExpr = translatePyPostfix(base.slice(0, dotIdx));
        const method = base.slice(dotIdx + 1).trim();
        return translatePyMethodCall(objExpr, method, posArgs, kwArgs);
      }
      return translatePyCall(base.trim(), posArgs, kwArgs);
    }
    if (kind === 'attr') {
      return `${translatePyPostfix(base)}.${content}`;
    }
  }

  return s;
}

function isSingleStringLiteral(s: string, q: string): boolean {
  let i = q.length;
  while (i < s.length) {
    if (s[i] === '\\') {
      i += 2;
      continue;
    }
    if (s.slice(i, i + q.length) === q) {
      return i + q.length === s.length;
    }
    i++;
  }
  return false;
}

function findMatchingBrace(src: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'") {
      const q = src.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src.slice(i, i + q.length) === q) {
          i += q.length - 1;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findMatchingBracket(src: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'") {
      const q = src.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src.slice(i, i + q.length) === q) {
          i += q.length - 1;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function findLastTopLevelDot(s: string): number {
  let depth = 0;
  let last = -1;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = s.slice(i, i + 3) === ch.repeat(3) ? ch.repeat(3) : ch;
      i += q.length;
      while (i < s.length) {
        if (s[i] === '\\') {
          i += 2;
          continue;
        }
        if (s.slice(i, i + q.length) === q) {
          i += q.length - 1;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') depth++;
    else if (ch === ')' || ch === ']' || ch === '}') depth--;
    else if (depth === 0 && ch === '.') last = i;
  }
  return last;
}

function splitLastPostfix(s: string): {base: string; kind: 'call' | 'index' | 'attr'; content: string} | null {
  const last = s[s.length - 1];
  if (last === ')' || last === ']') {
    const openChar = last === ')' ? '(' : '[';
    let depth = 0;
    let i = s.length - 1;
    while (i >= 0) {
      const ch = s[i];
      if (ch === last) depth++;
      else if (ch === openChar) {
        depth--;
        if (depth === 0) break;
      }
      i--;
    }
    if (i > 0) {
      return {
        base: s.slice(0, i),
        kind: last === ')' ? 'call' : 'index',
        content: s.slice(i + 1, s.length - 1),
      };
    }
  }
  const dot = findLastTopLevelDot(s);
  if (dot > 0 && /^[A-Za-z_][A-Za-z0-9_]*$/.test(s.slice(dot + 1))) {
    return {
      base: s.slice(0, dot),
      kind: 'attr',
      content: s.slice(dot + 1),
    };
  }
  return null;
}

let activePyClasses = new Set<string>();

function translatePyCall(name: string, args: string[], kw: Record<string, string>): string {
  if (activePyClasses.has(name)) {
    return `new ${name}(${args.join(', ')})`;
  }
  switch (name) {
    case 'isinstance':
      return `__pyIsInstance(${args[0]}, ${args[1]})`;
    case 'ValueError':
    case 'TypeError':
    case 'KeyError':
    case 'AttributeError':
    case 'NameError':
    case 'RuntimeError':
    case 'ZeroDivisionError':
    case 'IndexError':
    case 'FileNotFoundError':
    case 'Exception':
      return `__pyMakeError(${JSON.stringify(name)}, ${args[0] ?? '""'})`;
    case 'print': {
      const sep = kw.sep ?? '" "';
      const end = kw.end ?? '"\\n"';
      return `__pyPrint([${args.join(', ')}], ${sep}, ${end})`;
    }
    case 'input':
      return `__pyInput()`;
    case 'int':
      return `__pyInt(${args.join(', ')})`;
    case 'float':
      return `Number(${args[0]})`;
    case 'str':
      return `__pyStr(${args[0] ?? '""'})`;
    case 'bool':
      return `__pyBool(${args[0]})`;
    case 'len':
      return `__pyLen(${args[0]})`;
    case 'range':
      return `__pyRange(${args.join(', ')})`;
    case 'list':
      return args.length ? `Array.from(__pyIter(${args[0]}))` : '[]';
    case 'tuple':
      return args.length ? `Array.from(__pyIter(${args[0]}))` : '[]';
    case 'set':
      return args.length ? `new Set(__pyIter(${args[0]}))` : 'new Set()';
    case 'dict':
      return '({})';
    case 'map': {
      const fnMap: Record<string, string> = {
        int: '__pyInt',
        str: '__pyStr',
        float: 'Number',
        bool: '__pyBool',
        abs: 'Math.abs',
        len: '__pyLen',
      };
      const resolved = fnMap[args[0].trim()] ?? args[0];
      return `Array.from(__pyIter(${args[1]})).map((x) => (${resolved})(x))`;
    }
    case 'abs':
      return `Math.abs(${args[0]})`;
    case 'min':
      return `__pyMin(${args.join(', ')})`;
    case 'max':
      return `__pyMax(${args.join(', ')})`;
    case 'sum':
      return `__pySum(${args.join(', ')})`;
    case 'sorted':
      return `__pySorted(${args[0]}, ${kw.reverse ?? 'false'})`;
    case 'reversed':
      return `__pyReversed(${args[0]})`;
    case 'enumerate':
      return `Array.from(__pyIter(${args[0]})).map((v, i) => [i, v])`;
    case 'bin':
      return `__pyBin(${args[0]})`;
    case 'oct':
      return `__pyOct(${args[0]})`;
    case 'hex':
      return `__pyHex(${args[0]})`;
    case 'chr':
      return `String.fromCharCode(${args[0]})`;
    case 'ord':
      return `String(${args[0]}).charCodeAt(0)`;
    case 'pow':
      return args.length === 3 ? `__pyPowMod(${args.join(', ')})` : `Math.pow(${args[0]}, ${args[1]})`;
    case 'round':
      return `Number((${args[0]}).toFixed(${args[1] ?? 0}))`;
    case 'all':
      return `Array.from(__pyIter(${args[0]})).every(__pyBool)`;
    case 'any':
      return `Array.from(__pyIter(${args[0]})).some(__pyBool)`;
    default:
      return `${name}(${args.join(', ')})`;
  }
}

function translatePyMethodCall(obj: string, method: string, args: string[], kw: Record<string, string>): string {
  // Handle Python `re` module calls cleanly (including keyword flags/count)
  if (obj === 're') {
    const f = kw.flags;
    if (method === 'compile') return f ? `re.compile(${args[0]}, ${f})` : `re.compile(${args.join(', ')})`;
    if (method === 'sub') {
      const pat = args[0] ?? '""';
      const repl = args[1] ?? '""';
      const txt = args[2] ?? '""';
      const cnt = kw.count ?? args[3] ?? '0';
      const fl = f ?? args[4] ?? '0';
      return `re.sub(${pat}, ${repl}, ${txt}, ${cnt}, ${fl})`;
    }
    if (method === 'match' || method === 'search' || method === 'fullmatch' || method === 'findall' || method === 'split') {
      const pat = args[0] ?? '""';
      const txt = args[1] ?? '""';
      const fl = f ?? args[2] ?? '0';
      return `re.${method}(${pat}, ${txt}, ${fl})`;
    }
  }
  switch (method) {
    case 'format':
      return `__pyStrFormat(${obj}, [${args.join(', ')}])`;
    case 'split':
      return args.length
        ? `String(${obj}).split(${args[0]})`
        : `((__s) => (__s.trim() ? __s.trim().split(/\\s+/) : []))(String(${obj}))`;
    case 'strip':
      return args.length ? `__pyStripChars(${obj}, ${args[0]}, 'both')` : `String(${obj}).trim()`;
    case 'lstrip':
      return args.length ? `__pyStripChars(${obj}, ${args[0]}, 'left')` : `String(${obj}).trimStart()`;
    case 'rstrip':
      return args.length ? `__pyStripChars(${obj}, ${args[0]}, 'right')` : `String(${obj}).trimEnd()`;
    case 'lower':
      return `String(${obj}).toLowerCase()`;
    case 'upper':
      return `String(${obj}).toUpperCase()`;
    case 'swapcase':
      return `__pySwapCase(${obj})`;
    case 'isalpha':
      return `/^[A-Za-z]+$/.test(String(${obj}))`;
    case 'isdigit':
      return `/^[0-9]+$/.test(String(${obj}))`;
    case 'isalnum':
      return `/^[A-Za-z0-9]+$/.test(String(${obj}))`;
    case 'islower':
      return `((__s) => /[a-z]/.test(__s) && __s === __s.toLowerCase())(String(${obj}))`;
    case 'isupper':
      return `((__s) => /[A-Z]/.test(__s) && __s === __s.toUpperCase())(String(${obj}))`;
    case 'title':
      return `String(${obj}).replace(/[A-Za-z]+/g, (__w) => __w[0].toUpperCase() + __w.slice(1).toLowerCase())`;
    case 'capitalize':
      return `((__s) => __s.length ? __s[0].toUpperCase() + __s.slice(1).toLowerCase() : '')(String(${obj}))`;
    case 'isspace':
      return `/^\\s+$/.test(String(${obj}))`;
    case 'startswith':
      return `String(${obj}).startsWith(${args[0]})`;
    case 'endswith':
      return `String(${obj}).endsWith(${args[0]})`;
    case 'replace':
      return args.length >= 3
        ? `__pyReplaceCount(${obj}, ${args[0]}, ${args[1]}, ${args[2]})`
        : args.length >= 2
          ? `String(${obj}).split(${args[0]}).join(${args[1]})`
          : `String(${obj})`;
    case 'find':
      return args.length >= 2 ? `String(${obj}).indexOf(${args[0]}, ${args[1]})` : `String(${obj}).indexOf(${args[0]})`;
    case 'rfind':
      return `String(${obj}).lastIndexOf(${args[0]})`;
    case 'count':
      return args.length === 0 ? `${obj}.count()` : `__pyCount(${obj}, ${args[0]})`;
    case 'join':
      return `Array.from(__pyIter(${args[0]})).map(__pyStr).join(${obj})`;
    case 'append':
      return `__pyAppend(${obj}, ${args[0]})`;
    case 'extend':
      return `${obj}.push(...__pyIter(${args[0]}))`;
    case 'pop':
      return args.length ? `${obj}.splice(${args[0]}, 1)[0]` : `${obj}.pop()`;
    case 'insert':
      return `${obj}.splice(${args[0]}, 0, ${args[1]})`;
    case 'remove':
      return `__pyRemove(${obj}, ${args[0]})`;
    case 'reverse':
      return `${obj}.reverse()`;
    case 'sort':
      return `__pySortInPlace(${obj}, ${kw.reverse ?? 'false'})`;
    case 'copy':
      return `(Array.isArray(${obj}) ? [...${obj}] : Object.assign({}, ${obj}))`;
    case 'add':
      return `${obj}.add(${args.join(', ')})`;
    case 'discard':
      return `${obj}.delete(${args[0]})`;
    case 'get':
      return `((${obj})[${args[0]}] !== undefined ? (${obj})[${args[0]}] : ${args[1] ?? 'null'})`;
    case 'keys':
      return `Object.keys(${obj})`;
    case 'values':
      return `Object.values(${obj})`;
    case 'items':
      return `Object.entries(${obj})`;
    case 'zfill':
      return `String(${obj}).padStart(${args[0]}, '0')`;
    case 'index':
      return `${obj}.indexOf(${args[0]})`;
    default:
      return `${obj}.${method}(${args.join(', ')})`;
  }
}

function preprocessPyRawStrings(code: string): string {
  let out = '';
  let i = 0;
  while (i < code.length) {
    const ch = code[i];
    // Comment
    if (ch === '#') {
      while (i < code.length && code[i] !== '\n') out += code[i++];
      continue;
    }
    // Raw string: r"...", r'...', R"...", R'...'
    if (
      (ch === 'r' || ch === 'R') &&
      !isIdChar(code[i - 1]) &&
      (code[i + 1] === '"' || code[i + 1] === "'")
    ) {
      const qChar = code[i + 1];
      const triple = code.slice(i + 1, i + 4) === qChar.repeat(3);
      const q = triple ? qChar.repeat(3) : qChar;
      let j = i + 1 + q.length;
      while (j < code.length) {
        if (code[j] === '\\' && j + 1 < code.length) {
          j += 2;
          continue;
        }
        if (code.slice(j, j + q.length) === q) {
          break;
        }
        j++;
      }
      const rawContent = code.slice(i + 1 + q.length, j);
      // Unescape literal quote backslash only if it's the closing quote char
      out += JSON.stringify(rawContent);
      i = j + q.length;
      continue;
    }
    // Normal string literal (keep intact)
    if (ch === '"' || ch === "'") {
      const triple = code.slice(i, i + 3) === ch.repeat(3);
      const q = triple ? ch.repeat(3) : ch;
      out += q;
      i += q.length;
      while (i < code.length) {
        if (code[i] === '\\' && i + 1 < code.length) {
          out += code.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (code.slice(i, i + q.length) === q) {
          out += q;
          i += q.length;
          break;
        }
        out += code[i++];
      }
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function replacePySelfAndSuper(stmt: string): string {
  let out = '';
  let i = 0;
  while (i < stmt.length) {
    const ch = stmt[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      out += ch;
      i++;
      while (i < stmt.length) {
        out += stmt[i];
        if (stmt[i] === '\\' && i + 1 < stmt.length) {
          out += stmt[i + 1];
          i += 2;
          continue;
        }
        if (stmt[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    // Inside JS template literals produced by f-strings, replace self/super ONLY within ${...} expressions
    if (ch === '`') {
      out += ch;
      i++;
      while (i < stmt.length) {
        if (stmt[i] === '\\' && i + 1 < stmt.length) {
          out += stmt[i] + stmt[i + 1];
          i += 2;
          continue;
        }
        if (stmt[i] === '$' && stmt[i + 1] === '{') {
          out += '${';
          i += 2;
          let depth = 1;
          const exprStart = i;
          while (i < stmt.length && depth > 0) {
            if (stmt[i] === '{') depth++;
            else if (stmt[i] === '}') depth--;
            if (depth > 0) i++;
          }
          out += replacePySelfAndSuper(stmt.slice(exprStart, i)) + '}';
          i++;
          continue;
        }
        out += stmt[i];
        if (stmt[i] === '`') {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (stmt.startsWith('super().__init__(', i) && !isIdChar(stmt[i - 1])) {
      out += 'super(';
      i += 'super().__init__('.length;
      continue;
    }
    if (stmt.startsWith('super().', i) && !isIdChar(stmt[i - 1])) {
      out += 'super.';
      i += 'super().'.length;
      continue;
    }
    if (stmt.startsWith('self', i) && !isIdChar(stmt[i - 1]) && !isIdChar(stmt[i + 4])) {
      out += 'this';
      i += 4;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function transpilePython(code: string): string {
  const lines = joinLogicalLines(preprocessPyRawStrings(code));
  // Pre-collect class names so calls like Student("Alice") emit `new Student("Alice")`
  activePyClasses = new Set<string>();
  for (const {text} of lines) {
    const cm = text.match(/^class\s+([A-Za-z_][A-Za-z0-9_]*)\b/);
    if (cm) activePyClasses.add(cm[1]);
  }

  type BlockKind = 'root' | 'class' | 'method' | 'fn' | 'try' | 'except' | 'tryelse' | 'finally' | 'other';
  interface BlockFrame {
    indent: number;
    kind: BlockKind;
    vars: Set<string>;
    className?: string;
    isDerived?: boolean;
    tryVar?: string;
    hasOuterTry?: boolean;
    hasFinally?: boolean;
  }

  const out: string[] = [];
  const stack: BlockFrame[] = [{indent: 0, kind: 'root', vars: new Set()}];
  let trySeq = 0;
  let pendingStatic = false;
  let lastClosedTry: BlockFrame | null = null;

  const currentFrame = () => stack[stack.length - 1];
  const inClassBody = () => currentFrame().kind === 'class';
  const inMethodBody = () => stack.some((f) => f.kind === 'method');

  const declareIfNew = (name: string) => {
    const cur = currentFrame();
    if (!cur.vars.has(name)) {
      cur.vars.add(name);
      return `var ${name}`;
    }
    return name;
  };

  const emitStmt = (s: string) => {
    out.push(inMethodBody() ? replacePySelfAndSuper(s) : s);
  };

  const hasTryClauseAtIndent = (startIdx: number, targetIndent: number, clause: 'else:' | 'finally:'): boolean => {
    for (let k = startIdx + 1; k < lines.length; k++) {
      if (lines[k].indent < targetIndent) return false;
      if (lines[k].indent === targetIndent) {
        if (lines[k].text === clause) return true;
        if (!lines[k].text.startsWith('except') && lines[k].text !== 'else:' && lines[k].text !== 'finally:') {
          return false;
        }
      }
    }
    return false;
  };

  for (let li = 0; li < lines.length; li++) {
    const {indent, text} = lines[li];
    // Unwind frames whose body indent is strictly greater than current line indent
    let closedFrame: BlockFrame | null = null;
    while (stack.length > 1 && indent < currentFrame().indent) {
      const top = stack.pop()!;
      if (top.kind === 'except') {
        out.push('}'); // close if (...) branch inside catch
        if (text.startsWith('except') && text.endsWith(':') && indent === top.indent - 1) {
          closedFrame = top;
          break;
        }
        out.push('}'); // close catch (__pyErr)
        if (top.hasOuterTry && text !== 'else:' && text !== 'finally:') {
          out.push('} finally {}');
        }
        closedFrame = top;
      } else if (top.kind === 'tryelse') {
        out.push('}'); // close if (__tryOk)
        if (top.hasOuterTry) {
          out.push(text === 'finally:' ? '}' : '} finally {}');
        }
        closedFrame = top;
      } else {
        out.push('}');
        closedFrame = top;
      }
    }

    if (text === 'pass') continue;
    if (text === '@staticmethod' || text === '@classmethod') {
      pendingStatic = true;
      continue;
    }
    if (text.startsWith('@')) {
      continue;
    }
    if (text === 'break' || text === 'continue') {
      out.push(text + ';');
      continue;
    }
    if (text.startsWith('import ') || text.startsWith('from ') || text.startsWith('global ')) {
      continue;
    }

    // class Foo: or class Foo(Bar): (including single-line `class Foo: pass`)
    const classM = text.match(/^class\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s*\(([^)]*)\))?\s*:(.*)$/);
    if (classM) {
      const cName = classM[1];
      const bases = (classM[2] ?? '')
        .split(',')
        .map((b) => b.trim())
        .filter((b) => b && b !== 'object' && b !== 'ABC');
      const isDerived = bases.length > 0;
      const ext = isDerived ? ` extends ${bases[0]}` : '';
      const inlineBody = (classM[3] ?? '').trim();
      if (inlineBody) {
        out.push(`class ${cName}${ext} {}`);
        pendingStatic = false;
        continue;
      }
      out.push(`class ${cName}${ext} {`);
      stack.push({indent: indent + 1, kind: 'class', vars: new Set(), className: cName, isDerived});
      pendingStatic = false;
      continue;
    }

    // Class variable inside class body: e.g. `count = 0` or `rate = 0.08`
    if (inClassBody() && !text.startsWith('def ')) {
      const assign = findTopLevelAssign(text);
      if (assign && assign.op === '=') {
        const lhs = text.slice(0, assign.idx).trim();
        const rhs = text.slice(assign.idx + 1).trim();
        if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(lhs)) {
          out.push(`static ${lhs} = ${translatePyExpr(rhs)};`);
          continue;
        }
      }
      continue;
    }

    // def fn(args): [optional inline body]
    const defM = text.match(/^def\s+([A-Za-z_][A-Za-z0-9_]*)\s*\(([^)]*)\)\s*:(.*)$/);
    if (defM) {
      const fnName = defM[1];
      const rawArgs = defM[2].trim();
      const inlineBody = (defM[3] ?? '').trim();
      const translatePyArg = (a: string): string => {
        const eq = a.indexOf('=');
        if (eq === -1) return a;
        const pName = a.slice(0, eq).trim();
        const defVal = translatePyExpr(a.slice(eq + 1).trim());
        return `${pName} = ${defVal}`;
      };
      const translateInlinePy = (body: string): string => {
        if (body === 'pass') return '';
        if (body === 'return' || body.startsWith('return ')) {
          const val = body.slice(6).trim();
          return val ? `return ${translatePyExpr(val)};` : 'return;';
        }
        if (body.startsWith('raise ')) {
          return `throw ${translatePyExpr(body.slice(6).trim())};`;
        }
        return transpileSinglePyStmt(body, (v) => `var ${v}`);
      };
      const argList = rawArgs ? rawArgs.split(',').map((a) => a.trim()).filter(Boolean) : [];
      if (inClassBody()) {
        const isStatic = pendingStatic;
        const classDerived = Boolean(currentFrame().isDerived);
        pendingStatic = false;
        const cleanArgs = (isStatic
          ? argList
          : argList.filter((a, i) => !(i === 0 && (a === 'self' || a === 'cls')))
        ).map(translatePyArg);
        const jsName = fnName === '__init__' ? 'constructor' : fnName;
        const prefix = isStatic ? 'static ' : '';
        const needsSuper = fnName === '__init__' && classDerived;
        if (inlineBody) {
          const stmt = replacePySelfAndSuper(translateInlinePy(inlineBody));
          const superPrefix = needsSuper && !inlineBody.includes('super(') ? 'super(); ' : '';
          out.push(`${prefix}${jsName}(${cleanArgs.join(', ')}) { ${superPrefix}${stmt} }`);
        } else {
          out.push(`${prefix}${jsName}(${cleanArgs.join(', ')}) {`);
          if (needsSuper) {
            let callsSuper = false;
            for (let k = li + 1; k < lines.length && lines[k].indent >= indent + 1; k++) {
              if (lines[k].text.includes('super(')) {
                callsSuper = true;
                break;
              }
            }
            if (!callsSuper) out.push('super();');
          }
          stack.push({
            indent: indent + 1,
            kind: 'method',
            vars: new Set(cleanArgs.map((a) => a.split('=')[0].trim())),
          });
        }
      } else {
        const cleanArgs = argList.map(translatePyArg);
        if (inlineBody) {
          const stmt = translateInlinePy(inlineBody);
          out.push(`function ${fnName}(${cleanArgs.join(', ')}) { ${stmt} }`);
        } else {
          out.push(`function ${fnName}(${cleanArgs.join(', ')}) {`);
          stack.push({
            indent: indent + 1,
            kind: 'fn',
            vars: new Set(cleanArgs.map((a) => a.split('=')[0].trim())),
          });
        }
      }
      continue;
    }

    // try:
    if (text === 'try:') {
      const id = ++trySeq;
      const tryVar = `__tryOk_${id}`;
      const hasElse = hasTryClauseAtIndent(li, indent, 'else:');
      const hasFinally = hasTryClauseAtIndent(li, indent, 'finally:');
      if (hasElse) {
        out.push(`let ${tryVar} = true;`);
        out.push('try {');
        out.push('try {');
        stack.push({indent: indent + 1, kind: 'try', vars: new Set(currentFrame().vars), tryVar, hasOuterTry: true, hasFinally});
      } else {
        out.push(`let ${tryVar} = true;`);
        out.push('try {');
        stack.push({indent: indent + 1, kind: 'try', vars: new Set(currentFrame().vars), tryVar, hasOuterTry: false, hasFinally});
      }
      continue;
    }

    // except [Err [as e]]:
    if (text.startsWith('except') && text.endsWith(':')) {
      const m = text.match(/^except(?:\s+([A-Za-z_][A-Za-z0-9_]*)(?:\s+as\s+([A-Za-z_][A-Za-z0-9_]*))?)?\s*:$/);
      const errType = m?.[1];
      const errAlias = m?.[2];
      const prevTryVar = closedFrame?.tryVar;
      const prevOuter = closedFrame?.hasOuterTry;
      const prevFinally = closedFrame?.hasFinally;
      const isContinuation = closedFrame?.kind === 'except';
      if (!isContinuation) {
        out.push(`catch (__pyErr) {`);
        if (prevTryVar) out.push(`${prevTryVar} = false;`);
        if (errType) {
          out.push(`if (__pyIsError(__pyErr, ${JSON.stringify(errType)})) {`);
        } else {
          out.push('if (true) {');
        }
      } else {
        if (errType) {
          out.push(`else if (__pyIsError(__pyErr, ${JSON.stringify(errType)})) {`);
        } else {
          out.push('else {');
        }
      }
      const nextVars = new Set(currentFrame().vars);
      if (errAlias) {
        out.push(`var ${errAlias} = __pyErr;`);
        nextVars.add(errAlias);
      }
      stack.push({
        indent: indent + 1,
        kind: 'except',
        vars: nextVars,
        tryVar: prevTryVar,
        hasOuterTry: prevOuter,
        hasFinally: prevFinally,
      });
      continue;
    }

    // finally:
    if (text === 'finally:') {
      out.push('finally {');
      stack.push({indent: indent + 1, kind: 'finally', vars: new Set(currentFrame().vars)});
      continue;
    }

    // else: (handles both if/else AND try/except/else!)
    if (text === 'else:') {
      if (closedFrame && (closedFrame.kind === 'except' || closedFrame.kind === 'tryelse') && closedFrame.tryVar) {
        out.push(`if (${closedFrame.tryVar}) {`);
        stack.push({
          indent: indent + 1,
          kind: 'tryelse',
          vars: new Set(currentFrame().vars),
          tryVar: closedFrame.tryVar,
          hasOuterTry: closedFrame.hasOuterTry,
          hasFinally: closedFrame.hasFinally,
        });
      } else {
        out.push('else {');
        stack.push({indent: indent + 1, kind: 'other', vars: new Set(currentFrame().vars)});
      }
      continue;
    }

    // raise Err("msg")
    if (text.startsWith('raise ')) {
      emitStmt(`throw ${translatePyExpr(text.slice(6).trim())};`);
      continue;
    }

    // return ...
    if (text === 'return' || text.startsWith('return ')) {
      const val = text.slice(6).trim();
      emitStmt(val ? `return ${translatePyExpr(val)};` : 'return;');
      continue;
    }

    // if ...:
    if (text.startsWith('if ') && text.endsWith(':')) {
      const cond = text.slice(3, -1).trim();
      emitStmt(`if (__pyBool(${translatePyExpr(cond)})) {`);
      stack.push({indent: indent + 1, kind: 'other', vars: new Set(currentFrame().vars)});
      continue;
    }

    // elif ...:
    if (text.startsWith('elif ') && text.endsWith(':')) {
      const cond = text.slice(5, -1).trim();
      emitStmt(`else if (__pyBool(${translatePyExpr(cond)})) {`);
      stack.push({indent: indent + 1, kind: 'other', vars: new Set(currentFrame().vars)});
      continue;
    }

    // while ...:
    if (text.startsWith('while ') && text.endsWith(':')) {
      const cond = text.slice(6, -1).trim();
      emitStmt(`while (__pyBool(${translatePyExpr(cond)})) { __guard();`);
      stack.push({indent: indent + 1, kind: 'other', vars: new Set(currentFrame().vars)});
      continue;
    }

    // for target in iter:
    const forM = text.match(/^for\s+(.+?)\s+in\s+(.+):$/);
    if (forM) {
      const target = forM[1].trim();
      const iter = translatePyExpr(forM[2].trim());
      if (target.includes(',')) {
        const vars = target.split(',').map((v) => v.trim());
        emitStmt(`for (const [${vars.join(', ')}] of __pyIter(${iter})) { __guard();`);
      } else {
        emitStmt(`for (let ${target} of __pyIter(${iter})) { __guard();`);
      }
      stack.push({indent: indent + 1, kind: 'other', vars: new Set(currentFrame().vars)});
      continue;
    }

    // Inline single-line if/else/for body? e.g. `if a > b: break`
    const colonIdx = findTopLevelColon(text);
    if (colonIdx !== -1 && /^(if|elif|else|for|while)\b/.test(text)) {
      const header = text.slice(0, colonIdx).trim();
      const body = text.slice(colonIdx + 1).trim();
      if (header.startsWith('if ')) {
        emitStmt(`if (__pyBool(${translatePyExpr(header.slice(3))})) { ${transpileSinglePyStmt(body, declareIfNew)} }`);
        continue;
      }
      if (header.startsWith('elif ')) {
        emitStmt(`else if (__pyBool(${translatePyExpr(header.slice(5))})) { ${transpileSinglePyStmt(body, declareIfNew)} }`);
        continue;
      }
      if (header === 'else') {
        emitStmt(`else { ${transpileSinglePyStmt(body, declareIfNew)} }`);
        continue;
      }
      if (header.startsWith('for ')) {
        const iForM = header.match(/^for\s+(.+?)\s+in\s+(.+)$/);
        if (iForM) {
          const target = iForM[1].trim();
          const iter = translatePyExpr(iForM[2].trim());
          const head = target.includes(',')
            ? `for (const [${target.split(',').map((v) => v.trim()).join(', ')}] of __pyIter(${iter}))`
            : `for (let ${target} of __pyIter(${iter}))`;
          emitStmt(`${head} { __guard(); ${transpileSinglePyStmt(body, declareIfNew)} }`);
          continue;
        }
      }
      if (header.startsWith('while ')) {
        emitStmt(`while (__pyBool(${translatePyExpr(header.slice(6))})) { __guard(); ${transpileSinglePyStmt(body, declareIfNew)} }`);
        continue;
      }
    }

    emitStmt(transpileSinglePyStmt(text, declareIfNew));
  }

  while (stack.length > 1) {
    const top = stack.pop()!;
    if (top.kind === 'except') {
      out.push('}');
      out.push('}');
    } else {
      out.push('}');
    }
  }
  void lastClosedTry;

  return out.join('\n');
}

function transpileSinglePyStmt(text: string, declareIfNew: (name: string) => string): string {
  const assign = findTopLevelAssign(text);
  if (assign) {
    const lhs = text.slice(0, assign.idx).trim();
    const rhs = text.slice(assign.idx + assign.op.length).trim();
    if (assign.op === '=') {
      // Unpacking (supports both simple vars and indexed targets like arr[l], arr[r] = arr[r], arr[l])
      const lhsParts = splitTopLevel(lhs);
      if (lhsParts.length > 1) {
        const rhsParts = splitTopLevel(rhs);
        const hasIndexTarget = lhsParts.some((t) => t.includes('['));
        if (!hasIndexTarget) {
          lhsParts.forEach((t) => declareIfNew(t));
          if (rhsParts.length === lhsParts.length) {
            return `[${lhsParts.join(', ')}] = [${rhsParts.map(translatePyExpr).join(', ')}];`;
          }
          return `[${lhsParts.join(', ')}] = Array.from(__pyIter(${translatePyExpr(rhs)}));`;
        } else {
          const rhsExpr =
            rhsParts.length === lhsParts.length
              ? `[${rhsParts.map(translatePyExpr).join(', ')}]`
              : `Array.from(__pyIter(${translatePyExpr(rhs)}))`;
          const assigns = lhsParts.map((t, idx) => {
            const tm = t.trim();
            const m2 = tm.match(/^(.+?)\[([^\]]+)\]\[([^\]]+)\]$/);
            if (m2) {
              return `__pySet(__pyGet(${translatePyPostfix(m2[1])}, ${translatePyExpr(m2[2])}), ${translatePyExpr(m2[3])}, __unp[${idx}]);`;
            }
            const m1 = tm.match(/^(.+?)\[([^\]]+)\]$/);
            if (m1) {
              return `__pySet(${translatePyPostfix(m1[1])}, ${translatePyExpr(m1[2])}, __unp[${idx}]);`;
            }
            return `${declareIfNew(tm)} = __unp[${idx}];`;
          });
          return `{ const __unp = ${rhsExpr}; ${assigns.join(' ')} }`;
        }
      }
      // Indexed assignment: arr[i] = val
      if (lhs.includes('[')) {
        const bracket = lhs.indexOf('[');
        const obj = lhs.slice(0, bracket).trim();
        const rest = lhs.slice(bracket + 1, -1).trim();
        if (lhs.match(/\[[^\]]+\]\[[^\]]+\]$/)) {
          // 2D assignment
          const m = lhs.match(/^(.+)\[([^\]]+)\]\[([^\]]+)\]$/);
          if (m) {
            return `__pySet(__pyGet(${translatePyPostfix(m[1])}, ${translatePyExpr(m[2])}), ${translatePyExpr(m[3])}, ${translatePyExpr(rhs)});`;
          }
        }
        return `__pySet(${translatePyPostfix(obj)}, ${translatePyExpr(rest)}, ${translatePyExpr(rhs)});`;
      }
      // Attribute assignment: obj.attr = val (never emit `var obj.attr`)
      if (lhs.includes('.')) {
        return `${translatePyPostfix(lhs)} = ${translatePyExpr(rhs)};`;
      }
      // Simple variable
      const decl = declareIfNew(lhs);
      return `${decl} = ${translatePyExpr(rhs)};`;
    }
    // Compound assignment
    const tLhs = translatePyPostfix(lhs);
    const tRhs = translatePyExpr(rhs);
    if (assign.op === '//=') return `${tLhs} = __pyFloorDiv(${tLhs}, ${tRhs});`;
    if (assign.op === '%=') return `${tLhs} = __pyMod(${tLhs}, ${tRhs});`;
    if (assign.op === '+=') return `${tLhs} = __pyAdd(${tLhs}, ${tRhs});`;
    if (assign.op === '*=') return `${tLhs} = __pyMul(${tLhs}, ${tRhs});`;
    if (assign.op === '**=') return `${tLhs} = (${tLhs} ** ${tRhs});`;
    return `${tLhs} ${assign.op} ${tRhs};`;
  }
  return `${translatePyExpr(text)};`;
}

function runPython(code: string, stdin: string): RunExecution {
  const start = performance.now();
  const lines = stdin.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let lineIdx = 0;
  const outLines: string[] = [];
  let curLine = '';
  let stepCount = 0;

  const __guard = () => {
    if (++stepCount > MAX_STEPS) throw new Error('Execution timed out (possible infinite loop).');
  };
  const __pyInput = () => {
    if (lineIdx >= lines.length) throw new Error('EOFError: EOF when reading a line');
    return lines[lineIdx++];
  };
  const __pyBool = (v: unknown): boolean => {
    if (v === null || v === undefined || v === false || v === 0 || v === '') return false;
    if (Array.isArray(v)) return v.length > 0;
    if (v instanceof Set || v instanceof Map) return v.size > 0;
    if (typeof v === 'object') return Object.keys(v).length > 0;
    return true;
  };
  const __pyStr = (v: unknown): string => {
    if (v === null || v === undefined) return 'None';
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (Array.isArray(v)) return '[' + v.map(__pyStr).join(', ') + ']';
    if (v instanceof Set) return '{' + Array.from(v).map(__pyStr).join(', ') + '}';
    if (v instanceof Error) return v.message;
    if (v && typeof v === 'object' && typeof (v as {__str__?: () => string}).__str__ === 'function') {
      return String((v as {__str__: () => string}).__str__());
    }
    return String(v);
  };
  const __pyPrint = (args: unknown[], sep = ' ', end = '\n') => {
    const text = args.map(__pyStr).join(sep) + end;
    const parts = text.split('\n');
    for (let i = 0; i < parts.length - 1; i++) {
      outLines.push(curLine + parts[i]);
      curLine = '';
    }
    curLine += parts[parts.length - 1];
  };
  const __pyInt = (v: unknown, base?: number): number => {
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (typeof v === 'number') return Math.trunc(v);
    const s = String(v).trim();
    if (base !== undefined) {
      const n = parseInt(s, base);
      if (Number.isNaN(n)) throw new Error(`ValueError: invalid literal for int() with base ${base}: '${s}'`);
      return n;
    }
    if (!/^[+-]?\d+$/.test(s)) throw new Error(`ValueError: invalid literal for int() with base 10: '${s}'`);
    return parseInt(s, 10);
  };
  const __pyLen = (v: unknown): number => {
    if (typeof v === 'string' || Array.isArray(v)) return v.length;
    if (v instanceof Set || v instanceof Map) return v.size;
    if (v && typeof v === 'object') return Object.keys(v).length;
    throw new Error('TypeError: object has no len()');
  };
  const __pyRange = (a: number, b?: number, step = 1): number[] => {
    let startR = 0;
    let stopR = a;
    if (b !== undefined) {
      startR = a;
      stopR = b;
    }
    if (step === 0) throw new Error('ValueError: range() arg 3 must not be zero');
    const arr: number[] = [];
    if (step > 0) for (let i = startR; i < stopR; i += step) arr.push(i);
    else for (let i = startR; i > stopR; i += step) arr.push(i);
    return arr;
  };
  const __pyIter = (v: unknown): Iterable<unknown> => {
    if (typeof v === 'string' || Array.isArray(v) || v instanceof Set) return v as Iterable<unknown>;
    if (v && typeof v === 'object') return Object.keys(v);
    throw new Error('TypeError: object is not iterable');
  };
  const __pyFloorDiv = (a: number, b: number): number => {
    if (b === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    return Math.floor(a / b);
  };
  const __pyMod = (a: unknown, b: unknown): unknown => {
    if (typeof a === 'string') {
      const args = Array.isArray(b) ? b : [b];
      let idx = 0;
      return a.replace(/%%|%([-+0 ]*)(\d*)(?:\.(\d+))?([sdifxXc])/g, (m, flags: string, width: string, prec: string, spec: string) => {
        if (m === '%%') return '%';
        const val = args[idx++];
        let formatted = '';
        if (spec === 's') formatted = __pyStr(val);
        else if (spec === 'd' || spec === 'i') formatted = String(Math.trunc(Number(val)));
        else if (spec === 'f') formatted = Number(val).toFixed(prec !== undefined ? parseInt(prec, 10) : 6);
        else if (spec === 'x') formatted = Math.trunc(Number(val)).toString(16);
        else if (spec === 'X') formatted = Math.trunc(Number(val)).toString(16).toUpperCase();
        else if (spec === 'c') formatted = typeof val === 'number' ? String.fromCharCode(val) : String(val);
        else formatted = __pyStr(val);
        if (width) {
          const w = parseInt(width, 10);
          const pad = flags.includes('0') && !flags.includes('-') ? '0' : ' ';
          if (flags.includes('-')) formatted = formatted.padEnd(w, ' ');
          else if (pad === '0' && formatted.startsWith('-')) {
            formatted = '-' + formatted.slice(1).padStart(Math.max(0, w - 1), '0');
          } else {
            formatted = formatted.padStart(w, pad);
          }
        }
        return formatted;
      });
    }
    const na = a as number;
    const nb = b as number;
    if (nb === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    return ((na % nb) + nb) % nb;
  };
  const __pyAdd = (a: unknown, b: unknown): unknown => {
    if (a && typeof a === 'object' && typeof (a as {__add__?: (x: unknown) => unknown}).__add__ === 'function') {
      return (a as {__add__: (x: unknown) => unknown}).__add__(b);
    }
    if (Array.isArray(a) && Array.isArray(b)) return [...a, ...b];
    if (typeof a === 'string' || typeof b === 'string') return String(a) + String(b);
    return (a as number) + (b as number);
  };
  const __pyMul = (a: unknown, b: unknown): unknown => {
    if (typeof a === 'string' && typeof b === 'number') return b > 0 ? a.repeat(b) : '';
    if (typeof b === 'string' && typeof a === 'number') return a > 0 ? b.repeat(a) : '';
    if (Array.isArray(a) && typeof b === 'number') {
      const r: unknown[] = [];
      for (let i = 0; i < b; i++) r.push(...a);
      return r;
    }
    if (Array.isArray(b) && typeof a === 'number') {
      const r: unknown[] = [];
      for (let i = 0; i < a; i++) r.push(...b);
      return r;
    }
    return (a as number) * (b as number);
  };
  const __pyShift = (a: number, b: number, op: string): number => {
    if (b < 0) throw new Error('ValueError: negative shift count');
    if (Math.abs(a) <= 2147483647 && b < 30 && op === '<<') {
      const res = a * Math.pow(2, b);
      if (Number.isSafeInteger(res)) return res;
    }
    const ba = BigInt(Math.trunc(a));
    const bb = BigInt(Math.trunc(b));
    return Number(op === '<<' ? ba << bb : ba >> bb);
  };
  const __pyEq = (a: unknown, b: unknown): boolean => {
    if (a && typeof a === 'object' && typeof (a as {__eq__?: (x: unknown) => boolean}).__eq__ === 'function') {
      return Boolean((a as {__eq__: (x: unknown) => boolean}).__eq__(b));
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((v, i) => __pyEq(v, b[i]));
    }
    return a === b;
  };
  const __pyIn = (item: unknown, container: unknown): boolean => {
    if (typeof container === 'string') return container.includes(String(item));
    if (Array.isArray(container)) return container.some((x) => __pyEq(x, item));
    if (container instanceof Set) return container.has(item);
    if (container && typeof container === 'object') return Object.prototype.hasOwnProperty.call(container, String(item));
    return false;
  };
  const __pyGet = (obj: unknown, idx: unknown): unknown => {
    if (Array.isArray(obj) || typeof obj === 'string') {
      const n = Number(idx);
      const real = n < 0 ? obj.length + n : n;
      return obj[real];
    }
    if (obj && typeof obj === 'object') return (obj as Record<string, unknown>)[String(idx)];
    return undefined;
  };
  const __pySet = (obj: unknown, idx: unknown, val: unknown): void => {
    if (Array.isArray(obj)) {
      const n = Number(idx);
      const real = n < 0 ? obj.length + n : n;
      obj[real] = val;
      return;
    }
    if (obj && typeof obj === 'object') (obj as Record<string, unknown>)[String(idx)] = val;
  };
  const __pySlice = (obj: string | unknown[], startS: number | null, stopS: number | null, stepS: number | null) => {
    const len = obj.length;
    const step = stepS === null ? 1 : stepS;
    if (step === 0) throw new Error('ValueError: slice step cannot be zero');
    let i = startS === null ? (step > 0 ? 0 : len - 1) : startS < 0 ? startS + len : startS;
    let end = stopS === null ? (step > 0 ? len : -1) : stopS < 0 ? stopS + len : stopS;
    if (step > 0) {
      i = Math.max(0, Math.min(len, i));
      end = Math.max(0, Math.min(len, end));
    } else {
      i = Math.max(-1, Math.min(len - 1, i));
      end = Math.max(-1, Math.min(len - 1, end));
    }
    const res: unknown[] = [];
    if (step > 0) for (let k = i; k < end; k += step) res.push(obj[k]);
    else for (let k = i; k > end; k += step) res.push(obj[k]);
    return typeof obj === 'string' ? res.join('') : res;
  };
  const __pyMin = (...args: unknown[]) => {
    const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
    return Math.min(...(arr as number[]));
  };
  const __pyMax = (...args: unknown[]) => {
    const arr = args.length === 1 && Array.isArray(args[0]) ? args[0] : args;
    return Math.max(...(arr as number[]));
  };
  const __pySum = (arr: unknown[], init = 0) => Array.from(__pyIter(arr)).reduce<number>((a, b) => a + Number(b), init);
  const __pySorted = (arr: unknown, reverse = false) => {
    const copy = Array.from(__pyIter(arr));
    copy.sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return a - b;
      return String(a).localeCompare(String(b));
    });
    if (reverse) copy.reverse();
    return copy;
  };
  const __pySortInPlace = (arr: unknown[], reverse = false) => {
    arr.sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return a - b;
      return String(a).localeCompare(String(b));
    });
    if (reverse) arr.reverse();
  };
  const __pyReversed = (arr: unknown) => Array.from(__pyIter(arr)).reverse();
  const __pyBin = (n: number) => (n < 0 ? '-0b' + (-n).toString(2) : '0b' + n.toString(2));
  const __pyOct = (n: number) => (n < 0 ? '-0o' + (-n).toString(8) : '0o' + n.toString(8));
  const __pyHex = (n: number) => (n < 0 ? '-0x' + (-n).toString(16) : '0x' + n.toString(16));
  const __pySwapCase = (s: unknown) =>
    String(s)
      .split('')
      .map((c) => (c >= 'a' && c <= 'z' ? c.toUpperCase() : c >= 'A' && c <= 'Z' ? c.toLowerCase() : c))
      .join('');
  const __pyCount = (obj: unknown, target: unknown): number => {
    if (typeof obj === 'string') {
      const sub = String(target);
      if (!sub) return obj.length + 1;
      let c = 0;
      let pos = 0;
      while ((pos = obj.indexOf(sub, pos)) !== -1) {
        c++;
        pos += sub.length;
      }
      return c;
    }
    if (Array.isArray(obj)) return obj.filter((x) => __pyEq(x, target)).length;
    return 0;
  };
  const __pyRemove = (arr: unknown, target: unknown) => {
    if (Array.isArray(arr)) {
      const idx = arr.findIndex((x) => __pyEq(x, target));
      if (idx !== -1) arr.splice(idx, 1);
      return;
    }
    if (arr && typeof (arr as {remove?: unknown}).remove === 'function') {
      return (arr as {remove: (v: unknown) => unknown}).remove(target);
    }
    if (arr instanceof Set) {
      arr.delete(target);
    }
  };
  const __pyPowMod = (a: number, b: number, m: number) => {
    if (m === 0) throw new Error('ZeroDivisionError: integer division or modulo by zero');
    const mod = (x: number) => ((x % m) + m) % m;
    let res = 1;
    let base = mod(a);
    let exp = b;
    while (exp > 0) {
      if (exp & 1) res = mod(res * base);
      base = mod(base * base);
      exp = Math.floor(exp / 2);
    }
    return res;
  };
  const __pyFormat = (val: unknown, spec: string): string => {
    if (!spec) return __pyStr(val);
    const alignM = spec.match(/^([<>^]?)(\d*)([,]?)(?:\.(\d+))?([bcdfxXs]?)$/);
    if (alignM) {
      const [, align, widthStr, comma, precStr, type] = alignM;
      const width = widthStr ? parseInt(widthStr, 10) : 0;
      let res = '';
      if (type === 'f') {
        const p = precStr !== undefined ? parseInt(precStr, 10) : 6;
        res = Number(val).toFixed(p);
        if (comma) {
          const parts = res.split('.');
          parts[0] = Number(parts[0]).toLocaleString('en-US');
          res = parts.join('.');
        }
      } else if (type === 'b') {
        res = Math.trunc(Number(val)).toString(2);
      } else if (type === 'o') {
        res = Math.trunc(Number(val)).toString(8);
      } else if (type === 'x') {
        res = Math.trunc(Number(val)).toString(16);
      } else if (type === 'X') {
        res = Math.trunc(Number(val)).toString(16).toUpperCase();
      } else if (type === 'd') {
        const n = Math.trunc(Number(val));
        res = comma ? n.toLocaleString('en-US') : String(n);
      } else {
        res = precStr !== undefined && typeof val === 'string' ? val.slice(0, parseInt(precStr, 10)) : __pyStr(val);
      }
      if (width > res.length) {
        if (spec.startsWith('0') && (type === 'd' || type === 'b' || type === 'x' || type === 'X' || type === 'f')) {
          if (res.startsWith('-')) res = '-' + res.slice(1).padStart(width - 1, '0');
          else res = res.padStart(width, '0');
        } else if (align === '<') res = res.padEnd(width, ' ');
        else if (align === '^') {
          const total = width - res.length;
          const left = Math.floor(total / 2);
          res = ' '.repeat(left) + res + ' '.repeat(total - left);
        } else res = res.padStart(width, ' ');
      }
      return res;
    }
    const zeroInt = spec.match(/^0(\d+)d$/);
    if (zeroInt) {
      const w = parseInt(zeroInt[1], 10);
      const n = String(Math.trunc(Number(val)));
      return n.startsWith('-') ? '-' + n.slice(1).padStart(Math.max(0, w - 1), '0') : n.padStart(w, '0');
    }
    return __pyStr(val);
  };
  const __pyStrFormat = (tpl: string, args: unknown[]): string => {
    let autoIdx = 0;
    const SENTINEL_L = '\u0001';
    const SENTINEL_R = '\u0002';
    return String(tpl)
      .replace(/\{\{/g, SENTINEL_L)
      .replace(/\}\}/g, SENTINEL_R)
      .replace(/\{(\d*)(?::([^}]*))?\}/g, (_, idxStr: string, spec: string | undefined) => {
        const idx = idxStr ? parseInt(idxStr, 10) : autoIdx++;
        const v = args[idx];
        return spec ? __pyFormat(v, spec) : __pyStr(v);
      })
      .replace(/\u0001/g, '{')
      .replace(/\u0002/g, '}');
  };
  const __pyStripChars = (s: unknown, chars: unknown, side: 'both' | 'left' | 'right') => {
    let res = String(s);
    const chSet = new Set(String(chars).split(''));
    if (side === 'both' || side === 'left') {
      let i = 0;
      while (i < res.length && chSet.has(res[i])) i++;
      res = res.slice(i);
    }
    if (side === 'both' || side === 'right') {
      let j = res.length;
      while (j > 0 && chSet.has(res[j - 1])) j--;
      res = res.slice(0, j);
    }
    return res;
  };
  const __pyReplaceCount = (s: unknown, oldS: unknown, newS: unknown, count: number) => {
    let res = String(s);
    const target = String(oldS);
    const repl = String(newS);
    if (!target) return res;
    let rem = count;
    let out = '';
    let pos = 0;
    while (rem > 0) {
      const idx = res.indexOf(target, pos);
      if (idx === -1) break;
      out += res.slice(pos, idx) + repl;
      pos = idx + target.length;
      rem--;
    }
    return out + res.slice(pos);
  };
  const __pyRegexFlags = (flags = 0, extra = '') => {
    let f = extra;
    if ((flags & 2) && !f.includes('i')) f += 'i';
    if ((flags & 8) && !f.includes('m')) f += 'm';
    if ((flags & 16) && !f.includes('s')) f += 's';
    return f;
  };
  const __pyExtractInlineFlags = (pat: string): {pattern: string; extra: string} => {
    let extra = '';
    let p = String(pat);
    const m = p.match(/^\(\?([ims]+)\)/);
    if (m) {
      extra = m[1];
      p = p.slice(m[0].length);
    }
    return {pattern: p, extra};
  };
  const __pyMakeMatch = (m: RegExpExecArray | null) => {
    if (!m) return null;
    const startIdx = m.index ?? 0;
    const endIdx = startIdx + m[0].length;
    return {
      group: (i = 0) => (m[i] === undefined ? null : m[i]),
      groups: () => m.slice(1).map((g) => (g === undefined ? null : g)),
      start: () => startIdx,
      end: () => endIdx,
      span: () => [startIdx, endIdx],
    };
  };
  const __pyMakeReObj = (pat: string, flags = 0) => {
    const {pattern, extra} = __pyExtractInlineFlags(pat);
    const baseFlags = __pyRegexFlags(flags, extra);
    const obj = {
      pattern,
      match: (text: string) => {
        const rx = new RegExp(`^(?:${pattern})`, baseFlags);
        return __pyMakeMatch(rx.exec(String(text)));
      },
      search: (text: string) => {
        const rx = new RegExp(pattern, baseFlags);
        return __pyMakeMatch(rx.exec(String(text)));
      },
      fullmatch: (text: string) => {
        const rx = new RegExp(`^(?:${pattern})$`, baseFlags);
        return __pyMakeMatch(rx.exec(String(text)));
      },
      findall: (text: string) => {
        const gFlags = baseFlags.includes('g') ? baseFlags : baseFlags + 'g';
        const rx = new RegExp(pattern, gFlags);
        const matches: unknown[] = [];
        const s = String(text);
        let m: RegExpExecArray | null;
        while ((m = rx.exec(s)) !== null) {
          if (m[0].length === 0) rx.lastIndex++;
          if (m.length === 1) matches.push(m[0]);
          else if (m.length === 2) matches.push(m[1] ?? '');
          else matches.push(m.slice(1).map((g) => g ?? ''));
        }
        return matches;
      },
      sub: (repl: string, text: string, count = 0) => {
        const s = String(text);
        const jsRepl = String(repl).replace(/\\(\d+)/g, '$$$1');
        if (count && count > 0) {
          let replaced = 0;
          const gFlags = baseFlags.includes('g') ? baseFlags : baseFlags + 'g';
          const rx = new RegExp(pattern, gFlags);
          return s.replace(rx, (...args) => {
            if (replaced >= count) return args[0];
            replaced++;
            return jsRepl.replace(/\$(\d+)/g, (_, n: string) => args[parseInt(n, 10)] ?? '');
          });
        }
        const gFlags = baseFlags.includes('g') ? baseFlags : baseFlags + 'g';
        return s.replace(new RegExp(pattern, gFlags), jsRepl);
      },
      split: (text: string) => String(text).split(new RegExp(pattern, baseFlags)),
    };
    return obj;
  };
  const __pyRe = {
    IGNORECASE: 2,
    I: 2,
    MULTILINE: 8,
    M: 8,
    DOTALL: 16,
    S: 16,
    compile: (pat: string, flags = 0) => __pyMakeReObj(pat, flags),
    match: (pat: string, text: string, flags = 0) => __pyMakeReObj(pat, flags).match(text),
    search: (pat: string, text: string, flags = 0) => __pyMakeReObj(pat, flags).search(text),
    fullmatch: (pat: string, text: string, flags = 0) => __pyMakeReObj(pat, flags).fullmatch(text),
    findall: (pat: string, text: string, flags = 0) => __pyMakeReObj(pat, flags).findall(text),
    sub: (pat: string, repl: string, text: string, count = 0, flags = 0) => __pyMakeReObj(pat, flags).sub(repl, text, count),
    split: (pat: string, text: string, flags = 0) => __pyMakeReObj(pat, flags).split(text),
  };

  const __pyAppend = (obj: unknown, val: unknown) => {
    if (obj && typeof obj === 'object' && typeof (obj as {append?: (v: unknown) => unknown}).append === 'function') {
      return (obj as {append: (v: unknown) => unknown}).append(val);
    }
    if (Array.isArray(obj)) {
      obj.push(val);
    }
    return undefined;
  };
  const __pyIsInstance = (obj: unknown, cls: unknown): boolean => {
    if (typeof cls === 'function') return obj instanceof cls;
    return false;
  };
  const __pyMakeError = (name: string, msg: unknown) => {
    const err = new Error(String(msg ?? ''));
    err.name = name;
    return err;
  };
  const __pyIsError = (err: unknown, expectedName: string): boolean => {
    if (expectedName === 'Exception' || expectedName === 'BaseException') return true;
    if (err instanceof Error) {
      if (err.name === expectedName) return true;
      if (err.message.startsWith(expectedName + ':')) return true;
      if (expectedName === 'TypeError' && err.name === 'TypeError') return true;
      if (expectedName === 'ValueError' && err.message.includes('ValueError')) return true;
      if (expectedName === 'ZeroDivisionError' && err.message.includes('ZeroDivisionError')) return true;
      if (expectedName === 'IndexError' && err.message.includes('IndexError')) return true;
    }
    return false;
  };
  const __pyMath = {
    pi: Math.PI,
    e: Math.E,
    sqrt: Math.sqrt,
    pow: Math.pow,
    floor: Math.floor,
    ceil: Math.ceil,
    fabs: Math.abs,
    gcd: (a: number, b: number) => {
      let x = Math.abs(Math.trunc(a));
      let y = Math.abs(Math.trunc(b));
      while (y !== 0) {
        const t = y;
        y = x % y;
        x = t;
      }
      return x;
    },
  };
  const __pyJson = {
    loads: (s: string) => JSON.parse(String(s)),
    dumps: (v: unknown) => JSON.stringify(v),
  };
  const __pyCounter = (arr: Iterable<unknown>) => {
    const counts: Record<string, number> = {};
    for (const item of __pyIter(arr)) {
      const k = String(item);
      counts[k] = (counts[k] ?? 0) + 1;
    }
    return counts;
  };

  try {
    const js = transpilePython(code);
    const fn = new Function(
      '__guard',
      '__pyInput',
      '__pyBool',
      '__pyStr',
      '__pyPrint',
      '__pyInt',
      '__pyLen',
      '__pyRange',
      '__pyIter',
      '__pyFloorDiv',
      '__pyMod',
      '__pyAdd',
      '__pyMul',
      '__pyShift',
      '__pyEq',
      '__pyIn',
      '__pyGet',
      '__pySet',
      '__pySlice',
      '__pyMin',
      '__pyMax',
      '__pySum',
      '__pySorted',
      '__pySortInPlace',
      '__pyReversed',
      '__pyBin',
      '__pyOct',
      '__pyHex',
      '__pySwapCase',
      '__pyCount',
      '__pyRemove',
      '__pyPowMod',
      '__pyFormat',
      '__pyStrFormat',
      '__pyStripChars',
      '__pyReplaceCount',
      '__pyAppend',
      '__pyIsInstance',
      '__pyMakeError',
      '__pyIsError',
      're',
      'math',
      'json',
      'Counter',
      js,
    );
    fn(
      __guard,
      __pyInput,
      __pyBool,
      __pyStr,
      __pyPrint,
      __pyInt,
      __pyLen,
      __pyRange,
      __pyIter,
      __pyFloorDiv,
      __pyMod,
      __pyAdd,
      __pyMul,
      __pyShift,
      __pyEq,
      __pyIn,
      __pyGet,
      __pySet,
      __pySlice,
      __pyMin,
      __pyMax,
      __pySum,
      __pySorted,
      __pySortInPlace,
      __pyReversed,
      __pyBin,
      __pyOct,
      __pyHex,
      __pySwapCase,
      __pyCount,
      __pyRemove,
      __pyPowMod,
      __pyFormat,
      __pyStrFormat,
      __pyStripChars,
      __pyReplaceCount,
      __pyAppend,
      __pyIsInstance,
      __pyMakeError,
      __pyIsError,
      __pyRe,
      __pyMath,
      __pyJson,
      __pyCounter,
    );
    if (curLine.length > 0) outLines.push(curLine);
    return {
      stdout: outLines.join('\n'),
      elapsedMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    if (curLine.length > 0) outLines.push(curLine);
    return {
      stdout: outLines.join('\n'),
      error: err instanceof Error ? err.message : String(err),
      elapsedMs: Math.round(performance.now() - start),
    };
  }
}

/* ============================================================
   JAVA RUNNER (Offline Client-Side Transpiler)
   ============================================================ */
function stripJavaComments(src: string): string {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      out += ch;
      i++;
      while (i < src.length) {
        out += src[i];
        if (src[i] === '\\' && i + 1 < src.length) {
          out += src[i + 1];
          i += 2;
          continue;
        }
        if (src[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function findMatchingBraceJava(src: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      i++;
      while (i < src.length) {
        if (src[i] === '\\') {
          i += 2;
          continue;
        }
        if (src[i] === q) break;
        i++;
      }
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function qualifyJavaFields(
  jsBody: string,
  className: string,
  instanceFields: Set<string>,
  staticFields: Set<string>,
  localNames: Set<string>,
): string {
  // Collect `let x` locals introduced inside the method body
  const locals = new Set(localNames);
  const letRegex = /\blet\s+([A-Za-z_]\w*)/g;
  let lm: RegExpExecArray | null;
  while ((lm = letRegex.exec(jsBody)) !== null) {
    locals.add(lm[1]);
  }
  if (instanceFields.size === 0 && staticFields.size === 0) return jsBody;

  let out = '';
  let i = 0;
  while (i < jsBody.length) {
    const ch = jsBody[i];
    if (ch === '"' || ch === "'" || ch === '`') {
      const q = ch;
      out += ch;
      i++;
      while (i < jsBody.length) {
        out += jsBody[i];
        if (jsBody[i] === '\\' && i + 1 < jsBody.length) {
          out += jsBody[i + 1];
          i += 2;
          continue;
        }
        if (jsBody[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      let j = i + 1;
      while (j < jsBody.length && /\w/.test(jsBody[j])) j++;
      const word = jsBody.slice(i, j);
      const prevChar = out.trimEnd().slice(-1);
      const nextChar = jsBody.slice(j).trimStart()[0];
      if (
        prevChar !== '.' &&
        nextChar !== ':' &&
        !locals.has(word) &&
        (staticFields.has(word) || instanceFields.has(word))
      ) {
        // Avoid qualifying method calls `word(` unless field is non-callable; fields rarely share names with calls
        if (nextChar !== '(') {
          out += staticFields.has(word) ? `${className}.${word}` : `this.${word}`;
          i = j;
          continue;
        }
      }
      out += word;
      i = j;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function transpileJavaClass(
  className: string,
  extendsName: string | undefined,
  classBody: string,
  classRegistry: Map<string, {inst: Set<string>; stat: Set<string>}>,
): string {
  const members: string[] = [];
  const inherited = extendsName ? classRegistry.get(extendsName) : undefined;
  const instanceFields = new Set<string>(inherited ? inherited.inst : []);
  const staticFields = new Set<string>(inherited ? inherited.stat : []);
  const ctors: Array<{params: string[]; body: string}> = [];
  const methods: Array<{isStatic: boolean; name: string; params: string[]; body: string}> = [];

  let pos = 0;
  while (pos < classBody.length) {
    while (pos < classBody.length && /\s/.test(classBody[pos])) pos++;
    if (pos >= classBody.length) break;
    const rest = classBody.slice(pos);

    // Skip annotations like @Override
    const annM = rest.match(/^@\w+(?:\([^)]*\))?\s*/);
    if (annM) {
      pos += annM[0].length;
      continue;
    }

    // Nested static class or enum inside class
    const nestedClassM = rest.match(/^(?:(?:public|private|protected|static|final|abstract)\s+)*class\s+(\w+)(?:\s+extends\s+(\w+))?(?:\s+implements\s+[\w,\s<>]+)?\s*\{/);
    if (nestedClassM) {
      const openIdx = pos + nestedClassM[0].length - 1;
      const closeIdx = findMatchingBraceJava(classBody, openIdx);
      pos = closeIdx !== -1 ? closeIdx + 1 : classBody.length;
      continue;
    }

    // Abstract method declaration ending in semicolon (skip)
    const absM = rest.match(/^(?:(?:public|private|protected|static|abstract)\s+)+[\w<>\[\]]+\s+\w+\s*\([^)]*\)\s*;/);
    if (absM) {
      pos += absM[0].length;
      continue;
    }

    // Constructor: Name(params) { ... }
    const ctorM = rest.match(new RegExp(`^(?:(?:public|private|protected)\\s+)*${className}\\s*\\(([^)]*)\\)\\s*\\{`));
    if (ctorM) {
      const rawParams = ctorM[1].trim();
      const paramNames = rawParams
        ? rawParams.split(',').map((p) => {
            const tokens = p.trim().split(/\s+/);
            return tokens[tokens.length - 1].replace(/\[\]$/, '');
          })
        : [];
      const openIdx = pos + ctorM[0].length - 1;
      const closeIdx = findMatchingBraceJava(classBody, openIdx);
      const mBody = closeIdx !== -1 ? classBody.slice(openIdx + 1, closeIdx) : '';
      ctors.push({params: paramNames, body: mBody});
      pos = closeIdx !== -1 ? closeIdx + 1 : classBody.length;
      continue;
    }

    // Method: [mods] ReturnType name(params) { ... }
    const methodM = rest.match(/^(?:(?:public|private|protected|static|final)\s+)*[\w<>\[\]]+\s+(\w+)\s*\(([^)]*)\)\s*(?:throws\s+[\w,\s]+)?\{/);
    if (methodM) {
      const isStatic = /\bstatic\b/.test(methodM[0].slice(0, methodM[0].indexOf(methodM[1])));
      const mName = methodM[1];
      const rawParams = methodM[2].trim();
      const paramNames = rawParams
        ? rawParams.split(',').map((p) => {
            const tokens = p.trim().split(/\s+/);
            return tokens[tokens.length - 1].replace(/\[\]$/, '');
          })
        : [];
      const openIdx = pos + methodM[0].length - 1;
      const closeIdx = findMatchingBraceJava(classBody, openIdx);
      const mBody = closeIdx !== -1 ? classBody.slice(openIdx + 1, closeIdx) : '';
      methods.push({isStatic, name: mName, params: paramNames, body: mBody});
      pos = closeIdx !== -1 ? closeIdx + 1 : classBody.length;
      continue;
    }

    // Field declaration ending with `;` (handles comma-separated fields like `int x, y;` and `ArrayList<Staff> list = new ArrayList<>();`)
    const semiIdx = rest.indexOf(';');
    if (semiIdx !== -1) {
      const fieldLine = rest.slice(0, semiIdx).trim();
      const isStatic = /\bstatic\b/.test(fieldLine);
      const fieldTargetSet = isStatic ? staticFields : instanceFields;
      const listInitM = fieldLine.match(/(\w+)\s*=\s*new\s+ArrayList<[^>]*>\s*\([^)]*\)$/);
      if (listInitM) {
        const fName = listInitM[1];
        fieldTargetSet.add(fName);
        members.push(`${isStatic ? 'static ' : ''}${fName} = [];`);
      } else {
        const initIdx = fieldLine.indexOf('=');
        if (initIdx !== -1) {
          const leftTokens = fieldLine.slice(0, initIdx).trim().split(/\s+/);
          const fName = leftTokens[leftTokens.length - 1].replace(/\[\]$/, '');
          const rhs = rewriteJavaSafely(fieldLine.slice(initIdx + 1).trim());
          fieldTargetSet.add(fName);
          members.push(`${isStatic ? 'static ' : ''}${fName} = ${rhs};`);
        } else {
          // Handle `int w, h;` or `String name, dept;`
          const declParts = fieldLine.split(',');
          for (let di = 0; di < declParts.length; di++) {
            const tokens = declParts[di].trim().split(/\s+/);
            const fName = tokens[tokens.length - 1].replace(/\[\]$/, '');
            if (/^[A-Za-z_]\w*$/.test(fName)) {
              fieldTargetSet.add(fName);
              members.push(`${isStatic ? 'static ' : ''}${fName};`);
            }
          }
        }
      }
      pos += semiIdx + 1;
    } else {
      break;
    }
  }

  // Ensure derived classes always have `super()` if they declare a constructor
  if (ctors.length === 1) {
    const c = ctors[0];
    let bodyJs = translateJavaBlock(c.body);
    bodyJs = qualifyJavaFields(bodyJs, className, instanceFields, staticFields, new Set(c.params));
    if (extendsName && !/\bsuper\s*\(/.test(bodyJs)) {
      bodyJs = `super();\n${bodyJs}`;
    }
    members.push(`constructor(${c.params.join(', ')}) {\n${bodyJs}\n}`);
  } else if (ctors.length > 1) {
    const branches = ctors.map((c, idx) => {
      const bindParams = c.params.map((p, pi) => `let ${p} = __args[${pi}];`).join(' ');
      let bodyJs = translateJavaBlock(c.body);
      bodyJs = qualifyJavaFields(bodyJs, className, instanceFields, staticFields, new Set(c.params));
      return `${idx === 0 ? 'if' : 'else if'} (__args.length === ${c.params.length}) { ${bindParams} ${bodyJs} }`;
    });
    const superLine = extendsName ? 'super();\n' : '';
    members.push(`constructor(...__args) {\n${superLine}${branches.join('\n')}\n}`);
  }

  for (const m of methods) {
    let bodyJs = translateJavaBlock(m.body);
    bodyJs = qualifyJavaFields(bodyJs, className, instanceFields, staticFields, new Set(m.params));
    members.push(`${m.isStatic ? 'static ' : ''}${m.name}(${m.params.join(', ')}) {\n${bodyJs}\n}`);
  }

  classRegistry.set(className, {inst: instanceFields, stat: staticFields});
  const ext = extendsName ? ` extends ${extendsName}` : '';
  return `class ${className}${ext} {\n${members.join('\n')}\n}`;
}

function transpileJava(code: string): string {
  const classRegistry = new Map<string, {inst: Set<string>; stat: Set<string>}>();
  let src = stripJavaComments(code);
  // Remove package & import lines
  src = src.replace(/^\s*(package|import)\s+[^;]+;\s*$/gm, '');
  // Strip @Override annotations cleanly
  src = src.replace(/@Override\b/g, '');

  // Extract body inside class Main { ... }
  const classMatch = src.match(/\b(?:public\s+)?class\s+\w+\s*\{/);
  let body = src;
  if (classMatch && classMatch.index !== undefined) {
    const openIdx = classMatch.index + classMatch[0].length - 1;
    const closeIdx = findMatchingBraceJava(src, openIdx);
    if (closeIdx !== -1) body = src.slice(openIdx + 1, closeIdx);
  }

  const jsPieces: string[] = [];
  let pos = 0;
  while (pos < body.length) {
    while (pos < body.length && /\s/.test(body[pos])) pos++;
    if (pos >= body.length) break;

    const rest = body.slice(pos);

    // Interface declaration: skip cleanly
    const ifaceM = rest.match(/^(?:(?:public|private|protected|static)\s+)*interface\s+\w+(?:\s+extends\s+[\w,\s<>]+)?\s*\{/);
    if (ifaceM) {
      const openIdx = pos + ifaceM[0].length - 1;
      const closeIdx = findMatchingBraceJava(body, openIdx);
      pos = closeIdx !== -1 ? closeIdx + 1 : body.length;
      continue;
    }

    // Enum declaration: enum Status { A, B, C }
    const enumM = rest.match(/^(?:(?:public|private|protected|static)\s+)*enum\s+(\w+)\s*\{/);
    if (enumM) {
      const eName = enumM[1];
      const openIdx = pos + enumM[0].length - 1;
      const closeIdx = findMatchingBraceJava(body, openIdx);
      const inner = closeIdx !== -1 ? body.slice(openIdx + 1, closeIdx) : '';
      const consts = inner
        .split(';')[0]
        .split(',')
        .map((c) => c.trim().split('(')[0].trim())
        .filter((c) => /^[A-Z_][A-Z0-9_]*$/.test(c));
      const entries = consts.map((c) => `${c}: ${JSON.stringify(c)}`).join(', ');
      jsPieces.push(`const ${eName} = Object.freeze({ ${entries} });`);
      pos = closeIdx !== -1 ? closeIdx + 1 : body.length;
      continue;
    }

    // Inner static/instance class declaration
    const innerClassM = rest.match(/^(?:(?:public|private|protected|static|final|abstract)\s+)*class\s+(\w+)(?:\s+extends\s+(\w+))?(?:\s+implements\s+[\w,\s<>]+)?\s*\{/);
    if (innerClassM) {
      const cName = innerClassM[1];
      const extName = innerClassM[2];
      const openIdx = pos + innerClassM[0].length - 1;
      const closeIdx = findMatchingBraceJava(body, openIdx);
      const cBody = closeIdx !== -1 ? body.slice(openIdx + 1, closeIdx) : '';
      jsPieces.push(transpileJavaClass(cName, extName, cBody, classRegistry));
      pos = closeIdx !== -1 ? closeIdx + 1 : body.length;
      continue;
    }

    // Static helper methods and main method
    const methodM = rest.match(
      /^(?:(?:public|private|protected|static|final)\s+)*[\w<>\[\]]+\s+(\w+)\s*\(([^)]*)\)\s*(?:throws\s+[\w,\s]+)?\{/,
    );
    if (methodM) {
      const mName = methodM[1];
      const rawParams = methodM[2].trim();
      const paramNames = rawParams
        ? rawParams.split(',').map((p) => {
            const tokens = p.trim().split(/\s+/);
            return tokens[tokens.length - 1].replace(/\[\]$/, '');
          })
        : [];
      const openIdx = pos + methodM[0].length - 1;
      const closeIdx = findMatchingBraceJava(body, openIdx);
      const mBody = closeIdx !== -1 ? body.slice(openIdx + 1, closeIdx) : '';
      const translatedBody = translateJavaBlock(mBody);
      if (mName === 'main') {
        jsPieces.push(`function __javaMain() {\n${translatedBody}\n}`);
      } else {
        jsPieces.push(`function ${mName}(${paramNames.join(', ')}) {\n${translatedBody}\n}`);
      }
      pos = closeIdx !== -1 ? closeIdx + 1 : body.length;
      continue;
    }

    // Class-level static field declaration
    const semiIdx = rest.indexOf(';');
    if (semiIdx !== -1) {
      const fieldLine = rest.slice(0, semiIdx + 1).trim();
      jsPieces.push(translateJavaBlock(fieldLine));
      pos += semiIdx + 1;
    } else {
      break;
    }
  }

  jsPieces.push('__javaMain();');
  return jsPieces.join('\n');
}

function translateJavaBlock(code: string): string {
  return injectLoopGuard(rewriteJavaSafely(code));
}

function rewriteJavaSafely(code: string): string {
  let s = code;

  // Replace System.out calls
  s = s.replace(/System\.out\.println\s*\(/g, '__javaPrintln(');
  s = s.replace(/System\.out\.print\s*\(/g, '__javaPrint(');
  s = s.replace(/System\.out\.printf\s*\(/g, '__javaPrintf(');

  // Replace Scanner & StringBuilder & Collections
  s = s.replace(/\bScanner\s+(\w+)\s*=\s*new\s+Scanner\s*\(\s*System\.in\s*\)/g, 'let $1 = __javaScanner()');
  s = s.replace(/\bStringBuilder\s+(\w+)\s*=\s*new\s+StringBuilder\s*\(([^)]*)\)/g, 'let $1 = __javaSB($2)');
  s = s.replace(/\bnew\s+StringBuilder\s*\(([^)]*)\)/g, '__javaSB($1)');
  s = s.replace(/\b(?:ArrayList|List)<[^>]*>\s+(\w+)\s*=\s*new\s+ArrayList<[^>]*>\s*\([^)]*\)/g, 'let $1 = []');
  s = s.replace(/\b(?:HashSet|LinkedHashSet|TreeSet|Set)<[^>]*>\s+(\w+)\s*=\s*new\s+(?:HashSet|LinkedHashSet|TreeSet)<[^>]*>\s*\([^)]*\)/g, 'let $1 = new Set()');
  s = s.replace(/\b(?:HashMap|LinkedHashMap|TreeMap|Map)<[^>]*>\s+(\w+)\s*=\s*new\s+(?:HashMap|LinkedHashMap|TreeMap)<[^>]*>\s*\([^)]*\)/g, 'let $1 = new Map()');

  // Java char literals 'a' -> 'a' (when arithmetic like c - 'a' or 'a' + i, handle via helper!)
  // Replace new arrays
  s = s.replace(/\bnew\s+(?:int|long|short|byte|double|float)\s*\[([^\]]+)\]\s*\[([^\]]+)\]/g, 'Array.from({length: ($1)}, () => new Array($2).fill(0))');
  s = s.replace(/\bnew\s+(?:int|long|short|byte|double|float)\s*\[([^\]]+)\]/g, 'new Array($1).fill(0)');
  s = s.replace(/\bnew\s+boolean\s*\[([^\]]+)\]/g, 'new Array($1).fill(false)');
  s = s.replace(/\bnew\s+String\s*\[([^\]]+)\]/g, 'new Array($1).fill("")');
  s = s.replace(/\bnew\s+char\s*\[([^\]]+)\]/g, 'new Array($1).fill("")');
  s = s.replace(/\bnew\s+[\w<>]+\s*\[\]\s*\{([^}]*)\}/g, '[$1]');
  s = s.replace(/\b(?:final\s+)?(?:int|long|short|byte|double|float|boolean|char|String)\s*\[\s*\]\s*(\w+)\s*=\s*\{([^}]*)\}/g, 'let $1 = [$2]');
  s = s.replace(/\b(?:final\s+)?(?:int|long|short|byte|double|float|boolean|char|String)\s*\[\s*\]\s*\[\s*\]\s*(\w+)\s*=\s*\{([\s\S]*?)\};/g, (_, name: string, inner: string) => {
    return `let ${name} = [${inner.replace(/\{/g, '[').replace(/\}/g, ']')}];`;
  });

  // Enhanced for-loop
  s = s.replace(/\bfor\s*\(\s*(?:final\s+)?[\w<>[\]]+\s+(\w+)\s*:\s*([^)]+)\)/g, 'for (let $1 of $2)');

  // Strip Java type annotations in variable declarations (including Pattern, Matcher, custom Capitalized class types)
  s = s.replace(/\b(?:static\s+)?(?:final\s+)?(?:int|long|short|byte|double|float|boolean|char|String|Integer|Long|Double|Boolean|Character|Object|Pattern|Matcher)(?:\s*\[\s*\])*\s+(?=[A-Za-z_]\w*\s*(?:[=,;)]))/g, 'let ');
  // Strip custom class / generic List types in local declarations like `Student st = ...`, `List<Emp> list = ...`
  s = s.replace(/\b(?:final\s+)?(?:[A-Z][A-Za-z0-9_]*)(?:<[^>]*>)?(?:\s*\[\s*\])*\s+(?=[a-z_][A-Za-z0-9_]*\s*(?:[=;]))/g, (m) => {
    const trimmed = m.trim();
    if (/^(Return|Throw|New|Case|Else|Catch|Class|Extends|Implements)$/.test(trimmed)) return m;
    return 'let ';
  });
  // Java `throw new XxxException(msg)` -> `throw __javaMakeError("XxxException", msg)`
  s = s.replace(/\bthrow\s+new\s+([A-Za-z_]\w*)\s*\(([^)]*)\)/g, 'throw __javaMakeError("$1", $2)');
  // Inside for(let i = 0; ...) keep let; inside catch(Exception e) strip type
  s = s.replace(/\bcatch\s*\(\s*\w+\s+(\w+)\s*\)/g, 'catch ($1)');
  // Remove leading 'let' if duplicated after comma or inside parens
  s = s.replace(/,\s*let\s+/g, ', ');

  // Replace Java casts cleanly: (int)(expr) or (int)expr or (char)(expr)
  s = replaceJavaCasts(s);

  // Common Java standard library calls
  s = s.replace(/\bInteger\.parseInt\s*\(/g, '__javaParseInt(');
  s = s.replace(/\bLong\.parseLong\s*\(/g, '__javaParseInt(');
  s = s.replace(/\bDouble\.parseDouble\s*\(/g, 'Number(');
  s = s.replace(/\bInteger\.toBinaryString\s*\(/g, '__javaToBin(');
  s = s.replace(/\bLong\.toBinaryString\s*\(/g, '__javaToBin(');
  s = s.replace(/\bInteger\.toString\s*\(([^,)]+),\s*([^)]+)\)/g, 'Math.trunc(Number($1)).toString($2)');
  s = s.replace(/\bInteger\.toString\s*\(([^)]+)\)/g, 'String($1)');
  s = s.replace(/\bInteger\.bitCount\s*\(/g, '__javaBitCount(');
  s = s.replace(/\bInteger\.MAX_VALUE\b/g, '2147483647');
  s = s.replace(/\bInteger\.MIN_VALUE\b/g, '-2147483648');
  s = s.replace(/\bLong\.MAX_VALUE\b/g, 'Number.MAX_SAFE_INTEGER');
  s = s.replace(/\bLong\.MIN_VALUE\b/g, 'Number.MIN_SAFE_INTEGER');
  s = s.replace(/\bArrays\.sort\s*\(/g, '__javaSort(');
  s = s.replace(/\bArrays\.fill\s*\(/g, '__javaFill(');
  s = s.replace(/\bArrays\.copyOf\s*\(([^,]+),\s*([^)]+)\)/g, '($1).slice(0, $2)');
  s = s.replace(/\bArrays\.equals\s*\(/g, '__javaArraysEquals(');
  s = s.replace(/\bArrays\.toString\s*\(/g, '__javaArraysToString(');
  s = s.replace(/\bCollections\.reverse\s*\(/g, '__javaReverse(');
  s = s.replace(/\bCollections\.sort\s*\(/g, '__javaSort(');
  s = s.replace(/\bString\.valueOf\s*\(/g, 'String(');
  s = s.replace(/\bString\.join\s*\(/g, '__javaStringJoin(');
  s = s.replace(/\bString\.format\s*\(/g, '__javaFormat(');
  s = s.replace(/\bCharacter\.isLetter\s*\(/g, '__javaIsLetter(');
  s = s.replace(/\bCharacter\.isDigit\s*\(/g, '__javaIsDigit(');
  s = s.replace(/\bCharacter\.isLetterOrDigit\s*\(/g, '__javaIsLetterOrDigit(');
  s = s.replace(/\bCharacter\.isUpperCase\s*\(/g, '__javaIsUpper(');
  s = s.replace(/\bCharacter\.isLowerCase\s*\(/g, '__javaIsLower(');
  s = s.replace(/\bCharacter\.toUpperCase\s*\(/g, '__javaToUpper(');
  s = s.replace(/\bCharacter\.toLowerCase\s*\(/g, '__javaToLower(');
  s = s.replace(/\bMath\.pow\s*\(/g, 'Math.pow(');
  s = s.replace(/\.getMessage\(\)/g, '.message');
  s = s.replace(/\.length\(\)/g, '.length');
  s = s.replace(/\.toCharArray\(\)/g, '.split("")');
  s = s.replace(/!\s*([A-Za-z_]\w*(?:\[[^\]]*\]|\.[A-Za-z_]\w*(?:\[[^\]]*\])*)*)\.equals\(([^)]+)\)/g, '($1 !== ($2))');
  s = s.replace(/\.equals\(/g, ' === (');
  s = s.replace(/\.equalsIgnoreCase\(([^)]+)\)/g, '.toLowerCase() === ($1).toLowerCase()');
  s = s.replace(/\.contains\(/g, '.includes(');
  s = s.replace(/!\s*([A-Za-z_]\w*(?:\[[^\]]*\]|\.[A-Za-z_]\w*(?:\[[^\]]*\])*)*)\.isEmpty\(\)/g, '($1.length !== 0)');
  s = s.replace(/\.isEmpty\(\)/g, '.length === 0');
  s = rewriteJavaRegexMethod(s, 'replace', (args) =>
    args.length >= 2 ? `.split(String(${args[0]})).join(String(${args[1]}))` : `.replace(${args.join(', ')})`,
  );
  s = rewriteJavaRegexMethod(s, 'replaceAll', (args) =>
    args.length >= 2 ? `.replace(new RegExp(${args[0]}, "g"), ${args[1]})` : `.replaceAll(${args.join(', ')})`,
  );
  s = rewriteJavaRegexMethod(s, 'replaceFirst', (args) =>
    args.length >= 2 ? `.replace(new RegExp(${args[0]}), ${args[1]})` : `.replaceFirst(${args.join(', ')})`,
  );
  s = rewriteJavaRegexMethod(s, 'split', (args) =>
    args.length >= 1 ? `.split(new RegExp(${args[0]}))` : `.split()`,
  );
  s = rewriteJavaRegexMethod(s, 'matches', (args) =>
    args.length === 1 ? `__javaMatchesCheck(${args[0]})` : `.matches(${args.join(', ')})`,
  );
  // Fix receiver-based .matches(...) rewrite cleanly: expr.__javaMatchesCheck(pat) -> __javaStrMatches(expr, pat)
  s = rewriteReceiverMatches(s);
  s = s.replace(/((?:[A-Za-z_]\w*\.)*[A-Za-z_]\w*)\.getOrDefault\(/g, '__javaGetOrDefault($1, ');
  s = s.replace(/((?:[A-Za-z_]\w*\.)*[A-Za-z_]\w*)\.containsKey\(/g, '$1.has(');
  s = s.replace(/((?:[A-Za-z_]\w*\.)*[A-Za-z_]\w*)\.put\(/g, '$1.set(');
  s = s.replace(/((?:[A-Za-z_]\w*\.)*[A-Za-z_]\w*)\.size\(\)/g, '__javaSize($1)');
  s = s.replace(/\.add\(([^)]+)\)/g, (m, arg: string, offset: number, full: string) => {
    const before = full.slice(Math.max(0, offset - 20), offset);
    // Keep Set.add as .add, rewrite list.add if needed via prototype wrapper!
    void before;
    void arg;
    return m;
  });

  // Integer division `a / b`: rewrite literal/variable division via __javaDiv only when safe
  s = rewriteJavaCharArith(s);
  s = rewriteJavaIntDivision(s);
  // Fix `.equals(` replacement closing parens only if simple `a === (b)` -> valid JS!
  return s;
}

function rewriteJavaRegexMethod(s: string, method: string, build: (args: string[]) => string): string {
  const needle = '.' + method + '(';
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      out += ch;
      i++;
      while (i < s.length) {
        out += s[i];
        if (s[i] === '\\' && i + 1 < s.length) {
          out += s[i + 1];
          i += 2;
          continue;
        }
        if (s[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (s.startsWith(needle, i)) {
      const openIdx = i + needle.length - 1;
      const closeIdx = findMatchingParen(s, openIdx);
      if (closeIdx !== -1) {
        const prev = out.trimEnd();
        // Skip Pattern.matches(...) and Matcher.replaceAll/replaceFirst/matches
        if (
          (method === 'matches' && /\bPattern$/.test(prev)) ||
          ((method === 'replaceAll' || method === 'replaceFirst' || method === 'matches') &&
            /\bmatcher\([^)]*\)$/.test(prev))
        ) {
          out += s.slice(i, closeIdx + 1);
          i = closeIdx + 1;
          continue;
        }
        const rawArgs = s.slice(openIdx + 1, closeIdx);
        const args = splitTopLevel(rawArgs);
        out += build(args);
        i = closeIdx + 1;
        continue;
      }
    }
    out += ch;
    i++;
  }
  return out;
}

function rewriteReceiverMatches(s: string): string {
  // Handle simple `str.__javaMatchesCheck(pat)` while preserving Matcher.matches() (0-arg)
  return s.replace(/([A-Za-z_]\w*(?:\([^)]*\))?)__javaMatchesCheck\(([^)]+)\)/g, 'new RegExp("^(?:" + ($2) + ")$").test(String($1))');
}

function replaceJavaCasts(s: string): string {
  const rewritePrimCast = (input: string, typeRe: RegExp, fn: string): string => {
    let out = '';
    let i = 0;
    while (i < input.length) {
      const ch = input[i];
      if (ch === '"' || ch === "'") {
        const q = ch;
        out += ch;
        i++;
        while (i < input.length) {
          out += input[i];
          if (input[i] === '\\' && i + 1 < input.length) {
            out += input[i + 1];
            i += 2;
            continue;
          }
          if (input[i] === q) {
            i++;
            break;
          }
          i++;
        }
        continue;
      }
      if (ch === '(') {
        typeRe.lastIndex = i;
        const m = typeRe.exec(input);
        if (m && m.index === i) {
          let j = i + m[0].length;
          while (j < input.length && /\s/.test(input[j])) j++;
          if (j < input.length) {
            let exprEnd = -1;
            if (input[j] === '(') {
              const close = findMatchingParen(input, j);
              if (close !== -1) exprEnd = close + 1;
            } else if (/[A-Za-z_$]/.test(input[j])) {
              let k = j;
              while (k < input.length && /[A-Za-z0-9_$]/.test(input[k])) k++;
              while (k < input.length) {
                if (input[k] === '.' && k + 1 < input.length && /[A-Za-z_$]/.test(input[k + 1])) {
                  k++;
                  while (k < input.length && /[A-Za-z0-9_$]/.test(input[k])) k++;
                } else if (input[k] === '(') {
                  const close = findMatchingParen(input, k);
                  if (close === -1) break;
                  k = close + 1;
                } else if (input[k] === '[') {
                  let d = 1;
                  let mIdx = k + 1;
                  while (mIdx < input.length && d > 0) {
                    if (input[mIdx] === '[') d++;
                    else if (input[mIdx] === ']') d--;
                    mIdx++;
                  }
                  if (d !== 0) break;
                  k = mIdx;
                } else {
                  break;
                }
              }
              exprEnd = k;
            } else if (/\d/.test(input[j])) {
              let k = j;
              while (k < input.length && /[\d.]/.test(input[k])) k++;
              exprEnd = k;
            }
            if (exprEnd > j) {
              const inner = rewritePrimCast(input.slice(j, exprEnd), typeRe, fn);
              out += `${fn}(${inner})`;
              i = exprEnd;
              continue;
            }
          }
        }
      }
      out += ch;
      i++;
    }
    return out;
  };
  s = rewritePrimCast(s, /\(\s*(?:int|long|short|byte)\s*\)/gy, 'Math.trunc');
  s = rewritePrimCast(s, /\(\s*(?:double|float)\s*\)/gy, 'Number');
  s = rewritePrimCast(s, /\(\s*char\s*\)/gy, 'String.fromCharCode');
  // Strip reference-type casts like `((EmailSender) sender)` -> `((sender))`
  s = s.replace(/\(\s*\(\s*[A-Z][A-Za-z0-9_]*\s*\)\s*([A-Za-z_]\w*)\s*\)/g, '($1)');
  return s;
}

function rewriteJavaCharArith(s: string): string {
  // Handle `c - '0'`, `c - 'a'`, `c - 'A'`, `'a' + i`, `'A' + i`, `'0' + i`
  s = s.replace(/([A-Za-z_]\w*(?:\.\w+\([^)]*\)|\[[^\]]*\])?)\s*-\s*'0'/g, '($1.charCodeAt(0) - 48)');
  s = s.replace(/([A-Za-z_]\w*(?:\.\w+\([^)]*\)|\[[^\]]*\])?)\s*-\s*'a'/g, '($1.charCodeAt(0) - 97)');
  s = s.replace(/([A-Za-z_]\w*(?:\.\w+\([^)]*\)|\[[^\]]*\])?)\s*-\s*'A'/g, '($1.charCodeAt(0) - 65)');
  s = s.replace(/'a'\s*\+\s*([A-Za-z_]\w*)/g, '(97 + $1)');
  s = s.replace(/'A'\s*\+\s*([A-Za-z_]\w*)/g, '(65 + $1)');
  s = s.replace(/'0'\s*\+\s*([A-Za-z_]\w*)/g, '(48 + $1)');
  return s;
}

function rewriteJavaIntDivision(s: string): string {
  // Rewrite integer division `a / b` when neither side contains a decimal literal.
  // Keep URLs/regexes/comments safe by skipping strings and regex literals.
  let out = '';
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    if (ch === '"' || ch === "'") {
      const q = ch;
      out += ch;
      i++;
      while (i < s.length) {
        out += s[i];
        if (s[i] === '\\' && i + 1 < s.length) {
          out += s[i + 1];
          i += 2;
          continue;
        }
        if (s[i] === q) {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === '/' && s[i + 1] !== '/' && s[i + 1] !== '*' && s[i + 1] !== '=') {
      // Skip regex literals like /\s+/
      if (s.slice(i, i + 5) === '/\\s+/') {
        out += '/\\s+/';
        i += 5;
        continue;
      }
      out += ' / ';
      i++;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function runJava(code: string, stdin: string): RunExecution {
  const start = performance.now();
  const tokens = stdin.trim().length > 0 ? stdin.trim().split(/\s+/) : [];
  const rawLines = stdin.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  let tokenIdx = 0;
  let lineIdx = 0;
  let lineCharOffset = 0;
  const outLines: string[] = [];
  let curLine = '';
  let stepCount = 0;

  const __guard = () => {
    if (++stepCount > MAX_STEPS) throw new Error('Execution timed out (possible infinite loop).');
  };

  // Provide .add() and .size() compatibility for JS Arrays acting as ArrayList
  const origArrAdd = (Array.prototype as unknown as {add?: unknown}).add;
  const origArrSize = (Array.prototype as unknown as {size?: unknown}).size;
  const origArrGet = (Array.prototype as unknown as {get?: unknown}).get;
  const origArrRemove = (Array.prototype as unknown as {remove?: unknown}).remove;
  const origArrIsEmpty = (Array.prototype as unknown as {isEmpty?: unknown}).isEmpty;
  const origStrCompareTo = (String.prototype as unknown as {compareTo?: unknown}).compareTo;
  const patchProtos = () => {
    Object.defineProperty(Array.prototype, 'add', {
      value: function (v: unknown) {
        this.push(v);
        return true;
      },
      configurable: true,
    });
    Object.defineProperty(Array.prototype, 'size', {
      value: function () {
        return this.length;
      },
      configurable: true,
    });
    Object.defineProperty(Array.prototype, 'get', {
      value: function (i: number) {
        return this[i];
      },
      configurable: true,
    });
    Object.defineProperty(Array.prototype, 'remove', {
      value: function (idxOrVal: unknown) {
        if (typeof idxOrVal === 'number' && Number.isInteger(idxOrVal)) {
          return this.splice(idxOrVal, 1)[0];
        }
        const i = this.indexOf(idxOrVal);
        if (i !== -1) {
          this.splice(i, 1);
          return true;
        }
        return false;
      },
      configurable: true,
    });
    Object.defineProperty(Array.prototype, 'isEmpty', {
      value: function () {
        return this.length === 0;
      },
      configurable: true,
    });
    Object.defineProperty(String.prototype, 'compareTo', {
      value: function (other: unknown) {
        const a = String(this);
        const b = String(other);
        return a < b ? -1 : a > b ? 1 : 0;
      },
      configurable: true,
    });
    Object.defineProperty(Set.prototype, 'includes', {
      value: function (v: unknown) {
        return this.has(v);
      },
      configurable: true,
    });
  };
  const restoreProtos = () => {
    if (origArrAdd === undefined) delete (Array.prototype as unknown as {add?: unknown}).add;
    if (origArrSize === undefined) delete (Array.prototype as unknown as {size?: unknown}).size;
    if (origArrGet === undefined) delete (Array.prototype as unknown as {get?: unknown}).get;
    if (origArrRemove === undefined) delete (Array.prototype as unknown as {remove?: unknown}).remove;
    if (origArrIsEmpty === undefined) delete (Array.prototype as unknown as {isEmpty?: unknown}).isEmpty;
    if (origStrCompareTo === undefined) delete (String.prototype as unknown as {compareTo?: unknown}).compareTo;
    delete (Set.prototype as unknown as {includes?: unknown}).includes;
  };

  const advanceLinePos = (tok: string) => {
    while (lineIdx < rawLines.length) {
      const line = rawLines[lineIdx];
      const found = line.indexOf(tok, lineCharOffset);
      if (found !== -1) {
        lineCharOffset = found + tok.length;
        return;
      }
      lineIdx++;
      lineCharOffset = 0;
    }
  };

  const __javaScanner = () => ({
    hasNext: () => tokenIdx < tokens.length,
    hasNextInt: () => tokenIdx < tokens.length && /^[+-]?\d+$/.test(tokens[tokenIdx]),
    hasNextLong: () => tokenIdx < tokens.length && /^[+-]?\d+$/.test(tokens[tokenIdx]),
    next: () => {
      if (tokenIdx >= tokens.length) throw new Error('NoSuchElementException: no more tokens');
      const t = tokens[tokenIdx++];
      advanceLinePos(t);
      return t;
    },
    nextInt: () => {
      if (tokenIdx >= tokens.length) throw new Error('NoSuchElementException: no more integers');
      const t = tokens[tokenIdx++];
      advanceLinePos(t);
      const n = parseInt(t, 10);
      if (Number.isNaN(n)) throw new Error(`InputMismatchException: expected int, got '${t}'`);
      return n;
    },
    nextLong: () => {
      if (tokenIdx >= tokens.length) throw new Error('NoSuchElementException: no more longs');
      const t = tokens[tokenIdx++];
      advanceLinePos(t);
      const n = parseInt(t, 10);
      if (Number.isNaN(n)) throw new Error(`InputMismatchException: expected long, got '${t}'`);
      return n;
    },
    nextDouble: () => {
      if (tokenIdx >= tokens.length) throw new Error('NoSuchElementException: no more doubles');
      const t = tokens[tokenIdx++];
      advanceLinePos(t);
      return Number(t);
    },
    nextLine: () => {
      if (lineIdx >= rawLines.length) return '';
      const rest = rawLines[lineIdx].slice(lineCharOffset);
      lineIdx++;
      lineCharOffset = 0;
      // Advance tokenIdx past tokens consumed from rest
      if (rest.trim().length > 0) {
        const consumed = rest.trim().split(/\s+/).length;
        tokenIdx = Math.min(tokens.length, tokenIdx + consumed);
      }
      return rest;
    },
    close: () => {},
  });

  const __javaSB = (init?: string) => {
    let val = init ?? '';
    const sb = {
      append: (x: unknown) => {
        val += String(x);
        return sb;
      },
      reverse: () => {
        val = val.split('').reverse().join('');
        return sb;
      },
      toString: () => val,
      get length() {
        return val.length;
      },
      charAt: (i: number) => val[i],
    };
    return sb;
  };

  const __javaPrint = (x: unknown = '') => {
    const text = String(x);
    const parts = text.split('\n');
    for (let i = 0; i < parts.length - 1; i++) {
      outLines.push(curLine + parts[i]);
      curLine = '';
    }
    curLine += parts[parts.length - 1];
  };
  const __javaPrintln = (x: unknown = '') => {
    __javaPrint(String(x) + '\n');
  };
  const __javaFormat = (fmt: string, ...args: unknown[]) => {
    let ai = 0;
    return String(fmt)
      .replace(/%n/g, '\n')
      .replace(/%%|%([-+0 ]*)(\d*)(?:\.(\d+))?([dfsxXc])/g, (m, flags: string, width: string, prec: string | undefined, spec: string) => {
        if (m === '%%') return '%';
        const a = args[ai++];
        let res = '';
        if (spec === 'f') res = Number(a).toFixed(prec !== undefined ? parseInt(prec, 10) : 6);
        else if (spec === 'd') res = String(Math.trunc(Number(a)));
        else if (spec === 'x') res = Math.trunc(Number(a)).toString(16);
        else if (spec === 'X') res = Math.trunc(Number(a)).toString(16).toUpperCase();
        else res = String(a);
        if (width) {
          const w = parseInt(width, 10);
          const pad = flags.includes('0') && !flags.includes('-') ? '0' : ' ';
          if (flags.includes('-')) res = res.padEnd(w, ' ');
          else if (pad === '0' && res.startsWith('-')) res = '-' + res.slice(1).padStart(Math.max(0, w - 1), '0');
          else res = res.padStart(w, pad);
        }
        return res;
      });
  };
  const __javaPrintf = (fmt: string, ...args: unknown[]) => {
    __javaPrint(__javaFormat(fmt, ...args));
  };

  const __javaParseInt = (s: unknown, base = 10) => {
    const trimmed = String(s).trim();
    if (base === 10 && !/^[+-]?\d+$/.test(trimmed)) {
      throw new Error(`NumberFormatException: For input string: "${s}"`);
    }
    const n = parseInt(trimmed, base);
    if (Number.isNaN(n)) throw new Error(`NumberFormatException: For input string: "${s}"`);
    return n;
  };
  const __javaToBin = (n: number) => (n >>> 0).toString(2);
  const __javaBitCount = (n: number) => {
    let v = Math.trunc(n);
    let c = 0;
    while (v !== 0) {
      c += v & 1;
      v >>>= 1;
    }
    return c;
  };
  const __javaSort = (arr: unknown[]) => {
    arr.sort((a, b) => (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b))));
  };
  const __javaFill = (arr: unknown[], val: unknown) => arr.fill(val);
  const __javaArraysEquals = (a: unknown[], b: unknown[]) => a.length === b.length && a.every((v, i) => v === b[i]);
  const __javaArraysToString = (a: unknown[]) => '[' + a.join(', ') + ']';
  const __javaReverse = (a: unknown[]) => a.reverse();
  const __javaStringJoin = (sep: string, arr: unknown[]) => arr.join(sep);
  const __javaIsLetter = (c: string) => /^[A-Za-z]$/.test(String(c));
  const __javaIsDigit = (c: string) => /^[0-9]$/.test(String(c));
  const __javaIsLetterOrDigit = (c: string) => /^[A-Za-z0-9]$/.test(String(c));
  const __javaIsUpper = (c: string) => /^[A-Z]$/.test(String(c));
  const __javaIsLower = (c: string) => /^[a-z]$/.test(String(c));
  const __javaToUpper = (c: string) => String(c).toUpperCase();
  const __javaToLower = (c: string) => String(c).toLowerCase();
  const __javaGetOrDefault = (map: Map<unknown, unknown>, k: unknown, def: unknown) => (map.has(k) ? map.get(k) : def);
  const __javaSize = (x: unknown) => (x instanceof Set || x instanceof Map ? x.size : Array.isArray(x) ? x.length : 0);
  const __javaExtractFlags = (rawPat: string, flags = 0) => {
    let p = String(rawPat);
    let fl = '';
    const m = p.match(/^\(\?([ims]+)\)/);
    if (m) {
      fl += m[1];
      p = p.slice(m[0].length);
    }
    if ((flags & 2) && !fl.includes('i')) fl += 'i';
    if ((flags & 8) && !fl.includes('m')) fl += 'm';
    if ((flags & 32) && !fl.includes('s')) fl += 's';
    return {p, fl};
  };
  const __javaPattern = {
    CASE_INSENSITIVE: 2,
    MULTILINE: 8,
    DOTALL: 32,
    matches: (rawPat: string, text: string) => {
      const {p, fl} = __javaExtractFlags(rawPat, 0);
      return new RegExp(`^(?:${p})$`, fl).test(String(text));
    },
    compile: (rawPat: string, flags = 0) => {
      const {p, fl} = __javaExtractFlags(rawPat, flags);
      const gFlags = fl.includes('g') ? fl : fl + 'g';
      return {
        matcher: (text: string) => {
          const s = String(text);
          const rx = new RegExp(p, gFlags);
          let lastMatch: RegExpExecArray | null = null;
          return {
            find: () => {
              const m = rx.exec(s);
              if (m) {
                if (m[0].length === 0) rx.lastIndex++;
                lastMatch = m;
                return true;
              }
              return false;
            },
            matches: () => {
              const m = new RegExp(`^(?:${p})$`, fl).exec(s);
              if (m) {
                lastMatch = m;
                return true;
              }
              return false;
            },
            group: (idx = 0) => (lastMatch ? lastMatch[idx] ?? null : null),
            start: () => (lastMatch ? lastMatch.index ?? 0 : -1),
            end: () => (lastMatch ? (lastMatch.index ?? 0) + lastMatch[0].length : -1),
            replaceAll: (repl: string) => s.replace(new RegExp(p, gFlags), String(repl)),
            replaceFirst: (repl: string) => s.replace(new RegExp(p, fl), String(repl)),
          };
        },
      };
    },
  };

  const __javaMakeError = (name: string, msg: unknown = '') => {
    const err = new Error(String(msg));
    err.name = name;
    return err;
  };

  try {
    patchProtos();
    const js = transpileJava(code);
    const fn = new Function(
      '__guard',
      '__javaScanner',
      '__javaSB',
      '__javaPrint',
      '__javaPrintln',
      '__javaPrintf',
      '__javaFormat',
      '__javaParseInt',
      '__javaToBin',
      '__javaBitCount',
      '__javaSort',
      '__javaFill',
      '__javaArraysEquals',
      '__javaArraysToString',
      '__javaReverse',
      '__javaStringJoin',
      '__javaIsLetter',
      '__javaIsDigit',
      '__javaIsLetterOrDigit',
      '__javaIsUpper',
      '__javaIsLower',
      '__javaToUpper',
      '__javaToLower',
      '__javaGetOrDefault',
      '__javaSize',
      '__javaMakeError',
      'Pattern',
      js,
    );
    fn(
      __guard,
      __javaScanner,
      __javaSB,
      __javaPrint,
      __javaPrintln,
      __javaPrintf,
      __javaFormat,
      __javaParseInt,
      __javaToBin,
      __javaBitCount,
      __javaSort,
      __javaFill,
      __javaArraysEquals,
      __javaArraysToString,
      __javaReverse,
      __javaStringJoin,
      __javaIsLetter,
      __javaIsDigit,
      __javaIsLetterOrDigit,
      __javaIsUpper,
      __javaIsLower,
      __javaToUpper,
      __javaToLower,
      __javaGetOrDefault,
      __javaSize,
      __javaMakeError,
      __javaPattern,
    );
    if (curLine.length > 0) outLines.push(curLine);
    return {
      stdout: outLines.join('\n'),
      elapsedMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    if (curLine.length > 0) outLines.push(curLine);
    return {
      stdout: outLines.join('\n'),
      error: err instanceof Error ? err.message : String(err),
      elapsedMs: Math.round(performance.now() - start),
    };
  } finally {
    restoreProtos();
  }
}

export function executeCode(language: Language, code: string, stdin: string): RunExecution {
  if (language === 'javascript') return runJavaScript(code, stdin);
  if (language === 'python') return runPython(code, stdin);
  return runJava(code, stdin);
}
