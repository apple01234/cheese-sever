"use client";

import { useState } from "react";

export default function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex items-center gap-3 rounded-xl border border-cheese/20 bg-ink px-4 py-3 font-mono text-sm">
      <span className="select-none text-grass">&gt;</span>
      <code className="flex-1 overflow-x-auto whitespace-nowrap text-cheese-soft">{command}</code>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch {
            /* 클립보드 권한이 없으면 무시 */
          }
        }}
        className="shrink-0 rounded-lg bg-cheese/10 px-3 py-1 text-xs font-bold text-cheese transition hover:bg-cheese/20"
      >
        {copied ? "복사됨!" : "복사"}
      </button>
    </div>
  );
}
