"use strict";
/* enemies.js — the menagerie of the sunken greenhouse: 10 regular kinds,
   2 elites and the boss, each with a readable intent pattern. An intent is
   always telegraphed one turn ahead so the player plans around it. */
window.BB = window.BB || {};

/* Intent shapes: {kind:"attack", dmg, hits} {kind:"defend", block}
   {kind:"debuff", brine|weak|vuln} {kind:"buff", str|block} {kind:"summon"} */
BB.ENEMY_LIBRARY = {
  kelpBrute: { name: "Kelp Brute", hp: [42, 50], size: 218,
    pattern: [{ kind: "attack", dmg: 10 }, { kind: "attack", dmg: 7, hits: 2 }, { kind: "buff", str: 3 }] },
  glassJelly: { name: "Glass Jelly", hp: [30, 38], size: 200,
    pattern: [{ kind: "debuff", brine: 3 }, { kind: "attack", dmg: 9 }, { kind: "defend", block: 10 }] },
  rustCrab: { name: "Rust Crab", hp: [38, 46], size: 226,
    pattern: [{ kind: "defend", block: 12 }, { kind: "attack", dmg: 13 }, { kind: "attack", dmg: 7, hits: 2 }] },
  pearlWraith: { name: "Pearl Wraith", hp: [34, 42], size: 206,
    pattern: [{ kind: "debuff", weak: 2 }, { kind: "attack", dmg: 12 }, { kind: "debuff", vuln: 2 }, { kind: "attack", dmg: 15 }] },
  thornEel: { name: "Thorn Eel", hp: [36, 44], size: 228,
    pattern: [{ kind: "attack", dmg: 6, hits: 3 }, { kind: "debuff", brine: 4 }, { kind: "attack", dmg: 14 }] },
  barnacleKnight: { name: "Barnacle Knight", hp: [52, 62], size: 214,
    pattern: [{ kind: "defend", block: 16 }, { kind: "attack", dmg: 14 }, { kind: "buff", str: 2 }, { kind: "attack", dmg: 10, hits: 2 }] },
  siltSprite: { name: "Silt Sprite", hp: [23, 29], size: 178,
    pattern: [{ kind: "attack", dmg: 7 }, { kind: "debuff", brine: 2 }, { kind: "attack", dmg: 5, hits: 2 }] },
  anemoneMaw: { name: "Anemone Maw", hp: [44, 54], size: 220,
    pattern: [{ kind: "attack", dmg: 12 }, { kind: "defend", block: 8, heal: 6 }, { kind: "attack", dmg: 9, hits: 2 }] },
  lanternFish: { name: "Lantern Fish", hp: [32, 40], size: 228,
    pattern: [{ kind: "buff", str: 3 }, { kind: "attack", dmg: 10 }, { kind: "debuff", vuln: 2 }] },
  coralGolem: { name: "Coral Golem", hp: [56, 68], size: 216,
    pattern: [{ kind: "attack", dmg: 16 }, { kind: "defend", block: 14 }, { kind: "attack", dmg: 8, hits: 2 }] },
  bloomLeviathan: { name: "Bloom Leviathan", hp: [118, 132], size: 252, elite: true,
    pattern: [{ kind: "attack", dmg: 15 }, { kind: "debuff", brine: 5 }, { kind: "attack", dmg: 9, hits: 3 },
      { kind: "buff", str: 3 }, { kind: "attack", dmg: 22 }] },
  tideWarden: { name: "Tide Warden", hp: [104, 118], size: 244, elite: true,
    pattern: [{ kind: "defend", block: 20 }, { kind: "attack", dmg: 13, hits: 2 }, { kind: "debuff", weak: 2, vuln: 2 },
      { kind: "attack", dmg: 20 }] },
  drownedGardener: { name: "The Drowned Gardener", hp: [190, 190], size: 262, boss: true,
    pattern: [{ kind: "attack", dmg: 14 }, { kind: "debuff", brine: 5 }, { kind: "attack", dmg: 10, hits: 2 },
      { kind: "defend", block: 18 }, { kind: "buff", str: 3 }],
    phase2Pattern: [{ kind: "attack", dmg: 12, hits: 3 }, { kind: "debuff", brine: 6, weak: 1 },
      { kind: "attack", dmg: 26 }, { kind: "buff", str: 4 }, { kind: "attack", dmg: 16, hits: 2 }] }
};

