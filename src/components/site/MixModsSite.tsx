import { Link } from "@tanstack/react-router";
import { Download, Github, MapPin } from "lucide-react";
import { MixHud } from "@/components/catalog/MixHud";
import { RustButton } from "@/components/kit/RustButton";
import { SpriteButton } from "@/components/kit/SpriteButton";
import { BUTTON_STYLES, FONT_SETS, ICONS, MIX_MENU_BUTTONS, MIX_PANELS, ROGUE_MENU_BUTTONS, ROGUE_WEB_BUTTONS, ROGUE_WEB_FRAMES, ROGUE_WEB_PANELS, ZOMBIE_BUTTONS, ZOMBIE_FRAMES, ZOMBIE_PANELS } from "@/lib/kit/catalog";
import { MODS, REPOS } from "@/lib/mixmods/content";

const NAV = [
  { href: "#mods", label: "Mods" },
  { href: "#kit", label: "Kit" },
  { href: "#hud", label: "HUD" },
  { href: "#outpost", label: "Outpost" },
] as const;

export function MixModsSite() {
  return (
    <div className="relative min-h-dvh bg-bg text-fg">
      <div className="kit-grit absolute inset-0" />

      <header className="relative z-20 border-b border-border bg-bg/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <img
              src="/pack/rogue-depot/avatar_badge_512.png"
              alt=""
              className="size-10 object-contain sm:size-11"
            />
            <img
              src="/pack/rogue-depot/mixmods_560.png"
              alt="MixMods"
              className="h-7 w-auto object-contain sm:h-8"
            />
          </a>
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="rui-btn rui-btn--ghost rui-btn--sm">
                {item.label}
              </a>
            ))}
            <Link to="/kit" className="rui-btn rui-btn--sheet rui-btn--sm">
              Full kit
            </Link>
          </nav>
          <Link to="/kit" className="rui-btn rui-btn--oxide rui-btn--sm md:hidden">
            Kit
          </Link>
        </div>
      </header>

      <main id="top" className="relative">
        <section className="relative overflow-hidden border-b border-border">
          <img
            src="/pack/rogue-depot/banner_header.jpg"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent" />
          <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-display text-xs tracking-widest text-primary uppercase">
                MixMods AU · Oxide / uMod
              </p>
              <img
                src="/pack/rogue-depot/mixmods.png"
                alt="MIXMODS"
                className="mt-4 h-12 w-auto max-w-[min(100%,20rem)] object-contain object-left sm:h-20 sm:max-w-full"
              />
              <p className="mt-5 max-w-md text-base leading-relaxed text-fg/90">
                Industrial HUD, event rails, and outpost tools for Rust servers.
                Same weathered steel as the depot — no default CUI grey.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#mods" className="rui-btn rui-btn--oxide rui-btn--lg">
                  Browse mods
                </a>
                <a
                  href="https://github.com/MickMickMick73/MixMods-Website"
                  className="rui-btn rui-btn--sheet rui-btn--lg"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="size-4" />
                  GitHub
                </a>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted">
                <MapPin className="size-4 text-primary" />
                Built in rust country, Queensland.
              </p>
            </div>
          </div>
        </section>

        <section id="mods" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-display text-xs tracking-widest text-primary uppercase">01 · Suite</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-wide uppercase">The mods</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            One chrome language across HUD, shop, government, and raid callouts. Click a well on the live HUD
            further down to arm an event.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MODS.map((mod) => (
              <article key={mod.id} className="rui-border rui-border--rivet bg-surface/80 p-4">
                <div className="flex items-center gap-3">
                  <img
                    src={`/pack/mix-hud/sprites/icons/${mod.icon}.png`}
                    alt=""
                    className="size-12 object-contain"
                  />
                  <div>
                    <p className="font-display text-xs tracking-widest text-hunger uppercase">{mod.tag}</p>
                    <h3 className="font-display text-xl font-semibold tracking-wide uppercase">{mod.name}</h3>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{mod.blurb}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="kit" className="border-y border-border bg-surface/40">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <p className="mt-10 font-display text-xs tracking-widest text-primary uppercase">Font sets</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {FONT_SETS.map((f) => (
                <article key={f.id} className={`ft-set ft-set--${f.id} border border-border bg-bg/70 p-4`}>
                  <p className="ft-kicker">{f.kicker}</p>
                  <h3 className="ft-title mt-1 text-2xl">{f.name}</h3>
                  <p className="ft-body mt-2">{f.sample}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 font-display text-xs tracking-widest text-primary uppercase">02 · Chrome</p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-wide uppercase">UI kit on this page</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Oxide plates, rivet, crate, stencil, hazard — press them. These are the same sprites the plugins drop into CUI.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {BUTTON_STYLES.filter((s) => s.sprite).map((s) => (
                <SpriteButton key={s.id} styleId={s.id}>
                  {s.name}
                </SpriteButton>
              ))}
            </div>
            <p className="mt-8 font-display text-xs tracking-widest text-primary uppercase">MixMods menu plates</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MIX_MENU_BUTTONS.map((s) => (
                <SpriteButton
                  key={s.id}
                  styleId={s.id}
                  pack="/pack/menu-kit/mixmods/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              ))}
            </div>
            <p className="mt-10 font-display text-xs tracking-[0.2em] uppercase" style={{ color: "#7CFF4D" }}>
              Zombie / ooze
            </p>
            <p className="mt-1 text-sm text-muted">Toxic green plates, drip frames, and filled horde panels.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {ZOMBIE_BUTTONS.map((s) => (
                <SpriteButton
                  key={s.id}
                  styleId={s.id}
                  pack="/pack/menu-kit/zombie/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {ZOMBIE_FRAMES.map((id) => (
                <div key={id} className={`mm-frame mm-frame--zom-${id} min-h-28 bg-bg/80 p-4`}>
                  <p className="font-display text-xs tracking-widest uppercase" style={{ color: "#7CFF4D" }}>{id}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {ZOMBIE_PANELS.map((p) => (
                <div key={p.id} className={`mm-panel mm-panel--${p.id}`}>
                  <p className="mb-3 font-display text-xs tracking-widest uppercase drop-shadow" style={{ color: "#7CFF4D" }}>{p.name}</p>
                  <SpriteButton styleId="ooze" pack="/pack/menu-kit/zombie/buttons" className="min-w-[9rem]">
                    {p.name}
                  </SpriteButton>
                </div>
              ))}
            </div>
            <p className="mt-8 font-display text-xs tracking-widest text-hunger uppercase">Rogue Depot plates</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {ROGUE_MENU_BUTTONS.map((s) => (
                <SpriteButton
                  key={s.id}
                  styleId={s.id}
                  pack="/pack/menu-kit/rogue/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              ))}
            </div>
            <p className="mt-10 font-display text-xs tracking-widest text-primary uppercase">
              Rust scene frames
            </p>
            <p className="mt-1 text-sm text-muted">
              Filled panels — riveted border with a darkened Rust scene so plates sit on a background, not a hole.
            </p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {MIX_PANELS.map((p, i) => (
                <div key={p.id} className={`mm-panel mm-panel--${p.id}`}>
                  <p className="mb-3 font-display text-xs tracking-widest text-hunger uppercase drop-shadow">{p.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {MIX_MENU_BUTTONS.slice(i, i + 2).map((s) => (
                      <SpriteButton
                        key={s.id}
                        styleId={s.id}
                        pack="/pack/menu-kit/mixmods/buttons"
                        className="min-w-[9rem]"
                      >
                        {s.name}
                      </SpriteButton>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 font-display text-xs tracking-widest text-hunger uppercase">
              RogueDepot.com chrome
            </p>
            <p className="mt-1 text-sm text-muted">
              Pulse / ghost / neon — crimson marketplace CTAs, not gold metal.
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {ROGUE_WEB_BUTTONS.map((s) => (
                <SpriteButton
                  key={s.id}
                  styleId={s.id}
                  pack="/pack/rogue-web/buttons"
                  large
                  className="w-full"
                >
                  {s.name}
                </SpriteButton>
              ))}
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {ROGUE_WEB_FRAMES.map((id) => (
                <div key={id} className={`rd-frame rd-frame--${id} min-h-36 bg-[#0a0a10] p-5`}>
                  <p className="font-display text-xs tracking-widest uppercase text-[#DC143C]">{id}</p>
                  <p className="mt-1 text-xs text-muted">RogueDepot chrome</p>
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {ROGUE_WEB_PANELS.map((p) => (
                <div key={p.id} className={`rd-panel rd-panel--${p.id}`}>
                  <p className="mb-3 font-display text-xs tracking-widest uppercase text-[#DC143C] drop-shadow">{p.name}</p>
                  <SpriteButton styleId="pulse" pack="/pack/rogue-web/buttons" className="min-w-[9rem]">
                    {p.name}
                  </SpriteButton>
                </div>
              ))}
            </div>
            <a
              href="https://github.com/MickMickMick73/Rogue-Depot-Web-Kit"
              className="rui-btn rui-btn--sheet rui-btn--sm mt-4"
              target="_blank"
              rel="noreferrer"
            >
              Web kit repo
            </a>
            <div className="mm-frame mm-frame--rogue-leather mt-8 p-6">
              <p className="font-display text-xs tracking-widest text-hunger uppercase">Rogue Depot frame</p>
              <p className="mt-2 text-sm text-muted">Stitched leather 9-slice — drop this around a main menu panel.</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {BUTTON_STYLES.filter((s) => !s.sprite).slice(0, 4).map((s) => (
                <RustButton key={s.id} variant={s.id as "oxide"}>
                  {s.name}
                </RustButton>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {ICONS.slice(0, 10).map((ic) => (
                <figure key={ic.id} className="rui-slot flex flex-col items-center gap-1 p-2">
                  <img src={`/pack/sprites/icons/${ic.id}.png`} alt="" className="size-10 object-contain" />
                  <figcaption className="font-display text-[10px] tracking-widest text-muted uppercase">
                    {ic.label}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/kit" className="rui-btn rui-btn--oxide">
                Open the full kit
              </Link>
            </div>
          </div>
        </section>

        <section id="hud" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="font-display text-xs tracking-widest text-primary uppercase">03 · Live</p>
          <h2 className="mt-1 font-display text-3xl font-semibold tracking-wide uppercase">Mix HUD</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            The oval panel with transparent wells. Arm an event — the icon stays square inside the porthole.
          </p>
          <div className="mt-8">
            <MixHud />
          </div>
        </section>

        <section id="outpost" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
            <div className="flex justify-center">
              <img
                src="/pack/rogue-depot/avatar_full_1024.png"
                alt="MixMods outpost operator"
                className="h-80 w-auto object-contain sm:h-[28rem]"
              />
            </div>
            <div>
              <p className="font-display text-xs tracking-widest text-primary uppercase">04 · Outpost</p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-wide uppercase">
                Same survivor, same steel
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                MixMods is the Australian workshop behind the HUD strip, the riveted plates, and the Rogue Depot
                profile kit. Fan-made Oxide chrome — not Facepunch. Built to sit on a wipe without looking like a
                stock CUI overlay.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {REPOS.map((r) => (
                  <a
                    key={r.href}
                    href={r.href}
                    className="rui-btn rui-btn--ghost rui-btn--sm"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {r.label}
                  </a>
                ))}
              </div>
              <a href="/pack/rogue-depot-media.zip" className="rui-btn rui-btn--sheet mt-6" download>
                <Download className="size-4" />
                Media zip
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <img src="/pack/rogue-depot/mixmods_560.png" alt="MixMods" className="h-6 w-auto object-contain" />
          <p className="text-xs tracking-wide text-muted uppercase">
            Fan-made · Oxide / uMod · Not affiliated with Facepunch
          </p>
        </div>
      </footer>
    </div>
  );
}
