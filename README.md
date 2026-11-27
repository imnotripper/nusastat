[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/imnotripper/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/imnotripper/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# NusaStat — Statistik Indonesia

NusaStat adalah situs statistik nasional berbahasa Indonesia yang berjalan
sepenuhnya dari berkas statis — tanpa build step, tanpa pustaka eksternal,
tanpa permintaan jaringan sama sekali. Semua grafik digambar sendiri sebagai
SVG, semua angka disertai sumber dan tahun.

## Isi situs

- **Ikhtisar** — delapan kartu indikator utama (penduduk, PDB, pertumbuhan,
  inflasi, pengangguran, kemiskinan, harapan hidup, PDB per kapita) plus
  tren PDB dan lima provinsi terpadat.
- **Penduduk** — piramida penduduk 2024 dan tabel sepuluh provinsi terpadat.
- **Ekonomi** — tren PDB 2019–2024, grafik pertumbuhan tahunan, pangsa PDB
  per sektor, dan pemilih tahun untuk melihat angka per tahun.
- **Harga & Tenaga Kerja** — tab inflasi bulanan 2024 dan tab tenaga kerja
  (pengangguran dan kemiskinan 2020–2024).
- **Kesehatan & Pendidikan** — harapan hidup, stunting, lama sekolah,
  dan melek huruf.
- **Daerah** — tabel provinsi yang bisa diurutkan per kolom dan dicari.
- **Sumber & Metode** — asal data, definisi, dan catatan pembulatan.

Angka berasal dari BPS, Bank Dunia, dan SSGI/Kemenkes (2023–2024),
dibulatkan secara wajar. Situs ini bukan publikasi resmi BPS.

## Cara menjalankan

Sajikan `app/` dengan server statis apa pun, misalnya:

```sh
python3 -m http.server --directory app 8080
```

lalu buka `http://localhost:8080`. Atau pakai Node:

```sh
npx serve app
```

Situs memakai hash routing (`#/ekonomi`, `#/daerah`, …) dan bekerja di
desktop maupun di telepon.

## Struktur berkas

- `app/index.html` — kerangka halaman
- `app/style.css` — tampilan (fon sistem, tanpa aset eksternal)
- `app/data.js` — semua angka beserta sumber dan tahun
- `app/charts.js` — pembuat grafik SVG (garis, batang, piramida, pangsa)
- `app/views.js` — perender tiap halaman
- `app/app.js` — router hash dan pengendali (pemilih tahun, tab, urut, cari)
- `main.ts` — program penyerahan: menyalin `app/` dan `screenshots/`
  ke direktori keluaran dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka dossier dari kit (tidak diubah)
- `screenshots/` — empat tangkapan layar asli situs ini

## Lisensi

MIT — lihat `LICENSE`.
