import { Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Download,
  Hammer,
  Volume2,
  VolumeX,
} from "lucide-react";
import { RustButton, type RuiVariant } from "@/components/kit/RustButton";
import { SpriteButton } from "@/components/kit/SpriteButton";
import { CopyChip } from "@/components/kit/CopyChip";
import { HudPlayground } from "@/components/catalog/HudPlayground";
import { MixHud } from "@/components/catalog/MixHud";
import { BORDERS, BUTTON_STYLES, EFFECTS, FONT_SETS, ICONS, MIX_ICONS, MIX_MENU_BUTTONS, MIX_MENU_FRAMES, MIX_PANELS, ROGUE_MENU_BUTTONS, ROGUE_MENU_FRAMES, ROGUE_WEB_BUTTONS, ROGUE_WEB_FRAMES, ROGUE_WEB_PANELS, TOKENS, ZOMBIE_BUTTONS, ZOMBIE_FRAMES, ZOMBIE_PANELS } from "@/lib/kit/catalog";
import { getMuted, setMuted } from "@/lib/kit/sound";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "buttons", label: "Buttons" },
  { id: "sprites", label: "Plates" },
  { id: "menu", label: "Menu" },
  { id: "borders", label: "Borders" },
  { id: "panels", label: "Panels" },
  { id: "icons", label: "Icons" },
  { id: "addons", label: "Addons" },
  { id: "rogue", label: "Rogue" },
  { id: "mix", label: "MiX HUD" },
  { id: "effects", label: "Effects" },
  { id: "fonts", label: "Fonts" },
  { id: "hud", label: "HUD" },
  { id: "oxide", label: "Oxide" },
];

