// main.js — bootstrap and interaction: save data, screen flow, player
// actions (play, attack, sell, buy), the merchant AI's animated turn,
// small WebAudio sounds, keyboard shortcuts, and the deterministic
// ?shot= states used to take the entry's screenshots.

import { CARDS, cardId } from "./cards.js";
import { TRADERS } from "./traders.js";
import {
  newDuel, playCard, attack, sellCard, buyCard, endTurn, mulberry32,
} from "./engine.js";
import { planEnemyTurn } from "./ai.js";
import { renderApp, SHOP_PRICES } from "./render.js";

const SAVE_KEY = "kartu-rempah-save-v1";
const STARTER_SPICES = ["Cabai Rawit", "Kunyit", "Jahe", "Daun Salam", "Kemiri", "Gula Aren", "Daun Jeruk", "Serai", "Bawang Merah", "Gula Kelapa"];

function starterOwned() {
  const ids = [];
  for (const name of STARTER_SPICES) {
    for (const form of ["Segar", "Kering", "Bubuk"]) ids.push(cardId(name, form));
  }
  return ids;
}

function freshSave() {
  return { coins: 8, owned: starterOwned(), beaten: 0, mode: "medium", sound: true, fast: false };
}

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const save = JSON.parse(raw);
    if (!Array.isArray(save.owned) || save.owned.length < 12) return freshSave();
    return { ...freshSave(), ...save };
  } catch {
    return freshSave();
  }
}

function storeSave() {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(app.save)); } catch { /* private mode */ }
}

const root = document.getElementById("app");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const app = {
  screen: "title",
  save: loadSave(),
  duel: null,
  traderIndex: 0,
  selection: { handIndex: null, attacker: null, sellMode: false },
  message: "",
  gearOpen: false,
  shopTab: "Umum",
  rewardChoices: [],
  aiRunning: false,
  shotMode: Boolean(shot),
};

function draw() {
  renderApp(root, app);
}

function say(text) {
  app.message = text;
}

// --- tiny sounds -----------------------------------------------------------
let audioCtx = null;
function beep(freq, dur = 0.08, type = "triangle") {
  if (!app.save.sound || app.shotMode) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch { /* no audio */ }
}

// --- duel flow -------------------------------------------------------------
function startDuel(seedOverride) {
  app.traderIndex = Math.min(app.save.beaten, TRADERS.length - 1);
  const seed = seedOverride !== undefined ? seedOverride : (Date.now() % 2147483647);
  app.duel = newDuel({
    trader: TRADERS[app.traderIndex],
    modeKey: app.save.mode,
    playerDeckIds: app.save.owned,
    seed,
  });
  app.screen = "duel";
  app.selection = { handIndex: null, attacker: null, sellMode: false };
  say(`${TRADERS[app.traderIndex].name}: "${TRADERS[app.traderIndex].line}"`);
  draw();
}

