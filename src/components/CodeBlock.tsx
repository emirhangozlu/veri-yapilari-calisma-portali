import React, { useMemo, useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { renderHighlightedJava } from '../utils/javaHighlight';

interface CodeBlockProps {
  codeKey?: string;
  title: string;
  defaultCode: string;
  consoleOutput?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  title,
  defaultCode,
  consoleOutput,
}) => {
  const [copied, setCopied] = useState(false);

  const highlightedCode = useMemo(() => renderHighlightedJava(defaultCode), [defaultCode]);
  const lineCount = useMemo(() => defaultCode.split('\n').length, [defaultCode]);

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(defaultCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = defaultCode;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <div className="my-4 rounded-xl border border-slate-800/90 bg-slate-900/90 overflow-hidden shadow-lg ornate-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-950/85 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex items-center gap-1.5 mr-1 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f56]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#27c93f]/85" />
          </div>
          <span className="text-xs font-semibold text-slate-200 truncate">{title}</span>
          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">
            Java
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 text-xs text-slate-200 hover:bg-slate-700 transition cursor-pointer"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Kopyalandı' : 'Kopyala'}
        </button>
      </div>

      <div className="overflow-x-auto bg-[#1e1e1e] py-3.5 pr-4 pl-2">
        <div className="flex font-mono text-xs leading-6">
          <div
            aria-hidden="true"
            className="select-none pr-3.5 mr-3.5 border-r border-[#333333] text-right text-[#858585] shrink-0"
          >
            {Array.from({ length: lineCount }, (_, idx) => (
              <div key={idx}>{idx + 1}</div>
            ))}
          </div>
          <pre className="m-0 flex-1 text-[#d4d4d4]">
            <code>{highlightedCode}</code>
          </pre>
        </div>
      </div>

      {consoleOutput && (
        <div className="border-t border-slate-800 bg-slate-950 px-3.5 py-2.5">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            <Terminal className="h-3.5 w-3.5" />
            Örnek Konsol Çıktısı
          </div>
          <pre className="overflow-x-auto text-xs leading-5 text-emerald-200/90">
            <code>{consoleOutput}</code>
          </pre>
        </div>
      )}
    </div>
  );
};
