"use strict";
/* render.js — every screen as HTML: title, branching map, combat with
   intent banners and a big legible hand, draft reward, shop, rest, event,
   treasure, deck viewer, victory/defeat. Buttons carry data-action and
   main.js delegates the clicks. */
window.BB = window.BB || {};

BB.escapeHtml = function escapeHtmlText(s) {
  return String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
};

/* Status chips under a combatant: Block, Strength, Vulnerable, Weak,
   Brine, Bloom, Sunlight — colour-coded and labelled, never icon-only. */
BB.statusChipsHtml = function statusChipsHtml(unit, isHero) {
  const chips = [];
  if (unit.block > 0) chips.push(`<span class="status-chip st-block">Block ${unit.block}</span>`);
  if (unit.str > 0) chips.push(`<span class="status-chip st-str">Strength +${unit.str}</span>`);
  if (unit.vuln > 0) chips.push(`<span class="status-chip st-vuln">Vulnerable ${unit.vuln}</span>`);
  if (unit.weak > 0) chips.push(`<span class="status-chip st-weak">Weak ${unit.weak}</span>`);
  if (unit.brine > 0) chips.push(`<span class="status-chip st-brine">Brine ${unit.brine}</span>`);
  if (isHero && unit.bloom > 0) chips.push(`<span class="status-chip st-bloom">Bloom ${unit.bloom}</span>`);
  if (isHero && unit.sun > 0) chips.push(`<span class="status-chip st-sun">Sunlight ${unit.sun}</span>`);
  return `<div class="status-row">${chips.join("")}</div>`;
};

BB.hpBarHtml = function hpBarHtml(hp, maxHp) {
  const pct = Math.max(0, Math.min(100, (hp / maxHp) * 100));
  return `<div class="hp-track"><div class="hp-fill" style="width:${pct}%"></div>
    <div class="hp-text">${hp} / ${maxHp} HP</div></div>`;
};

/* One card face: cost orb, name, SVG art panel, type ribbon, rules text. */
BB.cardHtml = function cardFaceHtml(instance, opts) {
  opts = opts || {};
  const card = BB.resolveCard(instance);
  const classes = ["card", "rarity-" + card.rarity];
  if (opts.big) classes.push("big");
  if (opts.mini) classes.push("mini");
  if (opts.playable === true) classes.push("playable");
  if (opts.playable === false) classes.push("unplayable");
  if (opts.focused) classes.push("focused");
  const cost = opts.freeCost ? 0 : card.cost;
  return `<div class="${classes.join(" ")}" ${opts.attrs || ""} title="${BB.escapeHtml(card.name)}">
    <div class="cost-orb">${cost}</div><div class="rarity-gem"></div>
    <div class="card-name">${BB.escapeHtml(card.name)}</div>
    <div class="card-art">${BB.cardArt(card.motif, card.hues[0], card.hues[1])}</div>
    <div class="card-type type-${card.type}">${card.type} · ${card.rarity}</div>
    <div class="card-text">${card.text}</div>
    ${opts.hotkey ? `<div class="hotkey">${opts.hotkey}</div>` : ""}
  </div>`;
};

/* Top bar shared by all run screens: title, HP, gold, floor, relics, potions. */
BB.topBarHtml = function topBarHtml(state) {
  const hero = state.hero;
  const relics = state.relics.map(id => {
    const r = BB.relicById(id);
    return `<div class="relic-icon" title="${BB.escapeHtml(r.name)}: ${BB.escapeHtml(r.text)}">${BB.iconArt(r.icon)}</div>`;
  }).join("");
  const potions = state.potions.map((id, i) => id
    ? `<button class="potion-icon" data-action="potion" data-slot="${i}" title="${BB.escapeHtml(BB.potionById(id).name)}: ${BB.escapeHtml(BB.potionById(id).text)}">${BB.iconArt(BB.potionById(id).icon)}</button>`
    : `<div class="potion-icon empty"></div>`).join("");
  return `<div id="topbar">
    <div id="game-title">BLOOM <span class="amp">&amp;</span> BRINE</div>
    <div class="stat-chip">${BB.iconArt("heart").replace("<svg", '<svg width="20" height="20"')} ${BB.hpBarHtml(hero.hp, hero.maxHp)}</div>
    <div class="stat-chip">${BB.iconArt("coin").replace("<svg", '<svg width="22" height="22"')} ${state.gold} Gold</div>
    <div class="stat-chip">Floor ${Math.max(1, state.floor)} / 12</div>
    <div class="stat-chip">Seed ${state.seed}</div>
    <div id="relic-row">${relics}${potions}</div>
    <button class="top-btn" data-action="deck">Deck (${state.deck.length}) [D]</button>
  </div>`;
};

