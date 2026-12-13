"use strict";
/* map.js — the branching run map: 12 floors of rooms ending in the boss.
   Paths weave between columns so every run offers real route choices:
   safe rests and shops versus elites and treasure. */
window.BB = window.BB || {};

BB.MAP_FLOORS = 12;
BB.NODE_LABELS = { battle: "Battle", elite: "Elite", rest: "Rest", shop: "Shop",
  event: "Event", treasure: "Treasure", boss: "Boss" };
BB.NODE_ICONS = { battle: "battle", elite: "elite", rest: "rest", shop: "shop",
  event: "event", treasure: "treasure", boss: "boss" };

/* Weighted room type for a floor, with pacing rules: treasure mid-run,
   rest before the boss, elites only once the deck has grown. */
BB.roomTypeForFloor = function roomTypeForFloor(rng, floor) {
  if (floor === 1) return "battle";
  if (floor === 6) return rng() < 0.55 ? "treasure" : "battle";
  if (floor === 11) return rng() < 0.7 ? "rest" : "shop";
  const roll = rng();
  if (floor >= 4 && roll < 0.14) return "elite";
  if (roll < 0.26) return "event";
  if (roll < 0.38) return "rest";
  if (roll < 0.50) return "shop";
  if (roll < 0.56) return "treasure";
  return "battle";
};

/* Generate the whole map: nodes with x/y in percent, edges to the next floor.
   Each node links to 1-3 nodes above it; every node is reachable. */
BB.generateBranchingMap = function generateBranchingMap(rng) {
  const floors = [];
  for (let f = 1; f <= BB.MAP_FLOORS; f++) {
    const count = f === BB.MAP_FLOORS ? 1 : 3 + Math.floor(rng() * 2); // 3-4 wide
    const nodes = [];
    for (let i = 0; i < count; i++) {
      const spread = count === 1 ? 50 : 13 + (74 * i) / (count - 1);
      nodes.push({
        id: `f${f}n${i}`, floor: f, col: i,
        type: f === BB.MAP_FLOORS ? "boss" : BB.roomTypeForFloor(rng, f),
        x: spread + (rng() * 9 - 4.5),
        y: 95 - ((f - 1) / (BB.MAP_FLOORS - 1)) * 88,
        next: [], visited: false
      });
    }
    floors.push(nodes);
  }
  for (let f = 0; f < floors.length - 1; f++) {
    const here = floors[f], above = floors[f + 1];
    for (const node of here) {
      const sorted = above.slice().sort((a, b) => Math.abs(a.x - node.x) - Math.abs(b.x - node.x));
      node.next.push(sorted[0].id);
      if (sorted[1] && rng() < 0.55) node.next.push(sorted[1].id);
      if (sorted[2] && rng() < 0.16) node.next.push(sorted[2].id);
    }
    /* guarantee every node above has at least one path into it */
    for (const up of above) {
      if (!here.some(n => n.next.includes(up.id))) {
        const nearest = here.slice().sort((a, b) => Math.abs(a.x - up.x) - Math.abs(b.x - up.x))[0];
        nearest.next.push(up.id);
      }
    }
  }
  const byId = {};
  for (const nodes of floors) for (const n of nodes) byId[n.id] = n;
  return { floors, byId };
};

/* Nodes the player may enter next: floor 1 at run start, else the current
   node's outgoing edges. */
BB.reachableMapNodes = function reachableMapNodes(map, currentNodeId) {
  if (!currentNodeId) return map.floors[0].map(n => n.id);
  const current = map.byId[currentNodeId];
  return current ? current.next.slice() : [];
};
