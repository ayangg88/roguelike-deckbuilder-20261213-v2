# Bloom & Brine — Roguelike Deckbuilder of the Sunken Greenhouse

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ayangg88/roguelike-deckbuilder-20261213-v2/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/ayangg88/roguelike-deckbuilder-20261213-v2/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

A complete, original roguelike deckbuilder that runs offline in desktop Chrome
from plain static files. You are a diver-gardener climbing 12 floors of a
flooded greenhouse: draft cards, stack relics, read enemy intents, and defeat
**The Drowned Gardener** at the top.

Built for the make.fun bounty
[best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/?ref=ye9vf8mj)
(referral code `ye9vf8mj`).

## How to play

- **Map:** click a glowing reachable room — Battle, Elite, Rest, Shop, Event,
  Treasure, and finally the Boss. Paths branch; every run differs.
- **Combat:** you have **3 Energy** and draw **5 cards** each turn. Click a
  card to play it on the selected enemy (click an enemy or press Tab/←/→ to
  change target). Press **E** or **Space** to end your turn.
- **Intents:** every enemy telegraphs its next move in a banner above its head
  ("Attacks for 14", "Gains 12 Block", "Applies 3 Brine") — plan around it.
- **Three synergies:** **Bloom** makes seed cards grow stronger, **Brine**
  melts enemies each turn (double it with Catalyst!), and **Sunlight** is
  banked energy for Solar Lance. Block, Strength, Vulnerable and Weak round
  out the tactics.
- **Draft:** after each win choose 1 of 3 cards or skip. Elites drop relics,
  shops sell cards/relics/potions/removal, rests heal or upgrade a card.
- **Keys:** `1–9` play card · `Tab`/`←`/`→` target · `E`/`Space` end turn ·
  `D` deck viewer · `Esc` close. Mouse works for everything too.

## Features

- 36 cards (Attack/Skill/Power, common/uncommon/rare) with upgrades
- 10 enemy kinds, 2 elites, and a two-phase boss, all with intent patterns
- 12 stacking relics, 6 potions, gold economy, shop, rest, 6 events, treasure
- Branching 12-floor map with labelled rooms and a visible road to the boss
- Hand-drawn inline SVG art (hero, enemies, card panels), layered greenhouse
  backdrop, floating damage numbers, screen shake, WebAudio sound effects
- Seeded runs (seed shown in the top bar), win/death screens with run stats
- No network, no external assets or fonts, no build step

## Run it

Serve the `game/` folder with any static server and open `index.html`:

```sh
node serve.ts        # then open http://localhost:8080
```

Deterministic screenshot scenes: `?shot=combat|map|reward|boss&seed=7`. The
`screenshots/` folder holds stills of the combat, map, reward, and boss
screens captured from those scenes.

## Source layout

| File | Job |
| --- | --- |
| `game/index.html` | Shell and all CSS |
| `game/src/art.js` | Inline SVG art: hero, enemies, card panels, backdrop |
| `game/src/cards.js` | 36-card library and draft logic |
| `game/src/enemies.js` | Enemy library, encounters, intent banners |
| `game/src/relics.js` | 12 relics and 6 potions |
| `game/src/map.js` | Branching 12-floor map generation |
| `game/src/combat.js` | Turn engine: energy, piles, Brine, intents, rewards |
| `game/src/render.js` | Every screen as HTML |
| `game/src/audio.js` | WebAudio synth sound effects |
| `game/src/main.js` | Run state, room flow, input, shot scenes |
| `main.ts` | Hands `game/` + `screenshots/` to `/output` with the dossier |

## License

MIT — see [LICENSE](LICENSE).
