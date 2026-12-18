// art.js — card art: one bold SVG silhouette per spice family (cabai, daun,
// akar, biji, bunga, kulit, buah, umbi), tinted per spice and textured per
// form (Segar fresh sheen, Kering matte, Bubuk speckled). Shapes are drawn
// large so a card reads at thumbnail size; no emoji anywhere.

const FAMILY_PATHS = {
  cabai: "M50 12 C58 8 66 12 68 20 C84 34 88 58 76 78 C64 98 40 104 26 92 C34 96 48 92 56 78 C66 60 62 34 48 22 C46 18 47 14 50 12 Z M50 12 C52 6 58 2 64 3 C60 7 56 11 54 15 Z",
  daun: "M50 6 C74 22 86 46 82 68 C78 90 62 102 44 100 C28 98 16 84 18 64 C20 42 32 18 50 6 Z M50 14 C48 38 46 66 44 92",
  akar: "M38 10 C46 4 58 6 62 16 C66 26 62 34 66 44 C70 54 78 62 74 74 C70 86 56 84 50 74 C44 84 30 86 26 74 C22 62 30 54 34 44 C38 34 34 26 38 16 Z M50 20 C50 34 50 52 50 70",
  biji: "M50 8 C70 14 84 32 84 54 C84 78 68 96 50 96 C32 96 16 78 16 54 C16 32 30 14 50 8 Z M50 18 C50 40 50 64 50 86 M30 34 C38 42 62 42 70 34",
  bunga: "M50 50 m-9 0 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0 M50 8 C58 18 58 32 50 42 C42 32 42 18 50 8 Z M88 34 C78 40 66 40 58 34 C64 24 78 24 88 34 Z M80 76 C68 78 58 72 54 62 C64 56 76 62 80 76 Z M20 76 C24 62 36 56 46 62 C42 72 32 78 20 76 Z M12 34 C22 24 36 24 42 34 C34 40 22 40 12 34 Z",
  kulit: "M28 8 C44 4 58 8 64 18 C58 30 60 44 66 56 C72 68 70 84 58 92 C44 100 26 94 20 80 C26 66 24 50 20 38 C16 24 18 12 28 8 Z M36 18 C32 36 34 58 40 78",
  buah: "M50 22 C58 10 74 8 84 18 C94 28 92 46 86 62 C78 84 64 98 50 98 C36 98 22 84 14 62 C8 46 6 28 16 18 C26 8 42 10 50 22 Z M50 22 C50 14 54 6 62 4 C62 12 58 20 52 24 Z",
  umbi: "M50 14 C66 14 80 28 82 48 C84 70 70 92 52 94 C34 96 18 80 18 56 C18 34 32 14 50 14 Z M34 30 C40 36 60 36 66 30 M30 52 C38 58 62 58 70 52 M38 74 C44 79 56 79 62 74",
};

const SPICE_TINTS = {
  "Cabai Rawit": "#e23b2e", "Cabai Merah": "#c1272d", "Lada Hitam": "#3d3d3d",
  "Lada Putih": "#e8e0cc", "Lada Hijau": "#5da244", "Merica": "#6b4f2a",
  "Pala Banda": "#a9743f", "Fuli": "#d94f30", "Cengkeh": "#7a3b2e",
  "Cengkeh Putih": "#c9a86a", "Kayu Manis": "#9c5a2e", "Kapulaga": "#8fae6b",
  "Kunyit": "#f2a007", "Jahe": "#e3c07f", "Lengkuas": "#d9c9a3",
  "Lengkuas Merah": "#c97b5a", "Kencur": "#e6d3a3", "Temulawak": "#e07b39",
  "Temu Kunci": "#d9b26a", "Kunir Putih": "#efe3c0", "Serai": "#a8c686",
  "Sereh Wangi": "#7fb069", "Daun Salam": "#4c956c", "Daun Jeruk": "#2c6e49",
  "Daun Pandan": "#40916c", "Daun Kari": "#386641", "Daun Kunyit": "#74c69d",
  "Kemangi": "#52b788", "Sirih": "#1b4332", "Kemiri": "#e9d8a6",
  "Ketumbar": "#d4a373", "Jintan": "#9c6644", "Adas": "#b7b327",
  "Bunga Lawang": "#8d5a2b", "Vanili": "#5f4b32", "Andaliman": "#bc4749",
  "Asam Jawa": "#7f4f24", "Gula Aren": "#b08968", "Gula Kelapa": "#c9a227",
  "Kopi": "#4a2c2a", "Teh": "#588157", "Bawang Merah": "#b23a6d",
  "Bawang Putih": "#f1fa8c", "Kayu Secang": "#a41623", "Akar Wangi": "#c8b88a",
  "Gambir": "#6a4c93", "Pinang": "#7a5c3e", "Kapur Sirih": "#f4f1de",
  "Tembakau": "#606c38", "Kelapa": "#8a6d4f", "Santan": "#fefae0",
  "Terasi": "#9d4edd", "Petis": "#5a3e36", "Tauco": "#bc6c25",
  "Kecap": "#3a2618", "Garam Laut": "#edf2f4", "Minyak Kelapa": "#e9c46a",
  "Beras Merah": "#9d0208", "Sagu": "#faedcd", "Pala Muda": "#dda15e",
};

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 0xff) + amt));
  const b = Math.max(0, Math.min(255, (n & 0xff) + amt));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

export function spiceTint(name) {
  return SPICE_TINTS[name] || "#b08968";
}

export function familyPath(family) {
  return FAMILY_PATHS[family] || FAMILY_PATHS.biji;
}

// Inline SVG for one card's artwork, sized by CSS. Form changes the finish:
// Segar gets a bright sheen stroke, Kering a matte edge, Bubuk a speckle.
export function cardArtSvg(card) {
  const tint = spiceTint(card.n);
  const dark = shade(tint, -55);
  const light = shade(tint, 45);
  const path = familyPath(card.f);
  let finish = "";
  if (card.w === "Segar") {
    finish = `<path d="M28 30 C40 18 60 14 74 22" fill="none" stroke="${light}" stroke-width="5" stroke-linecap="round" opacity="0.85"/>`;
  } else if (card.w === "Bubuk") {
    finish = `<circle cx="34" cy="38" r="3.4" fill="${dark}"/><circle cx="58" cy="30" r="2.6" fill="${dark}"/><circle cx="66" cy="56" r="3.2" fill="${dark}"/><circle cx="42" cy="66" r="2.6" fill="${dark}"/><circle cx="52" cy="80" r="3" fill="${dark}"/>`;
  } else {
    finish = `<path d="M30 78 C42 86 58 86 70 78" fill="none" stroke="${dark}" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`;
  }
  return `<svg viewBox="0 0 100 104" class="card-art" aria-hidden="true"><path d="${path}" fill="${tint}" stroke="${dark}" stroke-width="3.5" stroke-linejoin="round"/>${finish}</svg>`;
}

export function familyNames() {
  return Object.keys(FAMILY_PATHS);
}