/* Combat screen: hero vs enemies with intent banners, energy orbs,
   piles with counts, and the hand fully inside the frame. */
BB.combatScreenHtml = function combatScreenHtml(state) {
  const c = state.combat, hero = state.hero;
  const enemies = c.enemies.map(enemy => {
    const [icon, cls] = BB.intentIconName(enemy);
    const selected = state.selectedTarget === enemy.uid && !enemy.dead;
    return `<div class="combatant ${enemy.dead ? "dead" : "targetable"} ${selected ? "selected-target" : ""}"
        id="unit-${enemy.uid}" data-action="target" data-uid="${enemy.uid}">
      ${enemy.dead ? "" : `<div class="intent-label">Intent</div>
      <div class="intent-banner ${cls}"><span class="intent-icon">${BB.iconArt(icon)}</span>${BB.intentBannerText(enemy)}</div>`}
      <div class="sprite" style="width:${enemy.size}px;height:${Math.round(enemy.size * 0.96)}px">${BB.enemyArt(enemy.kind)}</div>
      <div class="name-plate"><div class="cname">${enemy.elite ? "★ " : ""}${BB.escapeHtml(enemy.name)}${enemy.boss && enemy.phase === 2 ? " — Enraged" : ""}</div>
      ${BB.hpBarHtml(enemy.hp, enemy.maxHp)}</div>
      ${BB.statusChipsHtml(enemy, false)}
    </div>`;
  }).join("");
  const orbs = [];
  for (let i = 0; i < Math.max(c.maxEnergy, c.energy); i++) {
    orbs.push(`<div class="energy-orb ${i < c.energy ? "" : "spent"}">${i < c.energy ? "✦" : ""}</div>`);
  }
  const hand = c.hand.map((instance, i) => {
    const card = BB.resolveCard(instance);
    const cost = c.freeNextCard ? 0 : card.cost;
    return BB.cardHtml(instance, {
      playable: cost <= c.energy, freeCost: c.freeNextCard && i === 0,
      hotkey: String(i + 1), attrs: `data-action="play-card" data-index="${i}"`
    });
  }).join("");
  return `${BB.topBarHtml(state)}
  <div id="battlefield">
    ${state.phaseBanner ? `<div id="phase-banner">${BB.escapeHtml(state.phaseBanner)}</div>` : ""}
    <div id="hero-zone">
      <div class="combatant" id="unit-hero">
        <div class="sprite" style="width:212px;height:232px">${BB.heroArt()}</div>
        <div class="name-plate"><div class="cname">You — Diver-Gardener</div>
        ${BB.hpBarHtml(hero.hp, hero.maxHp)}</div>
        ${BB.statusChipsHtml(hero, true)}
      </div>
    </div>
    <div id="enemy-zone">${enemies}</div>
    <div id="combat-log">${BB.escapeHtml(state.log[state.log.length - 1] || "")}</div>
  </div>
  <div id="hand-row">
    <div id="energy-panel">
      <div id="energy-orbs">${orbs.join("")}</div>
      <div id="energy-text">${c.energy}/${c.maxEnergy} ENERGY</div>
      <div id="turn-text">Turn ${c.turn} · click a card, then a target</div>
    </div>
    <div id="hand">${hand || '<div class="screen-sub">Hand empty — end your turn.</div>'}</div>
    <div id="pile-panel">
      <div class="pile-row">
        <div class="pile"><div class="pile-count">${c.drawPile.length}</div><div class="pile-label">DRAW PILE</div></div>
        <div class="pile"><div class="pile-count">${c.discardPile.length}</div><div class="pile-label">DISCARD</div></div>
        <div class="pile"><div class="pile-count">${c.exhaustPile.length}</div><div class="pile-label">EXHAUST</div></div>
      </div>
      <button id="end-turn-btn" data-action="end-turn">END TURN<span class="key-hint">press E or Space</span></button>
    </div>
  </div>`;
};

