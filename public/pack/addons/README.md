# Rust Mod UI Kit — Addons

Companion plates for [Rust-Mod-UI-Kit](https://github.com/MickMickMick73/Rust-Mod-UI-Kit). Fan-made for Oxide / uMod plugin menus (MixSprint, MixEntityScale, MixCommerce, MixGovern, MixRaidBases). Not affiliated with Facepunch.

## What’s in this pack

| Asset | Path | Size | Use |
| --- | --- | --- | --- |
| Close plate | `sprites/close/{normal,hover,pressed,disabled}.png` | 256² | Square riveted X button — overlay your own glyph, don’t stretch a wide plate |
| Panel fill | `textures/panel.png` | 512² | Seamless dark carbon-steel **fill** (not a border) behind card content |
| Divider | `sprites/divider.png` | ~720×71 | Slim riveted rule between header and body |
| Status pills | `sprites/pills/ok/` and `pills/bad/` | ~360×200 | Short badges (`ON` / `OFF`) — olive = good, hazard rust = bad |
| Bar track + fill | `sprites/bar/track.png`, `fill.png` | ~720×94 / 720×74 | Recessed stamina / slider frame + glowing oxide strip |
| Icons | `sprites/icons/{coin,teleport,raid}.png` | ~256² | Shop/currency, map teleport, raid/explosion |

No lettering is baked into any sprite — overlay your own CUI text.

## CSS (load after `rust-ui.css`)

```html
<link rel="stylesheet" href="../rust-ui.css" />
<link rel="stylesheet" href="rust-ui-addons.css" />

<button class="rui-sprite rui-close" aria-label="Close">×</button>
<button class="rui-sprite rui-pill rui-pill--ok">On</button>
<button class="rui-sprite rui-pill rui-pill--bad">Off</button>
<hr class="rui-rule" />
<div class="rui-panel rui-panel--fill">…</div>
<div class="rui-track"><div class="rui-track__fill" style="width:72%"></div></div>
```

Pills render at 110×42. Close plate is 40×40. Pressed close sinks the rivets. Swap `normal` → `pressed` in Oxide ImageLibrary the same way as the base kit plates.
