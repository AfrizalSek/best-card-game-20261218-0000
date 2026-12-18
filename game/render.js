// render.js — every screen as DOM: title, duel table with the living
// market, win, lose, shop, collection book, and the gear panel that holds
// all explanatory text. The duel HUD itself stays numbers, meters and big
// action buttons only, so the table reads in two seconds.

import { CARDS, RARITIES, countByRarity } from "./cards.js";
import { EFFECTS } from "./effects.js";
import { cardArtSvg } from "./art.js";
import { effectiveAttack, MODES } from "./engine.js";
import { TRADERS, tierName } from "./traders.js";

const RARITY_CLASS = {
  "Umum": "rar-umum", "Langka": "rar-langka",
  "Super Langka": "rar-super", "Legenda": "rar-legenda",
};

export function cardHtml(id, opts = {}) {
  const card = CARDS[id];
  const eff = EFFECTS[card.e];
  const atk = opts.atk !== undefined ? opts.atk : card.a;
  const hp = opts.hp !== undefined ? opts.hp : card.h;
  const hurt = opts.hp !== undefined && opts.hp < card.h ? " hurt" : "";
  const ready = opts.ready ? " ready" : "";
  const selected = opts.selected ? " selected" : "";
  const price = "";
  return `<div class="card ${RARITY_CLASS[card.r]}${hurt}${ready}${selected}" ${opts.action ? `data-action="${opts.action}" data-arg="${opts.arg}"` : ""}>
    <div class="cost-badge">${card.c}</div>
    <div class="card-art-wrap">${cardArtSvg(card)}</div>
    <div class="card-name">${card.n}</div>
    <div class="card-meta"><span class="effect-badge" style="background:${eff.color}">${eff.label}</span><span class="card-form">${card.w} · ${card.r}</span></div>
    <div class="atk-badge">${atk}</div>
    <div class="hp-badge">${hp}</div>
  </div>`;
}

function slotHtml(board, i, side, app) {
  const slot = board[i];
  if (!slot) {
    const targetable = side === "player" && app.selection.handIndex !== null && !app.selection.sellMode;
    return `<div class="slot empty${targetable ? " targetable" : ""}" ${targetable ? `data-action="play-slot" data-arg="${i}"` : ""}></div>`;
  }
  const atk = effectiveAttack(board, i);
  const attackable = side === "enemy" && app.selection.attacker !== null;
  const ownReady = side === "player" && slot.ready && app.duel.active === "player" && !app.duel.winner;
  const action = attackable ? "attack-target" : ownReady ? "pick-attacker" : "";
  return `<div class="slot filled">${cardHtml(slot.id, {
    atk, hp: slot.hp, ready: ownReady, selected: app.selection.attacker === i && side === "player",
    action, arg: i,
  })}</div>`;
}

function heroBar(side, name, isEnemy) {
  const hpPct = Math.max(0, Math.round((side.hp / side.maxHp) * 100));
  return `<div class="hero-bar${isEnemy ? " enemy" : ""}">
    <div class="hero-name">${name}</div>
    <div class="hp-meter"><div class="hp-fill" style="width:${hpPct}%"></div><span class="hp-num">${side.hp}</span></div>
    <div class="hero-stats"><span class="mana-num">${side.mana}/${side.maxMana}</span><span class="coin-num">${side.coins}<span class="coin-dot"></span></span></div>
  </div>`;
}

