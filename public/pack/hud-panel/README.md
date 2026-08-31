# Rust Mod UI — HUD Panel

Your oval-porthole HUD, rebuilt with **clean anti-aliased holes** (no binary chop, no overclipped rims).

- `hud_panel.png` — 1486×980, six oval wells + five text fields punched transparent
- `hud_plate.png` — scalloped cluster plate with the same five text fields punched
- `slots.json` — normalised 0–1 coordinates so CUI labels sit *inside* the wells, not on the rivets
- Icon set for every field (menu, events on/off, players, sleep, queue, scrap, RP, clock, grid)

Fan-made. No Facepunch IP. No letters baked into sprites.

## Oxide / CUI

Layer `hud_panel.png` as the overlay. Place icons in the `ovals` rects (`object-fit: contain`, keep aspect). Place labels in the `fields` rects with a few px inner padding.

Event wells: draw `icon_*_on.png` + `oval_glow.png` when that event is on the map.

## Icons (256×256)

`icon_menu` · `icon_heli_{on,off}` · `icon_brad_{on,off}` · `icon_cargo_{on,off}` · `icon_drop_{on,off}` · `icon_ch47_{on,off}` · `icon_players` · `icon_sleep` · `icon_queue` · `icon_scrap` · `icon_rp` · `icon_clock` · `icon_grid`

Repo: https://github.com/MickMickMick73/Rust-Mod-UI-HUD-Panel
