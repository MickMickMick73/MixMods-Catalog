import { useState, type Dispatch, type SetStateAction } from "react";
import { SpriteButton } from "@/components/kit/SpriteButton";
import { thud } from "@/lib/kit/sound";
import { cn } from "@/lib/utils";

const MIX = "/pack/mix-hud/sprites";
const HUD = "/pack/hud-panel";

const OVALS = [
  { id: "menu", left: "4.04%", top: "3.67%", width: "11.44%", height: "25%" },
  { id: "heli", left: "20.32%", top: "3.67%", width: "11.37%", height: "25%" },
  { id: "brad", left: "36.54%", top: "3.67%", width: "11.31%", height: "24.9%" },
  { id: "cargo", left: "52.69%", top: "3.67%", width: "11.37%", height: "25%" },
  { id: "drop", left: "68.98%", top: "3.67%", width: "11.44%", height: "25%" },
  { id: "ch47", left: "85.2%", top: "3.78%", width: "11.44%", height: "24.9%" },
] as const;

const FIELDS = {
  players: { left: "4.71%", top: "35.61%", width: "90.92%", height: "12.96%" },
  scrap: { left: "4.71%", top: "52.14%", width: "42.53%", height: "12.86%" },
  rp: { left: "49.33%", top: "52.14%", width: "46.3%", height: "12.86%" },
  day: { left: "4.71%", top: "68.16%", width: "90.92%", height: "11.94%" },
  server: { left: "4.71%", top: "83.06%", width: "90.92%", height: "11.94%" },
} as const;

const EVENTS = [
  { id: "heli", label: "Heli" },
  { id: "brad", label: "Brad" },
  { id: "cargo", label: "Cargo" },
  { id: "drop", label: "Drop" },
  { id: "ch47", label: "CH47" },
] as const;

const TABS = [
  { id: "home", label: "Home" },
  { id: "guide", label: "Guide" },
  { id: "tune", label: "Tune" },
  { id: "gov", label: "Gov" },
  { id: "shop", label: "Shop" },
  { id: "world", label: "World" },
  { id: "apt", label: "Apt" },
  { id: "bases", label: "Bases" },
  { id: "mods", label: "Mods" },
] as const;

function ico(id: string) {
  return `${MIX}/icons/${id}.png`;
}