export function duelHtml(app) {
  const duel = app.duel;
  const trader = duel.trader;
  const enemyBacks = duel.enemy.hand.map(() => `<div class="card-back"></div>`).join("");
  const marketCards = duel.market.row.map((slot, i) => `
    <div class="market-cell">
      ${cardHtml(slot.id, { action: "buy-market", arg: i })}
      <div class="price-tag">BELI ${slot.price}<span class="coin-dot"></span>${slot.trend > 0 ? '<span class="trend up">▲ naik</span>' : slot.trend < 0 ? '<span class="trend down">▼ turun</span>' : ""}</div>
    </div>`).join("");
  const hand = duel.player.hand.map((id, i) => {
    const affordable = CARDS[id].c <= duel.player.mana;
    const action = app.selection.sellMode ? "sell-hand" : "pick-hand";
    return cardHtml(id, {
      selected: app.selection.handIndex === i, action, arg: i,
      ready: affordable && duel.active === "player",
    });
  }).join("");
  const playerSlots = [0, 1, 2].map((i) => slotHtml(duel.player.board, i, "player", app)).join("");
  const enemySlots = [0, 1, 2].map((i) => slotHtml(duel.enemy.board, i, "enemy", app)).join("");
  const heroTargetable = app.selection.attacker !== null && !duel.enemy.board.some(Boolean);
  return `<div class="screen duel-screen">
    <div class="scale-banner">180 KARTU REMPAH · 12 PEDAGANG · PASAR HIDUP</div>
    ${heroBar(duel.enemy, `${trader.name} — ${tierName(trader.tier)}${trader.boss ? " · JURAGAN BESAR" : ""}`, true)}
    <div class="enemy-hand">${enemyBacks}<span class="deck-count">dek ${duel.enemy.deck.length}</span></div>
    <div class="board-row enemy-board">${enemySlots}</div>
    <div class="market-row">
      <div class="market-label">PASAR HIDUP<span>jual dari tangan · beli dari pasar · harga bergerak tiap giliran</span></div>
      <div class="market-cards">${marketCards}</div>
    </div>
    <div class="board-row player-board">${playerSlots}</div>
    ${heroTargetable ? `<button class="hero-attack-btn" data-action="attack-hero">SERANG PEDAGANG LAWAN</button>` : ""}
    <div class="player-hand">${hand}</div>
    <div class="duel-hud">
      ${heroBar(duel.player, "Kamu — Pedagang Rempah", false)}
      <button class="hud-btn sell${app.selection.sellMode ? " on" : ""}" data-action="toggle-sell">JUAL</button>
      <button class="hud-btn end-turn" data-action="end-turn" ${duel.active !== "player" || duel.winner ? "disabled" : ""}>AKHIRI GILIRAN</button>
      <button class="hud-btn gear" data-action="open-gear" aria-label="Pengaturan">⚙</button>
    </div>
    <div class="duel-msg">${app.message || ""}</div>
  </div>`;
}

export function titleHtml(app) {
  const next = TRADERS[Math.min(app.save.beaten, TRADERS.length - 1)];
  const done = app.save.beaten >= TRADERS.length;
  const modeButtons = Object.entries(MODES).map(([key, m]) =>
    `<button class="mode-btn${app.save.mode === key ? " on" : ""}" data-action="set-mode" data-arg="${key}">${m.label.toUpperCase()}</button>`).join("");
  const ladder = TRADERS.map((t, i) => {
    const state = i < app.save.beaten ? "beaten" : i === app.save.beaten ? "next" : "locked";
    return `<div class="ladder-cell ${state}"><span class="ladder-num">${i + 1}</span><span class="ladder-name">${t.name}</span></div>`;
  }).join("");
  return `<div class="screen title-screen">
    <div class="title-kicker">DUEL DAGANG NUSANTARA</div>
    <h1 class="game-title">KARTU REMPAH</h1>
    <div class="title-hook">Jual kartumu di tengah duel — pasar bergerak tiap giliran.</div>
    <div class="scale-banner big">180 KARTU REMPAH · 12 PEDAGANG · 3 JURAGAN BESAR · PASAR HIDUP</div>
    <div class="title-next">${done ? "Semua pedagang sudah dikalahkan. Buku koleksi menunggumu!" : `Lawan berikutnya: <b>${next.name}</b> — ${next.stall} (${tierName(next.tier)})`}</div>
    <div class="mode-row">${modeButtons}</div>
    <div class="title-buttons">
      <button class="big-btn primary" data-action="start-duel">MAIN</button>
      <button class="big-btn" data-action="open-shop">TOKO</button>
      <button class="big-btn" data-action="open-collection">KOLEKSI ${app.save.owned.length}/180</button>
    </div>
    <div class="title-coins">${app.save.coins}<span class="coin-dot"></span> koin pasar</div>
    <div class="ladder">${ladder}</div>
    <button class="hud-btn gear title-gear" data-action="open-gear" aria-label="Pengaturan">⚙</button>
  </div>`;
}

