// views.js — perender tiap halaman. Setiap fungsi mengembalikan HTML
// untuk satu rute. Semua angka datang dari data.js dan selalu disertai
// sumber + tahun di dekatnya.

import { KPI, PROVINCES, AGE_GROUPS, GDP, SECTORS, INFLATION_2024, UNEMPLOYMENT, POVERTY, HEALTH_EDU, SOURCES, META } from './data.js';
import { lineChart, barChart, pyramid, shareBars } from './charts.js';

function cite(source, year) {
  return `<span class="cite">Sumber: ${source}, ${year}</span>`;
}

function kpiCards() {
  return `<div class="kpi-grid">${KPI.map((k) =>
    `<article class="kpi"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div><div class="kpi-sub">${k.sub}</div>${cite(k.source, k.year)}</article>`).join('')}</div>`;
}

function provinceRows(list) {
  return list.map((p) =>
    `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2).replace('.', ',')}</td><td class="num">${p.share.toFixed(1).replace('.', ',')}%</td><td class="num">${p.growth.toFixed(1).replace('.', ',')}%</td></tr>`).join('');
}

export function viewOverview() {
  const gdpLine = lineChart(GDP.map((g) => ({ label: String(g.year), value: g.nominal, labelValue: g.nominal.toLocaleString('id-ID') })), { aria: 'PDB Indonesia 2019 sampai 2024' });
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero"><h1>Indonesia dalam angka</h1>
  <p class="lede">Penduduk, ekonomi, harga, dan layanan dasar — diringkas dari data resmi, lengkap dengan sumber dan tahunnya.</p>
  <p class="meta-line">${META.updated}. ${META.note}</p></section>
  ${kpiCards()}
  <div class="grid-2">
    <section class="card"><h2>PDB 2019–2024</h2>
      <p class="card-sub">Produk domestik bruto harga berlaku, Rp triliun.</p>
      ${gdpLine}${cite('BPS', 2024)}
      <p class="card-link"><a href="#/ekonomi">Lihat halaman Ekonomi →</a></p></section>
    <section class="card"><h2>Provinsi terpadat</h2>
      <p class="card-sub">Lima provinsi dengan penduduk terbanyak, pertengahan 2024.</p>
      <table class="tbl"><thead><tr><th>Provinsi</th><th class="num">Penduduk (jt)</th><th class="num">Pangsa</th></tr></thead>
      <tbody>${top5.map((p) => `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2).replace('.', ',')}</td><td class="num">${p.share.toFixed(1).replace('.', ',')}%</td></tr>`).join('')}</tbody></table>
      ${cite('BPS', 2024)}
      <p class="card-link"><a href="#/daerah">Lihat semua provinsi →</a></p></section>
  </div>
  <section class="card"><h2>Sekilas: harga dan pekerjaan</h2>
    <p>Inflasi Desember 2024 tercatat 1,57% (y-on-y) — terendah sepanjang 2024 — sementara pengangguran terbuka turun ke 4,91% pada Agustus 2024, level terendah sejak pandemi. ${cite('BPS', 2024)}</p>
    <p class="card-link"><a href="#/harga">Harga &amp; Tenaga Kerja →</a> &nbsp;·&nbsp; <a href="#/kesehatan">Kesehatan &amp; Pendidikan →</a></p></section>`;
}

export function viewPopulation() {
  return `
  <section class="page-head"><h1>Penduduk</h1>
  <p class="lede">281,6 juta jiwa pada pertengahan 2024 — negara berpenduduk terbesar keempat di dunia. ${cite('BPS', 2024)}</p></section>
  <div class="grid-2">
    <section class="card"><h2>Piramida penduduk 2024</h2>
      <p class="card-sub">Struktur umur masih muda: sekitar 24% penduduk berusia di bawah 15 tahun.</p>
      ${pyramid(AGE_GROUPS)}
      <p class="card-link">Kelompok 65 tahun ke atas 8,2% dari penduduk. ${cite('BPS', 2024)}</p></section>
    <section class="card"><h2>Sepuluh provinsi terpadat</h2>
      <p class="card-sub">Tiga provinsi di Pulau Jawa menampung hampir setengah penduduk Indonesia.</p>
      <table class="tbl"><thead><tr><th>Provinsi</th><th class="num">Penduduk (jt)</th><th class="num">Pangsa</th><th class="num">Tumbuh/thn</th></tr></thead>
      <tbody>${provinceRows(PROVINCES)}</tbody></table>
      ${cite('BPS', 2024)}
      <p class="card-link"><a href="#/daerah">Urutkan dan cari di halaman Daerah →</a></p></section>
  </div>
  <section class="card"><h2>Membaca piramida</h2>
  <p>Dasar piramida yang lebar menunjukkan banyak kelahiran, sedangkan puncaknya yang menyempit menunjukkan harapan hidup yang terus naik. Kelompok usia produktif (15–64 tahun) mencapai sekitar 68% penduduk — jendela bonus demografi yang puncaknya diperkirakan pada 2030-an. ${cite('BPS', 2024)}</p></section>`;
}

export function viewEconomy(year = 2024) {
  const picked = GDP.find((g) => g.year === year) || GDP[GDP.length - 1];
  const gdpLine = lineChart(GDP.map((g) => ({ label: String(g.year), value: g.nominal, labelValue: g.nominal.toLocaleString('id-ID') })), { aria: 'PDB Indonesia 2019 sampai 2024' });
  const growthBars = barChart(GDP.map((g) => ({ label: String(g.year), value: g.growth, negative: g.growth < 0, highlight: g.year === picked.year, labelValue: g.growth.toFixed(2).replace('.', ',') + '%' })), { aria: 'Pertumbuhan ekonomi 2019 sampai 2024' });
  const options = GDP.map((g) => `<option value="${g.year}"${g.year === picked.year ? ' selected' : ''}>${g.year}</option>`).join('');
  return `
  <section class="page-head"><h1>Ekonomi</h1>
  <p class="lede">PDB 2024 mencapai Rp22.139 triliun dengan pertumbuhan 5,03% — ekonomi terbesar di Asia Tenggara. ${cite('BPS', 2024)}</p></section>
  <section class="card"><h2>PDB harga berlaku, 2019–2024</h2>
    ${gdpLine}${cite('BPS', 2024)}</section>
  <div class="grid-2">
    <section class="card"><h2>Pertumbuhan ekonomi</h2>
      <p class="card-sub">Persen per tahun (y-on-y). Tahun 2020 minus karena pandemi.</p>
      ${growthBars}${cite('BPS', 2024)}</section>
    <section class="card"><h2>Per tahun</h2>
      <p class="card-sub">Pilih tahun untuk melihat angka PDB dan pertumbuhannya.</p>
      <label class="field">Tahun <select id="gdp-year" aria-label="Pilih tahun PDB">${options}</select></label>
      <div class="year-detail" id="gdp-detail">
        <div class="big-num">Rp${picked.nominal.toLocaleString('id-ID')} triliun</div>
        <div class="big-sub">PDB harga berlaku ${picked.year} · tumbuh ${picked.growth.toFixed(2).replace('.', ',')}%</div>
        <p>PDB per kapita 2023 tercatat US$4.919 menurut Bank Dunia, naik dari US$4.784 pada 2022. ${cite('Bank Dunia', 2023)}</p>
      </div></section>
  </div>
  <section class="card"><h2>Pangsa PDB menurut lapangan usaha, 2024</h2>
    <p class="card-sub">Industri pengolahan tetap penyumbang terbesar, diikuti perdagangan dan pertanian.</p>
    ${shareBars(SECTORS)}
    ${cite('BPS', 2024)}</section>`;
}

export function viewPrices(tab = 'inflasi') {
  const infl = lineChart(INFLATION_2024.map((m) => ({ label: m.month, value: m.value, labelValue: m.value.toFixed(2).replace('.', ',') + '%' })), { aria: 'Inflasi bulanan 2024' });
  const unemp = barChart(UNEMPLOYMENT.map((u) => ({ label: String(u.year), value: u.value, labelValue: u.value.toFixed(2).replace('.', ',') + '%' })), { aria: 'Pengangguran 2020 sampai 2024' });
  const pov = barChart(POVERTY.map((p) => ({ label: String(p.year), value: p.value, labelValue: p.value.toFixed(2).replace('.', ',') + '%' })), { aria: 'Kemiskinan 2020 sampai 2024' });
  const isInfl = tab !== 'kerja';
  return `
  <section class="page-head"><h1>Harga &amp; Tenaga Kerja</h1>
  <p class="lede">Inflasi yang terkendali dan pengangguran yang terus turun setelah pandemi.</p></section>
  <div class="tabs" role="tablist">
    <button class="tab${isInfl ? ' active' : ''}" data-tab="inflasi" role="tab" aria-selected="${isInfl}">Inflasi</button>
    <button class="tab${isInfl ? '' : ' active'}" data-tab="kerja" role="tab" aria-selected="${!isInfl}">Tenaga kerja</button>
  </div>
  <section class="card" id="tab-inflasi"${isInfl ? '' : ' hidden'}>
    <h2>Inflasi 2024: dari 3,05% ke 1,57%</h2>
    <p class="card-sub">Inflasi tahunan (y-on-y) per bulan. Puncak pada Maret, lalu melandai sepanjang tahun.</p>
    ${infl}${cite('BPS', 2024)}
    <p>Inflasi inti dan harga yang diatur pemerintah menjadi penahan utama, sementara harga pangan bergejolak mereda pada semester kedua. Sasaran inflasi Bank Indonesia 2024 adalah 2,5% ± 1%. ${cite('BPS', 2024)}</p>
  </section>
  <section class="card" id="tab-kerja"${isInfl ? ' hidden' : ''}>
    <h2>Pengangguran terbuka terus turun</h2>
    <p class="card-sub">Tingkat pengangguran terbuka (TPT), Agustus tiap tahun.</p>
    ${unemp}${cite('BPS', 2024)}
    <h2>Kemiskinan</h2>
    <p class="card-sub">Persen penduduk miskin, Maret tiap tahun.</p>
    ${pov}${cite('BPS', 2024)}
    <p>Pada Maret 2024 jumlah penduduk miskin 25,22 juta jiwa, turun 0,68 juta dari Maret 2023. ${cite('BPS', 2024)}</p>
  </section>`;
}

export function viewHealth() {
  return `
  <section class="page-head"><h1>Kesehatan &amp; Pendidikan</h1>
  <p class="lede">Harapan hidup naik, stunting menurun, dan lama sekolah bertambah — tetapi kesenjangan antarwilayah masih lebar.</p></section>
  <div class="kpi-grid">${HEALTH_EDU.map((h) =>
    `<article class="kpi"><div class="kpi-label">${h.label}</div><div class="kpi-value">${h.value}</div>${cite(h.source, h.year)}</article>`).join('')}</div>
  <div class="grid-2">
    <section class="card"><h2>Kesehatan</h2>
      <p>Angka harapan hidup 2023 mencapai 73,9 tahun. Prevalensi stunting balita turun ke 21,5% pada 2023 dari 24,4% pada 2021 — masih di atas target 14% pada 2024. ${cite('BPS / SSGI', 2023)}</p>
      <p>Upaya penurunan stunting berfokus pada 1.000 hari pertama kehidupan: gizi ibu hamil, ASI eksklusif, dan sanitasi. ${cite('Kemenkes', 2023)}</p></section>
    <section class="card"><h2>Pendidikan</h2>
      <p>Rata-rata lama sekolah penduduk usia 25 tahun ke atas mencapai 9,13 tahun pada 2023, dan anak yang masuk sekolah kini diharapkan bersekolah 13,05 tahun. Angka melek huruf usia 15 tahun ke atas 96,9%. ${cite('BPS', 2023)}</p>
      <p>Harapan lama sekolah yang lebih tinggi dari rata-rata lama sekolah menunjukkan tiap generasi bersekolah lebih lama dari generasi sebelumnya. ${cite('BPS', 2023)}</p></section>
  </div>`;
}

export function viewRegions(sortKey = 'pop', sortDir = 'desc', query = '') {
  const q = query.trim().toLowerCase();
  let list = PROVINCES.filter((p) => !q || p.name.toLowerCase().includes(q));
  const dir = sortDir === 'asc' ? 1 : -1;
  list = [...list].sort((a, b) => {
    if (sortKey === 'name') return a.name.localeCompare(b.name, 'id') * dir;
    return (a[sortKey] - b[sortKey]) * dir;
  });
  const arrow = (key) => sortKey === key ? (sortDir === 'asc' ? ' ▲' : ' ▼') : '';
  return `
  <section class="page-head"><h1>Daerah</h1>
  <p class="lede">Penduduk sepuluh provinsi terpadat, pertengahan 2024. Klik judul kolom untuk mengurutkan; ketik untuk mencari. ${cite('BPS', 2024)}</p></section>
  <section class="card">
    <div class="table-tools">
      <label class="field">Cari provinsi <input id="region-search" type="search" placeholder="mis. Jawa" value="${query.replace(/"/g, '&quot;')}" aria-label="Cari provinsi"></label>
      <span class="count">${list.length} dari ${PROVINCES.length} provinsi ditampilkan</span>
    </div>
    <div class="table-wrap"><table class="tbl sortable">
      <thead><tr>
        <th><button class="sort-btn" data-sort="name">Provinsi${arrow('name')}</button></th>
        <th class="num"><button class="sort-btn" data-sort="pop">Penduduk (jt)${arrow('pop')}</button></th>
        <th class="num"><button class="sort-btn" data-sort="share">Pangsa${arrow('share')}</button></th>
        <th class="num"><button class="sort-btn" data-sort="growth">Tumbuh/thn${arrow('growth')}</button></th>
      </tr></thead>
      <tbody>${list.length ? provinceRows(list) : '<tr><td colspan="4">Tidak ada provinsi yang cocok dengan pencarian.</td></tr>'}</tbody>
    </table></div>
    ${cite('BPS', 2024)}
    <p class="card-note">Sepuluh provinsi ini menampung sekitar 72% penduduk Indonesia. Data lengkap 38 provinsi tersedia di publikasi BPS. ${cite('BPS', 2024)}</p>
  </section>`;
}

export function viewSources() {
  return `
  <section class="page-head"><h1>Sumber &amp; Metode</h1>
  <p class="lede">Dari mana angka-angka di situs ini berasal, dan bagaimana angka itu dibaca.</p></section>
  <section class="card"><h2>Sumber data</h2>
    <ul class="source-list">${SOURCES.map((s) =>
      `<li><strong>${s.name}</strong> — ${s.what}<br><span class="cite">${s.note}</span></li>`).join('')}</ul></section>
  <section class="card"><h2>Metode dan catatan</h2>
    <ul class="notes">
      <li>Angka penduduk adalah hasil proyeksi pertengahan tahun BPS, bukan hasil sensus.</li>
      <li>PDB harga berlaku memakai harga tahun berjalan; pertumbuhan memakai PDB harga konstan 2010.</li>
      <li>Inflasi diukur dari Indeks Harga Konsumen (IHK) di 90 kota; angka bulanan adalah perbandingan dengan bulan yang sama tahun sebelumnya (y-on-y).</li>
      <li>Tingkat pengangguran terbuka (TPT) berasal dari Survei Angkatan Kerja Nasional (Sakernas) Agustus.</li>
      <li>Tingkat kemiskinan memakai garis kemiskinan BPS berdasarkan kebutuhan makanan 2.100 kkal per kapita per hari ditambah kebutuhan non-makanan.</li>
      <li>Semua angka dibulatkan untuk keterbacaan; penjumlahan komponen yang dibulatkan dapat berbeda 0,1 poin dari total.</li>
      <li>Situs ini bukan publikasi resmi BPS. Untuk angka definitif, rujuk publikasi sumbernya.</li>
    </ul></section>
  <section class="card"><h2>Tentang NusaStat</h2>
    <p>NusaStat adalah situs statistik independen berbahasa Indonesia. Situs ini berjalan sepenuhnya dari berkas statis di peramban Anda — tidak ada data yang dikirim ke server mana pun, dan tidak ada pelacak.</p></section>`;
}