/* Encounter tables by act depth: early floors are gentle, later floors mix
   debuffers with multi-hitters so intents force real planning. */
BB.encounterForFloor = function pickEncounterForFloor(rng, floor, nodeType) {
  if (nodeType === "boss") return ["drownedGardener"];
  if (nodeType === "elite") return [rng() < 0.5 ? "bloomLeviathan" : "tideWarden"];
  const early = [["siltSprite", "siltSprite"], ["kelpBrute"], ["glassJelly", "siltSprite"],
    ["rustCrab"], ["siltSprite", "glassJelly", "siltSprite"]];
  const mid = [["thornEel", "glassJelly"], ["pearlWraith", "rustCrab"], ["anemoneMaw"],
    ["lanternFish", "thornEel"], ["barnacleKnight"], ["kelpBrute", "glassJelly"]];
  const late = [["coralGolem", "glassJelly"], ["barnacleKnight", "pearlWraith"],
    ["thornEel", "thornEel"], ["anemoneMaw", "lanternFish"], ["coralGolem"], ["kelpBrute", "thornEel", "siltSprite"]];
  const table = floor <= 3 ? early : floor <= 7 ? mid : late;
  return table[Math.floor(rng() * table.length)].slice();
};

/* Spawn one enemy instance with rolled HP and a shuffled intent offset. */
BB.spawnEnemy = function spawnEnemyInstance(kind, rng, floor) {
  const def = BB.ENEMY_LIBRARY[kind];
  const hp = Math.round(def.hp[0] + rng() * (def.hp[1] - def.hp[0]) + floor * (def.boss ? 0 : 1.2));
  return {
    kind, name: def.name, size: def.size, elite: !!def.elite, boss: !!def.boss,
    hp, maxHp: hp, block: 0, str: 0, vuln: 0, weak: 0, brine: 0,
    intentIndex: Math.floor(rng() * def.pattern.length),
    intent: null, phase: 1, dead: false, uid: BB.nextUid()
  };
};

/* The intent an enemy will execute next: pattern step, scaled by Strength. */
BB.currentIntent = function currentTelegraphedIntent(enemy) {
  const def = BB.ENEMY_LIBRARY[enemy.kind];
  const pattern = enemy.phase === 2 && def.phase2Pattern ? def.phase2Pattern : def.pattern;
  return pattern[enemy.intentIndex % pattern.length];
};

/* Human-readable intent banner text, e.g. "Attacks for 14" / "Gains 12 Block". */
BB.intentBannerText = function intentBannerText(enemy) {
  const it = BB.currentIntent(enemy);
  const dmg = (it.dmg || 0) + enemy.str;
  if (it.kind === "attack") return it.hits > 1 ? `Attacks ${dmg} × ${it.hits}` : `Attacks for ${dmg}`;
  if (it.kind === "defend") return it.heal ? `Gains ${it.block} Block, heals ${it.heal}` : `Gains ${it.block} Block`;
  if (it.kind === "buff") return `Gains ${it.str} Strength`;
  if (it.kind === "debuff") {
    const parts = [];
    if (it.brine) parts.push(`${it.brine} Brine`);
    if (it.weak) parts.push(`${it.weak} Weak`);
    if (it.vuln) parts.push(`${it.vuln} Vulnerable`);
    return "Applies " + parts.join(" + ");
  }
  return "Stirs…";
};

/* Icon + colour class for an intent banner. */
BB.intentIconName = function intentIconName(enemy) {
  const it = BB.currentIntent(enemy);
  if (it.kind === "attack") return it.hits > 1 ? ["sword", "intent-multi"] : ["sword", "intent-attack"];
  if (it.kind === "defend") return ["shield", "intent-defend"];
  if (it.kind === "buff") return ["star", "intent-buff"];
  return ["skull", "intent-debuff"];
};
