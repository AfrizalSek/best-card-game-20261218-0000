// effects.js — the 8 named spice effects. Each one is a real mechanic,
// shown on the card as a big badge and resolved by the duel engine.

export const EFFECTS = {
  Pedas: {
    label: "PEDAS",
    color: "#e23b2e",
    text: "Serangan menembus 1 kerusakan ke pedagang lawan.",
    kind: "pierce",
  },
  Panas: {
    label: "PANAS",
    color: "#f2762e",
    text: "Serangan pertama kartu ini +2 kerusakan.",
    kind: "first-strike",
  },
  Segar: {
    label: "SEGAR",
    color: "#37b24d",
    text: "Saat dimainkan, pulihkan 2 nyawa pedagangmu.",
    kind: "heal-on-play",
  },
  Wangi: {
    label: "WANGI",
    color: "#9775fa",
    text: "Kartu di sebelahnya +1 serangan.",
    kind: "aura-attack",
  },
  Pahit: {
    label: "PAHIT",
    color: "#8a6d3b",
    text: "Penyerang kartu ini ikut kena 1 kerusakan.",
    kind: "thorns",
  },
  Manis: {
    label: "MANIS",
    color: "#f2b705",
    text: "Saat dimainkan, dapat 2 koin pasar.",
    kind: "coins-on-play",
  },
  Asam: {
    label: "ASAM",
    color: "#94c11f",
    text: "Saat dimainkan, serangan kartu lawan terkuat -2.",
    kind: "weaken-on-play",
  },
  Gurih: {
    label: "GURIH",
    color: "#d97706",
    text: "Saat dimainkan, +2 nyawa bila ada kartu lain di mejamu.",
    kind: "grow-on-play",
  },
};

export function effectOf(card) {
  return EFFECTS[card.e];
}

export function effectNames() {
  return Object.keys(EFFECTS);
}
