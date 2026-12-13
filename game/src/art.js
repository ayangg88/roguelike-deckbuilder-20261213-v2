"use strict";
/* art.js — every picture in Bloom & Brine is hand-drawn inline SVG written here:
   the diver-gardener hero, each enemy silhouette, card art panels, intent and
   map icons, and the layered sunken-greenhouse backdrop. No image files. */
window.BB = window.BB || {};

/* The hero: a diver-gardener in a brass helmet, watering lance in hand,
   seed satchel on her back, standing on a coral plinth. */
BB.heroArt = function heroDiverGardenerSvg() {
  return `<svg viewBox="0 0 220 240" role="img" aria-label="Diver-gardener hero">
    <ellipse cx="110" cy="226" rx="76" ry="12" fill="rgba(0,0,0,.35)"/>
    <path d="M34 226 q10-26 30-20 q4-18 22-14 l52 0 q16-6 24 10 q20-2 24 24 z" fill="#ff7a59"/>
    <path d="M52 222 q6-14 18-12 M150 222 q4-12 16-10" stroke="#e63946" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M74 128 q-26 10-30 44 l16 6 q6-26 20-36z" fill="#2a9d8f"/>
    <path d="M146 128 q30 6 44 34 l-14 10 q-14-22-34-30z" fill="#2a9d8f"/>
    <path d="M78 108 h64 l8 78 q-40 14-80 0z" fill="#128091"/>
    <path d="M78 108 h64 l3 26 h-70z" fill="#f4b942"/>
    <rect x="98" y="140" width="24" height="34" rx="6" fill="#0b5a68"/>
    <circle cx="110" cy="152" r="7" fill="#ffd23f"/>
    <path d="M84 186 l-6 34 h22 l6-30z M136 186 l8 34 h-22 l-6-30z" fill="#0b5a68"/>
    <path d="M70 220 h34 v10 h-38z M118 220 h34 l4 10 h-38z" fill="#5b3a1a"/>
    <path d="M150 96 q34-16 40 14 q4 26-20 34 l-16-10 q16-8 12-24 q-3-12-16-14z" fill="#8a5a2b"/>
    <circle cx="172" cy="112" r="9" fill="#ffd23f"/><circle cx="184" cy="130" r="7" fill="#ff8fb2"/>
    <circle cx="110" cy="66" r="46" fill="#d99a2b"/>
    <circle cx="110" cy="66" r="46" fill="none" stroke="#8a5a00" stroke-width="5"/>
    <circle cx="110" cy="68" r="32" fill="#bfeef5"/>
    <circle cx="110" cy="68" r="32" fill="none" stroke="#8a5a00" stroke-width="5"/>
    <circle cx="99" cy="62" r="4.5" fill="#33240a"/><circle cx="121" cy="62" r="4.5" fill="#33240a"/>
    <path d="M99 80 q11 9 22 0" stroke="#33240a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="88" cy="74" r="6" fill="#ffb3a0" opacity=".8"/><circle cx="132" cy="74" r="6" fill="#ffb3a0" opacity=".8"/>
    <path d="M84 44 q14-12 34-8" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>
    <rect x="100" y="12" width="20" height="14" rx="4" fill="#8a5a00"/>
    <circle cx="66" cy="66" r="9" fill="#f4b942" stroke="#8a5a00" stroke-width="4"/>
    <circle cx="154" cy="66" r="9" fill="#f4b942" stroke="#8a5a00" stroke-width="4"/>
    <path d="M168 168 L214 108" stroke="#c97b2d" stroke-width="9" stroke-linecap="round"/>
    <path d="M214 108 l-16 2 8 14z" fill="#ffd23f"/>
    <path d="M196 96 q6-14 18-16 q-2 14-12 20z" fill="#7fe3d0"/>
    <path d="M58 150 q-18 4-22 22 q14 2 24-8z" fill="#ffd6f2"/>
    <circle cx="46" cy="142" r="8" fill="#ff8fb2"/>
  </svg>`;
};

/* Enemy silhouettes: each kind is a distinct bold shape so the field reads
   instantly even when the screenshot is shrunk to a thumbnail. */
