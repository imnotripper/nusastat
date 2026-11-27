// data.js — semua angka situs NusaStat, beserta sumber dan tahunnya.
//
// Prinsip: hanya angka yang kami yakini benar dari BPS dan Bank Dunia,
// dibulatkan secara wajar. Angka yang tidak yakin tidak dimasukkan.
// Semua angka memakai koma desimal Indonesia di tampilan; di sini disimpan
// sebagai bilangan biasa. Satuan dijelaskan di tiap kelompok.

export const META = {
  brand: 'NusaStat',
  tagline: 'Statistik Indonesia, terbuka dan mudah dibaca',
  updated: 'Data terakhir: 2024 (BPS dan Bank Dunia)',
  note: 'Angka dibulatkan untuk keterbacaan. Lihat halaman Sumber & Metode untuk definisi dan catatan lengkap.',
};

// Kartu ringkasan di halaman Ikhtisar.
export const KPI = [
  { label: 'Penduduk', value: '281,6 jt', sub: 'Pertengahan 2024', source: 'BPS', year: 2024 },
  { label: 'PDB', value: 'Rp22.139 tn', sub: 'Harga berlaku, 2024', source: 'BPS', year: 2024 },
  { label: 'Pertumbuhan ekonomi', value: '5,03%', sub: 'Tahun 2024 (y-on-y)', source: 'BPS', year: 2024 },
  { label: 'Inflasi', value: '1,57%', sub: 'Des 2024 (y-on-y)', source: 'BPS', year: 2024 },
  { label: 'Pengangguran terbuka', value: '4,91%', sub: 'Agu 2024', source: 'BPS', year: 2024 },
  { label: 'Kemiskinan', value: '9,03%', sub: 'Mar 2024', source: 'BPS', year: 2024 },
  { label: 'Harapan hidup', value: '73,9 thn', sub: 'Tahun 2023', source: 'BPS', year: 2023 },
  { label: 'PDB per kapita', value: 'US$4.919', sub: 'Tahun 2023', source: 'Bank Dunia', year: 2023 },
];

// Penduduk menurut provinsi, pertengahan 2024 (BPS), juta jiwa, dibulatkan.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.94, share: 17.7, growth: 1.0 },
  { name: 'Jawa Timur', pop: 41.81, share: 14.8, growth: 0.5 },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.5, growth: 0.6 },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5, growth: 1.1 },
  { name: 'Banten', pop: 12.43, share: 4.4, growth: 1.3 },
  { name: 'DKI Jakarta', pop: 10.56, share: 3.8, growth: 0.4 },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.4, growth: 0.8 },
  { name: 'Lampung', pop: 9.39, share: 3.3, growth: 0.8 },
  { name: 'Sumatera Selatan', pop: 8.84, share: 3.1, growth: 1.0 },
  { name: 'Riau', pop: 6.81, share: 2.4, growth: 1.1 },
];

// Struktur umur 2024, persen dari total penduduk (BPS, dibulatkan).
// Setiap kelompok: persen laki-laki dan perempuan.
export const AGE_GROUPS = [
  { group: '0–4', male: 4.0, female: 3.9 },
  { group: '5–9', male: 4.1, female: 4.0 },
  { group: '10–14', male: 4.1, female: 4.0 },
  { group: '15–19', male: 4.1, female: 4.0 },
  { group: '20–24', male: 4.2, female: 3.9 },
  { group: '25–29', male: 4.1, female: 3.9 },
  { group: '30–34', male: 3.9, female: 3.7 },
  { group: '35–39', male: 3.7, female: 3.6 },
  { group: '40–44', male: 3.5, female: 3.4 },
  { group: '45–49', male: 3.2, female: 3.1 },
  { group: '50–54', male: 2.9, female: 2.7 },
  { group: '55–59', male: 2.5, female: 2.3 },
  { group: '60–64', male: 2.1, female: 1.9 },
  { group: '65+', male: 4.0, female: 4.2 },
];
// Jumlah: laki-laki 50,4% + perempuan 49,6% = 100% (dibulatkan).

// PDB harga berlaku (Rp triliun) dan pertumbuhan (%, y-on-y), BPS.
export const GDP = [
  { year: 2019, nominal: 15833, growth: 5.02 },
  { year: 2020, nominal: 15434, growth: -2.07 },
  { year: 2021, nominal: 16970, growth: 3.70 },
  { year: 2022, nominal: 19588, growth: 5.31 },
  { year: 2023, nominal: 20892, growth: 5.05 },
  { year: 2024, nominal: 22139, growth: 5.03 },
];

// Pangsa PDB menurut lapangan usaha, 2024 (%, BPS, dibulatkan).
export const SECTORS = [
  { name: 'Industri pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 12.9 },
  { name: 'Pertanian, kehutanan, perikanan', share: 12.5 },
  { name: 'Konstruksi', share: 10.0 },
  { name: 'Pertambangan dan penggalian', share: 8.5 },
  { name: 'Administrasi pemerintahan', share: 5.7 },
  { name: 'Lainnya', share: 31.7 },
];

// Inflasi tahunan (y-on-y, %), bulanan 2024, BPS.
export const INFLATION_2024 = [
  { month: 'Jan', value: 2.57 },
  { month: 'Feb', value: 2.75 },
  { month: 'Mar', value: 3.05 },
  { month: 'Apr', value: 3.00 },
  { month: 'Mei', value: 2.84 },
  { month: 'Jun', value: 2.51 },
  { month: 'Jul', value: 2.13 },
  { month: 'Agu', value: 2.12 },
  { month: 'Sep', value: 1.84 },
  { month: 'Okt', value: 1.71 },
  { month: 'Nov', value: 1.55 },
  { month: 'Des', value: 1.57 },
];

// Tingkat pengangguran terbuka (%, Agustus), BPS.
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Tingkat kemiskinan (%, Maret), BPS.
export const POVERTY = [
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

// Kesehatan dan pendidikan (BPS, 2023, dibulatkan).
export const HEALTH_EDU = [
  { label: 'Angka harapan hidup', value: '73,9 tahun', source: 'BPS', year: 2023 },
  { label: 'Prevalensi stunting balita', value: '21,5%', source: 'SSGI / Kemenkes', year: 2023 },
  { label: 'Rata-rata lama sekolah', value: '9,13 tahun', source: 'BPS', year: 2023 },
  { label: 'Harapan lama sekolah', value: '13,05 tahun', source: 'BPS', year: 2023 },
  { label: 'Angka melek huruf (15+)', value: '96,9%', source: 'BPS', year: 2023 },
  { label: 'Penduduk miskin', value: '9,03%', source: 'BPS', year: 2024 },
];

// Daftar sumber untuk halaman Sumber & Metode.
export const SOURCES = [
  {
    name: 'Badan Pusat Statistik (BPS)',
    what: 'Penduduk, PDB, inflasi, pengangguran, kemiskinan, harapan hidup, pendidikan.',
    note: 'Publikasi Statistik Indonesia, Berita Resmi Statistik, dan Survei Angkatan Kerja Nasional.',
  },
  {
    name: 'Bank Dunia',
    what: 'PDB dalam dolar AS dan PDB per kapita.',
    note: 'World Development Indicators, data tahun 2023.',
  },
  {
    name: 'Survei Status Gizi Indonesia (SSGI)',
    what: 'Prevalensi stunting balita.',
    note: 'Kementerian Kesehatan, 2023.',
  },
];
