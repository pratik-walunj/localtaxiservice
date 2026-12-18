"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { btn } from "@/components/admin/ui";

export function CopyButton({ text, label = "Copy link" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        } catch {
          window.prompt("Copy this link:", text);
        }
      }}
      className={btn.outline}
    >
      {done ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />} {done ? "Copied" : label}
    </button>
  );
}
