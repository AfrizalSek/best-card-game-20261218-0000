// KARTU REMPAH — Duel Dagang Nusantara
// cards.js — the full card catalogue: 60 Indonesian spices, each in 3 forms
// (Segar = fresh, Kering = dried, Bubuk = ground) = 180 distinct cards.
// Every card is an explicit literal below. Fields:
//   n name, w form, f art family, r rarity, c mana cost, a attack, h health,
//   e named effect (see effects.js), p base market price in coins.
// Forms differ for real: Segar carries +1 health, Kering costs 1 less mana,
// Bubuk hits +1 attack with -1 health and sells for 1 more coin.

export const FORMS = ["Segar", "Kering", "Bubuk"];
export const RARITIES = ["Umum", "Langka", "Super Langka", "Legenda"];

export const CARDS = [
  // ---- Cabai & lada: the hot opening of every market stall ----
  { n: "Cabai Rawit", w: "Segar", f: "cabai", r: "Umum", c: 1, a: 2, h: 3, e: "Pedas", p: 2 },
  { n: "Cabai Rawit", w: "Kering", f: "cabai", r: "Umum", c: 1, a: 2, h: 2, e: "Pedas", p: 2 },
  { n: "Cabai Rawit", w: "Bubuk", f: "cabai", r: "Umum", c: 1, a: 3, h: 1, e: "Pedas", p: 3 },
  { n: "Cabai Merah", w: "Segar", f: "cabai", r: "Umum", c: 2, a: 2, h: 4, e: "Pedas", p: 2 },
  { n: "Cabai Merah", w: "Kering", f: "cabai", r: "Umum", c: 1, a: 2, h: 3, e: "Pedas", p: 2 },
  { n: "Cabai Merah", w: "Bubuk", f: "cabai", r: "Umum", c: 2, a: 3, h: 2, e: "Pedas", p: 3 },
  { n: "Lada Hitam", w: "Segar", f: "biji", r: "Langka", c: 3, a: 3, h: 5, e: "Panas", p: 4 },
  { n: "Lada Hitam", w: "Kering", f: "biji", r: "Langka", c: 2, a: 3, h: 4, e: "Panas", p: 4 },
  { n: "Lada Hitam", w: "Bubuk", f: "biji", r: "Langka", c: 3, a: 4, h: 3, e: "Panas", p: 5 },
  { n: "Lada Putih", w: "Segar", f: "biji", r: "Langka", c: 3, a: 2, h: 5, e: "Panas", p: 4 },
  { n: "Lada Putih", w: "Kering", f: "biji", r: "Langka", c: 2, a: 2, h: 4, e: "Panas", p: 4 },
  { n: "Lada Putih", w: "Bubuk", f: "biji", r: "Langka", c: 3, a: 3, h: 3, e: "Panas", p: 5 },
  { n: "Lada Hijau", w: "Segar", f: "biji", r: "Umum", c: 1, a: 1, h: 3, e: "Segar", p: 2 },
  { n: "Lada Hijau", w: "Kering", f: "biji", r: "Umum", c: 1, a: 1, h: 2, e: "Segar", p: 2 },
  { n: "Lada Hijau", w: "Bubuk", f: "biji", r: "Umum", c: 1, a: 2, h: 1, e: "Segar", p: 3 },
  { n: "Merica", w: "Segar", f: "biji", r: "Umum", c: 2, a: 2, h: 3, e: "Panas", p: 2 },
  { n: "Merica", w: "Kering", f: "biji", r: "Umum", c: 1, a: 2, h: 2, e: "Panas", p: 2 },
  { n: "Merica", w: "Bubuk", f: "biji", r: "Umum", c: 2, a: 3, h: 1, e: "Panas", p: 3 },
  // ---- Pala Banda: the legendary nutmeg of the Banda Islands ----
  { n: "Pala Banda", w: "Segar", f: "biji", r: "Legenda", c: 6, a: 6, h: 9, e: "Wangi", p: 12 },
  { n: "Pala Banda", w: "Kering", f: "biji", r: "Legenda", c: 5, a: 6, h: 8, e: "Wangi", p: 12 },
  { n: "Pala Banda", w: "Bubuk", f: "biji", r: "Legenda", c: 6, a: 7, h: 7, e: "Wangi", p: 13 },
  { n: "Fuli", w: "Segar", f: "bunga", r: "Super Langka", c: 4, a: 4, h: 6, e: "Wangi", p: 7 },
  { n: "Fuli", w: "Kering", f: "bunga", r: "Super Langka", c: 3, a: 4, h: 5, e: "Wangi", p: 7 },
  { n: "Fuli", w: "Bubuk", f: "bunga", r: "Super Langka", c: 4, a: 5, h: 4, e: "Wangi", p: 8 },
  { n: "Cengkeh", w: "Segar", f: "bunga", r: "Super Langka", c: 4, a: 5, h: 5, e: "Panas", p: 7 },
  { n: "Cengkeh", w: "Kering", f: "bunga", r: "Super Langka", c: 3, a: 5, h: 4, e: "Panas", p: 7 },
  { n: "Cengkeh", w: "Bubuk", f: "bunga", r: "Super Langka", c: 4, a: 6, h: 3, e: "Panas", p: 8 },
  { n: "Cengkeh Putih", w: "Segar", f: "bunga", r: "Langka", c: 3, a: 3, h: 4, e: "Wangi", p: 4 },
  { n: "Cengkeh Putih", w: "Kering", f: "bunga", r: "Langka", c: 2, a: 3, h: 3, e: "Wangi", p: 4 },
  { n: "Cengkeh Putih", w: "Bubuk", f: "bunga", r: "Langka", c: 3, a: 4, h: 2, e: "Wangi", p: 5 },
  { n: "Kayu Manis", w: "Segar", f: "kulit", r: "Langka", c: 3, a: 2, h: 5, e: "Manis", p: 4 },
  { n: "Kayu Manis", w: "Kering", f: "kulit", r: "Langka", c: 2, a: 2, h: 4, e: "Manis", p: 4 },
  { n: "Kayu Manis", w: "Bubuk", f: "kulit", r: "Langka", c: 3, a: 3, h: 3, e: "Manis", p: 5 },
  { n: "Kapulaga", w: "Segar", f: "biji", r: "Super Langka", c: 4, a: 3, h: 6, e: "Wangi", p: 7 },
  { n: "Kapulaga", w: "Kering", f: "biji", r: "Super Langka", c: 3, a: 3, h: 5, e: "Wangi", p: 7 },
  { n: "Kapulaga", w: "Bubuk", f: "biji", r: "Super Langka", c: 4, a: 4, h: 4, e: "Wangi", p: 8 },
  // ---- Akar & rimpang: kunyit, jahe, lengkuas ----
  { n: "Kunyit", w: "Segar", f: "akar", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Kunyit", w: "Kering", f: "akar", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Kunyit", w: "Bubuk", f: "akar", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Jahe", w: "Segar", f: "akar", r: "Umum", c: 2, a: 2, h: 3, e: "Panas", p: 2 },
  { n: "Jahe", w: "Kering", f: "akar", r: "Umum", c: 1, a: 2, h: 2, e: "Panas", p: 2 },
  { n: "Jahe", w: "Bubuk", f: "akar", r: "Umum", c: 2, a: 3, h: 1, e: "Panas", p: 3 },
  { n: "Lengkuas", w: "Segar", f: "akar", r: "Umum", c: 2, a: 1, h: 5, e: "Gurih", p: 2 },
  { n: "Lengkuas", w: "Kering", f: "akar", r: "Umum", c: 1, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Lengkuas", w: "Bubuk", f: "akar", r: "Umum", c: 2, a: 2, h: 3, e: "Gurih", p: 3 },
  { n: "Lengkuas Merah", w: "Segar", f: "akar", r: "Langka", c: 3, a: 3, h: 4, e: "Pedas", p: 4 },
  { n: "Lengkuas Merah", w: "Kering", f: "akar", r: "Langka", c: 2, a: 3, h: 3, e: "Pedas", p: 4 },
  { n: "Lengkuas Merah", w: "Bubuk", f: "akar", r: "Langka", c: 3, a: 4, h: 2, e: "Pedas", p: 5 },
  { n: "Kencur", w: "Segar", f: "akar", r: "Umum", c: 1, a: 1, h: 3, e: "Segar", p: 2 },
  { n: "Kencur", w: "Kering", f: "akar", r: "Umum", c: 1, a: 1, h: 2, e: "Segar", p: 2 },
  { n: "Kencur", w: "Bubuk", f: "akar", r: "Umum", c: 1, a: 2, h: 1, e: "Segar", p: 3 },
  { n: "Temulawak", w: "Segar", f: "akar", r: "Langka", c: 3, a: 2, h: 5, e: "Pahit", p: 4 },
  { n: "Temulawak", w: "Kering", f: "akar", r: "Langka", c: 2, a: 2, h: 4, e: "Pahit", p: 4 },
  { n: "Temulawak", w: "Bubuk", f: "akar", r: "Langka", c: 3, a: 3, h: 3, e: "Pahit", p: 5 },
  { n: "Temu Kunci", w: "Segar", f: "akar", r: "Umum", c: 2, a: 1, h: 4, e: "Pahit", p: 2 },
  { n: "Temu Kunci", w: "Kering", f: "akar", r: "Umum", c: 1, a: 1, h: 3, e: "Pahit", p: 2 },
  { n: "Temu Kunci", w: "Bubuk", f: "akar", r: "Umum", c: 2, a: 2, h: 2, e: "Pahit", p: 3 },
  { n: "Kunir Putih", w: "Segar", f: "akar", r: "Langka", c: 3, a: 2, h: 5, e: "Segar", p: 4 },
  { n: "Kunir Putih", w: "Kering", f: "akar", r: "Langka", c: 2, a: 2, h: 4, e: "Segar", p: 4 },
  { n: "Kunir Putih", w: "Bubuk", f: "akar", r: "Langka", c: 3, a: 3, h: 3, e: "Segar", p: 5 },
  // ---- Daun-daunan: serai, salam, jeruk, pandan ----
  { n: "Serai", w: "Segar", f: "daun", r: "Umum", c: 1, a: 1, h: 3, e: "Segar", p: 2 },
  { n: "Serai", w: "Kering", f: "daun", r: "Umum", c: 1, a: 1, h: 2, e: "Segar", p: 2 },
  { n: "Serai", w: "Bubuk", f: "daun", r: "Umum", c: 1, a: 2, h: 1, e: "Segar", p: 3 },
  { n: "Sereh Wangi", w: "Segar", f: "daun", r: "Langka", c: 3, a: 2, h: 4, e: "Wangi", p: 4 },
  { n: "Sereh Wangi", w: "Kering", f: "daun", r: "Langka", c: 2, a: 2, h: 3, e: "Wangi", p: 4 },
  { n: "Sereh Wangi", w: "Bubuk", f: "daun", r: "Langka", c: 3, a: 3, h: 2, e: "Wangi", p: 5 },
  { n: "Daun Salam", w: "Segar", f: "daun", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Daun Salam", w: "Kering", f: "daun", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Daun Salam", w: "Bubuk", f: "daun", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Daun Jeruk", w: "Segar", f: "daun", r: "Umum", c: 2, a: 2, h: 3, e: "Asam", p: 2 },
  { n: "Daun Jeruk", w: "Kering", f: "daun", r: "Umum", c: 1, a: 2, h: 2, e: "Asam", p: 2 },
  { n: "Daun Jeruk", w: "Bubuk", f: "daun", r: "Umum", c: 2, a: 3, h: 1, e: "Asam", p: 3 },
  { n: "Daun Pandan", w: "Segar", f: "daun", r: "Umum", c: 2, a: 1, h: 4, e: "Wangi", p: 2 },
  { n: "Daun Pandan", w: "Kering", f: "daun", r: "Umum", c: 1, a: 1, h: 3, e: "Wangi", p: 2 },
  { n: "Daun Pandan", w: "Bubuk", f: "daun", r: "Umum", c: 2, a: 2, h: 2, e: "Wangi", p: 3 },
  { n: "Daun Kari", w: "Segar", f: "daun", r: "Langka", c: 3, a: 3, h: 4, e: "Gurih", p: 4 },
  { n: "Daun Kari", w: "Kering", f: "daun", r: "Langka", c: 2, a: 3, h: 3, e: "Gurih", p: 4 },
  { n: "Daun Kari", w: "Bubuk", f: "daun", r: "Langka", c: 3, a: 4, h: 2, e: "Gurih", p: 5 },
  { n: "Daun Kunyit", w: "Segar", f: "daun", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Daun Kunyit", w: "Kering", f: "daun", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Daun Kunyit", w: "Bubuk", f: "daun", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Kemangi", w: "Segar", f: "daun", r: "Umum", c: 1, a: 2, h: 2, e: "Segar", p: 2 },
  { n: "Kemangi", w: "Kering", f: "daun", r: "Umum", c: 1, a: 2, h: 1, e: "Segar", p: 2 },
  { n: "Kemangi", w: "Bubuk", f: "daun", r: "Umum", c: 1, a: 3, h: 1, e: "Segar", p: 3 },
  { n: "Sirih", w: "Segar", f: "daun", r: "Langka", c: 3, a: 2, h: 5, e: "Pahit", p: 4 },
  { n: "Sirih", w: "Kering", f: "daun", r: "Langka", c: 2, a: 2, h: 4, e: "Pahit", p: 4 },
  { n: "Sirih", w: "Bubuk", f: "daun", r: "Langka", c: 3, a: 3, h: 3, e: "Pahit", p: 5 },
  // ---- Biji kering: kemiri, ketumbar, jintan, adas ----
  { n: "Kemiri", w: "Segar", f: "biji", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Kemiri", w: "Kering", f: "biji", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Kemiri", w: "Bubuk", f: "biji", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Ketumbar", w: "Segar", f: "biji", r: "Umum", c: 1, a: 1, h: 3, e: "Wangi", p: 2 },
  { n: "Ketumbar", w: "Kering", f: "biji", r: "Umum", c: 1, a: 1, h: 2, e: "Wangi", p: 2 },
  { n: "Ketumbar", w: "Bubuk", f: "biji", r: "Umum", c: 1, a: 2, h: 1, e: "Wangi", p: 3 },
  { n: "Jintan", w: "Segar", f: "biji", r: "Langka", c: 3, a: 3, h: 4, e: "Pahit", p: 4 },
  { n: "Jintan", w: "Kering", f: "biji", r: "Langka", c: 2, a: 3, h: 3, e: "Pahit", p: 4 },
  { n: "Jintan", w: "Bubuk", f: "biji", r: "Langka", c: 3, a: 4, h: 2, e: "Pahit", p: 5 },
  { n: "Adas", w: "Segar", f: "biji", r: "Langka", c: 3, a: 2, h: 4, e: "Manis", p: 4 },
  { n: "Adas", w: "Kering", f: "biji", r: "Langka", c: 2, a: 2, h: 3, e: "Manis", p: 4 },
  { n: "Adas", w: "Bubuk", f: "biji", r: "Langka", c: 3, a: 3, h: 2, e: "Manis", p: 5 },
  // ---- Bintang & vanili: the harbour's most guarded cargo ----
  { n: "Bunga Lawang", w: "Segar", f: "bunga", r: "Super Langka", c: 4, a: 4, h: 6, e: "Wangi", p: 7 },
  { n: "Bunga Lawang", w: "Kering", f: "bunga", r: "Super Langka", c: 3, a: 4, h: 5, e: "Wangi", p: 7 },
  { n: "Bunga Lawang", w: "Bubuk", f: "bunga", r: "Super Langka", c: 4, a: 5, h: 4, e: "Wangi", p: 8 },
  { n: "Vanili", w: "Segar", f: "buah", r: "Legenda", c: 6, a: 5, h: 9, e: "Manis", p: 12 },
  { n: "Vanili", w: "Kering", f: "buah", r: "Legenda", c: 5, a: 5, h: 8, e: "Manis", p: 12 },
  { n: "Vanili", w: "Bubuk", f: "buah", r: "Legenda", c: 6, a: 6, h: 7, e: "Manis", p: 13 },
  { n: "Andaliman", w: "Segar", f: "biji", r: "Super Langka", c: 5, a: 5, h: 5, e: "Pedas", p: 7 },
  { n: "Andaliman", w: "Kering", f: "biji", r: "Super Langka", c: 4, a: 5, h: 4, e: "Pedas", p: 7 },
  { n: "Andaliman", w: "Bubuk", f: "biji", r: "Super Langka", c: 5, a: 6, h: 3, e: "Pedas", p: 8 },
  // ---- Buah & pemanis: asam jawa, gula aren, gula kelapa ----
  { n: "Asam Jawa", w: "Segar", f: "buah", r: "Umum", c: 2, a: 2, h: 3, e: "Asam", p: 2 },
  { n: "Asam Jawa", w: "Kering", f: "buah", r: "Umum", c: 1, a: 2, h: 2, e: "Asam", p: 2 },
  { n: "Asam Jawa", w: "Bubuk", f: "buah", r: "Umum", c: 2, a: 3, h: 1, e: "Asam", p: 3 },
  { n: "Gula Aren", w: "Segar", f: "buah", r: "Umum", c: 2, a: 1, h: 4, e: "Manis", p: 2 },
  { n: "Gula Aren", w: "Kering", f: "buah", r: "Umum", c: 1, a: 1, h: 3, e: "Manis", p: 2 },
  { n: "Gula Aren", w: "Bubuk", f: "buah", r: "Umum", c: 2, a: 2, h: 2, e: "Manis", p: 3 },
  { n: "Gula Kelapa", w: "Segar", f: "buah", r: "Umum", c: 2, a: 1, h: 4, e: "Manis", p: 2 },
  { n: "Gula Kelapa", w: "Kering", f: "buah", r: "Umum", c: 1, a: 1, h: 3, e: "Manis", p: 2 },
  { n: "Gula Kelapa", w: "Bubuk", f: "buah", r: "Umum", c: 2, a: 2, h: 2, e: "Manis", p: 3 },
  { n: "Kopi", w: "Segar", f: "biji", r: "Langka", c: 3, a: 3, h: 4, e: "Pahit", p: 4 },
  { n: "Kopi", w: "Kering", f: "biji", r: "Langka", c: 2, a: 3, h: 3, e: "Pahit", p: 4 },
  { n: "Kopi", w: "Bubuk", f: "biji", r: "Langka", c: 3, a: 4, h: 2, e: "Pahit", p: 5 },
  { n: "Teh", w: "Segar", f: "daun", r: "Umum", c: 1, a: 1, h: 3, e: "Segar", p: 2 },
  { n: "Teh", w: "Kering", f: "daun", r: "Umum", c: 1, a: 1, h: 2, e: "Segar", p: 2 },
  { n: "Teh", w: "Bubuk", f: "daun", r: "Umum", c: 1, a: 2, h: 1, e: "Segar", p: 3 },
  // ---- Umbi dapur: bawang merah, bawang putih ----
  { n: "Bawang Merah", w: "Segar", f: "umbi", r: "Umum", c: 2, a: 2, h: 3, e: "Gurih", p: 2 },
  { n: "Bawang Merah", w: "Kering", f: "umbi", r: "Umum", c: 1, a: 2, h: 2, e: "Gurih", p: 2 },
  { n: "Bawang Merah", w: "Bubuk", f: "umbi", r: "Umum", c: 2, a: 3, h: 1, e: "Gurih", p: 3 },
  { n: "Bawang Putih", w: "Segar", f: "umbi", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Bawang Putih", w: "Kering", f: "umbi", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Bawang Putih", w: "Bubuk", f: "umbi", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  // ---- Kulit & akar langka: secang, akar wangi, gambir ----
  { n: "Kayu Secang", w: "Segar", f: "kulit", r: "Langka", c: 3, a: 2, h: 5, e: "Pahit", p: 4 },
  { n: "Kayu Secang", w: "Kering", f: "kulit", r: "Langka", c: 2, a: 2, h: 4, e: "Pahit", p: 4 },
  { n: "Kayu Secang", w: "Bubuk", f: "kulit", r: "Langka", c: 3, a: 3, h: 3, e: "Pahit", p: 5 },
  { n: "Akar Wangi", w: "Segar", f: "akar", r: "Super Langka", c: 4, a: 3, h: 7, e: "Wangi", p: 7 },
  { n: "Akar Wangi", w: "Kering", f: "akar", r: "Super Langka", c: 3, a: 3, h: 6, e: "Wangi", p: 7 },
  { n: "Akar Wangi", w: "Bubuk", f: "akar", r: "Super Langka", c: 4, a: 4, h: 5, e: "Wangi", p: 8 },
  { n: "Gambir", w: "Segar", f: "kulit", r: "Langka", c: 3, a: 3, h: 4, e: "Pahit", p: 4 },
  { n: "Gambir", w: "Kering", f: "kulit", r: "Langka", c: 2, a: 3, h: 3, e: "Pahit", p: 4 },
  { n: "Gambir", w: "Bubuk", f: "kulit", r: "Langka", c: 3, a: 4, h: 2, e: "Pahit", p: 5 },
  { n: "Pinang", w: "Segar", f: "buah", r: "Langka", c: 3, a: 3, h: 4, e: "Pahit", p: 4 },
  { n: "Pinang", w: "Kering", f: "buah", r: "Langka", c: 2, a: 3, h: 3, e: "Pahit", p: 4 },
  { n: "Pinang", w: "Bubuk", f: "buah", r: "Langka", c: 3, a: 4, h: 2, e: "Pahit", p: 5 },
  { n: "Kapur Sirih", w: "Segar", f: "umbi", r: "Umum", c: 1, a: 1, h: 3, e: "Asam", p: 2 },
  { n: "Kapur Sirih", w: "Kering", f: "umbi", r: "Umum", c: 1, a: 1, h: 2, e: "Asam", p: 2 },
  { n: "Kapur Sirih", w: "Bubuk", f: "umbi", r: "Umum", c: 1, a: 2, h: 1, e: "Asam", p: 3 },
  { n: "Tembakau", w: "Segar", f: "daun", r: "Super Langka", c: 5, a: 4, h: 6, e: "Pahit", p: 7 },
  { n: "Tembakau", w: "Kering", f: "daun", r: "Super Langka", c: 4, a: 4, h: 5, e: "Pahit", p: 7 },
  { n: "Tembakau", w: "Bubuk", f: "daun", r: "Super Langka", c: 5, a: 5, h: 4, e: "Pahit", p: 8 },
  // ---- Kelapa & fermentasi: santan, terasi, petis, tauco ----
  { n: "Kelapa", w: "Segar", f: "buah", r: "Umum", c: 2, a: 1, h: 5, e: "Gurih", p: 2 },
  { n: "Kelapa", w: "Kering", f: "buah", r: "Umum", c: 1, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Kelapa", w: "Bubuk", f: "buah", r: "Umum", c: 2, a: 2, h: 3, e: "Gurih", p: 3 },
  { n: "Santan", w: "Segar", f: "buah", r: "Langka", c: 3, a: 2, h: 5, e: "Gurih", p: 4 },
  { n: "Santan", w: "Kering", f: "buah", r: "Langka", c: 2, a: 2, h: 4, e: "Gurih", p: 4 },
  { n: "Santan", w: "Bubuk", f: "buah", r: "Langka", c: 3, a: 3, h: 3, e: "Gurih", p: 5 },
  { n: "Terasi", w: "Segar", f: "umbi", r: "Langka", c: 3, a: 3, h: 4, e: "Gurih", p: 4 },
  { n: "Terasi", w: "Kering", f: "umbi", r: "Langka", c: 2, a: 3, h: 3, e: "Gurih", p: 4 },
  { n: "Terasi", w: "Bubuk", f: "umbi", r: "Langka", c: 3, a: 4, h: 2, e: "Gurih", p: 5 },
  { n: "Petis", w: "Segar", f: "umbi", r: "Langka", c: 3, a: 2, h: 5, e: "Gurih", p: 4 },
  { n: "Petis", w: "Kering", f: "umbi", r: "Langka", c: 2, a: 2, h: 4, e: "Gurih", p: 4 },
  { n: "Petis", w: "Bubuk", f: "umbi", r: "Langka", c: 3, a: 3, h: 3, e: "Gurih", p: 5 },
  { n: "Tauco", w: "Segar", f: "biji", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Tauco", w: "Kering", f: "biji", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Tauco", w: "Bubuk", f: "biji", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Kecap", w: "Segar", f: "buah", r: "Umum", c: 2, a: 2, h: 3, e: "Manis", p: 2 },
  { n: "Kecap", w: "Kering", f: "buah", r: "Umum", c: 1, a: 2, h: 2, e: "Manis", p: 2 },
  { n: "Kecap", w: "Bubuk", f: "buah", r: "Umum", c: 2, a: 3, h: 1, e: "Manis", p: 3 },
  // ---- Penutup pasar: garam laut, minyak kelapa, beras merah, sagu ----
  { n: "Garam Laut", w: "Segar", f: "umbi", r: "Umum", c: 1, a: 1, h: 3, e: "Asam", p: 2 },
  { n: "Garam Laut", w: "Kering", f: "umbi", r: "Umum", c: 1, a: 1, h: 2, e: "Asam", p: 2 },
  { n: "Garam Laut", w: "Bubuk", f: "umbi", r: "Umum", c: 1, a: 2, h: 1, e: "Asam", p: 3 },
  { n: "Minyak Kelapa", w: "Segar", f: "buah", r: "Langka", c: 3, a: 2, h: 5, e: "Segar", p: 4 },
  { n: "Minyak Kelapa", w: "Kering", f: "buah", r: "Langka", c: 2, a: 2, h: 4, e: "Segar", p: 4 },
  { n: "Minyak Kelapa", w: "Bubuk", f: "buah", r: "Langka", c: 3, a: 3, h: 3, e: "Segar", p: 5 },
  { n: "Beras Merah", w: "Segar", f: "biji", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Beras Merah", w: "Kering", f: "biji", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Beras Merah", w: "Bubuk", f: "biji", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Sagu", w: "Segar", f: "umbi", r: "Umum", c: 2, a: 1, h: 4, e: "Gurih", p: 2 },
  { n: "Sagu", w: "Kering", f: "umbi", r: "Umum", c: 1, a: 1, h: 3, e: "Gurih", p: 2 },
  { n: "Sagu", w: "Bubuk", f: "umbi", r: "Umum", c: 2, a: 2, h: 2, e: "Gurih", p: 3 },
  { n: "Pala Muda", w: "Segar", f: "biji", r: "Super Langka", c: 4, a: 4, h: 6, e: "Manis", p: 7 },
  { n: "Pala Muda", w: "Kering", f: "biji", r: "Super Langka", c: 3, a: 4, h: 5, e: "Manis", p: 7 },
  { n: "Pala Muda", w: "Bubuk", f: "biji", r: "Super Langka", c: 4, a: 5, h: 4, e: "Manis", p: 8 },
];

// Lookup helpers ------------------------------------------------------------

export function cardById(id) {
  return CARDS[id];
}

export function cardId(name, form) {
  return CARDS.findIndex((c) => c.n === name && c.w === form);
}

export function cardsOfRarity(rarity) {
  return CARDS.filter((c) => c.r === rarity);
}

export function spiceNames() {
  return [...new Set(CARDS.map((c) => c.n))];
}

export function countByRarity() {
  const out = {};
  for (const r of RARITIES) out[r] = cardsOfRarity(r).length;
  return out;
}