export function KitApp() {
  const [mute, setMute] = useState(getMuted);
  const [tab, setTab] = useState("inventory");
  const [toggle, setToggle] = useState(true);
  const [held, setHeld] = useState<string | null>(null);

  const oxideSnippet = useMemo(
    () => `container.Add(new CuiButton
{
    Button = { Command = "outpost.craft", Color = "0.808 0.259 0.169 1" },
    RectTransform = { AnchorMin = "0.40 0.12", AnchorMax = "0.60 0.20" },
    Text = { Text = "CRAFT", FontSize = 14, Align = TextAnchor.MiddleCenter, Color = "0.91 0.89 0.86 1" }
}, root);`,
    [],
  );

  return (
    <div className="relative min-h-dvh bg-bg text-fg">
      <div className="kit-grit absolute inset-0" />
      <header className="relative border-b border-border kit-hero-tex">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-[11px] tracking-[0.28em] text-primary uppercase">
              MixMods · Oxide · uMod · CUI
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rui-btn rui-btn--icon rui-btn--sheet"
                aria-label={mute ? "Unmute clicks" : "Mute clicks"}
                onClick={() => {
                  const next = !mute;
                  setMuted(next);
                  setMute(next);
                }}
              >
                {mute ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
              </button>
              <Link to="/" className="rui-btn rui-btn--ghost rui-btn--sm">
                MixMods
              </Link>
              <a
                href="https://github.com/MickMickMick73/MixMods-Website"
                className="rui-btn rui-btn--ghost rui-btn--sm"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a href="/pack/rust-mod-ui-kit.zip" className="rui-btn rui-btn--sheet rui-btn--sm" download>
                <Download className="size-3.5" />
                Zip pack
              </a>
            </div>
          </div>
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl font-semibold tracking-[0.08em] text-fg uppercase sm:text-6xl">
              Rust Mod UI
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
              Industrial HUD kit in the traditional rust-orange / steel palette. Live press-plates,
              9-slice frames, borders, and Oxide colour tokens — built for plugin menus, loot panels,
              and workbenches.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <RustButton variant="oxide" size="lg" icon={<Hammer className="size-4" />}>
              Press me
            </RustButton>
            <RustButton variant="rivet" size="lg">
              Rivet plate
            </RustButton>
            <RustButton variant="ghost" size="lg">
              Cancel
            </RustButton>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-20 border-b border-border bg-bg/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 py-2 sm:px-6">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="rui-btn rui-btn--tab rui-btn--sm shrink-0"
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="relative mx-auto flex max-w-6xl flex-col gap-16 px-4 py-10 sm:px-6 sm:py-14">
        <section id="buttons">
          <SectionHead
            kicker="01"
            title="Button styles"
            copy="Ten CSS variants. Hold any plate — it sinks, the bevel flattens, and a rust flash hits the inner edge."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BUTTON_STYLES.map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-sm tracking-[0.16em] uppercase">{s.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{s.blurb}</p>
                  </div>
                  <CopyChip text={s.css} />
                </div>
                <RustButton
                  variant={s.id as RuiVariant}
                  block={s.id === "bar"}
                  selected={s.id === "tab"}
                  className={s.id === "bar" ? "justify-center" : undefined}
                >
                  {s.id === "tab" ? "Inventory" : "Hold to press"}
                </RustButton>
              </div>
            ))}
          </div>

          <div className="mt-8 rui-panel rui-panel--rivet p-4 sm:p-5">
            <h3 className="rui-panel__title mb-4">States · sizes · toggle</h3>
            <div className="flex flex-wrap items-center gap-2">
              <RustButton variant="oxide">Default</RustButton>
              <RustButton variant="oxide" className="is-selected">
                Selected
              </RustButton>
              <RustButton variant="oxide" disabled>
                Disabled
              </RustButton>
              <RustButton variant="sheet" size="sm">
                Small
              </RustButton>
              <RustButton variant="sheet" size="lg">
                Large
              </RustButton>
              <RustButton
                variant="oxide"
                className={cn("rui-toggle", toggle && "is-on")}
                aria-pressed={toggle}
                onClick={() => setToggle((v) => !v)}
              >
                <span className="rui-toggle__knob" />
              </RustButton>
            </div>
          </div>
        </section>

        <section id="sprites">
          <SectionHead
            kicker="02"
            title="Painted press plates"
            copy="Photoreal metal / wood / enamel sprites with matching hover, pressed, and disabled frames. Oxide CUI can swap the PNG on command; the catalog swaps them live on pointer down."
          />
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {BUTTON_STYLES.filter((s) => s.sprite).map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-display text-sm tracking-[0.16em] uppercase">{s.name} plate</h3>
                  <span className="font-display text-[10px] tracking-[0.16em] text-muted uppercase">
                    {held === s.id ? "Pressed" : "Idle"}
                  </span>
                </div>
                <SpriteButton
                  styleId={s.id}
                  large
                  className="w-full"
                  onPointerDown={() => setHeld(s.id)}
                  onPointerUp={() => setHeld(null)}
                  onPointerLeave={() => setHeld(null)}
                >
                  {s.name}
                </SpriteButton>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {(["normal", "hover", "pressed", "disabled"] as const).map((st) => (
                    <figure key={st} className="text-center">
                      <div
                        className="h-10 w-full bg-contain bg-center bg-no-repeat"
                        style={{
                          backgroundImage: `url("/pack/sprites/buttons/${s.id}/${st === "hover" && s.id === "ghost" ? "normal" : st}.png")`,
                        }}
                      />
                      <figcaption className="mt-1 font-display text-[10px] tracking-[0.14em] text-muted uppercase">
                        {st}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="menu">
          <SectionHead
            kicker="02b"
            title="MixMods menu pack"
            copy="New plates for main menus — same silhouette as the first pack, different materials — plus a Rogue Depot set (leather, amber, warehouse steel). Frames 9-slice."
          />
          <p className="mt-6 font-display text-xs tracking-widest text-primary uppercase">MixMods plates</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MIX_MENU_BUTTONS.map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <h3 className="mb-3 font-display text-sm tracking-widest uppercase">{s.name}</h3>
                <SpriteButton
                  styleId={s.id}
                  pack="/pack/menu-kit/mixmods/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-[0.2em] uppercase" style={{ color: "#7CFF4D" }}>Zombie / ooze</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {ZOMBIE_BUTTONS.map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <h3 className="mb-3 font-display text-sm tracking-widest uppercase">{s.name}</h3>
                <SpriteButton styleId={s.id} pack="/pack/menu-kit/zombie/buttons" large className="w-full">
                  {s.name}
                </SpriteButton>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {ZOMBIE_FRAMES.map((id) => (
              <div key={id} className={`mm-frame mm-frame--zom-${id} min-h-28 bg-surface/60 p-4`}>
                <p className="font-display text-xs tracking-widest uppercase">{id}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {ZOMBIE_PANELS.map((p) => (
              <div key={p.id} className={`mm-panel mm-panel--${p.id}`}>
                <p className="mb-3 font-display text-xs tracking-widest uppercase drop-shadow" style={{ color: "#7CFF4D" }}>{p.name}</p>
                <SpriteButton styleId="ooze" pack="/pack/menu-kit/zombie/buttons">{p.name}</SpriteButton>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-widest text-hunger uppercase">Rogue Depot plates</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROGUE_MENU_BUTTONS.map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <h3 className="mb-3 font-display text-sm tracking-widest uppercase">{s.name}</h3>
                <SpriteButton
                  styleId={s.id}
                  pack="/pack/menu-kit/rogue/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-widest text-hunger uppercase">RogueDepot.com chrome</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {ROGUE_WEB_BUTTONS.map((s) => (
              <div key={s.id} className="rui-panel rui-panel--hud p-4">
                <h3 className="mb-3 font-display text-sm tracking-widest uppercase">{s.name}</h3>
                <SpriteButton
                  styleId={s.id}
                  pack="/pack/rogue-web/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {ROGUE_WEB_FRAMES.map((id) => (
              <div key={id} className={`rd-frame rd-frame--${id} min-h-36 bg-[#0a0a10] p-5`}>
                <p className="font-display text-xs tracking-widest uppercase text-[#DC143C]">{id}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            {ROGUE_WEB_PANELS.map((p) => (
              <div key={p.id} className={`rd-panel rd-panel--${p.id}`}>
                <p className="mb-3 font-display text-xs tracking-widest uppercase text-[#DC143C] drop-shadow">{p.name}</p>
                <SpriteButton styleId="pulse" pack="/pack/rogue-web/buttons">
                  {p.name}
                </SpriteButton>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-widest text-primary uppercase">MixMods scene panels</p>
          <div className="mt-3 grid gap-4 lg:grid-cols-2">
            {MIX_PANELS.map((p) => (
              <div key={p.id} className={`mm-panel mm-panel--${p.id}`}>
                <p className="mb-3 font-display text-xs tracking-widest text-hunger uppercase drop-shadow">{p.name}</p>
                <SpriteButton styleId="sheet" pack="/pack/menu-kit/mixmods/buttons">
                  Open
                </SpriteButton>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-widest text-primary uppercase">MixMods frames</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MIX_MENU_FRAMES.map((id) => (
              <div key={id} className={`mm-frame mm-frame--mix-${id} min-h-28 bg-surface/60 p-4`}>
                <p className="font-display text-xs tracking-widest uppercase">{id}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 font-display text-xs tracking-widest text-hunger uppercase">Rogue Depot frames</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ROGUE_MENU_FRAMES.map((id) => (
              <div key={id} className={`mm-frame mm-frame--rogue-${id} min-h-28 bg-surface/60 p-4`}>
                <p className="font-display text-xs tracking-widest uppercase">{id}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href="https://github.com/MickMickMick73/MixMods-Menu-Kit"
              className="rui-btn rui-btn--sheet rui-btn--sm"
              target="_blank"
              rel="noreferrer"
            >
              Menu kit repo
            </a>
            <a href="/pack/mixmods-menu-kit.zip" className="rui-btn rui-btn--ghost rui-btn--sm" download>
              <Download className="size-3.5" />
              Menu zip
            </a>
          </div>
        </section>

        <section id="fonts" className="scroll-mt-4">
          <p className="font-display text-xs tracking-widest text-primary uppercase">Font sets</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-wide uppercase">Four type stacks</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Rogue neon, zombie ooze, Rust industrial, and a generic sci-fi stack. CSS in{" "}
            <code className="text-fg">/pack/fonts/fonts.css</code>.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {FONT_SETS.map((f) => (
              <article
                key={f.id}
                className={`ft-set ft-set--${f.id} rounded-sm border border-border bg-surface/70 p-5`}
              >
                <p className="ft-kicker">{f.kicker}</p>
                <h3 className="ft-title mt-2 text-3xl">{f.name}</h3>
                <p className="ft-body mt-3 text-lg">{f.sample}</p>
                <p className="ft-mono mt-3 text-xs" style={{ color: f.accent }}>
                  {f.display} · {f.body} · {f.mono}
                </p>
                <p className="ft-label mt-4 text-xs">Aa Bb Cc 0123 — CRAFT · SELL · RAID</p>
              </article>
            ))}
          </div>
        </section>

        <section id="borders">
          <SectionHead
            kicker="03"
            title="Borders"
            copy="Hairline, double-line HUD, rivets, oxide corner brackets, rust bleed, hazard tape, stencil dash, inner bevel."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BORDERS.map((b) => (
              <div key={b.id} className={cn(b.css, "bg-surface-2 p-5")}>
                <p className="font-display text-sm tracking-[0.16em] uppercase">{b.name}</p>
                <p className="mt-2 text-xs text-muted">{b.css}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="panels">
          <SectionHead
            kicker="04"
            title="Panels & frames"
            copy="Window chrome for plugin menus. 9-slice PNG frames ship in the pack; CSS panels work without images."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rui-panel rui-panel--rivet overflow-hidden">
              <div className="rui-panel__header">
                <h3 className="rui-panel__title">Workbench</h3>
                <span className="rui-badge rui-badge--oxide">Lv. 3</span>
              </div>
              <div className="rui-panel__body">
                <label className="rui-label" htmlFor="qty">
                  Quantity
                </label>
                <input id="qty" className="rui-input" defaultValue="1" />
                <div className="mt-3 flex gap-2">
                  <RustButton variant="oxide" size="sm">
                    Craft
                  </RustButton>
                  <RustButton variant="ghost" size="sm">
                    Close
                  </RustButton>
                </div>
              </div>
            </div>
            <div className="rui-panel rui-panel--crate overflow-hidden">
              <div className="rui-panel__header">
                <h3 className="rui-panel__title">Wooden crate</h3>
              </div>
              <div className="rui-panel__body text-sm leading-relaxed text-muted">
                Wood-stained storage chrome. Pair with crate plates for loot UIs.
              </div>
            </div>
            <div
              className="relative min-h-48 overflow-hidden rounded-[2px] bg-surface p-6"
              style={{
                borderImage: "url('/pack/sprites/frames/panel.png') 18% fill",
                borderImageWidth: 24,
                borderStyle: "solid",
              }}
            >
              <p className="font-display tracking-[0.16em] uppercase">9-slice steel frame</p>
              <p className="mt-2 text-sm text-muted">PNG frame with corner rivets — empty centre for your widgets.</p>
            </div>
            <div
              className="relative min-h-48 rounded-[2px] bg-surface/80 p-6"
              style={{
                borderImage: "url('/pack/sprites/frames/hud.png') 12% fill",
                borderImageWidth: 16,
                borderStyle: "solid",
              }}
            >
              <p className="font-display tracking-[0.16em] uppercase">Thin HUD frame</p>
              <p className="mt-2 text-sm text-muted">Double-line landscape chrome for overlays.</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {(["tl", "tr", "bl", "br"] as const).map((c) => (
              <img
                key={c}
                src={`/pack/sprites/brackets/${c}.png`}
                alt={`${c} corner bracket`}
                className="h-16 w-16 object-contain"
              />
            ))}
          </div>
        </section>

        <section id="icons">
          <SectionHead
            kicker="05"
            title="HUD icons"
            copy="Nineteen industrial tiles — craft, vitals, combat, build, plus shop, teleport, and raid."
          />
          <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8">
            {ICONS.map((ic) => (
              <button
                key={ic.id}
                type="button"
                className="rui-slot h-20 w-full min-w-0"
                aria-label={ic.label}
              >
                <img src={`/pack/sprites/icons/${ic.id}.png`} alt="" className="size-12 object-contain" />
                <span className="sr-only">{ic.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 font-display text-[11px] tracking-[0.14em] text-muted uppercase">
            Hover a slot — oxide rim. Click the HUD below to select loot.
          </p>
        </section>

        <section id="addons">
          <SectionHead
            kicker="05b"
            title="Addon plates"
            copy="Close plate, status pills, riveted rule, recessed stamina track, panel fill, plus shop / teleport / raid glyphs — sized for MixSprint, MixGovern, MixRaidBases, MixCommerce."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="rui-panel rui-panel--fill overflow-hidden">
              <header className="rui-panel__header">
                <h3 className="rui-panel__title">Workbench</h3>
                <button
                  type="button"
                  className="rui-sprite rui-close"
                  aria-label="Close"
                  onPointerDown={() => setHeld("close")}
                  onPointerUp={() => setHeld(null)}
                  onPointerLeave={() => setHeld(null)}
                >
                  ×
                </button>
              </header>
              <hr className="rui-rule" />
              <div className="rui-panel__body flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" className="rui-sprite rui-pill rui-pill--ok">
                    On
                  </button>
                  <button type="button" className="rui-sprite rui-pill rui-pill--bad">
                    Off
                  </button>
                  <span className="font-display text-[11px] tracking-[0.16em] text-muted uppercase">
                    {held === "close" ? "Close pressed" : "Hold the X plate"}
                  </span>
                </div>
                <div>
                  <div className="mb-1 flex justify-between font-display text-[10px] tracking-[0.16em] text-muted uppercase">
                    <span>Stamina</span>
                    <span className="tabular-nums text-fg">72</span>
                  </div>
                  <div className="rui-track">
                    <div className="rui-track__fill" style={{ width: "72%" }} />
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted">
                  Panel fill is the carbon-steel tile — not a border. Rule sits between header and body.
                </p>
              </div>
            </div>
            <div className="rui-panel rui-panel--hud p-4">
              <h3 className="mb-3 font-display text-sm tracking-[0.16em] uppercase">New glyphs</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "coin", label: "Shop" },
                  { id: "teleport", label: "Teleport" },
                  { id: "raid", label: "Raid" },
                ].map((ic) => (
                  <figure key={ic.id} className="rui-slot h-24 w-full min-w-0 flex-col gap-1">
                    <img
                      src={`/pack/addons/sprites/icons/${ic.id}.png`}
                      alt=""
                      className="size-12 object-contain"
                    />
                    <figcaption className="font-display text-[10px] tracking-[0.14em] text-muted uppercase">
                      {ic.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="https://github.com/MickMickMick73/Rust-Mod-UI-Kit-Addons"
                  className="rui-btn rui-btn--sheet rui-btn--sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  Addons repo
                </a>
                <a href="/pack/rust-mod-ui-kit-addons.zip" className="rui-btn rui-btn--ghost rui-btn--sm" download>
                  <Download className="size-3.5" />
                  Addons zip
                </a>
                <CopyChip text="rui-sprite rui-close" />
                <CopyChip text="rui-pill rui-pill--ok" />
              </div>
            </div>
          </div>
        </section>

        <section id="rogue">
          <SectionHead
            kicker="05b"
            title="Rogue Depot"
            copy="Profile kit for the leather-jumpsuit survivor — isolated avatars, riveted badge, depot banners, and a ROGUE DEPOT wordmark. Background stripped, amber flair kept."
          />
          <div className="mt-6 overflow-hidden rounded-md border border-border bg-black/40">
            <div className="relative">
              <img
                src="/pack/rogue-depot/banner_profile_1920x560.jpg"
                alt=""
                className="h-44 w-full object-cover sm:h-56"
              />
              <img
                src="/pack/rogue-depot/avatar_badge_512.png"
                alt="Rogue Depot avatar"
                className="absolute bottom-0 left-6 size-24 translate-y-1/2 drop-shadow-xl sm:size-28"
              />
            </div>
            <div className="flex flex-col gap-3 px-6 pb-6 pt-16 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <img
                  src="/pack/rogue-depot/wordmark.png"
                  alt="ROGUE DEPOT"
                  className="h-8 w-auto object-contain sm:h-10"
                />
                <p className="mt-2 max-w-md text-sm text-muted">
                  Outpost trader. Mismatched boots, same beard. Isolated cutout plus circular badge for the profile page.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://github.com/MickMickMick73/Rogue-Depot-Media"
                  className="rui-btn rui-btn--sheet rui-btn--sm"
                  target="_blank"
                  rel="noreferrer"
                >
                  Media repo
                </a>
                <a href="/pack/rogue-depot-media.zip" className="rui-btn rui-btn--ghost rui-btn--sm" download>
                  <Download className="size-3.5" />
                  Media zip
                </a>
              </div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["banner_profile_1920x560.jpg", "Profile 1920×560"],
              ["banner_profile_1920x480.jpg", "Profile 1920×480"],
              ["mixmods_700.png", "MixMods 700"],
              ["mixmods_stacked_420.png", "MixMods stacked"],
              ["avatar_badge_512.png", "Badge 512"],
              ["avatar_512.png", "Portrait 512"],
              ["wordmark_stacked.png", "Rogue stacked"],
              ["poster.jpg", "Poster"],
            ].map(([file, label]) => (
              <a
                key={file}
                href={`/pack/rogue-depot/${file}`}
                download
                className="group overflow-hidden rounded-md border border-border bg-black/30"
              >
                <img
                  src={`/pack/rogue-depot/${file}`}
                  alt=""
                  className="h-24 w-full object-contain bg-[#1a1410] sm:h-28"
                />
                <p className="px-2 py-1.5 font-display text-[10px] tracking-[0.14em] text-muted uppercase group-hover:text-primary">
                  {label}
                </p>
              </a>
            ))}
          </div>
        </section>

        <section id="mix">
          <SectionHead
            kicker="05c"
            title="MiX Server Pack"
            copy="Oval-porthole HUD with clean transparent wells and five aligned text fields. Click a well to arm it — icons stay square inside the ovals."
          />
          <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-8 lg:grid-cols-10">
            {MIX_ICONS.map((ic) => (
              <figure key={ic.id} className="rui-slot h-20 w-full min-w-0 flex-col gap-1">
                <img
                  src={`/pack/mix-hud/sprites/icons/${ic.id}.png`}
                  alt=""
                  className="size-10 object-contain"
                />
                <figcaption className="font-display text-[10px] tracking-[0.12em] text-muted uppercase">
                  {ic.label}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="https://github.com/MickMickMick73/Rust-Mod-UI-HUD-Panel"
              className="rui-btn rui-btn--sheet rui-btn--sm"
              target="_blank"
              rel="noreferrer"
            >
              HUD Panel repo
            </a>
            <a href="/pack/rust-mod-ui-hud-panel.zip" className="rui-btn rui-btn--ghost rui-btn--sm" download>
              <Download className="size-3.5" />
              HUD Panel zip
            </a>
            <a
              href="https://github.com/MickMickMick73/Rust-Mod-UI-Mix-HUD"
              className="rui-btn rui-btn--ghost rui-btn--sm"
              target="_blank"
              rel="noreferrer"
            >
              Mix window repo
            </a>
            <CopyChip text="rui-sprite mix-tab" />
            <CopyChip text="rui-sprite mix-chip" />
          </div>
          <div className="mt-8">
            <MixHud />
          </div>
        </section>

        <section id="effects">
          <SectionHead
            kicker="06"
            title="Effects"
            copy="Scanlines, grit multiply, oxide glow, vignette, select pulse. Stack on any panel."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EFFECTS.map((fx) => (
              <div key={fx.id} className={cn("rui-panel rui-panel--hud min-h-28 p-5", fx.css)}>
                <p className="font-display tracking-[0.16em] uppercase">{fx.name}</p>
                <p className="mt-2 text-xs text-muted">{fx.css}</p>
              </div>
            ))}
            <div className="rui-panel rui-panel--hud min-h-28 p-5">
              <p className="mb-3 font-display tracking-[0.16em] uppercase">Tabs</p>
              <div className="flex gap-1">
                {["inventory", "clothing", "craft"].map((t) => (
                  <RustButton
                    key={t}
                    variant="tab"
                    size="sm"
                    selected={tab === t}
                    onClick={() => setTab(t)}
                  >
                    {t}
                  </RustButton>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="hud">
          <SectionHead
            kicker="07"
            title="Plugin HUD"
            copy="A working loot / craft overlay. Click slots, smash Craft, watch vitals. This is the kit in a real panel."
          />
          <div className="mt-6">
            <HudPlayground />
          </div>
        </section>

        <section id="oxide">
          <SectionHead
            kicker="08"
            title="Oxide / tokens"
            copy="Colours as Unity 0–1 floats for CuiButton / CuiPanel. Drop rust-ui.css on a web UI, or host the PNGs with ImageLibrary."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {TOKENS.map((t) => (
              <div key={t.hex} className="flex items-center gap-3 border border-border bg-surface p-3">
                <span className="size-10 shrink-0 border border-border" style={{ background: t.hex }} />
                <div className="min-w-0">
                  <p className="font-display text-sm tracking-[0.14em] uppercase">{t.name}</p>
                  <p className="truncate font-sans text-xs text-muted">
                    {t.hex} · {t.use}
                  </p>
                  <CopyChip text={t.oxide} className="mt-1" />
                </div>
              </div>
            ))}
          </div>
          <pre className="mt-6 overflow-x-auto border border-border bg-surface-2 p-4 text-[12px] leading-relaxed text-fg">
            <code>{oxideSnippet}</code>
          </pre>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyChip text={oxideSnippet} label="Copy C# snippet" />
            <a href="/pack/oxide/OutpostUi.cs" className="rui-btn rui-btn--sheet rui-btn--sm" download>
              OutpostUi.cs
            </a>
            <a href="/pack/rust-ui.css" className="rui-btn rui-btn--ghost rui-btn--sm" download>
              rust-ui.css
            </a>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border px-4 py-8 text-center">
        <p className="font-display text-[11px] tracking-[0.18em] text-muted uppercase">
          Fan-made kit for plugin UIs · not affiliated with Facepunch Studios
        </p>
      </footer>
    </div>
  );
}

function SectionHead({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return (
    <div className="max-w-2xl">
      <p className="font-display text-[11px] tracking-[0.28em] text-primary uppercase">{kicker}</p>
      <h2 className="mt-1 font-display text-2xl font-semibold tracking-[0.08em] uppercase sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
    </div>
  );
}