BB.enemyArt = function enemySilhouetteSvg(kind) {
  const art = {
    kelpBrute: `<svg viewBox="0 0 220 240"><ellipse cx="110" cy="228" rx="70" ry="11" fill="rgba(0,0,0,.35)"/>
      <path d="M60 220 q-14-90 18-140 q32-44 64 0 q32 50 18 140z" fill="#1e7a4f"/>
      <path d="M78 220 q-8-80 14-128 M142 220 q8-80-14-128 M110 220 v-140" stroke="#2fbf71" stroke-width="13" fill="none" stroke-linecap="round"/>
      <path d="M52 130 q-34 6-40 40 l20 8 q8-26 26-34z M168 130 q34 6 40 40 l-20 8 q-8-26-26-34z" fill="#17603d"/>
      <circle cx="88" cy="104" r="10" fill="#ffe45c"/><circle cx="132" cy="104" r="10" fill="#ffe45c"/>
      <circle cx="88" cy="104" r="4" fill="#10240f"/><circle cx="132" cy="104" r="4" fill="#10240f"/>
      <path d="M84 140 q26 16 52 0 l-8 18 h-36z" fill="#0d3d24"/>
      <path d="M92 146 l6 12 6-12 M116 146 l6 12 6-12" fill="#fff8e7"/>
      <path d="M66 62 q-6-26 12-40 q4 22 8 34z M154 62 q6-26-12-40 q-4 22-8 34z" fill="#2fbf71"/></svg>`,
    glassJelly: `<svg viewBox="0 0 220 240"><ellipse cx="110" cy="230" rx="58" ry="10" fill="rgba(0,0,0,.3)"/>
      <path d="M110 22 q66 0 66 62 q0 34-30 40 h-72 q-30-6-30-40 q0-62 66-62z" fill="#a8e6ff" opacity=".92"/>
      <path d="M110 22 q66 0 66 62 q0 34-30 40 h-72 q-30-6-30-40 q0-62 66-62z" fill="none" stroke="#e8fbff" stroke-width="5"/>
      <circle cx="110" cy="76" r="26" fill="#ff8fb2"/><circle cx="110" cy="76" r="13" fill="#e63946"/>
      <circle cx="76" cy="58" r="9" fill="#ffffff" opacity=".85"/><circle cx="142" cy="44" r="6" fill="#ffffff" opacity=".8"/>
      <circle cx="92" cy="104" r="5" fill="#123f4d"/><circle cx="128" cy="104" r="5" fill="#123f4d"/>
      <path d="M60 124 q-8 44 6 78 M88 128 q-4 46 4 84 M118 128 q6 44-2 82 M148 124 q10 42-4 76" stroke="#ff8fb2" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M74 126 q0 36 8 62 M134 126 q2 34-6 60" stroke="#a8e6ff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
    rustCrab: `<svg viewBox="0 0 240 220"><ellipse cx="120" cy="204" rx="84" ry="11" fill="rgba(0,0,0,.35)"/>
      <path d="M52 150 l-34 34 M66 164 l-24 36 M188 150 l34 34 M174 164 l24 36" stroke="#a63d1f" stroke-width="13" stroke-linecap="round"/>
      <ellipse cx="120" cy="132" rx="74" ry="54" fill="#d9552c"/>
      <path d="M52 118 q68-38 136 0 l-10 26 q-58-28-116 0z" fill="#f0763a"/>
      <circle cx="92" cy="104" r="13" fill="#7a2c12"/><circle cx="148" cy="104" r="13" fill="#7a2c12"/>
      <circle cx="96" cy="100" r="5" fill="#ffe9a8"/><circle cx="152" cy="100" r="5" fill="#ffe9a8"/>
      <path d="M40 96 q-38-34-14-66 q30 4 34 38 q22-14 30 8 q-14 26-50 20z" fill="#e63946"/>
      <path d="M200 96 q38-34 14-66 q-30 4-34 38 q-22-14-30 8 q14 26 50 20z" fill="#e63946"/>
      <path d="M96 152 q24 14 48 0" stroke="#7a2c12" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="120" cy="128" r="10" fill="#f4b942"/><path d="M120 112 v-14 M104 118 l-10-10 M136 118 l10-10" stroke="#f4b942" stroke-width="6" stroke-linecap="round"/></svg>`,
    pearlWraith: `<svg viewBox="0 0 220 240"><ellipse cx="110" cy="230" rx="56" ry="10" fill="rgba(0,0,0,.3)"/>
      <path d="M110 18 q52 6 52 66 l10 118 q-18-16-30 0 q-14-20-32-2 q-18-18-32 2 q-12-16-30 0 l10-118 q0-60 52-66z" fill="#e9e4ff"/>
      <path d="M110 18 q52 6 52 66 l10 118 q-18-16-30 0 q-14-20-32-2 q-18-18-32 2 q-12-16-30 0 l10-118 q0-60 52-66z" fill="none" stroke="#b8a9ff" stroke-width="5"/>
      <ellipse cx="110" cy="82" rx="34" ry="40" fill="#4a3a7a"/>
      <circle cx="96" cy="76" r="7" fill="#ffe45c"/><circle cx="124" cy="76" r="7" fill="#ffe45c"/>
      <ellipse cx="110" cy="102" rx="9" ry="14" fill="#241a45"/>
      <circle cx="110" cy="152" r="20" fill="#ffffff"/><circle cx="110" cy="152" r="20" fill="none" stroke="#ffd6f2" stroke-width="5"/>
      <circle cx="102" cy="144" r="6" fill="#ffeefb"/>
      <path d="M62 130 q-30 14-34 44 l18 4 q6-24 24-34z M158 130 q30 14 34 44 l-18 4 q-6-24-24-34z" fill="#cfc4ff"/></svg>`,
    thornEel: `<svg viewBox="0 0 240 220"><ellipse cx="120" cy="206" rx="80" ry="10" fill="rgba(0,0,0,.3)"/>
      <path d="M28 188 q60-16 62-64 q2-52 62-58 q52-5 62 34" stroke="#5b2cbf" stroke-width="40" fill="none" stroke-linecap="round"/>
      <path d="M28 188 q60-16 62-64 q2-52 62-58 q52-5 62 34" stroke="#7b2cbf" stroke-width="26" fill="none" stroke-linecap="round"/>
      <path d="M66 132 l-16-26 26 8z M104 84 l-6-30 22 18z M158 62 l6-30 16 24z M196 84 l22-20 2 28z" fill="#ffd23f"/>
      <circle cx="204" cy="102" r="26" fill="#7b2cbf"/>
      <circle cx="212" cy="94" r="6" fill="#ffe45c"/><circle cx="212" cy="94" r="2.6" fill="#241a45"/>
      <path d="M196 116 q16 10 30 2 l-6 12 h-20z" fill="#fff8e7"/>
      <path d="M44 176 q14 8 30 4 M92 108 q14 4 28-2" stroke="#c9a7ff" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
    barnacleKnight: `<svg viewBox="0 0 220 240"><ellipse cx="110" cy="228" rx="68" ry="11" fill="rgba(0,0,0,.35)"/>
      <path d="M72 196 l-6 28 h26 l4-24z M148 196 l6 28 h-26 l-4-24z" fill="#4a5568"/>
      <path d="M64 104 h92 l10 96 q-56 16-112 0z" fill="#718096"/>
      <path d="M64 104 h92 l4 34 h-100z" fill="#a0aec0"/>
      <circle cx="86" cy="152" r="15" fill="#e2e8f0"/><circle cx="86" cy="152" r="7" fill="#718096"/>
      <circle cx="128" cy="172" r="18" fill="#e2e8f0"/><circle cx="128" cy="172" r="8" fill="#718096"/>
      <circle cx="140" cy="128" r="11" fill="#e2e8f0"/><circle cx="140" cy="128" r="5" fill="#718096"/>
      <path d="M158 110 q44 8 44 58 q0 44-44 58 q-12-58 0-116z" fill="#2a9d8f"/>
      <path d="M168 126 q26 8 26 42 q0 30-26 42 q-8-42 0-84z" fill="#ffd23f"/>
      <path d="M52 116 l-40 58 14 10 36-48z" fill="#cbd5e0"/>
      <rect x="74" y="34" width="72" height="76" rx="30" fill="#a0aec0"/>
      <rect x="74" y="34" width="72" height="76" rx="30" fill="none" stroke="#4a5568" stroke-width="5"/>
      <rect x="88" y="66" width="44" height="11" rx="5" fill="#1a202c"/>
      <circle cx="98" cy="71" r="3.4" fill="#ffe45c"/><circle cx="122" cy="71" r="3.4" fill="#ffe45c"/>
      <path d="M110 34 q4-26 30-30 q-4 24-18 34z" fill="#e63946"/></svg>`,
    siltSprite: `<svg viewBox="0 0 200 220"><ellipse cx="100" cy="206" rx="52" ry="9" fill="rgba(0,0,0,.3)"/>
      <path d="M100 30 q48 10 44 62 q-3 44-44 44 q-41 0-44-44 q-4-52 44-62z" fill="#c98a4b"/>
      <path d="M58 84 q42 22 84 0 l-4 22 q-38 18-76 0z" fill="#a66a2e"/>
      <circle cx="82" cy="74" r="7" fill="#33240a"/><circle cx="118" cy="74" r="7" fill="#33240a"/>
      <path d="M84 104 q16 12 32 0" stroke="#33240a" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M62 44 q-16-24-38-24 q6 24 24 32z M138 44 q16-24 38-24 q-6 24-24 32z" fill="#7fe3d0"/>
      <path d="M70 136 q-6 34 6 58 M130 136 q6 34-6 58" stroke="#a66a2e" stroke-width="15" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="126" r="11" fill="#ffd23f"/></svg>`,
    anemoneMaw: `<svg viewBox="0 0 220 220"><ellipse cx="110" cy="204" rx="74" ry="11" fill="rgba(0,0,0,.35)"/>
      <path d="M48 200 q-8-60 22-84 h80 q30 24 22 84z" fill="#c9184a"/>
      <g fill="#ff8fb2"><circle cx="52" cy="96" r="17"/><circle cx="80" cy="72" r="19"/><circle cx="112" cy="62" r="20"/>
      <circle cx="144" cy="72" r="19"/><circle cx="170" cy="96" r="17"/><circle cx="66" cy="118" r="15"/><circle cx="156" cy="118" r="15"/></g>
      <ellipse cx="110" cy="126" rx="44" ry="34" fill="#590d22"/>
      <path d="M74 106 l10 20 10-18 10 20 10-20 10 18 10-20 8 22 q-34 14-68 0z" fill="#fff8e7"/>
      <path d="M82 152 l8-16 9 14 10-16 10 16 9-14 8 16 q-27 10-54 0z" fill="#ffe9a8"/>
      <circle cx="88" cy="88" r="5" fill="#590d22"/><circle cx="132" cy="88" r="5" fill="#590d22"/></svg>`,
    lanternFish: `<svg viewBox="0 0 240 200"><ellipse cx="120" cy="186" rx="76" ry="10" fill="rgba(0,0,0,.3)"/>
      <path d="M36 104 q44-52 108-44 q52 7 62 44 q-10 38-62 45 q-64 8-108-45z" fill="#14586b"/>
      <path d="M36 104 l-28-34 q30-6 40 20z M36 104 l-28 34 q30 6 40-20z" fill="#2a9d8f"/>
      <path d="M206 104 q-30 26-70 24 q40-12 48-24 q-8-12-48-24 q40-2 70 24z" fill="#e8fbff"/>
      <path d="M158 92 l8 14 8-14 M178 92 l8 14 8-14" fill="#ffffff"/>
      <circle cx="168" cy="82" r="9" fill="#ffe45c"/><circle cx="168" cy="82" r="4" fill="#10222b"/>
      <path d="M150 62 q6-38 42-44" stroke="#ffd23f" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="198" cy="20" r="17" fill="#ffe45c"/><circle cx="198" cy="20" r="26" fill="#ffe45c" opacity=".28"/>
      <path d="M84 76 q10 28 0 56 M112 70 q10 34 0 68" stroke="#2a9d8f" stroke-width="8" fill="none"/></svg>`,
    coralGolem: `<svg viewBox="0 0 220 240"><ellipse cx="110" cy="228" rx="72" ry="11" fill="rgba(0,0,0,.35)"/>
      <path d="M58 224 l6-52 h30 l4 52z M122 224 l4-52 h30 l6 52z" fill="#c94f38"/>
      <path d="M48 176 q-6-74 62-78 q68 4 62 78 q-62 20-124 0z" fill="#ff7a59"/>
      <path d="M48 128 q-40-6-46-44 l22-6 q6 26 30 34z M172 128 q40-6 46-44 l-22-6 q-6 26-30 34z" fill="#e85d3f"/>
      <circle cx="24" cy="76" r="17" fill="#ff9e7a"/><circle cx="196" cy="76" r="17" fill="#ff9e7a"/>
      <path d="M78 98 q-14-44 12-70 q10 30 12 58z M142 98 q14-44-12-70 q-10 30-12 58z" fill="#ffb35c"/>
      <circle cx="90" cy="128" r="8" fill="#ffe45c"/><circle cx="130" cy="128" r="8" fill="#ffe45c"/>
      <path d="M88 158 q22 12 44 0" stroke="#7a2410" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="110" cy="146" r="9" fill="#ffd6f2"/><circle cx="66" cy="152" r="8" fill="#ffd6f2"/><circle cx="154" cy="152" r="8" fill="#ffd6f2"/></svg>`,
    bloomLeviathan: `<svg viewBox="0 0 260 250"><ellipse cx="130" cy="238" rx="92" ry="12" fill="rgba(0,0,0,.35)"/>
      <path d="M40 226 q-16-96 34-142 q56-50 112 0 q50 46 34 142z" fill="#17603d"/>
      <path d="M74 226 q-10-84 18-132 M186 226 q10-84-18-132" stroke="#2fbf71" stroke-width="16" fill="none" stroke-linecap="round"/>
      <g><circle cx="130" cy="52" r="30" fill="#ff8fb2"/><circle cx="92" cy="68" r="24" fill="#ffb3c9"/>
      <circle cx="168" cy="68" r="24" fill="#ffb3c9"/><circle cx="106" cy="34" r="20" fill="#ffd6f2"/>
      <circle cx="154" cy="34" r="20" fill="#ffd6f2"/><circle cx="130" cy="56" r="17" fill="#ffd23f"/></g>
      <circle cx="98" cy="128" r="11" fill="#ffe45c"/><circle cx="162" cy="128" r="11" fill="#ffe45c"/>
      <circle cx="98" cy="128" r="5" fill="#10240f"/><circle cx="162" cy="128" r="5" fill="#10240f"/>
      <path d="M92 168 q38 24 76 0 l-10 24 h-56z" fill="#0d3d24"/>
      <path d="M104 176 l7 14 7-14 M130 180 l7 14 7-14 M156 176 l7 14 7-14" fill="#fff8e7"/>
      <path d="M44 150 q-36 10-40 48 l22 6 q6-30 28-40z M216 150 q36 10 40 48 l-22 6 q-6-30-28-40z" fill="#12512f"/></svg>`,
    tideWarden: `<svg viewBox="0 0 240 250"><ellipse cx="120" cy="238" rx="80" ry="12" fill="rgba(0,0,0,.35)"/>
      <path d="M70 232 q-10-70 14-104 h72 q24 34 14 104z" fill="#0b5a68"/>
      <path d="M84 128 q36-20 72 0 l6 44 q-42 18-84 0z" fill="#128091"/>
      <path d="M40 150 q-26-50 10-86 M200 150 q26-50-10-86" stroke="#7fe3d0" stroke-width="17" fill="none" stroke-linecap="round"/>
      <circle cx="120" cy="82" r="44" fill="#bfeef5"/><circle cx="120" cy="82" r="44" fill="none" stroke="#7fe3d0" stroke-width="6"/>
      <circle cx="104" cy="76" r="6" fill="#0b3d4a"/><circle cx="136" cy="76" r="6" fill="#0b3d4a"/>
      <path d="M102 102 q18-12 36 0" stroke="#0b3d4a" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M84 48 q36-30 72 0 l-10-30 q-26-14-52 0z" fill="#f4b942"/>
      <circle cx="120" cy="160" r="20" fill="#ffd23f"/><path d="M120 140 v40 M100 160 h40" stroke="#f08c00" stroke-width="6"/>
      <path d="M196 210 L226 96" stroke="#c97b2d" stroke-width="10" stroke-linecap="round"/>
      <path d="M226 96 l-22 4 12 20z M226 96 l4-24 12 20z" fill="#ffd23f"/></svg>`,
    drownedGardener: `<svg viewBox="0 0 260 260"><ellipse cx="130" cy="248" rx="96" ry="12" fill="rgba(0,0,0,.4)"/>
      <path d="M66 240 q-14-84 22-128 h84 q36 44 22 128z" fill="#123f35"/>
      <path d="M88 112 h84 l8 52 q-50 18-100 0z" fill="#1e6b4f"/>
      <path d="M52 140 q-40 16-44 62 l24 6 q6-36 32-52z M208 140 q40 16 44 62 l-24 6 q-6-36-32-52z" fill="#0f4a38"/>
      <circle cx="130" cy="70" r="54" fill="#b8860b"/>
      <circle cx="130" cy="70" r="54" fill="none" stroke="#5f4300" stroke-width="6"/>
      <circle cx="130" cy="72" r="38" fill="#274b55"/>
      <circle cx="130" cy="72" r="38" fill="none" stroke="#5f4300" stroke-width="6"/>
      <circle cx="114" cy="66" r="7" fill="#ffe45c"/><circle cx="146" cy="66" r="7" fill="#ffe45c"/>
      <path d="M112 92 q18-14 36 0" stroke="#ffe45c" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M88 40 q-20-30-48-30 q8 30 34 40z M172 40 q20-30 48-30 q-8 30-34 40z" fill="#2fbf71"/>
      <g><circle cx="130" cy="8" r="15" fill="#ff8fb2"/><circle cx="108" cy="16" r="11" fill="#ffb3c9"/>
      <circle cx="152" cy="16" r="11" fill="#ffb3c9"/><circle cx="130" cy="14" r="8" fill="#ffd23f"/></g>
      <circle cx="130" cy="188" r="24" fill="#0d3d24"/><circle cx="130" cy="188" r="14" fill="#ff8fb2"/>
      <circle cx="130" cy="188" r="6" fill="#ffd23f"/>
      <path d="M214 214 L250 118" stroke="#8a5a2b" stroke-width="11" stroke-linecap="round"/>
      <path d="M250 118 q-26-4-34 16 q20 8 34-16z" fill="#c0c8cc"/>
      <path d="M84 206 q-16 18-8 34 M176 206 q16 18 8 34" stroke="#2fbf71" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`
  };
  return art[kind] || art.kelpBrute;
};

