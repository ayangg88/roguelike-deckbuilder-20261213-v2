"use strict";
/* relics.js — 12 stacking relics and 6 potions. Relics are passive run-long
   modifiers shown as an icon row; potions are one-shot combat tools. */
window.BB = window.BB || {};

BB.RELIC_LIBRARY = [
  { id: "seedPouch", name: "Seed Pouch", icon: "seed", text: "Start each combat with 1 Bloom." },
  { id: "brassShell", name: "Brass Shell", icon: "shell", text: "Start each combat with 8 Block." },
  { id: "pearlLens", name: "Pearl Lens", icon: "pearl", text: "Draw 1 extra card on turn 1." },
  { id: "sunDial", name: "Sun Dial", icon: "sun", text: "Gain 1 Sunlight at combat start." },
  { id: "heavyAnchor", name: "Heavy Anchor", icon: "anchor", text: "Your first attack each combat deals +6 damage." },
  { id: "kelpBoots", name: "Kelp Boots", icon: "kelp", text: "Heal 5 HP after each battle." },
  { id: "stormLantern", name: "Storm Lantern", icon: "lantern", text: "Gain 1 Energy on turn 1." },
  { id: "brineFlask", name: "Brine Flask", icon: "flask", text: "Enemies start combat with 3 Brine." },
  { id: "thornBracelet", name: "Thorn Bracelet", icon: "thorn", text: "Whenever you gain Block, deal 2 damage to a random enemy." },
  { id: "goldenCompass", name: "Golden Compass", icon: "compass", text: "Gain 25% more gold." },
  { id: "tideCrown", name: "Tide Crown", icon: "crown", text: "+10 Max HP. Heal 10 now." },
  { id: "waveCharm", name: "Wave Charm", icon: "wave", text: "Every 3rd card you play each turn costs 0 next card." }
];

BB.POTION_LIBRARY = [
  { id: "healingDraught", name: "Healing Draught", icon: "potionRed", text: "Heal 12 HP." },
  { id: "energyTonic", name: "Energy Tonic", icon: "potionGold", text: "Gain 2 Energy." },
  { id: "brineBomb", name: "Brine Bomb", icon: "potionTeal", text: "Apply 8 Brine to ALL enemies." },
  { id: "bloomElixir", name: "Bloom Elixir", icon: "potionTeal", text: "Gain 3 Bloom." },
  { id: "ironBrew", name: "Iron Brew", icon: "potionGold", text: "Gain 15 Block." },
  { id: "sunFlask", name: "Sun Flask", icon: "potionRed", text: "Gain 3 Sunlight and draw 2." }
];

BB.relicById = function relicDefinitionById(id) {
  return BB.RELIC_LIBRARY.find(r => r.id === id);
};

BB.potionById = function potionDefinitionById(id) {
  return BB.POTION_LIBRARY.find(p => p.id === id);
};

/* Offer relics the player does not own yet (treasure / elite / shop). */
BB.draftRelicChoices = function draftRelicChoices(rng, ownedIds, count) {
  const pool = BB.RELIC_LIBRARY.filter(r => !ownedIds.includes(r.id));
  const picks = [];
  while (picks.length < count && pool.length) {
    picks.push(pool.splice(Math.floor(rng() * pool.length), 1)[0].id);
  }
  return picks;
};

BB.randomPotionId = function randomPotionId(rng) {
  return BB.POTION_LIBRARY[Math.floor(rng() * BB.POTION_LIBRARY.length)].id;
};
