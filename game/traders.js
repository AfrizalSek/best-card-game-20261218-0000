// traders.js — 12 merchant opponents in 4 market tiers. Each trader has a
// name, a stall, a deck built from named spices, a play style the AI follows,
// and a coin purse for trading on the mid-duel market. Tier 4 holds the three
// Juragan Besar (bosses).

export const TRADERS = [
  // Tier 1 — Pasar Kampung (village market)
  {
    name: "Mak Sari", stall: "Lapak Sayur Kampung", tier: 1, boss: false,
    hp: 16, style: "bertahan", coins: 2, reward: 6,
    deck: ["Kunyit", "Daun Salam", "Bawang Merah", "Serai", "Kemiri", "Cabai Rawit", "Beras Merah", "Sagu", "Daun Kunyit", "Lengkuas"],
    line: "Rempahe seger-seger, Nak. Ayo duel dulu!",
  },
  {
    name: "Pak Dullah", stall: "Gerobak Bumbu Keliling", tier: 1, boss: false,
    hp: 17, style: "agresif", coins: 2, reward: 7,
    deck: ["Jahe", "Cabai Merah", "Merica", "Bawang Putih", "Kemangi", "Daun Jeruk", "Tauco", "Kecap", "Teh", "Kencur"],
    line: "Gerobakku keliling tiga kampung. Kartuku lebih cepat!",
  },
  {
    name: "Bu Tini", stall: "Warung Rempah Sederhana", tier: 1, boss: false,
    hp: 18, style: "dagang", coins: 4, reward: 8,
    deck: ["Gula Aren", "Asam Jawa", "Ketumbar", "Daun Pandan", "Kelapa", "Gula Kelapa", "Lada Hijau", "Kapur Sirih", "Garam Laut", "Temu Kunci"],
    line: "Harga bisa nego, tapi duel tetap duel.",
  },
  // Tier 2 — Pasar Kota (city market)
  {
    name: "Haji Ramli", stall: "Toko Bumbu Barokah", tier: 2, boss: false,
    hp: 20, style: "bertahan", coins: 4, reward: 10,
    deck: ["Lada Hitam", "Kayu Manis", "Jintan", "Kopi", "Sirih", "Temulawak", "Kayu Secang", "Daun Kari", "Santan", "Petis"],
    line: "Toko ini berdiri sejak kakekku. Jangan remehkan stoknya.",
  },
  {
    name: "Nona Liem", stall: "Kedai Rempah Liem", tier: 2, boss: false,
    hp: 21, style: "agresif", coins: 4, reward: 11,
    deck: ["Lengkuas Merah", "Lada Putih", "Terasi", "Gambir", "Pinang", "Adas", "Sereh Wangi", "Kunir Putih", "Cengkeh Putih", "Minyak Kelapa"],
    line: "Kedai Liem tidak pernah kalah tawar. Apalagi duel.",
  },
  {
    name: "Bang Ucok", stall: "Lapak Lada Sumatra", tier: 2, boss: false,
    hp: 22, style: "dagang", coins: 6, reward: 12,
    deck: ["Lada Hitam", "Andaliman", "Kopi", "Cabai Merah", "Lengkuas Merah", "Merica", "Jahe", "Temulawak", "Sirih", "Pinang"],
    line: "Lada Sumatra pedasnya beda. Berani coba?",
  },
  // Tier 3 — Pelabuhan (the harbour)
  {
    name: "Kapten Baruna", stall: "Gudang Pelabuhan Timur", tier: 3, boss: false,
    hp: 24, style: "agresif", coins: 6, reward: 15,
    deck: ["Cengkeh", "Kapulaga", "Bunga Lawang", "Fuli", "Lada Hitam", "Kayu Manis", "Pala Muda", "Andaliman", "Tembakau", "Akar Wangi"],
    line: "Kapalku membawa rempah dari empat penjuru. Stokku tidak ada habisnya.",
  },
  {
    name: "Siti Marwah", stall: "Dermaga Rempah Marwah", tier: 3, boss: false,
    hp: 25, style: "dagang", coins: 9, reward: 16,
    deck: ["Kapulaga", "Bunga Lawang", "Pala Muda", "Cengkeh Putih", "Sereh Wangi", "Adas", "Kayu Manis", "Fuli", "Minyak Kelapa", "Santan"],
    line: "Di dermaga ini, harga bergerak lebih cepat dari ombak.",
  },
  {
    name: "Tuan Verhoeven", stall: "Kantor Dagang Verhoeven", tier: 3, boss: false,
    hp: 26, style: "bertahan", coins: 8, reward: 18,
    deck: ["Pala Banda", "Fuli", "Cengkeh", "Kapulaga", "Akar Wangi", "Tembakau", "Kayu Secang", "Gambir", "Temulawak", "Sirih"],
    line: "Perusahaan kami menguasai separuh pelabuhan. Separuhnya lagi, sebentar lagi.",
  },
  // Tier 4 — Juragan Besar (bosses)
  {
    name: "Juragan Wirya", stall: "Gedung Rempah Wirya", tier: 4, boss: true,
    hp: 30, style: "dagang", coins: 12, reward: 25,
    deck: ["Vanili", "Pala Banda", "Bunga Lawang", "Kapulaga", "Andaliman", "Cengkeh", "Pala Muda", "Fuli", "Akar Wangi", "Tembakau"],
    line: "Aku membeli pasar ini tiga kali. Duel ini hanya formalitas.",
  },
  {
    name: "Nyai Ratna", stall: "Istana Bumbu Ratna", tier: 4, boss: true,
    hp: 32, style: "agresif", coins: 10, reward: 30,
    deck: ["Pala Banda", "Vanili", "Cengkeh", "Andaliman", "Bunga Lawang", "Pala Muda", "Kapulaga", "Fuli", "Lada Hitam", "Lengkuas Merah"],
    line: "Ratna tidak menjual kekalahan. Ratna menjual rempah terbaik.",
  },
  {
    name: "Sang Bandar", stall: "Meja Bandar Terakhir", tier: 4, boss: true,
    hp: 36, style: "dagang", coins: 16, reward: 40,
    deck: ["Vanili", "Pala Banda", "Vanili", "Pala Banda", "Andaliman", "Bunga Lawang", "Cengkeh", "Kapulaga", "Fuli", "Pala Muda"],
    line: "Semua harga di pasar ini aku yang tentukan. Termasuk harga kekalahanmu.",
  },
];

export function traderByIndex(i) {
  return TRADERS[i];
}

export function tierName(tier) {
  return ["", "Pasar Kampung", "Pasar Kota", "Pelabuhan", "Juragan Besar"][tier];
}

export function bossCount() {
  return TRADERS.filter((t) => t.boss).length;
}
