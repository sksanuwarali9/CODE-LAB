import type {Language} from '../../types/problem';

export function makeTemplates(py: string, javaBody: string, js: string): Record<Language, string> {
  return {
    python: py.trim(),
    java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
${javaBody
  .trim()
  .split('\n')
  .map((line) => (line.length ? '        ' + line : ''))
  .join('\n')}
    }
}`,
    javascript: js.trim(),
  };
}

export function makeSolutions(py: string, javaBody: string, js: string): Record<Language, string> {
  return makeTemplates(py, javaBody, js);
}

export function makeJavaWithHelpers(helpers: string, mainBody: string): string {
  return `import java.util.*;

public class Main {
${helpers
  .trim()
  .split('\n')
  .map((line) => (line.length ? '    ' + line : ''))
  .join('\n')}

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
${mainBody
  .trim()
  .split('\n')
  .map((line) => (line.length ? '        ' + line : ''))
  .join('\n')}
    }
}`;
}