export function winHtml(app) {
  const duel = app.duel;
  const rewards = app.rewardChoices.map((id, i) =>
    `<div class="reward-cell">${cardHtml(id, { action: "pick-reward", arg: i })}</div>`).join("");
  const allBeaten = app.save.beaten >= TRADERS.length;
  return `<div class="screen end-screen win">
    <div class="end-flourish">MENANG!</div>
    <div class="end-sub">${duel.trader.name} menyerah. Hadiah <b>${duel.trader.reward} koin</b>.</div>
    ${allBeaten ? `<div class="end-sub gold">Kamu mengalahkan semua 12 pedagang!</div>` : ""}
    <div class="end-sub">Pilih 1 kartu hadiah untuk buku koleksimu:</div>
    <div class="reward-row">${rewards}</div>
    <div class="title-buttons">
      <button class="big-btn primary" data-action="after-win">LANJUT</button>
      <button class="big-btn" data-action="open-shop">TOKO</button>
      <button class="big-btn" data-action="back-title">MENU</button>
    </div>
  </div>`;
}

export function loseHtml(app) {
  const duel = app.duel;
  return `<div class="screen end-screen lose">
    <div class="scale-banner">180 KARTU REMPAH · 12 PEDAGANG · PASAR HIDUP</div>
    <div class="end-flourish lose">KALAH</div>
    <div class="end-sub">${duel.trader.name} (${duel.trader.stall}) memenangkan pasar kali ini.</div>
    <div class="end-sub">Coba jual kartu lemahmu saat harga pasar sedang naik, lalu beli kartu kuat sebelum giliran lawan.</div>
    <div class="title-buttons">
      <button class="big-btn primary" data-action="start-duel">DUEL LAGI</button>
      <button class="big-btn" data-action="back-title">MENU</button>
    </div>
  </div>`;
}

export const SHOP_PRICES = { "Umum": 4, "Langka": 8, "Super Langka": 14, "Legenda": 24 };

export function shopHtml(app) {
  const owned = new Set(app.save.owned);
  const tab = app.shopTab || "Umum";
  const tabs = RARITIES.map((r) =>
    `<button class="tab-btn${tab === r ? " on" : ""}" data-action="shop-tab" data-arg="${r}">${r.toUpperCase()}</button>`).join("");
  const cells = CARDS.map((card, id) => ({ card, id }))
    .filter(({ card }) => card.r === tab)
    .map(({ card, id }) => {
      const have = owned.has(id);
      const price = SHOP_PRICES[card.r];
      return `<div class="shop-cell${have ? " owned" : ""}">
        ${cardHtml(id, {})}
        ${have ? `<div class="owned-tag">DIMILIKI</div>` : `<button class="buy-btn" data-action="shop-buy" data-arg="${id}" ${app.save.coins < price ? "disabled" : ""}>BELI ${price}<span class="coin-dot"></span></button>`}
      </div>`;
    }).join("");
  return `<div class="screen shop-screen">
    <div class="screen-head"><button class="hud-btn" data-action="back-title">← MENU</button>
      <div class="screen-title">TOKO REMPAH</div>
      <div class="title-coins">${app.save.coins}<span class="coin-dot"></span></div></div>
    <div class="screen-sub">Kartu yang dibeli masuk buku koleksi dan dek duelmu.</div>
    <div class="tab-row">${tabs}</div>
    <div class="shop-grid">${cells}</div>
  </div>`;
}

