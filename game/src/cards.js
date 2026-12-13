"use strict";
/* cards.js — the 36-card library of Bloom & Brine and the draft logic.
   Three families interlock: Bloom seeds grow stronger every turn they are
   held, Brine stacks melt enemies at turn start, and Sunlight is banked
   energy. Every card is plain data; combat.js interprets the fx fields. */
window.BB = window.BB || {};

/* fx fields: dmg, hits, aoe, block, draw, energy, brine, vuln, weak, str,
   bloom (gain Bloom), sun (bank Sunlight), heal, exhaust, seed (add Sprout
   cards to hand), retain (keep hand), doubleBrine, perBloom (bonus dmg per
   Bloom), perBrine, selfDmg, gold. */
BB.CARD_LIBRARY = [
  /* ---- starter kit ---- */
  { id: "lanceStrike", name: "Lance Strike", cost: 1, type: "attack", rarity: "common", motif: "lance",
    hues: ["#e63946", "#ff8a5c"], text: "Deal <b>7</b> damage.", fx: { dmg: 7 },
    up: { text: "Deal <b>10</b> damage.", fx: { dmg: 10 } } },
  { id: "shellGuard", name: "Shell Guard", cost: 1, type: "skill", rarity: "common", motif: "shell",
    hues: ["#2a9d8f", "#7fe3d0"], text: "Gain <b>8 Block</b>.", fx: { block: 8 },
    up: { text: "Gain <b>12 Block</b>.", fx: { block: 12 } } },
  { id: "sprout", name: "Sprout", cost: 0, type: "attack", rarity: "common", motif: "seed",
    hues: ["#2fbf71", "#b8f26d"], text: "Deal <b>3</b> damage, +<b>2</b> per <b>Bloom</b>. Exhaust.",
    fx: { dmg: 3, perBloom: 2, exhaust: true },
    up: { text: "Deal <b>5</b> damage, +<b>3</b> per <b>Bloom</b>. Exhaust.", fx: { dmg: 5, perBloom: 3, exhaust: true } } },
  /* ---- attacks ---- */
  { id: "brineSplash", name: "Brine Splash", cost: 1, type: "attack", rarity: "common", motif: "brine",
    hues: ["#5da423", "#b8f26d"], text: "Deal <b>5</b> damage. Apply <b>3 Brine</b>.", fx: { dmg: 5, brine: 3 },
    up: { text: "Deal <b>7</b> damage. Apply <b>5 Brine</b>.", fx: { dmg: 7, brine: 5 } } },
  { id: "coralJab", name: "Coral Jab", cost: 0, type: "attack", rarity: "common", motif: "thorn",
    hues: ["#ff7a59", "#ffb35c"], text: "Deal <b>4</b> damage.", fx: { dmg: 4 },
    up: { text: "Deal <b>7</b> damage.", fx: { dmg: 7 } } },
  { id: "twinThorns", name: "Twin Thorns", cost: 1, type: "attack", rarity: "common", motif: "thorn",
    hues: ["#1e7a4f", "#7fe3d0"], text: "Deal <b>4</b> damage <b>twice</b>.", fx: { dmg: 4, hits: 2 },
    up: { text: "Deal <b>6</b> damage <b>twice</b>.", fx: { dmg: 6, hits: 2 } } },
  { id: "eelLash", name: "Eel Lash", cost: 1, type: "attack", rarity: "uncommon", motif: "eel",
    hues: ["#7b2cbf", "#c9a7ff"], text: "Deal <b>8</b> damage. Apply <b>2 Vulnerable</b>.", fx: { dmg: 8, vuln: 2 },
    up: { text: "Deal <b>11</b> damage. Apply <b>3 Vulnerable</b>.", fx: { dmg: 11, vuln: 3 } } },
  { id: "tidalSlam", name: "Tidal Slam", cost: 2, type: "attack", rarity: "uncommon", motif: "wave",
    hues: ["#128091", "#37b8c9"], text: "Deal <b>11</b> damage to <b>ALL</b> enemies.", fx: { dmg: 11, aoe: true },
    up: { text: "Deal <b>16</b> damage to <b>ALL</b> enemies.", fx: { dmg: 16, aoe: true } } },
  { id: "glassShards", name: "Glass Shards", cost: 1, type: "attack", rarity: "uncommon", motif: "storm",
    hues: ["#37b8c9", "#a8e6ff"], text: "Deal <b>3</b> damage <b>3 times</b> to random enemies.", fx: { dmg: 3, hits: 3, random: true },
    up: { text: "Deal <b>4</b> damage <b>4 times</b> to random enemies.", fx: { dmg: 4, hits: 4, random: true } } },
  { id: "harvestScythe", name: "Harvest Scythe", cost: 2, type: "attack", rarity: "uncommon", motif: "kelp",
    hues: ["#17603d", "#2fbf71"], text: "Deal <b>9</b> damage, +<b>3</b> per <b>Bloom</b>. Gain <b>1 Bloom</b>.",
    fx: { dmg: 9, perBloom: 3, bloom: 1 },
    up: { text: "Deal <b>12</b> damage, +<b>4</b> per <b>Bloom</b>. Gain <b>1 Bloom</b>.", fx: { dmg: 12, perBloom: 4, bloom: 1 } } },
  { id: "brineBloom", name: "Brine Bloom", cost: 1, type: "attack", rarity: "uncommon", motif: "bloom",
    hues: ["#c9184a", "#ff8fb2"], text: "Deal damage equal to <b>twice</b> the target's <b>Brine</b>.", fx: { dmg: 0, perBrine: 2 },
    up: { text: "Deal damage equal to <b>three times</b> the target's <b>Brine</b>.", fx: { dmg: 0, perBrine: 3 } } },
  { id: "anchorDrop", name: "Anchor Drop", cost: 3, type: "attack", rarity: "rare", motif: "anchor",
    hues: ["#14586b", "#37b8c9"], text: "Deal <b>26</b> damage. Apply <b>2 Weak</b>.", fx: { dmg: 26, weak: 2 },
    up: { text: "Deal <b>36</b> damage. Apply <b>3 Weak</b>.", fx: { dmg: 36, weak: 3 } } },
  { id: "solarLance", name: "Solar Lance", cost: 2, type: "attack", rarity: "rare", motif: "sun",
    hues: ["#f08c00", "#ffe45c"], text: "Spend all <b>Sunlight</b>: deal <b>8 + 7</b> per Sunlight.",
    fx: { dmg: 8, spendSun: 7 },
    up: { text: "Spend all <b>Sunlight</b>: deal <b>12 + 9</b> per Sunlight.", fx: { dmg: 12, spendSun: 9 } } },
  { id: "thornVolley", name: "Thorn Volley", cost: 2, type: "attack", rarity: "rare", motif: "thorn",
    hues: ["#5b2cbf", "#ff8fb2"], text: "Deal <b>5</b> damage to <b>ALL</b> enemies <b>twice</b>. Apply <b>2 Brine</b> to all.",
    fx: { dmg: 5, hits: 2, aoe: true, brine: 2 },
    up: { text: "Deal <b>7</b> damage to <b>ALL</b> enemies <b>twice</b>. Apply <b>3 Brine</b> to all.", fx: { dmg: 7, hits: 2, aoe: true, brine: 3 } } },
  { id: "crabClaw", name: "Crab Claw", cost: 1, type: "attack", rarity: "common", motif: "crab",
    hues: ["#d9552c", "#ffb35c"], text: "Deal <b>6</b> damage. Gain <b>4 Block</b>.", fx: { dmg: 6, block: 4 },
    up: { text: "Deal <b>9</b> damage. Gain <b>6 Block</b>.", fx: { dmg: 9, block: 6 } } },
  { id: "pearlPierce", name: "Pearl Pierce", cost: 1, type: "attack", rarity: "uncommon", motif: "pearl",
    hues: ["#7b2cbf", "#ffd6f2"], text: "Deal <b>6</b> damage. Draw <b>1</b> card.", fx: { dmg: 6, draw: 1 },
    up: { text: "Deal <b>8</b> damage. Draw <b>2</b> cards.", fx: { dmg: 8, draw: 2 } } },
  /* ---- skills ---- */
  { id: "photosynthesize", name: "Photosynthesize", cost: 1, type: "skill", rarity: "common", motif: "sun",
    hues: ["#f4b942", "#ffe45c"], text: "Gain <b>1 Bloom</b> and <b>1 Sunlight</b>.", fx: { bloom: 1, sun: 1 },
    up: { text: "Gain <b>2 Bloom</b> and <b>1 Sunlight</b>.", fx: { bloom: 2, sun: 1 } } },
  { id: "seedScatter", name: "Seed Scatter", cost: 1, type: "skill", rarity: "common", motif: "seed",
    hues: ["#2fbf71", "#ffd23f"], text: "Add <b>2 Sprouts</b> to your hand.", fx: { seed: 2 },
    up: { text: "Add <b>3 Sprouts</b> to your hand.", fx: { seed: 3 } } },
  { id: "kelpWrap", name: "Kelp Wrap", cost: 1, type: "skill", rarity: "common", motif: "kelp",
    hues: ["#17603d", "#7fe3d0"], text: "Gain <b>6 Block</b> and <b>1 Bloom</b>.", fx: { block: 6, bloom: 1 },
    up: { text: "Gain <b>9 Block</b> and <b>1 Bloom</b>.", fx: { block: 9, bloom: 1 } } },
  { id: "brineMist", name: "Brine Mist", cost: 1, type: "skill", rarity: "common", motif: "brine",
    hues: ["#5da423", "#37b8c9"], text: "Apply <b>4 Brine</b> to <b>ALL</b> enemies.", fx: { brine: 4, aoe: true },
    up: { text: "Apply <b>7 Brine</b> to <b>ALL</b> enemies.", fx: { brine: 7, aoe: true } } },
  { id: "deepBreath", name: "Deep Breath", cost: 0, type: "skill", rarity: "uncommon", motif: "wave",
    hues: ["#128091", "#a8e6ff"], text: "Draw <b>2</b> cards. <b>Exhaust</b>.", fx: { draw: 2, exhaust: true },
    up: { text: "Draw <b>3</b> cards. <b>Exhaust</b>.", fx: { draw: 3, exhaust: true } } },
  { id: "sunBath", name: "Sun Bath", cost: 1, type: "skill", rarity: "uncommon", motif: "sun",
    hues: ["#f08c00", "#fff3cf"], text: "Gain <b>2 Sunlight</b>. Heal <b>3 HP</b>.", fx: { sun: 2, heal: 3 },
    up: { text: "Gain <b>3 Sunlight</b>. Heal <b>5 HP</b>.", fx: { sun: 3, heal: 5 } } },
  { id: "barnacleWall", name: "Barnacle Wall", cost: 2, type: "skill", rarity: "uncommon", motif: "shield",
    hues: ["#718096", "#a8e6ff"], text: "Gain <b>16 Block</b>.", fx: { block: 16 },
    up: { text: "Gain <b>23 Block</b>.", fx: { block: 23 } } },
  { id: "catalyst", name: "Catalyst", cost: 1, type: "skill", rarity: "uncommon", motif: "flask",
    hues: ["#7b2cbf", "#b8f26d"], text: "<b>Double</b> the target's <b>Brine</b>.", fx: { doubleBrine: true },
    up: { cost: 0, text: "<b>Double</b> the target's <b>Brine</b>.", fx: { doubleBrine: true } } },
  { id: "compassCurrent", name: "Compass Current", cost: 1, type: "skill", rarity: "uncommon", motif: "compass",
    hues: ["#14586b", "#ffd23f"], text: "Gain <b>1 Energy</b>. Draw <b>1</b> card.", fx: { energy: 1, draw: 1 },
    up: { text: "Gain <b>1 Energy</b>. Draw <b>2</b> cards.", fx: { energy: 1, draw: 2 } } },
  { id: "prune", name: "Prune", cost: 0, type: "skill", rarity: "common", motif: "kelp",
    hues: ["#2fbf71", "#128091"], text: "Gain <b>1 Bloom</b>. Draw <b>1</b> card. <b>Exhaust</b>.",
    fx: { bloom: 1, draw: 1, exhaust: true },
    up: { text: "Gain <b>2 Bloom</b>. Draw <b>1</b> card. <b>Exhaust</b>.", fx: { bloom: 2, draw: 1, exhaust: true } } },
  { id: "pearlVeil", name: "Pearl Veil", cost: 1, type: "skill", rarity: "uncommon", motif: "pearl",
    hues: ["#c9184a", "#ffd6f2"], text: "Gain <b>7 Block</b>. Apply <b>2 Weak</b> to <b>ALL</b> enemies.",
    fx: { block: 7, weak: 2, aoe: true },
    up: { text: "Gain <b>10 Block</b>. Apply <b>3 Weak</b> to <b>ALL</b> enemies.", fx: { block: 10, weak: 3, aoe: true } } },
  { id: "secondSpring", name: "Second Spring", cost: 2, type: "skill", rarity: "rare", motif: "heart",
    hues: ["#e63946", "#ff8fb2"], text: "Heal <b>12 HP</b>. Gain <b>2 Bloom</b>. <b>Exhaust</b>.",
    fx: { heal: 12, bloom: 2, exhaust: true },
    up: { text: "Heal <b>18 HP</b>. Gain <b>3 Bloom</b>. <b>Exhaust</b>.", fx: { heal: 18, bloom: 3, exhaust: true } } },
  { id: "glasshouse", name: "Glasshouse", cost: 2, type: "skill", rarity: "rare", motif: "shield",
    hues: ["#37b8c9", "#d8fff4"], text: "Gain <b>12 Block</b>. <b>Retain</b> your hand this turn. Draw <b>2</b>.",
    fx: { block: 12, retain: true, draw: 2 },
    up: { cost: 1, text: "Gain <b>14 Block</b>. <b>Retain</b> your hand this turn. Draw <b>2</b>.", fx: { block: 14, retain: true, draw: 2 } } },
  { id: "goldenTide", name: "Golden Tide", cost: 1, type: "skill", rarity: "rare", motif: "crown",
    hues: ["#f4b942", "#ff8a5c"], text: "Gain <b>25 Gold</b>. Draw <b>2</b> cards. <b>Exhaust</b>.",
    fx: { gold: 25, draw: 2, exhaust: true },
    up: { text: "Gain <b>40 Gold</b>. Draw <b>2</b> cards. <b>Exhaust</b>.", fx: { gold: 40, draw: 2, exhaust: true } } },
  /* ---- powers ---- */
  { id: "everbloom", name: "Everbloom", cost: 2, type: "power", rarity: "uncommon", motif: "bloom",
    hues: ["#c9184a", "#ffd23f"], text: "At the start of your turn, gain <b>1 Bloom</b>.", fx: { power: "everbloom" },
    up: { cost: 1, text: "At the start of your turn, gain <b>1 Bloom</b>.", fx: { power: "everbloom" } } },
  { id: "brineHeart", name: "Brine Heart", cost: 1, type: "power", rarity: "uncommon", motif: "brine",
    hues: ["#5da423", "#ff5a7a"], text: "Whenever you apply <b>Brine</b>, apply <b>1 more</b>.", fx: { power: "brineHeart" },
    up: { cost: 0, text: "Whenever you apply <b>Brine</b>, apply <b>1 more</b>.", fx: { power: "brineHeart" } } },
  { id: "solarCanopy", name: "Solar Canopy", cost: 2, type: "power", rarity: "rare", motif: "sun",
    hues: ["#f08c00", "#7fe3d0"], text: "At the start of your turn, gain <b>1 Sunlight</b> and <b>4 Block</b>.",
    fx: { power: "solarCanopy" },
    up: { text: "At the start of your turn, gain <b>1 Sunlight</b> and <b>7 Block</b>.", fx: { power: "solarCanopyPlus" } } },
  { id: "thornCrown", name: "Thorn Crown", cost: 2, type: "power", rarity: "rare", motif: "crown",
    hues: ["#17603d", "#ffd23f"], text: "Gain <b>2 Strength</b>. Attacks apply <b>1 Brine</b>.",
    fx: { power: "thornCrown", str: 2 },
    up: { text: "Gain <b>3 Strength</b>. Attacks apply <b>1 Brine</b>.", fx: { power: "thornCrown", str: 3 } } },
  { id: "lanternOath", name: "Lantern Oath", cost: 1, type: "power", rarity: "common", motif: "lantern",
    hues: ["#f4b942", "#14586b"], text: "Draw <b>1</b> extra card each turn.", fx: { power: "lanternOath" },
    up: { cost: 0, text: "Draw <b>1</b> extra card each turn.", fx: { power: "lanternOath" } } },
  { id: "stormGarden", name: "Storm Garden", cost: 3, type: "power", rarity: "rare", motif: "storm",
    hues: ["#5b2cbf", "#ffe45c"], text: "At the start of your turn, deal <b>6</b> damage to <b>ALL</b> enemies.",
    fx: { power: "stormGarden" },
    up: { text: "At the start of your turn, deal <b>10</b> damage to <b>ALL</b> enemies.", fx: { power: "stormGardenPlus" } } }
];

