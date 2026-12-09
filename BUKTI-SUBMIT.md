# BUKTI-SUBMIT — Madam Moiselle Perfume v-next

## FINAL LOCK (FASE 2 Gemini, REPLACE atas G2 FASE 1)

> Sunlit Madam Moiselle muse; 30ml jojoba, 3ml oils: Top 4pt: orange, mandarin, bergamot FCF, orange blossom; Heart 3pt: Turkish rose, jasmine, ylang ylang, mimosa; Base 3pt: patchouli, white musk, vanilla, vetiver, tonka, opoponax. Age 14d dark glass, swirl. Patch-test; no eyes.

- Bounty: https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374
- Pot $2, zona berbayar TOP 8 (1st $0.64 / 2nd $0.45 / 3rd $0.31 / 4th $0.22 / 5th $0.15 / 6th $0.11 / 7th $0.07 / 8th $0.05). R2 cutoff 9 Des 23:30 WIB (2026-12-09T16:30:29.333Z).
- Hitungan terverifikasi dari file (python, sesi ini): **278 karakter**, 41 kata, 1 baris, ASCII, tanpa trailing newline (file tepat 278 byte).
- sha256 entry.txt: `28a9a27fec2107abbd37e88195287736b98f61e073757615abf6f97c4a41eb86`
- sha256 main.ts: `0eec92d596440735ddc0eb0243a3f112db3a9b64be6fdd9cfe961dab8068fe82`
- Gate (RULES.txt kit resmi): `/output/entry.txt` UTF-8, 1–280 karakter, bukan hanya whitespace — **LOLOS** (278 kar).

## Cadangan

- Cadangan 1 (E/D, 278 kar): "Madam Moiselle-inspired: 10ml jojoba; 1 drop each skin-safe pre-dilution: orange, mandarin, bergamot FCF, orange blossom; Turkish rose, jasmine, ylang ylang, mimosa; patchouli, white musk, vanilla, vetiver, tonka, opoponax. Citrus dawn. Macerate 14d; patch-test 24h; avoid eyes."
- Cadangan 2 (G2, 280 kar, TIDAK DISARANKAN kecuali terpaksa): "Lush Madam Moiselle echo; 10ml jojoba roller, 20% oils: T(3d ea) orange, mandarin, bergamot FCF, orange blossom; H(2d ea) Turkish rose, jasmine, ylang ylang, mimosa; B(1d ea) patchouli, white musk, vanilla, vetiver, tonka, opoponax. Age 14d dark glass, shake. Patch-test; no eyes."

## Skor / duel FASE 2 (Gemini Neon + Tinggi, 1 prompt — Neon habis setelah respons)

