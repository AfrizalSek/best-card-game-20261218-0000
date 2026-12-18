// engine.js — the duel engine. Pure logic, no DOM: hands, a 3-slot table
// per side, mana, attacks, the 8 spice effects, and the mid-duel market
// (sell from hand, buy from the row). All randomness flows from one seeded
// RNG so any duel — and any screenshot state — is reproducible.

import { CARDS, cardId } from "./cards.js";
import { newMarket, movePrices, sellValue, buyFromMarket } from "./market.js";

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MODES = {
  easy: { label: "Mudah", playerHp: 24, enemyHpDelta: -2, enemyCoinsDelta: -1, aiTrades: false },
  medium: { label: "Sedang", playerHp: 20, enemyHpDelta: 0, enemyCoinsDelta: 0, aiTrades: true },
  hard: { label: "Sulit", playerHp: 18, enemyHpDelta: 4, enemyCoinsDelta: 3, aiTrades: true },
};

export const BOARD_SLOTS = 3;
export const MAX_MANA = 8;
export const HAND_LIMIT = 7;

function shuffled(ids, rng) {
  const out = ids.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function deckFromSpices(spiceNames, rng) {
  // Each named spice contributes its three forms, shuffled together.
  const ids = [];
  for (const name of spiceNames) {
    for (const form of ["Segar", "Kering", "Bubuk"]) {
      const id = cardId(name, form);
      if (id >= 0) ids.push(id);
    }
  }
  return shuffled(ids, rng);
}

function makeSide(hp, coins, deckIds) {
  return {
    hp, maxHp: hp, mana: 0, maxMana: 0, coins,
    deck: deckIds.slice(), hand: [], board: [null, null, null],
  };
}

export function newDuel({ trader, modeKey, playerDeckSpices, playerDeckIds, seed }) {
  const rng = mulberry32(seed);
  const mode = MODES[modeKey] || MODES.medium;
  const playerDeck = playerDeckIds && playerDeckIds.length >= 12
    ? shuffled(playerDeckIds, rng)
    : deckFromSpices(playerDeckSpices, rng);
  const player = makeSide(mode.playerHp, 3, playerDeck);
  const enemy = makeSide(
    Math.max(8, trader.hp + mode.enemyHpDelta),
    Math.max(0, trader.coins + mode.enemyCoinsDelta),
    deckFromSpices(trader.deck, rng),
  );
  const duel = {
    rng, modeKey, trader, player, enemy,
    market: newMarket(rng),
    round: 1, active: "player", winner: null, log: [],
  };
  drawCards(duel.player, 4);
  drawCards(duel.enemy, 4);
  beginTurn(duel, "player");
  return duel;
}

export function drawCards(side, n) {
  for (let i = 0; i < n && side.deck.length > 0 && side.hand.length < HAND_LIMIT; i++) {
    side.hand.push(side.deck.pop());
  }
}

function sideOf(duel, who) {
  return who === "player" ? duel.player : duel.enemy;
}
function foeOf(duel, who) {
  return who === "player" ? duel.enemy : duel.player;
}

export function beginTurn(duel, who) {
  const side = sideOf(duel, who);
  duel.active = who;
  side.maxMana = Math.min(MAX_MANA, side.maxMana + 1);
  side.mana = side.maxMana;
  for (const slot of side.board) if (slot) slot.ready = true;
  if (who === "player" && duel.round > 1) drawCards(side, 1);
  if (who === "enemy") drawCards(side, 1);
}

export function endTurn(duel, who) {
  if (duel.winner) return;
  if (who === "player") {
    beginTurn(duel, "enemy");
  } else {
    movePrices(duel.market, duel.rng);
    duel.round++;
    beginTurn(duel, "player");
  }
}

// Effective attack: base + Wangi aura from neighbours on the same board.
export function effectiveAttack(board, slotIndex) {
  const slot = board[slotIndex];
  if (!slot) return 0;
  let atk = slot.atk;
  for (const j of [slotIndex - 1, slotIndex + 1]) {
    const n = board[j];
    if (n && CARDS[n.id].e === "Wangi") atk += 1;
  }
  return atk;
}

export function playCard(duel, who, handIndex, slotIndex) {
  const side = sideOf(duel, who);
  const foe = foeOf(duel, who);
  if (duel.winner || duel.active !== who) return { ok: false, why: "bukan giliran" };
  const id = side.hand[handIndex];
  if (id === undefined) return { ok: false, why: "kartu tidak ada" };
  if (side.board[slotIndex]) return { ok: false, why: "slot penuh" };
  const card = CARDS[id];
  if (side.mana < card.c) return { ok: false, why: "mana kurang" };
  side.mana -= card.c;
  side.hand.splice(handIndex, 1);
  const slot = { id, atk: card.a, hp: card.h, maxHp: card.h, ready: false, struck: false };
  side.board[slotIndex] = slot;
  applyOnPlay(duel, side, foe, slot);
  checkWinner(duel);
  return { ok: true, id };
}

function applyOnPlay(duel, side, foe, slot) {
  const effect = CARDS[slot.id].e;
  if (effect === "Segar") side.hp = Math.min(side.maxHp, side.hp + 2);
  if (effect === "Manis") side.coins += 2;
  if (effect === "Gurih" && side.board.filter(Boolean).length > 1) {
    slot.hp += 2; slot.maxHp += 2;
  }
  if (effect === "Asam") {
    let best = null;
    for (let i = 0; i < BOARD_SLOTS; i++) {
      const f = foe.board[i];
      if (f && (!best || effectiveAttack(foe.board, i) > effectiveAttack(foe.board, best))) best = i;
    }
    if (best !== null) foe.board[best].atk = Math.max(0, foe.board[best].atk - 2);
  }
}

// target: slot index 0..2, or "hero" (only when the foe board is empty).
export function attack(duel, who, slotIndex, target) {
  const side = sideOf(duel, who);
  const foe = foeOf(duel, who);
  if (duel.winner || duel.active !== who) return { ok: false, why: "bukan giliran" };
  const slot = side.board[slotIndex];
  if (!slot || !slot.ready) return { ok: false, why: "kartu belum siap" };
  if (target === "hero" && foe.board.some(Boolean)) return { ok: false, why: "meja lawan belum kosong" };
  if (target !== "hero" && !foe.board[target]) return { ok: false, why: "sasaran kosong" };
  let dmg = effectiveAttack(side.board, slotIndex);
  if (CARDS[slot.id].e === "Panas" && !slot.struck) dmg += 2;
  slot.struck = true;
  slot.ready = false;
  const events = [];
  if (target === "hero") {
    foe.hp -= dmg;
    events.push({ type: "hero-hit", dmg });
  } else {
    const victim = foe.board[target];
    victim.hp -= dmg;
    events.push({ type: "card-hit", dmg, target });
    if (CARDS[slot.id].e === "Pedas") {
      foe.hp -= 1;
      events.push({ type: "pierce", dmg: 1 });
    }
    if (CARDS[victim.id].e === "Pahit") {
      slot.hp -= 1;
      events.push({ type: "thorns", dmg: 1 });
    }
    // The defender strikes back with its own attack.
    slot.hp -= effectiveAttack(foe.board, target);
    events.push({ type: "counter", dmg: effectiveAttack(foe.board, target) });
    if (victim.hp <= 0) {
      foe.board[target] = null;
      side.coins += 1;
      events.push({ type: "card-down", target, coins: 1 });
    }
    if (slot.hp <= 0) {
      side.board[slotIndex] = null;
      foe.coins += 1;
      events.push({ type: "card-down", target: slotIndex, coins: 1 });
    }
  }
  checkWinner(duel);
  return { ok: true, events };
}

export function sellCard(duel, who, handIndex) {
  const side = sideOf(duel, who);
  if (duel.winner || duel.active !== who) return { ok: false, why: "bukan giliran" };
  const id = side.hand[handIndex];
  if (id === undefined) return { ok: false, why: "kartu tidak ada" };
  const value = sellValue(duel.market, id);
  side.hand.splice(handIndex, 1);
  side.coins += value;
  return { ok: true, value, id };
}

export function buyCard(duel, who, marketIndex) {
  const side = sideOf(duel, who);
  if (duel.winner || duel.active !== who) return { ok: false, why: "bukan giliran" };
  const slot = duel.market.row[marketIndex];
  if (!slot) return { ok: false, why: "pasar kosong" };
  if (side.coins < slot.price) return { ok: false, why: "koin kurang" };
  if (side.hand.length >= HAND_LIMIT) return { ok: false, why: "tangan penuh" };
  side.coins -= slot.price;
  const id = buyFromMarket(duel.market, marketIndex, duel.rng);
  side.hand.push(id);
  return { ok: true, id, price: slot.price };
}

export function checkWinner(duel) {
  if (duel.enemy.hp <= 0) duel.winner = "player";
  else if (duel.player.hp <= 0) duel.winner = "enemy";
  return duel.winner;
}

export function boardPower(board) {
  let sum = 0;
  for (let i = 0; i < BOARD_SLOTS; i++) {
    if (board[i]) sum += effectiveAttack(board, i) + board[i].hp;
  }
  return sum;
}