function checkDuelEnd() {
  const duel = app.duel;
  if (!duel || !duel.winner) return false;
  if (duel.winner === "player") {
    app.save.coins += duel.trader.reward;
    app.save.beaten = Math.max(app.save.beaten, app.traderIndex + 1);
    const owned = new Set(app.save.owned);
    const pool = CARDS.map((c, id) => id).filter((id) => !owned.has(id));
    const rng = mulberry32(duel.round * 7919 + app.traderIndex * 104729 + 17);
    app.rewardChoices = [];
    for (let i = 0; i < 3 && pool.length > 0; i++) {
      const pick = Math.floor(rng() * pool.length);
      app.rewardChoices.push(pool.splice(pick, 1)[0]);
    }
    app.screen = "win";
    beep(660, 0.15); setTimeout(() => beep(880, 0.2), 140);
  } else {
    app.screen = "lose";
    beep(196, 0.25, "sawtooth");
  }
  storeSave();
  draw();
  return true;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runEnemyTurn() {
  const duel = app.duel;
  app.aiRunning = true;
  const delay = app.save.fast ? 160 : 620;
  const steps = planEnemyTurn(duel, duel.modeKey !== "easy");
  for (const step of steps) {
    if (duel.winner) break;
    await sleep(delay);
    if (step.type === "buy") {
      const r = buyCard(duel, "enemy", step.marketIndex);
      if (r.ok) { say(`${duel.trader.name} membeli ${CARDS[r.id].n} ${CARDS[r.id].w} dari pasar.`); beep(520); }
    } else if (step.type === "sell") {
      const r = sellCard(duel, "enemy", step.handIndex);
      if (r.ok) { say(`${duel.trader.name} menjual ${CARDS[r.id].n} seharga ${r.value} koin.`); beep(440); }
    } else if (step.type === "play") {
      const idx = duel.enemy.hand.indexOf(duel.enemy.hand[step.handIndex]);
      const r = playCard(duel, "enemy", step.handIndex, step.slotIndex);
      if (r.ok) { say(`${duel.trader.name} memainkan ${CARDS[r.id].n} ${CARDS[r.id].w}.`); beep(330); }
      void idx;
    } else if (step.type === "attack") {
      const r = attack(duel, "enemy", step.slotIndex, step.target);
      if (r.ok) { say(`${duel.trader.name} menyerang!`); beep(220, 0.1, "square"); }
    }
    draw();
    if (checkDuelEnd()) { app.aiRunning = false; return; }
  }
  await sleep(delay);
  endTurn(duel, "enemy");
  app.aiRunning = false;
  app.selection = { handIndex: null, attacker: null, sellMode: false };
  say("Giliranmu. Harga pasar bergerak — cek panahnya!");
  draw();
}

// --- player actions --------------------------------------------------------
function onAction(action, arg) {
  const duel = app.duel;
  if (app.aiRunning && !["open-gear", "close-gear", "toggle-sound", "toggle-speed"].includes(action)) return;
  switch (action) {
    case "set-mode":
      app.save.mode = arg; storeSave(); draw(); break;
    case "start-duel":
      beep(520); startDuel(); break;
    case "back-title":
      app.screen = "title"; draw(); break;
    case "open-shop":
      app.screen = "shop"; draw(); break;
    case "open-collection":
      app.screen = "collection"; draw(); break;
    case "shop-tab":
      app.shopTab = arg; draw(); break;
    case "shop-buy": {
      const id = Number(arg);
      const price = SHOP_PRICES[CARDS[id].r];
      if (app.save.coins >= price && !app.save.owned.includes(id)) {
        app.save.coins -= price;
        app.save.owned.push(id);
        storeSave(); beep(740);
      }
      draw(); break;
    }
    case "open-gear": app.gearOpen = true; draw(); break;
    case "close-gear": app.gearOpen = false; draw(); break;
    case "toggle-sound": app.save.sound = !app.save.sound; storeSave(); draw(); break;
    case "toggle-speed": app.save.fast = !app.save.fast; storeSave(); draw(); break;
    case "reset-save":
      app.save = freshSave(); storeSave(); app.gearOpen = false; app.screen = "title"; draw(); break;
    case "pick-reward": {
      const id = app.rewardChoices[Number(arg)];
      if (id !== undefined && !app.save.owned.includes(id)) {
        app.save.owned.push(id);
        app.rewardChoices = [];
        storeSave(); beep(880);
      }
      draw(); break;
    }
    case "after-win":
      if (app.save.beaten >= TRADERS.length) { app.screen = "title"; draw(); }
      else startDuel();
      break;
    case "toggle-sell":
      app.selection.sellMode = !app.selection.sellMode;
      app.selection.handIndex = null;
      say(app.selection.sellMode ? "Mode JUAL: klik kartu di tangan untuk menjualnya." : "");
      draw(); break;
    case "pick-hand":
      app.selection.handIndex = app.selection.handIndex === Number(arg) ? null : Number(arg);
      app.selection.attacker = null;
      if (app.selection.handIndex !== null) {
        const c = CARDS[duel.player.hand[app.selection.handIndex]];
        say(`${c.n} ${c.w} — mana ${c.c}. Klik slot kosong di mejamu.`);
      }
      draw(); break;
    case "sell-hand": {
      const r = sellCard(duel, "player", Number(arg));
      if (r.ok) { say(`Terjual: ${CARDS[r.id].n} ${CARDS[r.id].w} → +${r.value} koin.`); beep(740); }
      else say("Tidak bisa dijual sekarang.");
      draw(); break;
    }
    case "play-slot": {
      const r = playCard(duel, "player", app.selection.handIndex, Number(arg));
      if (r.ok) { say(`${CARDS[r.id].n} ${CARDS[r.id].w} masuk meja.`); beep(392); }
      else say(r.why === "mana kurang" ? "Mana kurang — jual kartu atau akhiri giliran." : "Tidak bisa dimainkan di situ.");
      app.selection.handIndex = null;
      draw();
      checkDuelEnd();
      break;
    }
    case "pick-attacker":
      app.selection.attacker = app.selection.attacker === Number(arg) ? null : Number(arg);
      app.selection.handIndex = null;
      say(app.selection.attacker !== null ? "Klik kartu lawan untuk menyerang." : "");
      draw(); break;
    case "attack-target": {
      const r = attack(duel, "player", app.selection.attacker, Number(arg));
      if (r.ok) { say("Serangan kena!"); beep(262, 0.1, "square"); }
      else say("Serangan tidak bisa dilakukan.");
      app.selection.attacker = null;
      draw();
      checkDuelEnd();
      break;
    }
    case "attack-hero": {
      const r = attack(duel, "player", app.selection.attacker, "hero");
      if (r.ok) { say("Serangan langsung ke pedagang lawan!"); beep(262, 0.12, "square"); }
      app.selection.attacker = null;
      draw();
      checkDuelEnd();
      break;
    }
    case "buy-market": {
      const r = buyCard(duel, "player", Number(arg));
      if (r.ok) { say(`Dibeli: ${CARDS[r.id].n} ${CARDS[r.id].w} seharga ${r.price} koin.`); beep(587); }
      else say(r.why === "koin kurang" ? "Koin kurang — jual kartu dulu." : "Tidak bisa membeli sekarang.");
      draw(); break;
    }
    case "end-turn":
      if (duel && duel.active === "player" && !duel.winner) {
        endTurn(duel, "player");
        draw();
        runEnemyTurn();
      }
      break;
    default:
      break;
  }
}

root.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  onAction(el.dataset.action, el.dataset.arg);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { app.gearOpen = false; draw(); }
  if (event.key === "Enter" && app.screen === "duel") onAction("end-turn");
  if (event.key >= "1" && event.key <= "7" && app.screen === "duel") {
    const i = Number(event.key) - 1;
    if (app.duel && app.duel.player.hand[i] !== undefined) onAction("pick-hand", String(i));
  }
});

