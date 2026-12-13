"use strict";
/* combat.js — turn engine: energy, piles, playing cards, Brine ticks,
   telegraphed enemy intents, powers, relics, potions, win/lose checks.
   Rendering lives in render.js; this file only mutates state and logs. */
window.BB = window.BB || {};

BB.shufflePile = function shufflePileInPlace(pile, rng) {
  for (let i = pile.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pile[i], pile[j]] = [pile[j], pile[i]];
  }
  return pile;
};

/* Draw n cards, reshuffling the discard pile when the draw pile runs out. */
BB.drawCards = function drawCardsFromPile(state, n) {
  const c = state.combat;
  for (let i = 0; i < n; i++) {
    if (!c.drawPile.length) {
      if (!c.discardPile.length) return;
      c.drawPile = BB.shufflePile(c.discardPile, state.rng);
      c.discardPile = [];
      BB.logLine(state, "Discard pile reshuffled into the draw pile.");
    }
    if (c.hand.length < 10) c.hand.push(c.drawPile.pop());
  }
};

/* Start a fight: build piles from the run deck, apply relic openers. */
BB.startCombat = function startCombatEncounter(state, nodeType) {
  const kinds = BB.encounterForFloor(state.rng, state.floor, nodeType);
  const enemies = kinds.map(k => BB.spawnEnemy(k, state.rng, state.floor));
  state.combat = {
    nodeType, enemies, turn: 0, energy: 0, maxEnergy: 3,
    hand: [], drawPile: BB.shufflePile(state.deck.slice(), state.rng),
    discardPile: [], exhaustPile: [], powers: [], cardsPlayedThisTurn: 0,
    firstAttackBonus: state.relics.includes("heavyAnchor") ? 6 : 0,
    freeNextCard: false, retainHand: false, over: false
  };
  state.hero.block = state.relics.includes("brassShell") ? 8 : 0;
  state.hero.bloom = state.relics.includes("seedPouch") ? 1 : 0;
  state.hero.sun = state.relics.includes("sunDial") ? 1 : 0;
  state.hero.str = 0; state.hero.vuln = 0; state.hero.weak = 0;
  if (state.relics.includes("brineFlask")) enemies.forEach(e => { e.brine += 3; });
  state.screen = "combat";
  BB.beginPlayerTurn(state, true);
  BB.logLine(state, nodeType === "boss" ? "The Drowned Gardener rises from the flooded rows!"
    : nodeType === "elite" ? "An elite guardian blocks the greenhouse path!"
    : "Enemies stir among the flooded flowerbeds.");
};

/* Player turn start: energy refill, powers tick, draw a fresh hand. */
BB.beginPlayerTurn = function beginPlayerTurn(state, firstTurn) {
  const c = state.combat, hero = state.hero;
  c.turn += 1;
  c.energy = c.maxEnergy + (firstTurn && state.relics.includes("stormLantern") ? 1 : 0);
  c.cardsPlayedThisTurn = 0;
  if (!firstTurn) hero.block = 0;
  for (const power of c.powers) {
    if (power === "everbloom") hero.bloom += 1;
    if (power === "solarCanopy") { hero.sun += 1; hero.block += 4; }
    if (power === "solarCanopyPlus") { hero.sun += 1; hero.block += 7; }
    if (power === "stormGarden" || power === "stormGardenPlus") {
      const dmg = power === "stormGardenPlus" ? 10 : 6;
      c.enemies.filter(e => !e.dead).forEach(e => BB.dealDamageToEnemy(state, e, dmg, "Storm Garden"));
    }
  }
  let draw = 5 + c.powers.filter(p => p === "lanternOath").length;
  if (firstTurn && state.relics.includes("pearlLens")) draw += 1;
  BB.drawCards(state, draw);
  state.selectedTarget = (c.enemies.find(e => !e.dead) || {}).uid || null;
  if (BB.checkCombatEnd(state)) return;
  BB.render();
};