/* Look a card definition up by id (deck instances only store id + upgraded). */
BB.cardById = function cardDefinitionById(id) {
  return BB.CARD_LIBRARY.find(c => c.id === id);
};

/* Resolve a deck instance {id, up} into displayable card data. */
BB.resolveCard = function resolveCardInstance(instance) {
  const base = BB.cardById(instance.id);
  if (!instance.up || !base.up) return Object.assign({}, base, { up: false });
  return Object.assign({}, base, base.up, { up: true, name: base.name + "+" });
};

/* The 10-card starter deck: strikes, guards, one seed engine piece. */
BB.starterDeck = function buildStarterDeck() {
  const ids = ["lanceStrike", "lanceStrike", "lanceStrike", "lanceStrike",
    "shellGuard", "shellGuard", "shellGuard", "shellGuard",
    "seedScatter", "photosynthesize"];
  return ids.map(id => ({ id, up: false, uid: BB.nextUid() }));
};

/* Draft pool excludes starter-only Sprout; rarity weights shift by floor. */
BB.draftRewardCards = function draftRewardCards(rng, floor, count) {
  const pool = BB.CARD_LIBRARY.filter(c => c.id !== "sprout" && c.id !== "lanceStrike" && c.id !== "shellGuard");
  const rareW = 4 + floor, uncommonW = 34;
  const picks = [];
  let guard = 0;
  while (picks.length < count && guard++ < 200) {
    const roll = rng() * 100;
    const rarity = roll < rareW ? "rare" : roll < rareW + uncommonW ? "uncommon" : "common";
    const tier = pool.filter(c => c.rarity === rarity && !picks.includes(c.id));
    if (!tier.length) continue;
    picks.push(tier[Math.floor(rng() * tier.length)].id);
  }
  return picks;
};

/* Shop stock: pricier for rarity, one card on sale. */
BB.shopCardPrice = function shopCardPrice(card, rng) {
  const base = { common: 45, uncommon: 75, rare: 150 }[card.rarity];
  return Math.round(base * (0.9 + rng() * 0.25));
};