/* Card art panels: one bold motif per card family, drawn over a saturated
   gradient so each card is recognisable by shape and colour alone. */
BB.cardArt = function cardArtPanelSvg(motif, hueA, hueB) {
  const motifs = {
    lance: `<path d="M18 66 L96 14" stroke="#fff8e7" stroke-width="9" stroke-linecap="round"/>
      <path d="M96 14 l-22 2 10 18z" fill="#ffd23f"/><path d="M34 52 q-14 2-20 14 q14 2 22-6z" fill="#7fe3d0"/>`,
    seed: `<ellipse cx="60" cy="52" rx="20" ry="27" fill="#fff3cf"/><path d="M60 26 q2-16 18-20 q0 16-14 22z" fill="#2fbf71"/>
      <path d="M60 30 q-2-14-16-18 q0 14 12 20z" fill="#7fe3d0"/><circle cx="52" cy="50" r="4" fill="#c98a4b"/>`,
    wave: `<path d="M4 52 q16-24 32 0 q16 24 32 0 q16-24 32 0 q10 15 20 6 v22 H4z" fill="#e8fbff"/>
      <path d="M4 34 q16-20 32 0 q16 20 32 0 q16-20 32 0" stroke="#ffffff" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    shell: `<path d="M60 78 L22 44 q0-30 38-34 q38 4 38 34z" fill="#ffd6f2"/>
      <path d="M60 78 L38 22 M60 78 V14 M60 78 L82 22" stroke="#e56aa0" stroke-width="5"/>
      <circle cx="60" cy="70" r="9" fill="#ffffff"/>`,
    brine: `<path d="M60 8 q26 34 26 50 a26 26 0 1 1-52 0 q0-16 26-50z" fill="#b8f26d"/>
      <circle cx="50" cy="56" r="6" fill="#eaffd0"/><circle cx="70" cy="68" r="4" fill="#5da423"/>`,
    bloom: `<g><circle cx="60" cy="26" r="17" fill="#ff8fb2"/><circle cx="36" cy="46" r="16" fill="#ffb3c9"/>
      <circle cx="84" cy="46" r="16" fill="#ffb3c9"/><circle cx="46" cy="68" r="15" fill="#ffd6f2"/>
      <circle cx="74" cy="68" r="15" fill="#ffd6f2"/><circle cx="60" cy="48" r="13" fill="#ffd23f"/></g>`,
    sun: `<circle cx="60" cy="44" r="22" fill="#ffe45c"/>
      <path d="M60 4 v14 M60 70 v14 M20 44 h14 M86 44 h14 M32 16 l10 10 M88 16 L78 26 M32 72 l10-10 M88 72 L78 62" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>`,
    thorn: `<path d="M14 78 Q60 10 106 78" stroke="#2fbf71" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M38 44 l-6-20 18 10z M64 30 l2-22 14 16z M88 46 l14-16 6 20z" fill="#ffd23f"/>`,
    pearl: `<circle cx="60" cy="46" r="28" fill="#ffffff"/><circle cx="48" cy="34" r="9" fill="#ffeefb"/>
      <path d="M22 78 q38 14 76 0 l-8 12 H30z" fill="#c9184a"/>`,
    eel: `<path d="M10 66 q26-8 28-30 q2-24 30-26 q24-2 34 16" stroke="#c9a7ff" stroke-width="15" fill="none" stroke-linecap="round"/>
      <circle cx="102" cy="30" r="11" fill="#e9e4ff"/><circle cx="105" cy="27" r="3" fill="#33240a"/>
      <path d="M52 30 l-4-16 14 8z" fill="#ffd23f"/>`,
    crab: `<ellipse cx="60" cy="54" rx="30" ry="21" fill="#ff8a5c"/>
      <circle cx="22" cy="30" r="14" fill="#e63946"/><circle cx="98" cy="30" r="14" fill="#e63946"/>
      <circle cx="50" cy="46" r="4" fill="#33240a"/><circle cx="70" cy="46" r="4" fill="#33240a"/>`,
    kelp: `<path d="M36 84 q-8-40 8-70 M60 84 q8-44-6-74 M84 84 q-6-36 8-62" stroke="#2fbf71" stroke-width="13" fill="none" stroke-linecap="round"/>
      <circle cx="44" cy="20" r="7" fill="#b8f26d"/><circle cx="92" cy="28" r="6" fill="#b8f26d"/>`,
    lantern: `<path d="M60 6 v16" stroke="#8a5a2b" stroke-width="6"/><rect x="40" y="22" width="40" height="46" rx="10" fill="#ffd23f"/>
      <circle cx="60" cy="45" r="13" fill="#fff7c4"/><path d="M34 80 h52" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>`,
    anchor: `<circle cx="60" cy="16" r="9" fill="none" stroke="#e8fbff" stroke-width="7"/>
      <path d="M60 25 v48 M34 40 h52 M28 58 q4 24 32 24 q28 0 32-24 M28 58 l-4-14 M28 58 l14-4 M92 58 l4-14 M92 58 l-14-4" stroke="#e8fbff" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    storm: `<path d="M66 4 L34 50 h20 L44 84 L88 34 H64z" fill="#ffe45c" stroke="#f08c00" stroke-width="3"/>`,
    heart: `<path d="M60 80 C20 54 16 26 36 16 q16-8 24 8 q8-16 24-8 q20 10 0 36 q-12 16-24 28z" fill="#ff5a7a"/>
      <path d="M38 30 q-8 8-2 18" stroke="#ffd6de" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    shield: `<path d="M60 6 l36 12 v26 q0 30-36 42 q-36-12-36-42 V18z" fill="#9fd8ff"/>
      <path d="M60 16 l26 9 v19 q0 22-26 31 q-26-9-26-31 V25z" fill="#e8fbff"/>`,
    flask: `<path d="M50 10 h20 M54 10 v24 L34 70 q-4 12 10 12 h32 q14 0 10-12 L66 34 V10" fill="#b8f26d"/>
      <circle cx="52" cy="62" r="6" fill="#eaffd0"/><circle cx="68" cy="52" r="4" fill="#eaffd0"/>`,
    compass: `<circle cx="60" cy="44" r="34" fill="#fff3cf"/><circle cx="60" cy="44" r="34" fill="none" stroke="#8a5a2b" stroke-width="6"/>
      <path d="M60 18 L70 44 L60 70 L50 44z" fill="#e63946"/><path d="M34 44 h52" stroke="#8a5a2b" stroke-width="5"/>`,
    crown: `<path d="M18 70 L26 28 L48 52 L60 22 L72 52 L94 28 L102 70z" fill="#ffd23f"/>
      <rect x="18" y="70" width="84" height="12" rx="4" fill="#f08c00"/><circle cx="60" cy="60" r="7" fill="#e63946"/>`
  };
  const gid = "g" + Math.abs((hueA + hueB).split("").reduce((a, c) => a + c.charCodeAt(0), 0)) + motif;
  return `<svg viewBox="0 0 120 88" preserveAspectRatio="xMidYMid slice">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${hueA}"/><stop offset="1" stop-color="${hueB}"/>
    </linearGradient></defs>
    <rect width="120" height="88" fill="url(#${gid})"/>
    <circle cx="14" cy="16" r="5" fill="rgba(255,255,255,.5)"/><circle cx="106" cy="72" r="7" fill="rgba(255,255,255,.35)"/>
    <circle cx="98" cy="14" r="3.5" fill="rgba(255,255,255,.6)"/>
    ${motifs[motif] || motifs.seed}</svg>`;
};

