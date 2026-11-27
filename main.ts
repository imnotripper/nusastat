// main.ts — program penyerahan entri NusaStat (Node 22, pustaka standar saja).
//
// Tugasnya satu: menyalin app/ dan screenshots/ dari samping berkas ini ke
// direktori keluaran, lalu menulis dossier.json memakai buildDossier dari
// vendor/makefun-frontend.ts (salinan kit, tidak diubah). Di luar grader,
// MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Program berjalan dua kali di grader dan kedua jalan harus menulis
// byte yang sama, jadi tidak ada stempel waktu atau acak di sini.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Jangan menghapus direktori keluaran itu sendiri: di grader, /output
// adalah mount yang bisa ditulis tapi induknya (/) tidak bisa ditulis
// oleh uid 65534, jadi rmSync(outDir) gagal EACCES dan program keluar 1.
// Grader selalu memberi /output kosong di tiap jalan, jadi mkdir + salin
// saja sudah deterministis: jalan pertama dan kedua menulis byte sama.
mkdirSync(outDir, { recursive: true });

cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });

const shotsDir = join(outDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// Batas yang sama dengan yang dipakai penilai gate: dossier paling banyak
// 160 KiB teks, paling banyak 4 tangkapan layar @ 256 KiB, app/ paling
// banyak 993 entri dan 16 MiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

console.log(`dossier.json written to ${join(outDir, 'dossier.json')}`);
