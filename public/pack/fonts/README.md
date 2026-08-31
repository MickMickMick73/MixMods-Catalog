# MixMods font sets

Four CSS type stacks for MixMods / Rogue Depot / Zombie / generic HUD pages.

Fan-made. Not Facepunch.

Load Google Fonts once, then `fonts.css`. Classes: `.ft-set--rogue` `.ft-set--zombie` `.ft-set--rust` `.ft-set--cool`.

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600;700&family=Rajdhani:wght@500;600;700&family=JetBrains+Mono:wght@400;600&family=Creepster&family=Oswald:wght@500;600;700&family=Special+Elite&family=Teko:wght@500;600;700&family=Barlow+Condensed:wght@500;600;700&family=Orbitron:wght@600;700&family=Exo+2:wght@400;600;700&family=Share+Tech+Mono&display=swap" />
<link rel="stylesheet" href="fonts.css" />

<section class="ft-set ft-set--rogue">
  <p class="ft-kicker">Rogue Depot</p>
  <h1 class="ft-title">The marketplace</h1>
  <p class="ft-body">Body copy in Rajdhani.</p>
  <code class="ft-mono">rcon.say hello</code>
</section>
```

| Set | Display | Body | Mono | Accent |
| --- | --- | --- | --- | --- |
| `rogue` | Chakra Petch | Rajdhani | JetBrains Mono | `#DC143C` |
| `zombie` | Creepster | Oswald | Special Elite | `#7CFF4D` |
| `rust` | Teko | Barlow Condensed | Share Tech Mono | `#ce422b` |
| `cool` | Orbitron | Exo 2 | Share Tech Mono | `#5eead4` |

Oxide CUI still uses Roboto / DroidSans — these sets are for websites, overlays, and HTML menus.