// --- deterministic screenshot states ---------------------------------------
function setupShot(kind) {
  app.save = freshSave();
  app.save.beaten = 5;
  app.save.coins = 14;
  app.save.owned = [...starterOwned(),
    cardId("Lada Hitam", "Bubuk"), cardId("Kayu Manis", "Segar"), cardId("Cengkeh", "Kering"),
    cardId("Daun Jeruk", "Segar"), cardId("Kopi", "Bubuk"), cardId("Santan", "Segar")];
  if (kind === "title") {
    app.screen = "title";
    draw();
    return;
  }
  startDuel(20261218);
  const duel = app.duel;
  // Compose a rich mid-duel directly: full boards on both sides, a stocked
  // hand, moved market prices, mid-range HP. The state is composed, not
  // simulated through exchanges, so no counter-attack can empty a board
  // slot before the shutter — what is composed here is what is shot.
  const place = (side, slotIndex, name, form, hp) => {
    const id = cardId(name, form);
    side.board[slotIndex] = {
      id, atk: CARDS[id].a, hp: hp === undefined ? CARDS[id].h : hp,
      maxHp: CARDS[id].h, ready: true, struck: false,
    };
    return id;
  };
  const used = [];
  // Enemy board: three living cards from Bang Ucok's own deck spices.
  used.push(place(duel.enemy, 0, "Cabai Merah", "Segar", 3));
  used.push(place(duel.enemy, 1, "Andaliman", "Segar", 5));
  used.push(place(duel.enemy, 2, "Sirih", "Segar", 4));
  // Player board: three living cards from the shot save's owned extras.
  used.push(place(duel.player, 0, "Cengkeh", "Kering", 4));
  used.push(place(duel.player, 1, "Kayu Manis", "Segar", 5));
  used.push(place(duel.player, 2, "Lada Hitam", "Bubuk", 2));
  duel.player.hand = [
    cardId("Kunyit", "Segar"), cardId("Cabai Rawit", "Bubuk"),
    cardId("Daun Salam", "Segar"), cardId("Gula Aren", "Segar"),
    cardId("Kemiri", "Kering"),
  ];
  duel.enemy.hand = [
    cardId("Jahe", "Segar"), cardId("Merica", "Kering"),
    cardId("Temulawak", "Segar"), cardId("Pinang", "Segar"),
  ];
  used.push(...duel.player.hand, ...duel.enemy.hand);
  duel.player.deck = duel.player.deck.filter((id) => !used.includes(id));
  duel.enemy.deck = duel.enemy.deck.filter((id) => !used.includes(id));
  // Market row: three treasures with moved prices — up, down, up.
  duel.market.row = [
    { id: cardId("Pala Banda", "Kering"), price: 14, base: 12, trend: 2 },
    { id: cardId("Vanili", "Segar"), price: 10, base: 12, trend: -2 },
    { id: cardId("Bunga Lawang", "Segar"), price: 8, base: 7, trend: 1 },
  ];
  duel.market.turn = 5;
  duel.round = 6;
  duel.active = "player";
  duel.player.hp = 14; duel.player.maxMana = 6; duel.player.mana = 3; duel.player.coins = 7;
  duel.enemy.hp = 15; duel.enemy.maxMana = 6; duel.enemy.mana = 1; duel.enemy.coins = 5;
  if (kind === "duel") {
    app.selection.attacker = 0;
    say("Pasar bergerak! Jual saat harga naik, beli saat turun.");
    draw();
    return;
  }
  if (kind === "win") {
    duel.enemy.hp = 0;
    duel.winner = "player";
    checkDuelEnd();
    return;
  }
  if (kind === "lose") {
    duel.player.hp = 0;
    duel.winner = "enemy";
    checkDuelEnd();
  }
}

if (shot) setupShot(shot);
else draw();