export function collectionHtml(app) {
  const owned = new Set(app.save.owned);
  const counts = countByRarity();
  const tab = app.shopTab || "Umum";
  const tabs = RARITIES.map((r) => {
    const have = CARDS.filter((c, id) => c.r === r && owned.has(id)).length;
    return `<button class="tab-btn${tab === r ? " on" : ""}" data-action="shop-tab" data-arg="${r}">${r.toUpperCase()} ${have}/${counts[r]}</button>`;
  }).join("");
  const cells = CARDS.map((card, id) => ({ card, id }))
    .filter(({ card }) => card.r === tab)
    .map(({ card, id }) => owned.has(id)
      ? `<div class="shop-cell">${cardHtml(id, {})}</div>`
      : `<div class="shop-cell missing"><div class="card silhouette"><div class="card-name">?</div><div class="card-form">${card.w}</div></div></div>`)
    .join("");
  const complete = app.save.owned.length >= CARDS.length;
  return `<div class="screen shop-screen">
    <div class="screen-head"><button class="hud-btn" data-action="back-title">← MENU</button>
      <div class="screen-title">BUKU KOLEKSI ${app.save.owned.length}/180</div>
      <div class="title-coins">${app.save.coins}<span class="coin-dot"></span></div></div>
    ${complete ? `<div class="tamat-banner">BUKU LENGKAP — TAMAT! Kamu pedagang rempah sejati Nusantara.</div>` : `<div class="screen-sub">Menangkan duel dan belanja di toko untuk melengkapi 180 kartu. Buku lengkap = TAMAT.</div>`}
    <div class="tab-row">${tabs}</div>
    <div class="shop-grid">${cells}</div>
  </div>`;
}

export function gearHtml(app) {
  const effectRows = Object.values(EFFECTS).map((e) =>
    `<div class="effect-row"><span class="effect-badge inline" style="background:${e.color}">${e.label}</span><span>${e.text}</span></div>`).join("");
  return `<div class="gear-overlay">
    <div class="gear-panel">
      <div class="screen-head"><div class="screen-title">PENGATURAN & CARA MAIN</div>
        <button class="hud-btn" data-action="close-gear">TUTUP</button></div>
      <div class="gear-row"><span>Suara</span><button class="hud-btn" data-action="toggle-sound">${app.save.sound ? "NYALA" : "MATI"}</button></div>
      <div class="gear-row"><span>Kecepatan lawan</span><button class="hud-btn" data-action="toggle-speed">${app.save.fast ? "CEPAT" : "NORMAL"}</button></div>
      <div class="gear-row"><span>Ulang dari awal</span><button class="hud-btn danger" data-action="reset-save">RESET</button></div>
      <h3>Cara main</h3>
      <p>Kalahkan 12 pedagang berurutan, dari Pasar Kampung sampai 3 Juragan Besar. Setiap giliran: mainkan kartu dengan mana, serang kartu lawan (atau pedagangnya bila mejanya kosong), lalu akhiri giliran.</p>
      <p><b>Pasar hidup:</b> tiga kartu terbuka di tengah meja dengan harga yang bergerak tiap giliran. Tombol <b>JUAL</b> menjual kartu dari tanganmu jadi koin; klik kartu pasar untuk membelinya. Kartu yang mengalahkan kartu lawan memberi 1 koin.</p>
      <p><b>Wujud kartu:</b> Segar +1 nyawa, Kering 1 mana lebih murah, Bubuk +1 serangan −1 nyawa dan harga jual lebih tinggi.</p>
      <h3>8 efek rempah</h3>
      ${effectRows}
      <p>Menang duel memberi koin dan 1 kartu hadiah. Beli kartu di toko untuk memperkuat dek dan melengkapi buku koleksi 180 kartu.</p>
    </div>
  </div>`;
}

export function renderApp(root, app) {
  let html = "";
  if (app.screen === "title") html = titleHtml(app);
  else if (app.screen === "duel") html = duelHtml(app);
  else if (app.screen === "win") html = winHtml(app);
  else if (app.screen === "lose") html = loseHtml(app);
  else if (app.screen === "shop") html = shopHtml(app);
  else if (app.screen === "collection") html = collectionHtml(app);
  if (app.gearOpen) html += gearHtml(app);
  root.innerHTML = html;
}
