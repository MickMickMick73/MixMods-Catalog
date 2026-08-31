# Rust Mod UI Kit

Fan-made industrial HUD pack for **Oxide / uMod** plugin menus. Traditional rust-orange enamel, dark steel, crate wood, olive stencil, and hazard plates — plus live CSS press animations.

Not affiliated with Facepunch Studios.

## What’s in the pack

| Folder | Contents |
| --- | --- |
| `sprites/buttons/{oxide,rivet,crate,stencil,hazard,ghost}/` | `normal`, `hover`, `pressed`, `disabled` PNG plates |
| `sprites/slots/` | Inventory wells (normal / selected / disabled) |
| `sprites/frames/` | 9-slice steel window + thin HUD frame |
| `sprites/brackets/` | Four L-corners (tl, tr, bl, br) |
| `sprites/icons/` | 16 HUD tiles + `sheet.png` |
| `textures/` | Seamless metal, wood, rust grit |
| `rust-ui.css` | Drop-in CSS kit (buttons, borders, panels, bars, effects) |
| `oxide/OutpostUi.cs` | Demo CUI plugin (`/outpostui`) |
| `palette.json` | Hex + Unity `r g b a` floats |

## CSS (web admin panels, overlay UIs)

```html
<link rel="stylesheet" href="rust-ui.css" />
<button class="rui-btn rui-btn--oxide">Craft</button>
<button class="rui-btn rui-btn--rivet">Deploy</button>
<button class="rui-btn rui-btn--ghost">Cancel</button>
```

Pressed state is CSS: the plate **sinks**, the bevel flattens, an inner shadow lands, and a rust flash hits the bottom edge. For painted sprites:

```html
<button class="rui-sprite"
  style="--rui-n:url('sprites/buttons/oxide/normal.png');
         --rui-h:url('sprites/buttons/oxide/hover.png');
         --rui-p:url('sprites/buttons/oxide/pressed.png');">
  CRAFT
</button>
```

## Oxide CUI

Host the PNGs (ImageLibrary or a CDN) and swap `normal` → `pressed` on command, **or** use the palette floats on `CuiButton` / `CuiPanel` (see `OutpostUi.cs`).

Oxide orange: `0.808 0.259 0.169 1` (`#CE422B`).

## Button variants

`oxide` · `sheet` · `rivet` · `crate` · `stencil` · `hazard` · `ghost` · `chamfer` · `tab` · `bar` · `icon`

Borders: `hairline` `double` `rivet` `brackets` `bleed` `hazard` `stencil` `bevel`

Effects: `rui-fx-scanlines` `rui-fx-grit` `rui-fx-glow` `rui-fx-vignette` `rui-fx-pulse`