/* Branching map screen: labelled nodes, glowing reachable rooms, boss on top. */
BB.mapScreenHtml = function mapScreenHtml(state) {
  const map = state.map;
  const reachable = BB.reachableMapNodes(map, state.currentNodeId);
  let lines = "";
  for (const nodes of map.floors) for (const node of nodes) {
    for (const nextId of node.next) {
      const up = map.byId[nextId];
      const hot = node.id === state.currentNodeId && reachable.includes(nextId);
      lines += `<line x1="${node.x}%" y1="${node.y}%" x2="${up.x}%" y2="${up.y}%"
        stroke="${hot ? "#ffd23f" : "rgba(255,248,231,.55)"}" stroke-width="${hot ? 5 : 3}"
        stroke-dasharray="${hot ? "0" : "7 6"}" stroke-linecap="round"/>`;
    }
  }
  let nodesHtml = "";
  for (const nodes of map.floors) for (const node of nodes) {
    const isReachable = reachable.includes(node.id);
    const cls = ["map-node", "node-" + node.type];
    if (node.type === "boss") cls.push("boss-node");
    if (node.visited) cls.push("visited");
    if (node.id === state.currentNodeId) cls.push("current");
    if (isReachable) cls.push("reachable"); else if (!node.visited) cls.push("locked");
    const label = node.type === "boss" ? "BOSS — Drowned Gardener" : BB.NODE_LABELS[node.type];
    nodesHtml += `<div class="${cls.join(" ")}" style="left:${node.x}%;top:${node.y}%"
      ${isReachable ? `data-action="map-node" data-id="${node.id}"` : ""} title="${label} (floor ${node.floor})">
      ${BB.iconArt(BB.NODE_ICONS[node.type])}<div class="node-label">${label}</div></div>`;
  }
  const legend = ["battle", "elite", "rest", "shop", "event", "treasure", "boss"]
    .map(t => `<span><span class="legend-dot node-${t}"></span>${BB.NODE_LABELS[t]}</span>`).join("");
  return `${BB.topBarHtml(state)}
  <div class="panel-screen" style="padding:8px 30px 10px">
    <div class="screen-title" style="font-size:34px">The Sunken Greenhouse</div>
    <div class="screen-sub" style="font-size:16px">Choose your path upward — glowing rooms are reachable. The Drowned Gardener waits at the top.</div>
    <div id="map-wrap"><svg id="map-lines">${lines}</svg>${nodesHtml}</div>
    <div id="map-legend">${legend}</div>
  </div>`;
};

/* Draft reward: pick 1 of 3 big cards, or skip; relic/potion/gold shown. */
BB.rewardScreenHtml = function rewardScreenHtml(state) {
  const r = state.reward;
  const cards = r.cards.map((id, i) => `<div class="choice-card-wrap">
    ${BB.cardHtml({ id, up: false }, { big: true, attrs: `data-action="draft" data-index="${i}"` })}
    <button class="big-btn teal" data-action="draft" data-index="${i}">Take ${BB.escapeHtml(BB.cardById(id).name)}</button>
  </div>`).join("");
  const extras = [];
  extras.push(`<span class="price-tag">+${r.gold} Gold</span>`);
  if (r.relic) extras.push(`<span class="price-tag">Relic: ${BB.escapeHtml(BB.relicById(r.relic).name)} — ${BB.escapeHtml(BB.relicById(r.relic).text)}</span>`);
  if (r.potion) extras.push(`<span class="price-tag">Potion: ${BB.escapeHtml(BB.potionById(r.potion).name)}</span>`);
  return `${BB.topBarHtml(state)}
  <div class="panel-screen">
    <div class="screen-title">Victory! Draft a Card</div>
    <div class="screen-sub">Choose 1 of 3 cards to grow your deck — or skip to keep it lean.</div>
    <div style="display:flex;gap:12px;margin-top:14px;flex-wrap:wrap;justify-content:center">${extras.join("")}</div>
    <div class="choice-row">${cards}</div>
    <div style="margin-top:24px"><button class="big-btn coral" data-action="skip-draft">Skip — take no card</button></div>
  </div>`;
};

