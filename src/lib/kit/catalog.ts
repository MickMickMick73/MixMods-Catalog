export type ButtonStyle = {
  id: string;
  name: string;
  blurb: string;
  css: string;
  sprite?: boolean;
};

export const BUTTON_STYLES: ButtonStyle[] = [
  { id: "oxide", name: "Oxide", blurb: "Classic rust-orange enamel plate. Primary actions.", css: "rui-btn rui-btn--oxide", sprite: true },
  { id: "sheet", name: "Sheet", blurb: "Dark steel with an oxide rim. Secondary actions.", css: "rui-btn rui-btn--sheet" },
  { id: "rivet", name: "Rivet", blurb: "Raised gunmetal with corner rivets.", css: "rui-btn rui-btn--rivet", sprite: true },
  { id: "crate", name: "Crate", blurb: "Stained timber lid. Storage / loot.", css: "rui-btn rui-btn--crate", sprite: true },
  { id: "stencil", name: "Stencil", blurb: "Olive drab with dashed military border.", css: "rui-btn rui-btn--stencil", sprite: true },
  { id: "hazard", name: "Hazard", blurb: "Warning plate with diagonal wear stripes.", css: "rui-btn rui-btn--hazard", sprite: true },
  { id: "ghost", name: "Ghost", blurb: "Hollow oxide outline. Cancel / close.", css: "rui-btn rui-btn--ghost", sprite: true },
  { id: "chamfer", name: "Chamfer", blurb: "Cut-corner industrial plate.", css: "rui-btn rui-btn--chamfer" },
  { id: "tab", name: "Tab", blurb: "Inventory-style underline tab.", css: "rui-btn rui-btn--tab" },
  { id: "bar", name: "Bar", blurb: "Full-width workbench action row.", css: "rui-btn rui-btn--bar" },
];

export const BORDERS = [
  { id: "hairline", name: "Hairline", css: "rui-border rui-border--hairline" },
  { id: "double", name: "Double", css: "rui-border rui-border--double" },
  { id: "rivet", name: "Rivet", css: "rui-border rui-border--rivet" },
  { id: "brackets", name: "Brackets", css: "rui-border rui-border--brackets" },
  { id: "bleed", name: "Rust bleed", css: "rui-border rui-border--bleed" },
  { id: "hazard", name: "Hazard tape", css: "rui-border rui-border--hazard" },
  { id: "stencil", name: "Stencil", css: "rui-border rui-border--stencil" },
  { id: "bevel", name: "Bevel", css: "rui-border rui-border--bevel" },
];

export const EFFECTS = [
  { id: "scanlines", name: "Scanlines", css: "rui-fx-scanlines" },
  { id: "grit", name: "Grit overlay", css: "rui-fx-grit" },
  { id: "glow", name: "Oxide glow", css: "rui-fx-glow" },
  { id: "vignette", name: "Vignette", css: "rui-fx-vignette" },
  { id: "pulse", name: "Select pulse", css: "rui-fx-pulse" },
];

export const ICONS = [
  { id: "hammer", label: "Craft" },
  { id: "backpack", label: "Inventory" },
  { id: "heart", label: "Health" },
  { id: "food", label: "Hunger" },
  { id: "water", label: "Thirst" },
  { id: "bed", label: "Sleep" },
  { id: "gear", label: "Settings" },
  { id: "rifle", label: "Combat" },
  { id: "skull", label: "Raid" },
  { id: "lock", label: "Auth" },
  { id: "map", label: "Map" },
  { id: "radio", label: "Chat" },
  { id: "door", label: "Build" },
  { id: "flame", label: "Furnace" },
  { id: "wrench", label: "Repair" },
  { id: "close", label: "Close" },
  { id: "coin", label: "Shop" },
  { id: "teleport", label: "Teleport" },
  { id: "raid", label: "Raid" },
] as const;

export const TOKENS = [
  { name: "Oxide", hex: "#CE422B", oxide: "0.808 0.259 0.169 1", use: "Primary / selected" },
  { name: "Oxide deep", hex: "#8F2618", oxide: "0.561 0.149 0.094 1", use: "Pressed enamel" },
  { name: "Bone", hex: "#E8E4DC", oxide: "0.910 0.894 0.863 1", use: "Labels" },
  { name: "Muted", hex: "#8C867C", oxide: "0.549 0.525 0.486 1", use: "Meta text" },
  { name: "Ink", hex: "#0C0B0A", oxide: "0.047 0.043 0.039 1", use: "Backdrop" },
  { name: "Panel", hex: "#1C1916", oxide: "0.110 0.098 0.086 0.94", use: "Windows" },
  { name: "Steel", hex: "#2A2622", oxide: "0.165 0.149 0.133 1", use: "Button face" },
  { name: "Metal", hex: "#3A3530", oxide: "0.227 0.208 0.188 1", use: "Borders" },
  { name: "Olive", hex: "#5C6144", oxide: "0.361 0.380 0.267 1", use: "Military" },
  { name: "Wood", hex: "#4A3728", oxide: "0.290 0.216 0.157 1", use: "Crates" },
  { name: "Health", hex: "#A33B32", oxide: "0.639 0.231 0.196 1", use: "HP bar" },
  { name: "Hunger", hex: "#C47A3A", oxide: "0.769 0.478 0.227 1", use: "Calories" },
  { name: "Thirst", hex: "#4A7C8C", oxide: "0.290 0.486 0.549 1", use: "Water" },
];

