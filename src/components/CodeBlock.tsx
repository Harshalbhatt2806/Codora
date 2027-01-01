"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

interface CodeBlockProps {
  title?: string;
  language: string;
  code: string;
  explanation?: string;
  output?: string;
}

export function CodeBlock({
  title,
  language,
  code,
  explanation,
  output,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard environments
      const area = document.createElement("textarea");
      area.value = code;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-elevated/70 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-primary">
            {language}
          </span>
          {title && (
            <span className="truncate text-sm font-medium text-fg">{title}</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-xs font-medium text-fg transition-colors hover:border-primary/60 hover:text-primary"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <pre className="code-scroll overflow-x-auto bg-[#0b1220] p-4 text-[13px] leading-relaxed text-slate-100 sm:p-5">
        <code className="font-mono">{code}</code>
      </pre>

      {(explanation || output) && (
        <div className="space-y-3 border-t border-border bg-surface p-4 sm:px-5">
          {explanation && (
            <p className="text-sm leading-relaxed text-muted">
              <strong className="font-semibold text-fg">Explanation: </strong>
              {explanation}
            </p>
          )}
          {output && (
            <div className="rounded-lg border border-border/80 bg-surface-elevated/70 p-3">
              <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted">
                <Terminal className="h-3.5 w-3.5" />
                <span>Expected Output</span>
              </div>
              <pre className="code-scroll overflow-x-auto whitespace-pre-wrap font-mono text-xs text-fg">
                {output}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