export function MixHud() {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("shop");
  const [incoming, setIncoming] = useState<string[]>(["brad", "cargo", "drop", "ch47"]);
  const [scrap, setScrap] = useState(600);
  const [rp, setRp] = useState(1719);
  const [flash, setFlash] = useState("");

  function ping(msg: string) {
    thud();
    setFlash(msg);
  }

  return (
    <div className="mix-stage">
      <div className="ohud-stage">
        <aside className="ohud" aria-label="Event HUD">
          <img className="ohud-panel" src={`${HUD}/hud_panel.png`} alt="" />
          {OVALS.map((ov) => {
            if (ov.id === "menu") {
              return (
                <button
                  key={ov.id}
                  type="button"
                  className="ohud-oval"
                  style={{ left: ov.left, top: ov.top, width: ov.width, height: ov.height }}
                  aria-label="Open menu"
                  onPointerDown={() => thud()}
                  onClick={() => setOpen(true)}
                >
                  <img src={`${HUD}/icon_menu.png`} alt="" />
                </button>
              );
            }
            const on = incoming.includes(ov.id);
            const label = EVENTS.find((e) => e.id === ov.id)?.label ?? ov.id;
            return (
              <button
                key={ov.id}
                type="button"
                className={cn("ohud-oval", on && "is-on")}
                style={{ left: ov.left, top: ov.top, width: ov.width, height: ov.height }}
                onPointerDown={() => thud()}
                onClick={() =>
                  setIncoming((v) =>
                    v.includes(ov.id) ? v.filter((id) => id !== ov.id) : [...v, ov.id],
                  )
                }
                aria-pressed={on}
                title={on ? `${label} on the map` : `${label} idle`}
              >
                <img
                  src={`${HUD}/icon_${ov.id}_${on ? "on" : "off"}.png`}
                  alt=""
                />
              </button>
            );
          })}
          <div className="ohud-slot" style={FIELDS.players}>
            <img src={`${HUD}/icon_players.png`} alt="" />
            <span className="ohud-grow">Players 1/150</span>
            <img src={`${HUD}/icon_sleep.png`} alt="" />
            <span className="ohud-muted">sleep 1</span>
            <img src={`${HUD}/icon_queue.png`} alt="" />
            <span className="ohud-muted">q 0</span>
          </div>
          <div className="ohud-slot" style={FIELDS.scrap}>
            <img src={`${HUD}/icon_scrap.png`} alt="" />
            <span className="ohud-scrap">{scrap}</span>
          </div>
          <div className="ohud-slot" style={FIELDS.rp}>
            <img src={`${HUD}/icon_rp.png`} alt="" />
            <span className="ohud-rp">{rp}</span>
          </div>
          <div className="ohud-slot" style={FIELDS.day}>
            <img src={`${HUD}/icon_clock.png`} alt="" />
            <span>Day 11:45</span>
            <span className="ohud-grow" />
            <img src={`${HUD}/icon_grid.png`} alt="" />
            <span className="ohud-muted">H6</span>
          </div>
          <div className="ohud-slot" style={FIELDS.server}>
            <p className="ohud-server">MixMods AU</p>
          </div>
        </aside>
        <p className="ohud-hint">/hud to hide · click a well to arm it</p>
      </div>

      {open ? (
        <section className="mix-window min-w-0 overflow-hidden">
          <header className="mix-window__header">
            <h2 className="mix-window__title">MiX Server Pack</h2>
            <button
              type="button"
              className="rui-sprite mix-close"
              aria-label="Close"
              onPointerDown={() => thud()}
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </header>
          <nav className="mix-tabs" aria-label="MiX tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={cn("rui-sprite mix-tab", tab === t.id && "is-on")}
                onPointerDown={() => thud()}
                onClick={() => setTab(t.id)}
              >
                <img src={ico(t.id)} alt="" />
                {t.label}
              </button>
            ))}
          </nav>
          <hr className="mix-rule" />
          <div className="mix-body">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm tracking-[0.12em] uppercase">
                MiX {TABS.find((t) => t.id === tab)?.label} — scrap {scrap} · RP {rp}
              </p>
              <div className="flex flex-wrap gap-1.5">
                <SpriteButton
                  styleId="oxide"
                  className="mix-action"
                  onClick={() => ping("Refreshed")}
                >
                  Refresh
                </SpriteButton>
                <SpriteButton
                  styleId="rivet"
                  className="mix-action"
                  onClick={() => ping("Admin")}
                >
                  <img src={ico("admin")} alt="" className="mix-ico--sm" />
                  Admin
                </SpriteButton>
              </div>
            </div>
            <TabBody
              tab={tab}
              scrap={scrap}
              rp={rp}
              setScrap={setScrap}
              setRp={setRp}
              ping={ping}
            />
            {flash ? (
              <p className="mt-3 font-display text-[11px] tracking-[0.16em] text-muted uppercase">
                {flash}
              </p>
            ) : null}
          </div>
        </section>
      ) : (
        <div className="flex items-center justify-center py-12">
          <SpriteButton styleId="oxide" onClick={() => setOpen(true)}>
            Open MiX pack
          </SpriteButton>
        </div>
      )}
    </div>
  );
}