/* Shop: 3 cards, a relic, a potion, and card removal, all priced. */
BB.shopScreenHtml = function shopScreenHtml(state) {
  const shop = state.shop;
  const cards = shop.cards.map((offer, i) => offer.sold
    ? `<div class="choice-card-wrap"><div class="option-tile"><h3>Sold</h3><p>This shelf is empty.</p></div></div>`
    : `<div class="choice-card-wrap">
        ${BB.cardHtml({ id: offer.id, up: false }, { attrs: `data-action="buy-card" data-index="${i}"` })}
        <span class="price-tag">${offer.price} Gold</span></div>`).join("");
  const relicTile = shop.relic && !shop.relicSold
    ? `<div class="option-tile" data-action="buy-relic"><div class="tile-art">${BB.iconArt(BB.relicById(shop.relic).icon)}</div>
       <h3>${BB.escapeHtml(BB.relicById(shop.relic).name)}</h3><p>${BB.escapeHtml(BB.relicById(shop.relic).text)}</p>
       <span class="price-tag">${shop.relicPrice} Gold</span></div>`
    : `<div class="option-tile"><h3>Relic Sold</h3><p>The tide took it.</p></div>`;
  const potionTile = shop.potion && !shop.potionSold
    ? `<div class="option-tile" data-action="buy-potion"><div class="tile-art">${BB.iconArt(BB.potionById(shop.potion).icon)}</div>
       <h3>${BB.escapeHtml(BB.potionById(shop.potion).name)}</h3><p>${BB.escapeHtml(BB.potionById(shop.potion).text)}</p>
       <span class="price-tag">${shop.potionPrice} Gold</span></div>`
    : `<div class="option-tile"><h3>Potion Sold</h3><p>Empty bottles only.</p></div>`;
  return `${BB.topBarHtml(state)}
  <div class="panel-screen">
    <div class="screen-title">The Tide Market</div>
    <div class="screen-sub">You carry ${state.gold} Gold. Click a card, relic or potion to buy it.</div>
    <div class="choice-row" style="gap:18px">${cards}${relicTile}${potionTile}</div>
    <div style="display:flex;gap:16px;margin-top:22px">
      <button class="big-btn" data-action="remove-card" ${state.gold < shop.removePrice ? "disabled" : ""}>
        Remove a card from your deck — ${shop.removePrice} Gold</button>
      <button class="big-btn coral" data-action="leave-room">Leave shop →</button>
    </div>
  </div>`;
};

/* Rest site: heal or upgrade a card. */
BB.restScreenHtml = function restScreenHtml(state) {
  if (state.restMode === "upgrade") {
    const upgradable = state.deck.map((inst, i) => ({ inst, i })).filter(x => !x.inst.up);
    const cards = upgradable.slice(0, 10).map(({ inst, i }) =>
      BB.cardHtml({ id: inst.id, up: true }, { mini: true, attrs: `data-action="upgrade-card" data-index="${i}"` })).join("");
    return `${BB.topBarHtml(state)}<div class="panel-screen">
      <div class="screen-title">Upgrade a Card</div>
      <div class="screen-sub">Click a card to forge its stronger + version.</div>
      <div class="choice-row" style="flex-wrap:wrap;gap:14px;max-width:1100px">${cards || "<p>Every card is already upgraded.</p>"}</div>
      <div style="margin-top:20px"><button class="big-btn coral" data-action="leave-room">Leave →</button></div>
    </div>`;
  }
  const heal = Math.round(state.hero.maxHp * 0.3);
  return `${BB.topBarHtml(state)}<div class="panel-screen">
    <div class="screen-title">A Quiet Glasshouse Nook</div>
    <div class="screen-sub">Sunlight filters through the cracked dome. Rest, or sharpen your deck.</div>
    <div class="choice-row">
      <div class="option-tile" data-action="rest-heal"><div class="tile-art">${BB.iconArt("rest")}</div>
        <h3>Rest &amp; Heal</h3><p>Recover <b>${heal} HP</b> (30% of max).</p>
        <p>Now: ${state.hero.hp} / ${state.hero.maxHp} HP</p></div>
      <div class="option-tile" data-action="rest-upgrade"><div class="tile-art">${BB.iconArt("star")}</div>
        <h3>Upgrade a Card</h3><p>Forge one card into its stronger <b>+</b> version for the rest of the run.</p></div>
    </div>
  </div>`;
};

/* Event screen with two or three meaningful choices. */
BB.eventScreenHtml = function eventScreenHtml(state) {
  const ev = state.event;
  const choices = ev.choices.map((choice, i) =>
    `<div class="option-tile" data-action="event-choice" data-index="${i}">
       <h3>${BB.escapeHtml(choice.label)}</h3><p>${BB.escapeHtml(choice.detail)}</p></div>`).join("");
  return `${BB.topBarHtml(state)}<div class="panel-screen">
    <div class="screen-title">${BB.escapeHtml(ev.title)}</div>
    <div class="howto">${BB.escapeHtml(ev.body)}</div>
    <div class="choice-row">${choices}</div>
  </div>`;
};

/* Treasure room: pick 1 of 3 relics. */
BB.treasureScreenHtml = function treasureScreenHtml(state) {
  const tiles = state.treasureChoices.map(id => {
    const r = BB.relicById(id);
    return `<div class="option-tile" data-action="take-relic" data-id="${id}">
      <div class="tile-art">${BB.iconArt(r.icon)}</div><h3>${BB.escapeHtml(r.name)}</h3>
      <p>${BB.escapeHtml(r.text)}</p></div>`;
  }).join("");
  return `${BB.topBarHtml(state)}<div class="panel-screen">
    <div class="screen-title">A Pearl-Trimmed Chest!</div>
    <div class="screen-sub">Choose one relic to carry for the rest of the run.</div>
    <div class="choice-row">${tiles}</div>
  </div>`;
};

