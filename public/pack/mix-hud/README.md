# Rust Mod UI — Mix Server Pack HUD

Fan-made Oxide / uMod chrome for the **MiX Server Pack** window (Home, Guide, Tune, Gov, Shop, World, Apt, Bases, Mods) plus the event toast (Heli, Brad, Cargo, Drop, CH47). Not affiliated with Facepunch. No letters baked into sprites — overlay CUI text.

Companion to [Rust-Mod-UI-Kit](https://github.com/MickMickMick73/Rust-Mod-UI-Kit).

## Icons (`sprites/icons/`)

| File | Use |
| --- | --- |
| `heli.png` | Patrol helicopter |
| `brad.png` | Bradley APC |
| `cargo.png` | Cargo ship |
| `drop.png` | Airdrop crate |
| `ch47.png` | Chinook |
| `home.png` `guide.png` `tune.png` `gov.png` `shop.png` `world.png` `apt.png` `bases.png` `mods.png` | Window tabs |
| `scrap.png` `rp.png` `players.png` `admin.png` `menu.png` | Shop / toast / admin |

All 256×256 transparent PNG.

## Plates & frames

| Asset | Path |
| --- | --- |
| Tab idle / selected | `sprites/tabs/{idle,selected}/{normal,hover,pressed,disabled}.png` |
| Event chip | `sprites/chips/{normal,hover,pressed,disabled}.png` |
| Event tile | `sprites/tiles/{normal,hover,selected,disabled}.png` — icon on the plate, CUI label underneath |
| Close | `sprites/close/` |
| Gold inner card | `sprites/frames/section.png` |
| Event toast shell | `sprites/frames/shell.png` | Riveted outer frame for the whole event HUD |
| Main window | `sprites/frames/window.png` |
| Brass rule | `sprites/divider.png` |
| Panel fill | `textures/panel.png` |

## CSS

Unzip this pack as a `mix-hud/` folder next to `rust-ui.css` from the base kit.

```html
<link rel="stylesheet" href="../rust-ui.css" />
<link rel="stylesheet" href="mix-hud.css" />

<button class="rui-sprite mix-chip">Heli</button>
<button class="rui-sprite mix-tab is-on"><img src="sprites/icons/shop.png" alt="" />Shop</button>
<div class="mix-card">…</div>
<aside class="mix-toast">…</aside>
```

Pressed states swap `normal` → `pressed` in ImageLibrary the same way as the base kit.