export const MIX_ICONS = [
  { id: "heli", label: "Heli" },
  { id: "brad", label: "Bradley" },
  { id: "cargo", label: "Cargo" },
  { id: "drop", label: "Airdrop" },
  { id: "ch47", label: "CH47" },
  { id: "home", label: "Home" },
  { id: "guide", label: "Guide" },
  { id: "tune", label: "Tune" },
  { id: "gov", label: "Gov" },
  { id: "shop", label: "Shop" },
  { id: "world", label: "World" },
  { id: "apt", label: "Apt" },
  { id: "bases", label: "Bases" },
  { id: "mods", label: "Mods" },
  { id: "scrap", label: "Scrap" },
  { id: "rp", label: "RP" },
  { id: "players", label: "Players" },
  { id: "admin", label: "Admin" },
  { id: "menu", label: "Menu" },
] as const;

export function spriteVars(style: string, pack = "/pack/sprites/buttons") {
  const base = `${pack}/${style}`;
  return {
    ["--rui-n" as string]: `url("${base}/normal.png")`,
    ["--rui-h" as string]: `url("${base}/hover.png")`,
    ["--rui-p" as string]: `url("${base}/pressed.png")`,
    ["--rui-d" as string]: `url("${base}/disabled.png")`,
  };
}

export const MIX_MENU_BUTTONS = [
  { id: "sheet", name: "Sheet", family: "mixmods" as const },
  { id: "copper", name: "Copper", family: "mixmods" as const },
  { id: "leather", name: "Leather", family: "mixmods" as const },
  { id: "bone", name: "Bone", family: "mixmods" as const },
  { id: "brass", name: "Brass", family: "mixmods" as const },
  { id: "charcoal", name: "Charcoal", family: "mixmods" as const },
  { id: "olive", name: "Olive", family: "mixmods" as const },
  { id: "tread", name: "Tread", family: "mixmods" as const },
  { id: "iron", name: "Iron", family: "mixmods" as const },
  { id: "zinc", name: "Zinc", family: "mixmods" as const },
  { id: "oil", name: "Oil", family: "mixmods" as const },
] as const;

export const ROGUE_MENU_BUTTONS = [
  { id: "depot", name: "Depot", family: "rogue" as const },
  { id: "hide", name: "Hide", family: "rogue" as const },
  { id: "amber", name: "Amber", family: "rogue" as const },
  { id: "rustbleed", name: "Rustbleed", family: "rogue" as const },
  { id: "night", name: "Night", family: "rogue" as const },
  { id: "brasslock", name: "Brasslock", family: "rogue" as const },
] as const;

export const MIX_MENU_FRAMES = [
  "rivet",
  "double",
  "brackets",
  "bleed",
  "hazard",
  "stencil",
  "bevel",
  "hairline",
  "olive",
  "tread",
  "iron",
  "zinc",
  "oil",
] as const;

export const ROGUE_MENU_FRAMES = ["depot", "leather", "amber", "rust"] as const;

export const ROGUE_WEB_BUTTONS = [
  { id: "pulse", name: "Pulse" },
  { id: "ghost", name: "Ghost" },
  { id: "neon", name: "Neon" },
] as const;

export const ROGUE_WEB_FRAMES = ["neon", "card", "pulse"] as const;

export const MIX_PANELS = [
  { id: "outpost", name: "Outpost" },
  { id: "scrap", name: "Scrap" },
  { id: "heli", name: "Heli" },
  { id: "cargo", name: "Cargo" },
  { id: "bunker", name: "Bunker" },
] as const;

export const ROGUE_WEB_PANELS = [
  { id: "bot", name: "Bot" },
  { id: "ops", name: "Ops" },
  { id: "night", name: "Night" },
] as const;

export const ZOMBIE_BUTTONS = [
  { id: "ooze", name: "Ooze" },
  { id: "rot", name: "Rot" },
  { id: "toxic", name: "Toxic" },
] as const;

export const ZOMBIE_FRAMES = ["ooze", "rot", "toxic"] as const;

export const ZOMBIE_PANELS = [
  { id: "horde", name: "Horde" },
  { id: "swamp", name: "Swamp" },
  { id: "lab", name: "Lab" },
] as const;



export const FONT_SETS = [
  {
    id: "rogue",
    name: "Rogue Depot",
    display: "Chakra Petch",
    body: "Rajdhani",
    mono: "JetBrains Mono",
    accent: "#DC143C",
    sample: "The marketplace for Rust servers",
    kicker: "AI · Neon · RogueBot",
  },
  {
    id: "zombie",
    name: "Zombie",
    display: "Creepster",
    body: "Oswald",
    mono: "Special Elite",
    accent: "#7CFF4D",
    sample: "Infection spreading — lock the gates",
    kicker: "Ooze · Horde · Outbreak",
  },
  {
    id: "rust",
    name: "Rust",
    display: "Teko",
    body: "Barlow Condensed",
    mono: "Share Tech Mono",
    accent: "#ce422b",
    sample: "Outpost craft · heli inbound",
    kicker: "Oxide · Steel · Hunger",
  },
  {
    id: "cool",
    name: "Cool",
    display: "Orbitron",
    body: "Exo 2",
    mono: "Share Tech Mono",
    accent: "#5eead4",
    sample: "Generic HUD · systems online",
    kicker: "Sci-fi · Ice · Generic",
  },
] as const;
