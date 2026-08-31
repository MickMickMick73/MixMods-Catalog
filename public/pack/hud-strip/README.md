# Rust Mod UI — HUD Strip

One framed overlay for Mix / Oxide. Riveted metal rim around the whole panel, square wells so glyphs never squash, amber-gold **on** vs cold-steel **off**.

Fan-made. No Facepunch IP. No letters baked into sprites.

## Drop-in

Unzip as `hud-strip/`. Display **wells and icons as squares** — the in-game squash was from stretching 1:1 art into ovals.

```html
<link rel="stylesheet" href="hud-strip.css" />
```

CUI: `hud_frame.png` as a 9-slice with slice **48** (even 48px rim on a 960×480 source). `panel.png` fills the hole.

## Files

| File | Size | Notes |
| --- | --- | --- |
| `hud_frame.png` | 960×480 | Hollow center, 48px riveted rim all four sides |
| `panel.png` | 960×480 | Opaque dark metal fill |
| `well_off.png` / `well_on.png` | 512×512 | Round socket, keep 1:1 |
| `icon_*_{on,off}.png` | 256×256 | Art ≤80% of canvas |
| `icon_menu.png` `icon_players.png` `icon_scrap.png` `icon_rp.png` | 256×256 | Single state |

Repo: https://github.com/MickMickMick73/Rust-Mod-UI-HUD-Strip
