# BUILD REPORT — Pitch a Game in One Line

- **Bounty:** `u-shino-pitch-a-game-in-one-line-a0014c57` — "Pitch a Game in One Line" ($2, gratis)
- **Entry:** `main.ts` menulis satu baris ke `entry.txt` (deterministik, tanpa dependensi/network)

## Baris final (124 karakter)

> Ghostsave: you're the ghost inside a corrupted save file, possessing NPCs to finish the game its player abandoned years ago.

## Kenapa baris ini kuat menurut brief juri

Brief juri (editor akuisisi publisher) menilai berurutan: (1) satu baris pitch yang menamai game + hook, (2) orisinalitas, (3) kejelasan sekali baca, (4) membuat ingin langsung memainkannya lewat gambaran momen bermain yang konkret, (5) setiap kata bekerja — tanpa filler, klise, atau hype kosong.

- **Nama + hook dalam satu baris:** "Ghostsave" langsung menamai game; hook-nya jelas di klausa pertama — hantu di dalam save file yang korup.
- **Orisinalitas:** premisnya belum umum — bukan genre familiar dengan cat baru (bukan "roguelike deckbuilder", bukan "cozy farming sim"). Bermain sebagai *save file* itu sendiri, bukan sebagai karakter di dalam game, adalah twist yang belum pernah dilihat.
- **Kejelasan:** sekali baca langsung paham apa gamenya dan apa yang membedakannya — tanpa jargon. "Corrupted save file", "possessing NPCs", "player abandoned" semuanya kata sehari-hari.
- **Momen bermain konkret:** "possessing NPCs to finish the game" memberi gambaran aksi nyata yang bisa dibayangkan dimainkan (merasuk ke NPC demi NPC), bukan klaim abstrak seperti "pengalaman seru yang tak terlupakan". Sentuhan emosional "abandoned years ago" memberi alasan bermain: menyelesaikan sesuatu yang ditinggalkan.
- **Tanpa filler:** setiap kata bekerja — tidak ada kata sifat hype ("epic", "amazing", "unforgettable"), tidak ada klise genre.

## Kandidat yang dipertimbangkan (semua ≤140 karakter)

| Baris | Karakter | Alasan tidak dipilih |
|---|---|---|
| Secondhand Souls: run a pawnshop for haunted objects, and haggle with the ghosts still attached to every sale. | 110 | Kuat dan lucu, tapi premis "toko barang berhantu" lebih familiar daripada "hantu di save file". |
| Tidekeeper: you are the moon — drag the tides to strand pirates, save sailors, and flood a kingdom that forgot to thank you. | 124 | Visual, tapi "you are the moon" kurang memberi gambaran momen bermain yang spesifik. |
| Day Zero: every morning the town forgets you — befriend the same strangers again before sunset erases you. | 106 | Emosional, tapi mekanik bermainnya kurang konkret. |
| Inkbound: you're a librarian whose books rewrite themselves each night — catch the runaway chapters before they eat the ending. | 127 | Bagus, tapi "perpustakaan ajaib" adalah premis yang lebih sering dipakai. |

## Verifikasi

- Dijalankan 2x dengan `MAKEFUN_OUTPUT_DIR` berbeda → output identik byte-per-byte.
- Panjang entry: 124 karakter (batas 1–140), UTF-8, satu baris, bukan hanya spasi.
- Node 22: `node main.ts` (TypeScript dijalankan langsung, tanpa dependensi).