/* Damage to an enemy: Vulnerable amplifies, Block absorbs, floaters fly. */
BB.dealDamageToEnemy = function dealDamageToEnemy(state, enemy, raw, sourceName) {
  if (enemy.dead || raw <= 0) return 0;
  let dmg = Math.round(raw * (enemy.vuln > 0 ? 1.5 : 1));
  const blocked = Math.min(enemy.block, dmg);
  enemy.block -= blocked;
  dmg -= blocked;
  enemy.hp -= dmg;
  BB.floatNumber(enemy.uid, dmg > 0 ? `-${dmg}` : "Blocked", dmg > 0 ? "#ffe45c" : "#9fd8ff");
  BB.markHit(enemy.uid);
  if (dmg >= 16) BB.shakeScreen();
  if (enemy.hp <= 0) {
    enemy.hp = 0; enemy.dead = true;
    BB.logLine(state, `${enemy.name} dissolves into petals and foam!`);
    BB.sfx.bigHit();
  } else if (enemy.boss && enemy.phase === 1 && enemy.hp <= enemy.maxHp / 2) {
    enemy.phase = 2; enemy.str += 2; enemy.intentIndex = 0;
    state.phaseBanner = "THE GARDENER BLOOMS IN FURY!";
    BB.logLine(state, "The Drowned Gardener blooms in fury — new intents!");
    BB.sfx.bigHit(); BB.shakeScreen();
    setTimeout(() => { state.phaseBanner = null; BB.render(); }, 2600);
  }
  return dmg;
};

/* Damage to the hero: Weak/Vulnerable on the hero, Block absorbs first. */
BB.dealDamageToHero = function dealDamageToHero(state, raw, sourceName) {
  const hero = state.hero;
  let dmg = Math.round(raw * (hero.vuln > 0 ? 1.5 : 1));
  const blocked = Math.min(hero.block, dmg);
  hero.block -= blocked;
  dmg -= blocked;
  hero.hp -= dmg;
  BB.floatNumber("hero", dmg > 0 ? `-${dmg}` : "Blocked", dmg > 0 ? "#ff8a8a" : "#9fd8ff");
  BB.markHit("hero");
  if (dmg > 0) { BB.sfx.hurt(); if (dmg >= 14) BB.shakeScreen(); }
  if (hero.hp <= 0) { hero.hp = 0; BB.endRun(state, false); }
  return dmg;
};

/* Apply Brine (poison) with Brine Heart / Thorn Crown bonuses. */
BB.applyBrineToEnemy = function applyBrineToEnemy(state, enemy, amount, fromAttack) {
  let total = amount;
  if (state.combat.powers.includes("brineHeart")) total += 1;
  if (fromAttack && state.combat.powers.includes("thornCrown")) total += 1;
  enemy.brine += total;
  BB.floatNumber(enemy.uid, `Brine +${total}`, "#b8f26d");
};