/* Title screen: name, hero, how to play, New Run. */
BB.titleScreenHtml = function titleScreenHtml(state) {
  return `<div class="panel-screen" style="justify-content:center">
    <div class="screen-title" style="font-size:64px">BLOOM &amp; BRINE</div>
    <div class="screen-sub" style="font-size:22px">Roguelike Deckbuilder of the Sunken Greenhouse</div>
    <div style="width:210px;height:230px;margin-top:10px">${BB.heroArt()}</div>
    <div class="howto">Climb <b>12 floors</b> of branching rooms and defeat <b>The Drowned Gardener</b>.<br>
      Play cards with <b>3 Energy</b> each turn — grow <b>Bloom</b>, stack <b>Brine</b>, bank <b>Sunlight</b>.<br>
      Enemies telegraph their <b>intent</b> above their heads: plan around it!<br>
      Keys: <b>1–9</b> play card · <b>Tab/←→</b> target · <b>E</b> end turn · <b>D</b> deck · <b>Esc</b> close</div>
    <div style="margin-top:22px;display:flex;gap:16px">
      <button class="big-btn" data-action="new-run" style="font-size:26px;padding:16px 48px">▶ New Run</button>
    </div>
    <div class="screen-sub" style="margin-top:12px">Seed ${state.seed} · every run drafts a different deck</div>
  </div>`;
};

/* Win / death screen with run statistics and a New Run button. */
BB.endScreenHtml = function endScreenHtml(state) {
  const won = state.screen === "victory";
  const s = state.stats;
  return `<div class="panel-screen" style="justify-content:center">
    <div class="screen-title" style="font-size:56px">${won ? "🌸 THE GREENHOUSE BLOOMS AGAIN!" : "The Tide Claims Another Gardener"}</div>
    <div class="screen-sub" style="font-size:20px">${won
      ? "You defeated The Drowned Gardener and sunlight floods the flooded rows."
      : `Your run ended on floor ${state.floor} of 12. The seeds remember you.`}</div>
    <div class="stats-table">
      <div>Floors climbed <b>${state.floor} / 12</b></div>
      <div>Battles won <b>${s.battlesWon}</b></div>
      <div>Cards played <b>${s.cardsPlayed}</b></div>
      <div>Final deck size <b>${state.deck.length} cards</b></div>
      <div>Relics carried <b>${state.relics.length}</b></div>
      <div>Gold held <b>${state.gold}</b></div>
      <div>Run seed <b>${state.seed}</b></div>
    </div>
    <div style="margin-top:24px"><button class="big-btn" data-action="new-run" style="font-size:24px;padding:14px 44px">▶ New Run</button></div>
  </div>`;
};

/* Deck viewer overlay (also used for shop removal picking). */
BB.deckOverlayHtml = function deckOverlayHtml(state) {
  const picking = state.deckPickMode;
  const cards = state.deck.map((inst, i) => BB.cardHtml(inst, {
    mini: true, attrs: picking ? `data-action="pick-deck-card" data-index="${i}"` : ""
  })).join("");
  return `<div id="deck-overlay">
    <div class="screen-title">${picking === "remove" ? "Choose a card to REMOVE" : `Your Deck — ${state.deck.length} cards`}</div>
    <div class="screen-sub">${picking ? "Click a card to remove it forever." : "Bloom grows, Brine melts, Sunlight banks. Press Esc or D to close."}</div>
    <div id="deck-grid">${cards}</div>
    <button class="big-btn coral" data-action="close-deck">Close [Esc]</button>
  </div>`;
};

/* Master render: backdrop once, then the active screen + overlays. */
BB.render = function renderGameScreen() {
  const state = BB.state;
  if (!state) return;
  const screenEl = document.getElementById("screen");
  const views = {
    title: BB.titleScreenHtml, map: BB.mapScreenHtml, combat: BB.combatScreenHtml,
    reward: BB.rewardScreenHtml, shop: BB.shopScreenHtml, rest: BB.restScreenHtml,
    event: BB.eventScreenHtml, treasure: BB.treasureScreenHtml,
    victory: BB.endScreenHtml, defeat: BB.endScreenHtml
  };
  let html = (views[state.screen] || BB.titleScreenHtml)(state);
  if (state.showDeck) html += BB.deckOverlayHtml(state);
  if (state.toastText) html += `<div id="toast">${BB.escapeHtml(state.toastText)}</div>`;
  screenEl.innerHTML = html;
  BB.replayFloaters();
};
