# Kartu Rempah — Duel Dagang Nusantara

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/rank/AfrizalSek/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/reward/AfrizalSek/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

**Jual kartumu di tengah duel — pasar bergerak tiap giliran. 180 kartu rempah, 12 pedagang, 3 Juragan Besar, 3 mode.**

Entri untuk [make.fun best-card-game-20261218-0000](https://make.fun/bounty/best-card-game-20261218-0000): game kartu duel dagang berlatar pasar rempah Nusantara. Kalahkan 12 pedagang berurutan — dari Pasar Kampung, Pasar Kota, Pelabuhan, sampai 3 Juragan Besar — sambil berdagang di pasar hidup di tengah meja duel.

## Cara main

- Setiap giliran: mainkan kartu dengan mana, serang kartu lawan (atau pedagangnya bila mejanya kosong), akhiri giliran.
- **Pasar hidup:** tiga kartu terbuka di tengah meja dengan harga yang bergerak tiap giliran. Jual kartu dari tangan jadi koin, beli kartu pasar ke tangan. Mengalahkan kartu lawan memberi 1 koin.
- **180 kartu:** 60 rempah Indonesia × 3 wujud (Segar +1 nyawa, Kering 1 mana lebih murah, Bubuk +1 serangan −1 nyawa). Rarity: Umum, Langka, Super Langka, Legenda.
- **8 efek rempah:** Pedas (tembus 1 ke pedagang), Panas (serangan pertama +2), Segar (pulihkan 2 nyawa), Wangi (tetangga +1 serangan), Pahit (penyerang kena 1), Manis (+2 koin), Asam (serangan lawan terkuat −2), Gurih (+2 nyawa bila ada teman).
- **3 mode:** Mudah, Sedang, Sulit. Toko di luar duel menjual kartu untuk dek dan buku koleksi — buku 180 kartu lengkap = TAMAT.

## Struktur

- `game/cards.js` — katalog 180 kartu (60 rempah × 3 wujud)
- `game/effects.js` — 8 efek rempah
- `game/traders.js` — 12 pedagang lawan, 4 tier pasar
- `game/market.js` — pasar hidup: harga bergerak, jual/beli
- `game/engine.js` — mesin duel (tangan, meja 3 slot, mana, serangan)
- `game/ai.js` — AI pedagang: agresif, bertahan, dagang
- `game/art.js` — art SVG siluet per keluarga rempah
- `game/render.js` — semua layar: judul, duel, menang, kalah, toko, koleksi
- `game/main.js` — alur permainan, input, suara, state screenshot
- `main.ts` — program penyerahan entri (menyalin game + screenshot, menulis dossier)

Jalankan lokal: sajikan folder `game/` dengan server statis apa pun, lalu buka `index.html`. Tanpa jaringan, tanpa build step.

Lisensi: MIT.
