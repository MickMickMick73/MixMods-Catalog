# Rust Mod UI — HUD Cluster

Shape revision of the HUD strip. **No rectangular slab.** A contoured steel plate hugs the stat rows; the six round wells sit on a scalloped top edge and pop out by about a third.

Fan-made. No Facepunch IP. No letters baked into sprites.

## Layers (Oxide / CUI)

1. `hud_plate.png` — 960×480, transparent canvas, plate in the lower ~75% with empty space above
2. Six `well_*.png` (512×512, **keep square**) overlapping the scallops
3. `icon_*.png` (256×256, **keep square**) inside the wells

Do not stretch wells or icons to ovals.

## Files

| File | Size |
| --- | --- |
| `hud_plate.png` | 960×480 |
| `well_off.png` / `well_on.png` | 512×512 |
| `icon_menu.png` | 256×256 |
| `icon_{heli,brad,cargo,drop,ch47}_{on,off}.png` | 256×256 |
| `icon_players.png` `icon_scrap.png` `icon_rp.png` | 256×256 |

Repo: https://github.com/MickMickMick73/Rust-Mod-UI-HUD-Cluster
