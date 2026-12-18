// ai.js — merchant AI. Three readable styles: agresif (pushes damage),
// bertahan (trades cards and guards), dagang (works the market first).
// The AI returns a list of action steps the renderer animates one by one,
// so the player can read and counter its choices.

import { CARDS } from "./cards.js";
import { effectiveAttack, boardPower, BOARD_SLOTS } from "./engine.js";

function playableCards(duel) {
  const e = duel.enemy;
  const out = [];
  e.hand.forEach((id, i) => {
    if (CARDS[id].c <= e.mana) out.push({ handIndex: i, id, power: CARDS[id].a + CARDS[id].h });
  });
  return out.sort((x, y) => y.power - x.power);
}

function emptySlot(board) {
  for (let i = 0; i < BOARD_SLOTS; i++) if (!board[i]) return i;
  return -1;
}

function bestMarketBuy(duel) {
  const e = duel.enemy;
  let best = -1;
  let bestScore = 0;
  duel.market.row.forEach((slot, i) => {
    if (slot.price > e.coins) return;
    const card = CARDS[slot.id];
    const score = card.a + card.h - slot.price * 0.6 + (slot.trend < 0 ? 1 : 0);
    if (score > bestScore) { bestScore = score; best = i; }
  });
  return best;
}

function sellCandidate(duel) {
  const e = duel.enemy;
  // Sell the weakest hand card when coins are short of a strong market card.
  let worst = -1;
  let worstPower = Infinity;
  e.hand.forEach((id, i) => {
    const power = CARDS[id].a + CARDS[id].h;
    if (power < worstPower) { worstPower = power; worst = i; }
  });
  return worst;
}

// One full AI turn as steps: {type:"buy"|"sell"|"play"|"attack", ...}.
// The renderer executes steps against the engine with delays.
export function planEnemyTurn(duel, aiTrades) {
  const steps = [];
  const e = duel.enemy;
  const style = duel.trader.style;

  if (aiTrades && (style === "dagang" || e.coins >= 5)) {
    const buy = bestMarketBuy(duel);
    if (buy >= 0) steps.push({ type: "buy", marketIndex: buy });
    else if (style === "dagang" && e.hand.length > 3) {
      const sell = sellCandidate(duel);
      if (sell >= 0) steps.push({ type: "sell", handIndex: sell });
    }
  }

  // Play up to two cards, strongest first, respecting mana as it drains.
  let manaLeft = e.mana;
  const plays = playableCards(duel).filter((p) => {
    if (CARDS[p.id].c <= manaLeft) { manaLeft -= CARDS[p.id].c; return true; }
    return false;
  });
  const slots = [0, 1, 2].filter((i) => !e.board[i]);
  plays.slice(0, Math.min(2, slots.length)).forEach((p, k) => {
    steps.push({ type: "play", handIndex: p.handIndex, slotIndex: slots[k] });
  });

  // Attacks: each ready card. Aggressive goes face when it can; defensive
  // trades into the strongest player card it can kill.
  const playerBoard = duel.player.board;
  const playerEmpty = !playerBoard.some(Boolean);
  for (let i = 0; i < BOARD_SLOTS; i++) {
    const slot = e.board[i];
    if (!slot || !slot.ready) continue;
    const atk = effectiveAttack(e.board, i);
    if (playerEmpty) {
      steps.push({ type: "attack", slotIndex: i, target: "hero" });
      continue;
    }
    let target = -1;
    let bestValue = -Infinity;
    for (let j = 0; j < BOARD_SLOTS; j++) {
      const victim = playerBoard[j];
      if (!victim) continue;
      const kills = atk >= victim.hp;
      const value = effectiveAttack(playerBoard, j) + victim.hp + (kills ? 4 : 0);
      const score = style === "agresif" ? (kills ? value : value - 3) : value;
      if (score > bestValue) { bestValue = score; target = j; }
    }
    if (target >= 0) steps.push({ type: "attack", slotIndex: i, target });
  }

  return steps;
}

export function enemyBoardPower(duel) {
  return boardPower(duel.enemy.board);
}