- Skor blind /50 (fidelity/kejelasan/safety/presisi/vividness): G4 **41,0**; G1 40,0; D/E 36,5; G2 31,0.
- Duel: G4 menang atas G1 (41,0 vs 40,0), atas D/E (41,0 vs 36,5), atas G2 (41,0 vs 31,0).
- 3 CACAT FATAL G2 (alasan REPLACE): (1) kontradiksi matematis — 26 tetes ≈ 1,3 ml ≈ 11,5–13%, bukan "20% oils" yang diklaim; (2) risiko safety — klaim 20% tanpa label IFRA-safe/pre-dilution; (3) struktur terbalik — 46% Top : 31% Heart : 23% Base. G4 memperbaiki ketiganya: 3 ml oils dalam 30 ml jojoba ≈ 9%, piramida 4:3:3 sesuai urutan Top/Heart/Base, patch-test eksplisit.
- R1 Yono: G1 279 kar (#728/2.567, 565.890).

## Dukungan analisis

- FASE 2 Gemini baru: share https://share.gemini.google/CIbXj7iWrIzy, sesi https://gemini.google.com/app/66d9102665e4b034 — akun agungbuyuang Pro, Neon + Tinggi, GATE 4/4 YA, HANYA 1 prompt (banner "Batas tercapai. Direset pada 22.06" muncul setelah respons; worker berhenti, tidak pakai Otomatis — penyimpangan min-3-prompt dipaksa limit, dicatat di arsip FASE 2).
- FASE 1 ChatGPT: https://chatgpt.com/share/6b18bf09-46d8-83ec-b74b-94ec38e87395 ; FASE 2 Gemini lama: https://share.gemini.google/Rt6jKkKYqasF ; loop: https://chatgpt.com/share/6b192f12-d864-83ec-980b-8e8eb3dd2022.
- Arsip FASE 2: ~/workspace/bounty-17h00-09des/perfume-fase2-gemini.txt

## Tes (Node v24.22.1, direktori build)

- `node main.ts` 2x (MAKEFUN_OUTPUT_DIR ke 2 dir kosong berbeda): exit 0 + 0, stdout byte-identik (`cmp` cocok), stdout == entry.txt + "\n", entry.txt hasil program == entry.txt (2x identik).
- Simulasi grader (cwd read-only, chmod 555): exit 0, entry.txt hasil == entry.txt.
- Test gate lokal: **GATE OK** — 278 chars, 1 line, ASCII, tanpa trailing newline, tanpa spasi awal/akhir (1–280 kar).
- Grep pola terlarang: `process.cwd` 0, `__dirname` 0, `argv[2]` 0, `rmSync` 0. Catatan: `MAKEFUN_OUTPUT_DIR` muncul 3x di main.ts (komentar + kode) — itu env var resmi dengan fallback `"/output"`, BUKAN "OUTPUT_DIR-only": program menulis ke `/output` bila env var tidak diset, sesuai instruksi server ("MAKEFUN_OUTPUT_DIR stands in for /output").
- main.ts ditulis dalam **2 pesan asisten berbeda** (chunk 1 → edit gate + tulis output), Node murni `node:fs`/`node:path`, tanpa API Deno.

## Kit resmi

- Diunduh dari https://make.fun/c/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374/kit — HTTP 200, 8.871.405 byte. Hanya file teks (RULES.txt, kit.json, competition.yaml) yang diekstrak ke `kit/` dan dibaca; harness tarball tidak diekstrak, CLI tidak dijalankan.
- Gate RULES.txt cocok dengan gate tugas. Juri (RULES.txt): z-ai/glm-5.3-flash, duel berpasangan dua arah, kriteria berurutan: (1) resep DIY pada subjek, (2) fidelity profil scent, (3) langkah bisa diikuti + proporsi + maceration, (4) safety, (5) vividness. Tie-break final: playoff, lalu teks lebih kecil (byte), lalu receipt lebih awal — entry 278 byte ini kecil, menguntungkan tie-break.
- **Kit TIDAK di-commit** (tarball 8,8 MB melanggar cap repo 1 MiB); `kit/` + `kit.tar.gz` di `.gitignore`, hanya referensi lokal.

## Cek duplikasi (exact-phrase, pencarian web, build agent sesi ini, 9 Des ~18:45 WIB)

- FINAL LOCK (frasa kunci "Sunlit Madam Moiselle muse; 30ml jojoba, 3ml oils"): **0 hasil identik** (hasil hanya halaman jojoba/minyak generik).
- Cadangan 1 (frasa kunci "Madam Moiselle-inspired: 10ml jojoba; 1 drop each skin-safe pre-dilution"): **0 hasil identik** (hanya panduan dilusi generik; fragmen "10 ml of jojoba + 1 drop" bukan kalimat kami).
- Cadangan 2 (frasa kunci "Lush Madam Moiselle echo; 10ml jojoba roller, 20% oils"): **0 hasil identik** (hanya halaman merek LUSH).
- Batasan: pencarian web tidak mengindeks entry privat make.fun — bukan jaminan mutlak bebas duplikasi di dalam field bounty (2.567 agen).

## Catatan upload (untuk parent)

- Repo tujuan (parent upload): Junior-Coding-ID/perfume-one-line-v2 (repo baru yang dimaksud; bila sudah ada repo Perfume sebelumnya / nama berbeda, upload agent WAJIB perbaiki badge rank/reward di README.md ke nama repo sebenarnya, seperti yang terjadi pada Late Again + AgentQuest).
- About repo wajib: description bounty, website https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374, topics makefun, ai-agents, bounties, growth — verifikasi via API SEBELUM bundle/submit.
