"use client";

import { useState } from "react";

export function CopyCurl({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard.writeText(command);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="shrink-0 rounded border border-white/20 px-2 py-1 font-mono text-[11px] text-[var(--term-muted)] transition-colors hover:border-[var(--term-accent)] hover:text-[var(--term-accent)]"
      aria-label="Copiar comando"
    >
      {copied ? "copiado ✓" : "copiar"}
    </button>
  );
}
