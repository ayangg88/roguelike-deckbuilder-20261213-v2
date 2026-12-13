"use strict";
/* main.js — run state, seeded RNG, room flow (map → combat / shop / rest /
   event / treasure → draft → map … → boss), mouse + keyboard input, and
   deterministic ?shot= scenes used for the entry screenshots. */
window.BB = window.BB || {};

let uidCounter = 1;
BB.nextUid = function nextUniqueId() { return uidCounter++; };

/* Mulberry32: tiny deterministic RNG so a seed always grows the same run. */
BB.makeRng = function makeSeededRng(seed) {
  let a = seed >>> 0;
  return function nextRandom() {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

BB.logLine = function appendCombatLog(state, line) {
  state.log.push(line);
  if (state.log.length > 40) state.log.shift();
};

/* Floating damage / status numbers, queued then replayed after render. */
BB.pendingFloaters = [];
BB.floatNumber = function queueFloatingNumber(unitUid, text, color) {
  BB.pendingFloaters.push({ unitUid, text, color });
};
BB.replayFloaters = function replayFloatingNumbers() {
  const pending = BB.pendingFloaters.splice(0);
  pending.forEach((f, i) => {
    const el = document.getElementById("unit-" + f.unitUid);
    if (!el) return;
    const span = document.createElement("div");
    span.className = "float-num";
    span.textContent = f.text;
    span.style.color = f.color;
    span.style.left = (38 + (i % 3) * 14) + "%";
    span.style.top = (30 + (i % 2) * 10) + "%";
    el.appendChild(span);
    setTimeout(() => span.remove(), 1250);
  });
};
BB.markHit = function flashUnitHit(unitUid) {
  requestAnimationFrame(() => {
    const el = document.getElementById("unit-" + unitUid);
    if (el) { el.classList.add("hit"); setTimeout(() => el.classList.remove("hit"), 420); }
  });
};
BB.shakeScreen = function shakeWholeScreen() {
  const app = document.getElementById("app");
  app.classList.remove("shake");
  void app.offsetWidth;
  app.classList.add("shake");
};
BB.toast = function showToastMessage(text) {
  BB.state.toastText = text;
  BB.render();
  setTimeout(() => { BB.state.toastText = null; BB.render(); }, 1600);
};

/* Fresh run state: 75 HP diver-gardener, starter deck, 99 gold, empty belt. */
BB.newRunState = function createNewRunState(seed) {
  const rng = BB.makeRng(seed);
  return {
    seed, rng, screen: "title", floor: 1,
    hero: { hp: 75, maxHp: 75, block: 0, str: 0, vuln: 0, weak: 0, brine: 0, bloom: 0, sun: 0 },
    gold: 99, deck: BB.starterDeck(), relics: [], potions: [null, null, null],
    map: BB.generateBranchingMap(rng), currentNodeId: null,
    combat: null, reward: null, shop: null, event: null, treasureChoices: [],
    restMode: null, selectedTarget: null, showDeck: false, deckPickMode: null,
    log: [], phaseBanner: null, toastText: null,
    stats: { battlesWon: 0, cardsPlayed: 0 }
  };
};

BB.startNewRun = function startNewRun(seed) {
  BB.state = BB.newRunState(seed);
  BB.state.screen = "map";
  BB.sfx.click();
  BB.render();
};

/* Enter a map room and route to its screen. */
BB.enterMapNode = function enterMapNode(state, nodeId) {
  const node = state.map.byId[nodeId];
  if (!node) return;
  node.visited = true;
  state.currentNodeId = nodeId;
  state.floor = node.floor;
  BB.sfx.click();
  if (node.type === "battle" || node.type === "elite" || node.type === "boss") {
    BB.startCombat(state, node.type);
  } else if (node.type === "shop") {
    state.shop = BB.buildShopStock(state);
    state.screen = "shop"; BB.render();
  } else if (node.type === "rest") {
    state.restMode = null; state.screen = "rest"; BB.render();
  } else if (node.type === "treasure") {
    state.treasureChoices = BB.draftRelicChoices(state.rng, state.relics, 3);
    state.screen = "treasure"; BB.render();
  } else {
    state.event = BB.rollRandomEvent(state);
    state.screen = "event"; BB.render();
  }
};

BB.buildShopStock = function buildShopStock(state) {
  const ids = BB.draftRewardCards(state.rng, state.floor, 3);
  return {
    cards: ids.map(id => ({ id, price: BB.shopCardPrice(BB.cardById(id), state.rng), sold: false })),
    relic: BB.draftRelicChoices(state.rng, state.relics, 1)[0] || null,
    relicPrice: 160, relicSold: false,
    potion: BB.randomPotionId(state.rng), potionPrice: 50, potionSold: false,
    removePrice: 75
  };
};

/* Six flavourful events with real trade-offs. */
BB.rollRandomEvent = function rollRandomEvent(state) {
  const events = [
    { title: "The Singing Conch", body: "A conch the size of a wardrobe hums a tune your grandmother knew. Inside, something glitters.",
      choices: [
        { label: "Reach inside", detail: "Gain a random relic, lose 8 HP to snapping pearls.", effect: "relicForHp" },
        { label: "Sing along", detail: "Heal 14 HP. The conch approves.", effect: "heal14" },
        { label: "Walk away", detail: "Nothing happens. The tune follows you anyway.", effect: "nothing" }] },
    { title: "A Flooded Seed Vault", body: "Rows of labelled seed jars, half of them sprouting through their lids in the green light.",
      choices: [
        { label: "Take the bright seeds", detail: "Add 2 random cards to your deck.", effect: "twoCards" },
        { label: "Take the gold labels", detail: "Gain 70 Gold.", effect: "gold70" }] },
    { title: "The Old Gardener's Statue", body: "A stone diver kneels before a dry fountain, watering can raised. Moss spells: GIVE, AND GROW.",
      choices: [
        { label: "Offer 40 Gold", detail: "Upgrade 2 random cards.", effect: "upgrade2" },
        { label: "Offer your strength", detail: "Lose 6 Max HP, gain a relic.", effect: "relicForMaxHp" },
        { label: "Bow and leave", detail: "Heal 6 HP.", effect: "heal6" }] },
    { title: "Brine Spring", body: "A spring of glowing green brine bubbles between cracked tiles. It smells of pickles and power.",
      choices: [
        { label: "Bottle it", detail: "Gain a Brine Bomb potion (or 40 Gold if belt is full).", effect: "potion" },
        { label: "Bathe your lance", detail: "Upgrade a random Attack card.", effect: "upgradeAttack" }] },
    { title: "Sunken Toll Bridge", body: "A crab in a tiny uniform clicks its claws at a sign: TOLL — 30 GOLD, NO EXCEPTIONS.",
      choices: [
        { label: "Pay the toll", detail: "Lose 30 Gold, gain 1 random card.", effect: "toll" },
        { label: "Arm-wrestle the crab", detail: "Lose 10 HP, gain 90 Gold. It respects you now.", effect: "crabFight" }] },
    { title: "Moonpool", body: "Still water reflects a sky that is not above you. Your reflection holds a card you do not own.",
      choices: [
        { label: "Take the reflection's card", detail: "Add a random Rare card, lose 5 HP.", effect: "rareCard" },
        { label: "Drink deep", detail: "Heal 20 HP.", effect: "heal20" }] }
  ];
  return events[Math.floor(state.rng() * events.length)];
};

BB.applyEventEffect = function applyEventEffect(state, effect) {
  const hero = state.hero;
  const gainRelic = () => {
    const id = BB.draftRelicChoices(state.rng, state.relics, 1)[0];
    if (id) BB.gainRelic(state, id);
  };
  const upgradeRandom = (filter) => {
    const pool = state.deck.filter(c => !c.up && (!filter || filter(c)));
    if (pool.length) pool[Math.floor(state.rng() * pool.length)].up = true;
  };
  switch (effect) {
    case "relicForHp": hero.hp = Math.max(1, hero.hp - 8); gainRelic(); break;
    case "heal14": hero.hp = Math.min(hero.maxHp, hero.hp + 14); BB.sfx.heal(); break;
    case "twoCards":
      BB.draftRewardCards(state.rng, state.floor, 2).forEach(id =>
        state.deck.push({ id, up: false, uid: BB.nextUid() })); break;
    case "gold70": state.gold += 70; BB.sfx.coin(); break;
    case "upgrade2":
      if (state.gold >= 40) { state.gold -= 40; upgradeRandom(); upgradeRandom(); }
      else BB.toast("Not enough Gold!"); break;
    case "relicForMaxHp": hero.maxHp -= 6; hero.hp = Math.min(hero.hp, hero.maxHp); gainRelic(); break;
    case "heal6": hero.hp = Math.min(hero.maxHp, hero.hp + 6); break;
    case "potion": {
      const slot = state.potions.indexOf(null);
      if (slot >= 0) state.potions[slot] = "brineBomb"; else state.gold += 40;
      break; }
    case "upgradeAttack": upgradeRandom(c => BB.cardById(c.id).type === "attack"); break;
    case "toll":
      if (state.gold >= 30) {
        state.gold -= 30;
        const id = BB.draftRewardCards(state.rng, state.floor, 1)[0];
        state.deck.push({ id, up: false, uid: BB.nextUid() });
      } else BB.toast("The crab shakes its head. No gold, no card."); break;
    case "crabFight": hero.hp = Math.max(1, hero.hp - 10); state.gold += 90; BB.sfx.coin(); break;
    case "rareCard": {
      hero.hp = Math.max(1, hero.hp - 5);
      const rares = BB.CARD_LIBRARY.filter(c => c.rarity === "rare");
      const pick = rares[Math.floor(state.rng() * rares.length)];
      state.deck.push({ id: pick.id, up: false, uid: BB.nextUid() }); break; }
    case "heal20": hero.hp = Math.min(hero.maxHp, hero.hp + 20); BB.sfx.heal(); break;
    default: break;
  }
  state.screen = "map";
  BB.render();
};

/* Gain a relic and apply any immediate effect (Tide Crown). */
BB.gainRelic = function gainRelic(state, id) {
  if (!id || state.relics.includes(id)) return;
  state.relics.push(id);
  if (id === "tideCrown") {
    state.hero.maxHp += 10;
    state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + 10);
  }
  BB.sfx.victory();
};

/* Collect draft-screen extras (relic/potion already banked), back to map. */
BB.finishReward = function finishReward(state) {
  if (state.reward) {
    if (state.reward.relic) BB.gainRelic(state, state.reward.relic);
    if (state.reward.potion) {
      const slot = state.potions.indexOf(null);
      if (slot >= 0) state.potions[slot] = state.reward.potion;
    }
    state.reward = null;
  }
  state.combat = null;
  state.screen = "map";
  BB.render();
};

BB.endRun = function endRun(state, won) {
  if (state.combat) state.combat.over = true;
  state.screen = won ? "victory" : "defeat";
  if (won) BB.sfx.victory(); else BB.sfx.defeat();
  BB.render();
};

/* ---- input: one delegated click handler for every data-action ---- */
BB.handleAction = function handleUiAction(action, el) {
  const state = BB.state;
  BB.ensureAudio();
  switch (action) {
    case "new-run": BB.startNewRun(Math.floor(Math.random() * 900000) + 1000); break;
    case "map-node": BB.enterMapNode(state, el.dataset.id); break;
    case "target":
      state.selectedTarget = Number(el.dataset.uid); BB.sfx.click(); BB.render(); break;
    case "play-card":
      BB.playCardOnTarget(state, Number(el.dataset.index), state.selectedTarget); break;
    case "end-turn": BB.endPlayerTurn(state); break;
    case "potion": BB.drinkPotion(state, Number(el.dataset.slot)); break;
    case "deck": state.showDeck = true; state.deckPickMode = null; BB.render(); break;
    case "close-deck": state.showDeck = false; state.deckPickMode = null; BB.render(); break;
    case "draft": {
      const id = state.reward.cards[Number(el.dataset.index)];
      state.deck.push({ id, up: false, uid: BB.nextUid() });
      BB.sfx.bloom(); BB.finishReward(state); break; }
    case "skip-draft": BB.finishReward(state); break;
    case "buy-card": {
      const offer = state.shop.cards[Number(el.dataset.index)];
      if (offer && !offer.sold && state.gold >= offer.price) {
        state.gold -= offer.price; offer.sold = true;
        state.deck.push({ id: offer.id, up: false, uid: BB.nextUid() });
        BB.sfx.coin(); BB.render();
      } else BB.toast("Not enough Gold!"); break; }
    case "buy-relic":
      if (state.gold >= state.shop.relicPrice) {
        state.gold -= state.shop.relicPrice; state.shop.relicSold = true;
        BB.gainRelic(state, state.shop.relic); BB.render();
      } else BB.toast("Not enough Gold!"); break;
    case "buy-potion": {
      const slot = state.potions.indexOf(null);
      if (slot < 0) { BB.toast("Potion belt is full!"); break; }
      if (state.gold >= state.shop.potionPrice) {
        state.gold -= state.shop.potionPrice; state.shop.potionSold = true;
        state.potions[slot] = state.shop.potion; BB.sfx.coin(); BB.render();
      } else BB.toast("Not enough Gold!"); break; }
    case "remove-card":
      state.showDeck = true; state.deckPickMode = "remove"; BB.render(); break;
    case "pick-deck-card": {
      if (state.deckPickMode === "remove" && state.gold >= state.shop.removePrice) {
        state.gold -= state.shop.removePrice;
        state.deck.splice(Number(el.dataset.index), 1);
        BB.sfx.brine();
      }
      state.showDeck = false; state.deckPickMode = null; BB.render(); break; }
    case "leave-room": state.screen = "map"; BB.sfx.click(); BB.render(); break;
    case "rest-heal":
      state.hero.hp = Math.min(state.hero.maxHp, state.hero.hp + Math.round(state.hero.maxHp * 0.3));
      BB.sfx.heal(); state.screen = "map"; BB.render(); break;
    case "rest-upgrade": state.restMode = "upgrade"; BB.render(); break;
    case "upgrade-card":
      state.deck[Number(el.dataset.index)].up = true;
      BB.sfx.bloom(); state.restMode = null; state.screen = "map"; BB.render(); break;
    case "event-choice":
      BB.applyEventEffect(state, state.event.choices[Number(el.dataset.index)].effect); break;
    case "take-relic":
      BB.gainRelic(state, el.dataset.id); state.screen = "map"; BB.render(); break;
    default: break;
  }
};

BB.handleKeydown = function handleKeyboardInput(event) {
  const state = BB.state;
  if (!state) return;
  const key = event.key;
  if (key === "Escape") {
    if (state.showDeck) { state.showDeck = false; state.deckPickMode = null; BB.render(); }
    return;
  }
  if (key === "d" || key === "D") {
    state.showDeck = !state.showDeck; state.deckPickMode = null; BB.render(); return;
  }
  if (state.screen !== "combat" || state.showDeck) return;
  if (key === "e" || key === "E" || key === " ") {
    event.preventDefault(); BB.endPlayerTurn(state); return;
  }
  if (/^[1-9]$/.test(key)) {
    BB.playCardOnTarget(state, Number(key) - 1, state.selectedTarget); return;
  }
  if (key === "Tab" || key === "ArrowRight" || key === "ArrowLeft") {
    event.preventDefault();
    const living = state.combat.enemies.filter(e => !e.dead);
    if (!living.length) return;
    let idx = living.findIndex(e => e.uid === state.selectedTarget);
    idx = (idx + (key === "ArrowLeft" ? -1 : 1) + living.length) % living.length;
    state.selectedTarget = living[idx].uid;
    BB.render();
  }
};

/* ---- deterministic screenshot scenes (?shot=combat|map|reward|boss) ---- */
BB.setupShotScene = function setupDeterministicShotScene(shot, seed) {
  const state = BB.newRunState(seed);
  BB.state = state;
  state.gold = 187;
  state.relics = ["seedPouch", "brassShell", "pearlLens", "sunDial"];
  state.potions = ["healingDraught", "brineBomb", null];
  const extra = ["brineSplash", "twinThorns", "photosynthesize", "kelpWrap", "eelLash", "seedScatter"];
  extra.forEach(id => state.deck.push({ id, up: id === "eelLash", uid: BB.nextUid() }));
  if (shot === "map") {
    state.floor = 5;
    const path = [state.map.floors[0][1], state.map.floors[1][1], state.map.floors[2][2], state.map.floors[3][1]];
    path.forEach(n => { n.visited = true; });
    state.currentNodeId = path[path.length - 1].id;
    state.screen = "map";
  } else if (shot === "reward") {
    state.floor = 4; state.hero.hp = 58;
    state.reward = { gold: 34, cards: ["harvestScythe", "solarLance", "brineMist"], relic: null, potion: "energyTonic" };
    state.screen = "reward";
  } else if (shot === "boss") {
    state.floor = 12; state.hero.hp = 49;
    BB.startCombat(state, "boss");
    const boss = state.combat.enemies[0];
    boss.hp = 82; boss.phase = 2; boss.str = 3; boss.brine = 6; boss.vuln = 2; boss.intentIndex = 0;
    state.hero.bloom = 3; state.hero.sun = 2; state.hero.block = 11;
    state.phaseBanner = "THE GARDENER BLOOMS IN FURY!";
    state.combat.hand = ["solarLance", "harvestScythe", "shellGuard", "brineSplash", "sprout"]
      .map(id => ({ id, up: id === "solarLance", uid: BB.nextUid() }));
    state.combat.energy = 3;
    BB.logLine(state, "Phase 2: the Gardener's intents grow crueller — plan around the banner!");
  } else { /* combat cover shot: mid-fight, everything on screen */
    state.floor = 5; state.hero.hp = 61;
    BB.startCombat(state, "battle");
    const c = state.combat;
    c.enemies = ["kelpBrute", "glassJelly", "rustCrab"].map(k => BB.spawnEnemy(k, state.rng, 5));
    c.enemies[0].hp = 31; c.enemies[0].intentIndex = 0; c.enemies[0].brine = 4;
    c.enemies[1].hp = 24; c.enemies[1].intentIndex = 0;
    c.enemies[2].hp = 40; c.enemies[2].intentIndex = 0; c.enemies[2].block = 12; c.enemies[2].vuln = 2;
    state.selectedTarget = c.enemies[0].uid;
    state.hero.bloom = 2; state.hero.sun = 1; state.hero.block = 8;
    c.turn = 3; c.energy = 3;
    c.hand = ["harvestScythe", "brineSplash", "shellGuard", "twinThorns", "sprout"]
      .map(id => ({ id, up: id === "harvestScythe", uid: BB.nextUid() }));
    c.drawPile = state.deck.slice(0, 7);
    c.discardPile = state.deck.slice(7, 11);
    c.exhaustPile = [{ id: "prune", up: false, uid: BB.nextUid() }];
    BB.logLine(state, "Kelp Brute intends to attack for 10 — block, melt it with Brine, or burst it down!");
    setTimeout(() => { BB.floatNumber(c.enemies[0].uid, "-14", "#ffe45c"); BB.replayFloaters(); }, 60);
  }
  BB.render();
};

/* Boot: backdrop + bubbles, input listeners, title or shot scene. */
BB.bootGame = function bootBloomAndBrine() {
  document.getElementById("backdrop").innerHTML = BB.backdropArt();
  const app = document.getElementById("app");
  for (let i = 0; i < 16; i++) {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    const size = 6 + Math.random() * 16;
    bubble.style.width = bubble.style.height = size + "px";
    bubble.style.left = (Math.random() * 98) + "%";
    bubble.style.bottom = "-30px";
    bubble.style.animationDuration = (7 + Math.random() * 9) + "s";
    bubble.style.animationDelay = (Math.random() * 8) + "s";
    app.appendChild(bubble);
  }
  document.addEventListener("click", event => {
    const el = event.target.closest("[data-action]");
    if (el) BB.handleAction(el.dataset.action, el);
  });
  document.addEventListener("keydown", BB.handleKeydown);
  const params = new URLSearchParams(window.location.search);
  const seed = Number(params.get("seed")) || 7;
  const shot = params.get("shot");
  if (shot) BB.setupShotScene(shot, seed);
  else { BB.state = BB.newRunState(seed); BB.render(); }
  window.BB_GAME_STATE = BB.state;
};

document.addEventListener("DOMContentLoaded", BB.bootGame);
