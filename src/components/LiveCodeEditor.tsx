"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Play, RotateCcw, Terminal } from "lucide-react";
import type { LiveEditorStarter } from "@/types/content";

type EditorTab = "html" | "css" | "js";

interface LiveCodeEditorProps {
  starter: LiveEditorStarter;
  defaultTab?: EditorTab;
  heading?: string;
}

const DEFAULT_STARTER: LiveEditorStarter = {
  html: `<div class="demo">\n  <h2>Try editing this code!</h2>\n  <p>Change HTML, CSS, or JavaScript and inspect the live preview.</p>\n  <button id="btn">Click me</button>\n</div>`,
  css: `body {\n  font-family: system-ui, sans-serif;\n  padding: 1.5rem;\n  background: #f8fafc;\n  color: #0f172a;\n}\nbutton {\n  background: #0d9488;\n  color: #fff;\n  border: 0;\n  padding: 0.6rem 1.1rem;\n  border-radius: 0.5rem;\n  font-weight: 600;\n  cursor: pointer;\n}`,
  js: `let clicks = 0;\ndocument.getElementById("btn").addEventListener("click", () => {\n  clicks++;\n  console.log("Button clicked", clicks, "time(s)");\n});`,
};

function buildSrcDoc(html: string, css: string, js: string, runId: number): string {
  const safeJs = js.replace(/<\/script>/gi, "<\\/script>");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${css}</style>
</head>
<body>
${html}
<script>
(function(){
  const send = (level, args) => {
    try {
      const text = args.map((a) => {
        if (typeof a === "object") {
          try { return JSON.stringify(a); } catch { return String(a); }
        }
        return String(a);
      }).join(" ");
      parent.postMessage({ source: "ysn-live-editor", runId: ${runId}, level, text }, "*");
    } catch {}
  };
  const origLog = console.log;
  const origErr = console.error;
  console.log = (...args) => { origLog.apply(console, args); send("log", args); };
  console.error = (...args) => { origErr.apply(console, args); send("error", args); };
  window.addEventListener("error", (e) => send("error", [e.message]));
  try {
    ${safeJs}
  } catch (err) {
    send("error", [err && err.message ? err.message : String(err)]);
  }
})();
</script>
</body>
</html>`;
}

export function LiveCodeEditor({
  starter = DEFAULT_STARTER,
  defaultTab = "html",
  heading = "Live HTML, CSS & JavaScript Editor",
}: LiveCodeEditorProps) {
  const [tab, setTab] = useState<EditorTab>(defaultTab);
  const [html, setHtml] = useState(starter.html);
  const [css, setCss] = useState(starter.css);
  const [js, setJs] = useState(starter.js);
  const [runId, setRunId] = useState(1);
  const [autoRun, setAutoRun] = useState(true);
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<Array<{ level: string; text: string }>>([]);
  const [debouncedCode, setDebouncedCode] = useState({
    html: starter.html,
    css: starter.css,
    js: starter.js,
  });

  useEffect(() => {
    if (!autoRun) return;
    const timer = window.setTimeout(() => {
      setLogs([]);
      setRunId((n) => n + 1);
      setDebouncedCode({ html, css, js });
    }, 320);
    return () => window.clearTimeout(timer);
  }, [html, css, js, autoRun]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || data.source !== "ysn-live-editor") return;
      if (data.runId !== runId) return;
      setLogs((prev) => [...prev.slice(-19), { level: data.level, text: data.text }]);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [runId]);

  const srcDoc = useMemo(
    () => buildSrcDoc(debouncedCode.html, debouncedCode.css, debouncedCode.js, runId),
    [debouncedCode, runId]
  );

  const activeValue = tab === "html" ? html : tab === "css" ? css : js;
  const updateActive = (val: string) => {
    if (tab === "html") setHtml(val);
    else if (tab === "css") setCss(val);
    else setJs(val);
  };

  const handleRun = () => {
    setLogs([]);
    setRunId((n) => n + 1);
    setDebouncedCode({ html, css, js });
  };

  const handleReset = () => {
    setHtml(starter.html);
    setCss(starter.css);
    setJs(starter.js);
    setLogs([]);
    setRunId((n) => n + 1);
    setDebouncedCode(starter);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="surface-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-elevated/80 px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-fg">{heading}</h3>
          <p className="text-xs text-muted">Runs safely inside a sandboxed preview right in your browser.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-muted">
            <input
              type="checkbox"
              checked={autoRun}
              onChange={(e) => setAutoRun(e.target.checked)}
              className="accent-primary"
            />
            <span>Live</span>
          </label>
          <button
            type="button"
            onClick={handleRun}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-fg transition-opacity hover:opacity-90"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Run</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-primary/60"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? "Copied" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-fg transition-colors hover:border-primary/60"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Split panes */}
      <div className="grid lg:grid-cols-2">
        {/* Code editor pane */}
        <div className="flex flex-col border-b border-border lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-1 border-b border-border bg-surface px-3 py-2">
            {(["html", "css", "js"] as EditorTab[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setTab(item)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide transition-colors ${
                  tab === item
                    ? "bg-primary text-primary-fg"
                    : "text-muted hover:bg-surface-elevated hover:text-fg"
                }`}
              >
                {item === "js" ? "JavaScript" : item.toUpperCase()}
              </button>
            ))}
          </div>
          <textarea
            value={activeValue}
            onChange={(e) => updateActive(e.target.value)}
            spellCheck={false}
            aria-label={`${tab.toUpperCase()} code editor`}
            className="code-scroll min-h-[260px] flex-1 resize-y bg-[#0b1220] p-4 font-mono text-[13px] leading-relaxed text-slate-100 focus:outline-none"
          />
        </div>

        {/* Live preview + console */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-2 text-xs font-medium text-muted">
            <span>Preview</span>
            <span className="font-mono text-[11px]">sandboxed iframe</span>
          </div>
          <iframe
            key={runId}
            title="Live code output preview"
            srcDoc={srcDoc}
            sandbox="allow-scripts"
            className="min-h-[220px] w-full flex-1 bg-white"
          />
          <div className="border-t border-border bg-surface-elevated/70 p-3">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Terminal className="h-3.5 w-3.5" />
                Console ({logs.length})
              </span>
              {logs.length > 0 && (
                <button
                  type="button"
                  onClick={() => setLogs([])}
                  className="text-[11px] font-medium lowercase text-muted hover:text-fg"
                >
                  clear
                </button>
              )}
            </div>
            <div className="code-scroll max-h-24 overflow-y-auto font-mono text-xs">
              {logs.length === 0 ? (
                <p className="text-muted/80">Console output appears here when your JS runs.</p>
              ) : (
                logs.map((entry, idx) => (
                  <p
                    key={`${idx}-${entry.text}`}
                    className={
                      entry.level === "error"
                        ? "text-rose-500"
                        : "text-fg"
                    }
                  >
                    {entry.level === "error" ? "✕ " : "> "}
                    {entry.text}
                  </p>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
