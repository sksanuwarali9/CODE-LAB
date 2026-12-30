import React, {useRef} from 'react';
import type {Language} from '../types/problem';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: Language;
  onRunShortcut?: () => void;
  placeholder?: string;
}

export function CodeEditor({
  value,
  onChange,
  language,
  onRunShortcut,
  placeholder,
}: CodeEditorProps) {
  const gutterRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lines = value.split('\n');
  const lineCount = Math.max(lines.length, 14);

  const syncScroll = () => {
    if (gutterRef.current && textareaRef.current) {
      gutterRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRunShortcut?.();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const indent = '    ';

      if (e.shiftKey) {
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const selected = value.slice(lineStart, end);
        const dedented = selected.replace(/^ {1,4}/gm, '');
        const removed = selected.length - dedented.length;
        const next = value.slice(0, lineStart) + dedented + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          target.selectionStart = Math.max(lineStart, start - (selected.startsWith(' ') ? Math.min(4, start - lineStart) : 0));
          target.selectionEnd = Math.max(lineStart, end - removed);
        });
      } else {
        const next = value.slice(0, start) + indent + value.slice(end);
        onChange(next);
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + indent.length;
        });
      }
      return;
    }

    if (e.key === 'Enter') {
      const target = e.currentTarget;
      const start = target.selectionStart;
      const lineStart = value.lastIndexOf('\n', start - 1) + 1;
      const currentLine = value.slice(lineStart, start);
      const leadingSpaces = currentLine.match(/^ */)?.[0] ?? '';
      const trimmed = currentLine.trimEnd();
      const extraIndent =
        (language === 'python' && trimmed.endsWith(':')) ||
        (language !== 'python' && trimmed.endsWith('{'))
          ? '    '
          : '';
      if (leadingSpaces || extraIndent) {
        e.preventDefault();
        const insert = '\n' + leadingSpaces + extraIndent;
        const next = value.slice(0, start) + insert + value.slice(target.selectionEnd);
        onChange(next);
        requestAnimationFrame(() => {
          target.selectionStart = target.selectionEnd = start + insert.length;
        });
      }
    }
  };

  return (
    <div className="relative flex border-2 border-[#141414] bg-[#141414] text-[#FBF9F2]">
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="select-none overflow-hidden border-r border-[#2A2A27] bg-[#191917] px-3 py-4 text-right font-mono text-xs leading-6 text-[#6D6D66] tabular-nums"
      >
        {Array.from({length: lineCount}, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onScroll={syncScroll}
        onKeyDown={handleKeyDown}
        spellCheck={false}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        placeholder={placeholder}
        aria-label={`${language} code editor`}
        className="code-scroll min-h-[340px] w-full resize-y bg-[#141414] px-4 py-4 font-mono text-sm leading-6 text-[#FBF9F2] outline-none placeholder:text-[#6D6D66]"
      />
    </div>
  );
}
