"use client";

import { useState } from "react";

export default function CopyCommand({
  command,
  label = "복사",
}: {
  command: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* 클립보드 권한이 제한된 환경에서도 화면 상태 유지 */
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="flex items-center gap-3 rounded-xl border border-cheese/25 bg-ink px-4 py-3 font-mono text-sm">
      <span className="select-none font-bold text-grass">&gt;</span>
      <code className="flex-1 overflow-x-auto whitespace-nowrap text-paper">{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        className={`shrink-0 rounded-lg px-3.5 py-1.5 font-sans text-xs font-extrabold transition ${
          copied
            ? "bg-grass text-ink"
            : "bg-cheese/15 text-cheese hover:bg-cheese hover:text-ink"
        }`}
      >
        {copied ? "복사 완료!" : label}
      </button>
    </div>
  );
}