function TabBody({
  tab,
  scrap,
  rp,
  setScrap,
  setRp,
  ping,
}: {
  tab: string;
  scrap: number;
  rp: number;
  setScrap: Dispatch<SetStateAction<number>>;
  setRp: Dispatch<SetStateAction<number>>;
  ping: (msg: string) => void;
}) {
  if (tab === "shop") {
    return (
      <div className="flex flex-col gap-3">
        <div className="mix-card">
          <p className="mix-toast__kicker mb-2">0 categories · 0 items · transfers on</p>
          <div className="mix-row">
            <img src={ico("scrap")} alt="" className="mix-ico" />
            <div className="mix-meta">
              <strong>Scrap</strong>
              <span>{scrap} spendable</span>
            </div>
            <SpriteButton
              styleId="hazard"
              className="mix-action"
              onClick={() => {
                setScrap((s) => Math.max(0, s - 100));
                ping("Scrap -100");
              }}
            >
              −100
            </SpriteButton>
            <SpriteButton
              styleId="oxide"
              className="mix-action"
              onClick={() => {
                setScrap((s) => s + 100);
                ping("Scrap +100");
              }}
            >
              +100
            </SpriteButton>
          </div>
          <div className="mix-row">
            <img src={ico("rp")} alt="" className="mix-ico" />
            <div className="mix-meta">
              <strong>+1000 RP</strong>
              <span>Add 1000 points · {rp} RP</span>
            </div>
            <SpriteButton
              styleId="oxide"
              className="mix-action"
              onClick={() => {
                setRp((n) => n + 1000);
                ping("Granted 1000 RP");
              }}
            >
              Grant
            </SpriteButton>
            <img src={ico("players")} alt="" className="mix-ico" />
            <div className="mix-meta">
              <strong>Players</strong>
              <span>Return to player list</span>
            </div>
            <SpriteButton styleId="rivet" className="mix-action" onClick={() => ping("Back")}>
              Back
            </SpriteButton>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="mix-card mix-row">
            <img src={ico("scrap")} alt="" className="mix-ico" />
            <div className="mix-meta">
              <strong>+1000 scrap</strong>
              <span>Add 1000 scrap</span>
            </div>
            <SpriteButton
              styleId="oxide"
              className="mix-action"
              onClick={() => {
                setScrap((s) => s + 1000);
                ping("Granted 1000 scrap");
              }}
            >
              Grant
            </SpriteButton>
          </div>
          <div className="mix-card mix-row">
            <img src={ico("scrap")} alt="" className="mix-ico" />
            <div className="mix-meta">
              <strong>Zero scrap</strong>
              <span>Reset scrap to 0</span>
            </div>
            <SpriteButton
              styleId="hazard"
              className="mix-action"
              onClick={() => {
                setScrap(0);
                ping("Scrap zeroed");
              }}
            >
              Zero
            </SpriteButton>
          </div>
        </div>
      </div>
    );
  }

  const copy: Record<string, { title: string; body: string; icon: string }> = {
    home: {
      title: "Outpost",
      body: "Welcome to the MiX pack. Event wells on the overlay fire heli / Bradley / cargo / drop / CH47 warnings when they are on the map.",
      icon: "home",
    },
    guide: {
      title: "Field manual",
      body: "RP from raids and kills. Shop grants are admin-only. Overlay the CUI text — sprites have no baked letters.",
      icon: "guide",
    },
    tune: {
      title: "Server tune",
      body: "Drop this pack over MixSprint sliders — use the recessed bar from the addons kit for stamina / rates.",
      icon: "tune",
    },
    gov: {
      title: "Governance",
      body: "Laws, taxes, and player standing. Pair the gavel glyph with MixGovern panels.",
      icon: "gov",
    },
    world: {
      title: "World",
      body: "Teleports, map markers, grid. Pair with the globe glyph and MixEntityScale.",
      icon: "world",
    },
    apt: {
      title: "Apartments",
      body: "Claim and inspect apartment plots. The block glyph is sized for the tab plate.",
      icon: "apt",
    },
    bases: {
      title: "Raid bases",
      body: "Schedule MixRaidBases. The compound glyph is the tab mark; raid/explosion sits in the addons pack.",
      icon: "bases",
    },
    mods: {
      title: "Mods",
      body: "Plugin modules for the server pack. Cartridge glyph — not a cog.",
      icon: "mods",
    },
  };
  const c = copy[tab] ?? copy.home;
  return (
    <div className="mix-card mix-row">
      <img src={ico(c.icon)} alt="" className="mix-ico" />
      <div className="mix-meta">
        <strong>{c.title}</strong>
        <span>{c.body}</span>
      </div>
    </div>
  );
}