/* Play a hand card onto a target (or all enemies / self for skills). */
BB.playCardOnTarget = function playCardOnTarget(state, handIndex, targetUid) {
  const c = state.combat;
  if (!c || c.over) return false;
  const instance = c.hand[handIndex];
  if (!instance) return false;
  const card = BB.resolveCard(instance);
  const cost = c.freeNextCard ? 0 : card.cost;
  if (cost > c.energy) { BB.toast("Not enough Energy!"); return false; }
  const living = c.enemies.filter(e => !e.dead);
  let target = living.find(e => e.uid === targetUid) || living[0];
  const needsTarget = (card.fx.dmg !== undefined || card.fx.brine || card.fx.vuln || card.fx.doubleBrine)
    && !card.fx.aoe && card.type === "attack" || card.fx.doubleBrine;
  if (needsTarget && !target) return false;
  c.energy -= cost;
  c.freeNextCard = false;
  c.hand.splice(handIndex, 1);
  c.cardsPlayedThisTurn += 1;
  if (state.relics.includes("waveCharm") && c.cardsPlayedThisTurn % 3 === 0) c.freeNextCard = true;
  state.stats.cardsPlayed += 1;
  BB.sfx.cardPlay();
  const fx = card.fx, hero = state.hero;
  const targets = fx.aoe ? living : (target ? [target] : []);

  if (fx.power) {
    c.powers.push(fx.power);
    BB.logLine(state, `${card.name} takes root.`);
    BB.sfx.bloom();
  }
  if (fx.str) hero.str += fx.str;
  if (fx.bloom) { hero.bloom += fx.bloom; BB.floatNumber("hero", `Bloom +${fx.bloom}`, "#ffd6f2"); BB.sfx.bloom(); }
  if (fx.sun) { hero.sun += fx.sun; BB.floatNumber("hero", `Sun +${fx.sun}`, "#ffe45c"); }
  if (fx.block) {
    hero.block += fx.block;
    BB.floatNumber("hero", `Block +${fx.block}`, "#9fd8ff");
    BB.sfx.block();
    if (state.relics.includes("thornBracelet") && living.length) {
      const victim = living[Math.floor(state.rng() * living.length)];
      BB.dealDamageToEnemy(state, victim, 2, "Thorn Bracelet");
    }
  }
  if (fx.heal) {
    hero.hp = Math.min(hero.maxHp, hero.hp + fx.heal);
    BB.floatNumber("hero", `+${fx.heal} HP`, "#8affc1"); BB.sfx.heal();
  }
  if (fx.energy) c.energy += fx.energy;
  if (fx.gold) { state.gold += fx.gold; BB.sfx.coin(); }
  if (fx.retain) c.retainHand = true;
  if (fx.seed) {
    for (let i = 0; i < fx.seed; i++) c.hand.push({ id: "sprout", up: instance.up, uid: BB.nextUid() });
    BB.logLine(state, `${fx.seed} Sprout${fx.seed > 1 ? "s" : ""} added to your hand.`);
  }
  if (fx.doubleBrine && target) {
    target.brine *= 2;
    BB.floatNumber(target.uid, `Brine ${target.brine}!`, "#b8f26d");
    BB.sfx.brine();
  }
  if (fx.dmg !== undefined && card.type === "attack") {
    let base = fx.dmg + hero.str;
    if (fx.perBloom) base += fx.perBloom * hero.bloom;
    if (fx.spendSun) { base += fx.spendSun * hero.sun; hero.sun = 0; }
    if (c.firstAttackBonus) { base += c.firstAttackBonus; c.firstAttackBonus = 0; }
    const hits = fx.hits || 1;
    for (let h = 0; h < hits; h++) {
      if (fx.random) {
        const alive = c.enemies.filter(e => !e.dead);
        if (!alive.length) break;
        const victim = alive[Math.floor(state.rng() * alive.length)];
        const per = fx.perBrine ? fx.perBrine * victim.brine : base;
        BB.dealDamageToEnemy(state, victim, per, card.name);
      } else {
        for (const t of targets) {
          if (t.dead) continue;
          const per = fx.perBrine ? fx.perBrine * t.brine : base;
          BB.dealDamageToEnemy(state, t, per, card.name);
        }
      }
    }
    BB.sfx.hit();
    if (state.combat.powers.includes("thornCrown")) {
      for (const t of targets) if (!t.dead) BB.applyBrineToEnemy(state, t, 0, true);
    }
  }
  if (fx.brine) {
    for (const t of targets) if (!t.dead) BB.applyBrineToEnemy(state, t, fx.brine, card.type === "attack");
    BB.sfx.brine();
  }
  if (fx.vuln) for (const t of targets) if (!t.dead) { t.vuln += fx.vuln; BB.floatNumber(t.uid, "Vulnerable", "#ff8fb2"); }
  if (fx.weak) for (const t of targets) if (!t.dead) { t.weak += fx.weak; BB.floatNumber(t.uid, "Weak", "#c9c2ff"); }
  if (fx.draw) BB.drawCards(state, fx.draw);
  if (fx.exhaust || card.type === "power") c.exhaustPile.push(instance);
  else c.discardPile.push(instance);
  BB.logLine(state, `Played ${card.name}.`);
  if (!BB.checkCombatEnd(state)) BB.render();
  return true;
};

/* Brine melts enemies at the start of their turn, then decays by 1. */
BB.applyBrineTicks = function applyBrineTicks(state) {
  for (const enemy of state.combat.enemies) {
    if (enemy.dead || enemy.brine <= 0) continue;
    const dmg = enemy.brine;
    enemy.brine = Math.max(0, enemy.brine - 1);
    enemy.hp -= dmg;
    BB.floatNumber(enemy.uid, `Brine -${dmg}`, "#b8f26d");
    BB.markHit(enemy.uid);
    if (enemy.hp <= 0) {
      enemy.hp = 0; enemy.dead = true;
      BB.logLine(state, `${enemy.name} melts away in brine!`);
    }
  }
};