/* Small bold icons: intents, map nodes, relics, potions, piles. */
BB.iconArt = function smallIconSvg(name) {
  const icons = {
    sword: `<path d="M8 24 L24 6 l4 4 L12 28z" fill="#fff"/><path d="M6 22 l6 6 M4 30 l4-4" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round"/>`,
    shield: `<path d="M16 3 l11 4 v8 q0 10-11 14 Q5 25 5 15 V7z" fill="#fff"/>`,
    skull: `<circle cx="16" cy="14" r="10" fill="#fff"/><circle cx="12" cy="14" r="3" fill="#5b1a00"/><circle cx="20" cy="14" r="3" fill="#5b1a00"/>
      <rect x="11" y="22" width="10" height="6" rx="2" fill="#fff"/>`,
    star: `<path d="M16 3 l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#fff"/>`,
    heart: `<path d="M16 28 C4 19 3 9 9 6 q5-2 7 3 q2-5 7-3 q6 3 0 12 q-4 6-7 10z" fill="#ff5a7a"/>`,
    coin: `<circle cx="16" cy="16" r="12" fill="#ffd23f"/><circle cx="16" cy="16" r="8" fill="none" stroke="#b87700" stroke-width="3"/>
      <path d="M16 10 v12 M12 13 q4-3 8 0 M12 20 q4 3 8 0" stroke="#b87700" stroke-width="2.6" fill="none"/>`,
    deck: `<rect x="6" y="4" width="20" height="26" rx="4" fill="#fff3cf" stroke="#8a5a2b" stroke-width="3"/>
      <circle cx="16" cy="15" r="5" fill="#ff8fb2"/><path d="M10 26 h12" stroke="#8a5a2b" stroke-width="3"/>`,
    flame: `<path d="M16 2 q10 12 6 20 q-2 6-6 6 q-5 0-7-6 q-3-9 7-20z" fill="#ff8a5c"/>
      <path d="M16 14 q5 6 2 10 q-2 3-4 0 q-2-4 2-10z" fill="#ffe45c"/>`,
    shop: `<path d="M5 12 h22 l-2 16 H7z" fill="#7a4a00"/><path d="M4 12 q2-8 12-8 q10 0 12 8 q-6 4-12 0 q-6 4-12 0z" fill="#fff3cf"/>`,
    rest: `<path d="M16 3 q11 13 7 22 q-3 6-7 6 q-5 0-8-6 q-4-10 8-22z" fill="#ff8a5c"/>
      <path d="M6 30 h20" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>`,
    treasure: `<rect x="4" y="13" width="24" height="15" rx="3" fill="#8a5a2b"/><path d="M4 15 q12-11 24 0z" fill="#a66a2e"/>
      <rect x="13" y="13" width="6" height="9" fill="#ffd23f"/>`,
    event: `<circle cx="16" cy="16" r="13" fill="#fff3cf"/><path d="M12 11 q1-5 6-4 q5 1 4 6 q-1 4-6 5 v3" stroke="#b34700" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="16" cy="26" r="2.4" fill="#b34700"/>`,
    elite: `<path d="M6 26 L8 9 L14 17 L16 6 L18 17 L24 9 L26 26z" fill="#ffd23f"/><rect x="6" y="26" width="20" height="4" fill="#f08c00"/>`,
    boss: `<circle cx="16" cy="15" r="11" fill="#fff"/><circle cx="11.5" cy="14" r="3" fill="#9d0208"/><circle cx="20.5" cy="14" r="3" fill="#9d0208"/>
      <path d="M8 6 l-4-4 M24 6 l4-4" stroke="#ffd23f" stroke-width="4" stroke-linecap="round"/><rect x="11" y="23" width="10" height="6" fill="#fff"/>`,
    battle: `<path d="M7 25 L25 7 M25 25 L7 7" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M21 4 h7 v7 M4 21 v7 h7" stroke="#ffe9a8" stroke-width="4" fill="none"/>`,
    potionRed: `<path d="M13 4 h6 M14 4 v7 L8 22 q-2 7 6 7 h4 q8 0 6-7 L18 11 V4" fill="#ff5a7a"/>
      <circle cx="14" cy="21" r="3" fill="#ffd6de"/>`,
    potionTeal: `<path d="M13 4 h6 M14 4 v7 L8 22 q-2 7 6 7 h4 q8 0 6-7 L18 11 V4" fill="#3ec6b8"/>
      <circle cx="17" cy="20" r="3" fill="#d8fff4"/>`,
    potionGold: `<path d="M13 4 h6 M14 4 v7 L8 22 q-2 7 6 7 h4 q8 0 6-7 L18 11 V4" fill="#ffd23f"/>
      <circle cx="14" cy="21" r="3" fill="#fff7c4"/>`,
    seed: `<ellipse cx="16" cy="19" rx="8" ry="11" fill="#8a5a2b"/><path d="M16 9 q1-7 8-8 q0 7-6 9z" fill="#2fbf71"/>`,
    shell: `<path d="M16 28 L5 17 q0-11 11-12 q11 1 11 12z" fill="#ff8fb2"/><path d="M16 28 V7 M16 28 L8 10 M16 28 L24 10" stroke="#c9184a" stroke-width="2.4"/>`,
    pearl: `<circle cx="16" cy="16" r="11" fill="#fff"/><circle cx="12" cy="12" r="3.5" fill="#ffeefb"/>`,
    sun: `<circle cx="16" cy="16" r="8" fill="#ffd23f"/><path d="M16 2 v5 M16 25 v5 M2 16 h5 M25 16 h5 M6 6 l4 4 M26 6 l-4 4 M6 26 l4-4 M26 26 l-4-4" stroke="#f08c00" stroke-width="3.4" stroke-linecap="round"/>`,
    anchor: `<circle cx="16" cy="7" r="4" fill="none" stroke="#14586b" stroke-width="3.4"/>
      <path d="M16 11 v16 M8 16 h16 M7 21 q2 8 9 8 q7 0 9-8" stroke="#14586b" stroke-width="3.6" fill="none" stroke-linecap="round"/>`,
    kelp: `<path d="M11 29 q-4-13 3-24 M21 29 q4-14-2-24" stroke="#1e7a4f" stroke-width="5.4" fill="none" stroke-linecap="round"/>`,
    lantern: `<rect x="9" y="8" width="14" height="17" rx="4" fill="#ffd23f"/><circle cx="16" cy="16" r="5" fill="#fff7c4"/>
      <path d="M16 3 v5 M7 29 h18" stroke="#8a5a2b" stroke-width="3.4" stroke-linecap="round"/>`,
    compass: `<circle cx="16" cy="16" r="12" fill="#fff3cf" stroke="#8a5a2b" stroke-width="3"/>
      <path d="M16 7 L20 16 L16 25 L12 16z" fill="#e63946"/>`,
    crown: `<path d="M5 24 L7 10 L13 17 L16 8 L19 17 L25 10 L27 24z" fill="#ffd23f"/><rect x="5" y="24" width="22" height="4" fill="#f08c00"/>`,
    flask: `<path d="M13 4 h6 M14 4 v8 L8 23 q-2 6 6 6 h4 q8 0 6-6 L18 12 V4" fill="#b8f26d"/>`,
    thorn: `<path d="M6 27 Q16 6 26 27" stroke="#1e7a4f" stroke-width="4.6" fill="none" stroke-linecap="round"/>
      <path d="M13 15 l-2-8 7 4z M20 14 l4-7 3 8z" fill="#ffd23f"/>`,
    wave: `<path d="M3 20 q6-9 13 0 q7 9 13 0 v8 H3z" fill="#2a9d8f"/><path d="M3 12 q6-8 13 0 q7 8 13 0" stroke="#128091" stroke-width="4" fill="none"/>`
  };
  return `<svg viewBox="0 0 32 32" aria-hidden="true">${icons[name] || icons.star}</svg>`;
};

