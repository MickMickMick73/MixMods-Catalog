import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyChip({ text, label, className }: { text: string; label?: string; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[2px] border border-border bg-surface px-2 py-1 font-display text-[11px] tracking-[0.14em] text-muted uppercase",
        className,
      )}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setOk(true);
        window.setTimeout(() => setOk(false), 1400);
      }}
    >
      {ok ? <Check className="size-3" /> : <Copy className="size-3" />}
      {ok ? "Copied" : (label ?? text)}
    </button>
  );
}