/* Enemies execute their telegraphed intents, then queue the next one. */
BB.resolveEnemyIntents = function resolveEnemyIntents(state) {
  const c = state.combat;
  BB.applyBrineTicks(state);
  if (BB.checkCombatEnd(state)) return;
  for (const enemy of c.enemies) {
    if (enemy.dead || state.screen !== "combat") continue;
    enemy.block = 0;
    const intent = BB.currentIntent(enemy);
    if (intent.kind === "attack") {
      const hits = intent.hits || 1;
      for (let h = 0; h < hits; h++) {
        let dmg = intent.dmg + enemy.str;
        if (enemy.weak > 0) dmg = Math.floor(dmg * 0.75);
        BB.dealDamageToHero(state, dmg, enemy.name);
        if (state.screen !== "combat") return;
      }
      BB.logLine(state, `${enemy.name} attacks!`);
    } else if (intent.kind === "defend") {
      enemy.block += intent.block || 0;
      if (intent.heal) enemy.hp = Math.min(enemy.maxHp, enemy.hp + intent.heal);
      BB.floatNumber(enemy.uid, `Block +${intent.block}`, "#9fd8ff");
      BB.logLine(state, `${enemy.name} braces behind its shell.`);
    } else if (intent.kind === "buff") {
      enemy.str += intent.str || 0;
      BB.floatNumber(enemy.uid, `Strength +${intent.str}`, "#ffb35c");
      BB.logLine(state, `${enemy.name} grows stronger!`);
    } else if (intent.kind === "debuff") {
      if (intent.brine) { state.hero.brine = (state.hero.brine || 0) + intent.brine; BB.floatNumber("hero", `Brine +${intent.brine}`, "#b8f26d"); }
      if (intent.weak) { state.hero.weak += intent.weak; BB.floatNumber("hero", "Weak", "#c9c2ff"); }
      if (intent.vuln) { state.hero.vuln += intent.vuln; BB.floatNumber("hero", "Vulnerable", "#ff8fb2"); }
      BB.sfx.brine();
      BB.logLine(state, `${enemy.name} splashes you with brine!`);
    }
    enemy.intentIndex += 1;
    if (enemy.vuln > 0) enemy.vuln -= 1;
    if (enemy.weak > 0) enemy.weak -= 1;
  }
  /* hero brine ticks at the end of the enemy turn */
  if (state.hero.brine > 0) {
    const dmg = state.hero.brine;
    state.hero.brine = Math.max(0, state.hero.brine - 1);
    state.hero.hp -= dmg;
    BB.floatNumber("hero", `Brine -${dmg}`, "#b8f26d");
    if (state.hero.hp <= 0) { state.hero.hp = 0; BB.endRun(state, false); return; }
  }
  if (state.hero.vuln > 0) state.hero.vuln -= 1;
  if (state.hero.weak > 0) state.hero.weak -= 1;
};

/* End turn button / E / Space: discard hand, enemies act, new turn. */
BB.endPlayerTurn = function endPlayerTurn(state) {
  const c = state.combat;
  if (!c || c.over) return;
  BB.sfx.turnEnd();
  if (!c.retainHand) { c.discardPile.push(...c.hand); c.hand = []; }
  c.retainHand = false;
  BB.render();
  setTimeout(() => {
    if (state.screen !== "combat" || !state.combat || state.combat.over) return;
    BB.resolveEnemyIntents(state);
    if (state.screen !== "combat" || !state.combat || state.combat.over) { BB.render(); return; }
    BB.beginPlayerTurn(state, false);
  }, 420);
};

/* Drink a potion from the belt (combat only). */
BB.drinkPotion = function drinkPotion(state, slot) {
  const id = state.potions[slot];
  if (!id || state.screen !== "combat") return;
  state.potions[slot] = null;
  const hero = state.hero, c = state.combat;
  if (id === "healingDraught") hero.hp = Math.min(hero.maxHp, hero.hp + 12);
  if (id === "energyTonic") c.energy += 2;
  if (id === "brineBomb") c.enemies.filter(e => !e.dead).forEach(e => BB.applyBrineToEnemy(state, e, 8, false));
  if (id === "bloomElixir") hero.bloom += 3;
  if (id === "ironBrew") hero.block += 15;
  if (id === "sunFlask") { hero.sun += 3; BB.drawCards(state, 2); }
  BB.logLine(state, `Drank ${BB.potionById(id).name}.`);
  BB.sfx.heal();
  if (!BB.checkCombatEnd(state)) BB.render();
};

/* Victory check + rewards: gold, draft choice, relic/potion drops. */
BB.checkCombatEnd = function checkCombatEnd(state) {
  const c = state.combat;
  if (!c || c.over) return !!(c && c.over);
  if (!c.enemies.every(e => e.dead)) return false;
  c.over = true;
  state.stats.battlesWon += 1;
  BB.sfx.victory();
  if (state.relics.includes("kelpBoots")) {
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 5);
  }
  if (c.nodeType === "boss") { BB.endRun(state, true); return true; }
  let gold = c.nodeType === "elite" ? 55 + Math.floor(state.rng() * 35)
    : 18 + Math.floor(state.rng() * 22) + state.floor * 2;
  if (state.relics.includes("goldenCompass")) gold = Math.round(gold * 1.25);
  state.gold += gold;
  const reward = { gold, cards: BB.draftRewardCards(state.rng, state.floor, 3),
    relic: null, potion: null };
  if (c.nodeType === "elite") {
    reward.relic = BB.draftRelicChoices(state.rng, state.relics, 1)[0] || null;
  }
  if (state.rng() < 0.45 && state.potions.some(p => !p)) {
    reward.potion = BB.randomPotionId(state.rng);
  }
  state.reward = reward;
  state.screen = "reward";
  BB.render();
  return true;
};