/* The backdrop fills the whole frame: sunlit water gradient, god rays,
   the arched glass ribs of the sunken greenhouse, distant ruins, a bright
   sandy floor with coral and kelp in the foreground. Nothing empty. */
BB.backdropArt = function sunkenGreenhouseBackdropSvg() {
  let rays = "", arches = "", coral = "", kelp = "";
  for (let i = 0; i < 7; i++) {
    const x = 90 + i * 175;
    rays += `<polygon points="${x},0 ${x + 62},0 ${x + 190},800 ${x + 40},800" fill="rgba(255,240,180,${i % 2 ? 0.10 : 0.16})"/>`;
  }
  for (let i = 0; i < 6; i++) {
    const x = -140 + i * 310;
    arches += `<path d="M${x} 800 Q${x + 60} 120 ${x + 310} 60 Q${x + 560} 120 ${x + 620} 800"
      fill="none" stroke="rgba(190,240,235,.34)" stroke-width="17"/>
      <path d="M${x} 800 Q${x + 60} 120 ${x + 310} 60 Q${x + 560} 120 ${x + 620} 800"
      fill="none" stroke="rgba(8,70,84,.55)" stroke-width="5"/>`;
  }
  const coralSpots = [[30, 742, "#ff7a59", 1.15], [150, 762, "#ff8fb2", .8], [1180, 748, "#ff7a59", 1.2],
    [1060, 766, "#ffb35c", .85], [430, 776, "#ff8fb2", .6], [830, 778, "#ff7a59", .62], [640, 786, "#ffd6f2", .5]];
  for (const [x, y, c, s] of coralSpots) {
    coral += `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M0 40 V-16 M0 6 L-26-24 M0-4 L26-34 M-26-24 l-8-20 M26-34 l10-18" stroke="${c}"
        stroke-width="15" fill="none" stroke-linecap="round"/>
      <circle cx="0" cy="-20" r="10" fill="${c}"/><circle cx="-34" cy="-46" r="8" fill="${c}"/>
      <circle cx="37" cy="-54" r="8" fill="${c}"/></g>`;
  }
  const kelpSpots = [[86, 800, 250], [238, 800, 180], [1030, 800, 210], [1216, 800, 270], [560, 800, 120], [730, 800, 140]];
  for (const [x, y, h] of kelpSpots) {
    kelp += `<path d="M${x} ${y} q-22 ${-h * .4} 4 ${-h * .72} q22 ${-h * .3} 2 ${-h}"
      stroke="rgba(47,191,113,.75)" stroke-width="17" fill="none" stroke-linecap="round"/>
      <path d="M${x + 30} ${y} q16 ${-h * .34} -2 ${-h * .62}" stroke="rgba(30,122,79,.8)"
      stroke-width="13" fill="none" stroke-linecap="round"/>`;
  }
  return `<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#37b8c9"/><stop offset=".42" stop-color="#128091"/>
        <stop offset=".78" stop-color="#0b5a68"/><stop offset="1" stop-color="#07424e"/>
      </linearGradient>
      <radialGradient id="sunGlow" cx=".5" cy="-0.12" r=".85">
        <stop offset="0" stop-color="rgba(255,244,190,.95)"/><stop offset=".45" stop-color="rgba(255,240,180,.32)"/>
        <stop offset="1" stop-color="rgba(255,240,180,0)"/>
      </radialGradient>
    </defs>
    <rect width="1280" height="800" fill="url(#sea)"/>
    <rect width="1280" height="800" fill="url(#sunGlow)"/>
    ${rays}
    <g opacity=".5" fill="#0a4a5a">
      <rect x="120" y="330" width="46" height="330" rx="10"/><rect x="104" y="300" width="78" height="36" rx="8"/>
      <rect x="1110" y="310" width="50" height="350" rx="10"/><rect x="1092" y="278" width="86" height="38" rx="8"/>
      <path d="M330 660 v-150 q60-60 120 0 v150z"/><path d="M830 660 v-130 q52-52 104 0 v130z"/>
    </g>
    ${arches}
    <path d="M0 668 Q320 628 640 656 Q960 684 1280 644 L1280 800 L0 800z" fill="#e8c98a"/>
    <path d="M0 692 Q360 654 720 680 Q1020 700 1280 672 L1280 800 L0 800z" fill="#dcb26e"/>
    <g fill="rgba(160,110,50,.5)">
      <ellipse cx="240" cy="724" rx="70" ry="12"/><ellipse cx="640" cy="742" rx="96" ry="13"/>
      <ellipse cx="1020" cy="720" rx="78" ry="12"/><ellipse cx="460" cy="700" rx="44" ry="8"/>
    </g>
    ${kelp}${coral}
    <g fill="rgba(255,255,255,.65)">
      <circle cx="190" cy="210" r="7"/><circle cx="224" cy="150" r="5"/><circle cx="1050" cy="190" r="8"/>
      <circle cx="1006" cy="120" r="5"/><circle cx="640" cy="120" r="6"/><circle cx="470" cy="240" r="5"/>
      <circle cx="860" cy="260" r="6"/><circle cx="330" cy="330" r="4"/><circle cx="950" cy="350" r="4"/>
    </g>
    <g fill="rgba(255,214,242,.9)">
      <circle cx="300" cy="690" r="9"/><circle cx="322" cy="682" r="7"/><circle cx="964" cy="696" r="9"/>
      <circle cx="942" cy="686" r="7"/><circle cx="640" cy="706" r="8"/>
    </g>
    <g opacity=".55">
      <path d="M180 660 q-6-70 14-118 M420 656 q8-62-8-104 M860 660 q-8-66 10-110 M1100 652 q6-58-10-98"
        stroke="#1e7a4f" stroke-width="12" fill="none" stroke-linecap="round"/>
      <circle cx="196" cy="534" r="17" fill="#ff8fb2"/><circle cx="412" cy="544" r="15" fill="#ffd6f2"/>
      <circle cx="872" cy="542" r="16" fill="#ffb35c"/><circle cx="1090" cy="546" r="14" fill="#ff8fb2"/>
      <circle cx="196" cy="534" r="7" fill="#ffd23f"/><circle cx="872" cy="542" r="7" fill="#fff3cf"/>
    </g>
  </svg>`;
};
