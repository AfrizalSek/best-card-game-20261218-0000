// market.js — the living market in the middle of the duel. Three cards sit
// face-up with prices that move every turn. Either duellist may sell a card
// from hand for coins or buy a market card into hand. Prices drift by the
// duel's seeded RNG, so a screenshot state is reproducible.

import { CARDS } from "./cards.js";

export const MARKET_SLOTS = 3;

export function newMarket(rng) {
  const row = [];
  for (let i = 0; i < MARKET_SLOTS; i++) row.push(drawMarketCard(rng));
  return { row, turn: 0 };
}

function drawMarketCard(rng) {
  // Market stock favours playable mid-cost cards, with the odd treasure.
  let id = 0;
  for (let tries = 0; tries < 12; tries++) {
    id = Math.floor(rng() * CARDS.length);
    if (CARDS[id].c >= 2 && CARDS[id].c <= 5) break;
  }
  const base = CARDS[id].p;
  return { id, price: base, base, trend: 0 };
}

// Prices move once per round: each slot drifts -2..+2 (weighted to +-1),
// never below 1 and never above base + 4. Trend records the last move so
// the table can draw an up/down arrow.
export function movePrices(market, rng) {
  market.turn++;
  for (const slot of market.row) {
    const roll = rng();
    let delta = 0;
    if (roll < 0.18) delta = -2;
    else if (roll < 0.42) delta = -1;
    else if (roll < 0.58) delta = 0;
    else if (roll < 0.82) delta = 1;
    else delta = 2;
    const next = Math.max(1, Math.min(slot.base + 4, slot.price + delta));
    slot.trend = next - slot.price;
    slot.price = next;
  }
}

// What a hand card sells for: its market price when the same spice+form is
// on the row, otherwise its base price. Selling into a rising row pays more.
export function sellValue(market, cardId) {
  const onRow = market.row.find((s) => s.id === cardId);
  if (onRow) return onRow.price;
  const sameSpice = market.row.find((s) => CARDS[s.id].n === CARDS[cardId].n);
  if (sameSpice) return Math.max(1, sameSpice.price - 1);
  return CARDS[cardId].p;
}

export function buyFromMarket(market, slotIndex, rng) {
  const slot = market.row[slotIndex];
  if (!slot) return null;
  const bought = slot.id;
  market.row[slotIndex] = drawMarketCard(rng);
  return bought;
}

export function marketSnapshot(market) {
  return market.row.map((s) => ({ id: s.id, price: s.price, trend: s.trend }));
}
