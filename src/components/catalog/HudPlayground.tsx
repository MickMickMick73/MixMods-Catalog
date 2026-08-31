import { useState } from "react";
import { Flame, Hammer } from "lucide-react";
import { RustButton } from "@/components/kit/RustButton";
import { ICONS } from "@/lib/kit/catalog";
import { thud } from "@/lib/kit/sound";
import { cn } from "@/lib/utils";

const LOOT = [
  { icon: "hammer", qty: 1 },
  { icon: "rifle", qty: 1 },
  { icon: "food", qty: 12 },
  { icon: "coin", qty: 84 },
  { icon: "flame", qty: 38 },
  { icon: "raid", qty: 1 },
  { icon: "teleport", qty: 2 },
  { icon: "gear", qty: 1 },
];

export function HudPlayground() {
  const [sel, setSel] = useState(0);
  const [hp] = useState(72);
  const [hunger] = useState(41);
  const [thirst] = useState(63);
  const [open, setOpen] = useState(true);
  const [crafted, setCrafted] = useState(0);
  const [online, setOnline] = useState(true);

  if (!open) {
    return (
      <div className="flex justify-center py-10">
        <RustButton variant="oxide" onClick={() => setOpen(true)}>
          Open loot
        </RustButton>
      </div>
    );
  }

  return (
    <div className="rui-panel rui-panel--fill rui-fx-scanlines mx-auto w-full max-w-xl overflow-hidden">
      <header className="rui-panel__header">
        <h3 className="rui-panel__title">Scrap box</h3>
        <button
          type="button"
          className="rui-sprite rui-close"
          aria-label="Close"
          onPointerDown={() => thud()}
          onClick={() => setOpen(false)}
        >
          ×
        </button>
      </header>
      <hr className="rui-rule" />
      <div className="rui-panel__body grid gap-4 sm:grid-cols-[1fr_150px]">
        <div>
          <div className="mb-3 grid grid-cols-4 gap-1.5 sm:grid-cols-5">
            {Array.from({ length: 15 }, (_, i) => {
              const item = LOOT[i];
              return (
                <button
                  key={i}
                  type="button"
                  className={cn("rui-slot", sel === i && item && "is-selected", !item && "is-empty")}
                  onClick={() => item && setSel(i)}
                  aria-label={item ? ICONS.find((x) => x.id === item.icon)?.label : "Empty slot"}
                >
                  {item ? (
                    <>
                      <img
                        src={
                          ["coin", "raid", "teleport"].includes(item.icon)
                            ? `/pack/addons/sprites/icons/${item.icon}.png`
                            : `/pack/sprites/icons/${item.icon}.png`
                        }
                        alt=""
                        className="size-9 object-contain"
                      />
                      <span className="absolute right-1 bottom-0.5 font-display text-[10px] tabular-nums tracking-wider text-fg">
                        {item.qty}
                      </span>
                    </>
                  ) : null}
                </button>
              );
            })}
          </div>
          <RustButton
            variant="oxide"
            block
            icon={<Hammer className="size-4" />}
            onClick={() => setCrafted((n) => n + 1)}
          >
            Craft bandage
          </RustButton>
          {crafted > 0 ? (
            <p className="mt-2 font-display text-[11px] tracking-[0.16em] text-muted uppercase">
              Crafted {crafted} · scrap -2
            </p>
          ) : null}
        </div>
        <aside className="flex flex-col gap-3">
          <button
            type="button"
            className={cn("rui-sprite rui-pill", online ? "rui-pill--ok" : "rui-pill--bad")}
            onPointerDown={() => thud()}
            onClick={() => setOnline((v) => !v)}
          >
            {online ? "On" : "Off"}
          </button>
          <Vital label="Health" value={hp} />
          <Vital label="Hunger" value={hunger} />
          <Vital label="Thirst" value={thirst} />
          <RustButton variant="crate" size="sm" icon={<Flame className="size-3.5" />}>
            Smelt
          </RustButton>
          <RustButton variant="hazard" size="sm">
            Drop
          </RustButton>
        </aside>
      </div>
    </div>
  );
}

function Vital({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between font-display text-[10px] tracking-[0.16em] text-muted uppercase">
        <span>{label}</span>
        <span className="tabular-nums text-fg">{value}</span>
      </div>
      <div className="rui-track">
        <div className="rui-track__fill" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
