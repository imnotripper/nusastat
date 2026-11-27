// app.js — router hash dan pengendali interaktif situs NusaStat.
// Rute: #/ikhtisar (bawaan), #/penduduk, #/ekonomi, #/harga,
// #/kesehatan, #/daerah, #/sumber. Semua kontrol bekerja tanpa jaringan.

import { viewOverview, viewPopulation, viewEconomy, viewPrices, viewHealth, viewRegions, viewSources } from './views.js';
import { GDP } from './data.js';

const NAV = [
  { hash: '#/ikhtisar', label: 'Ikhtisar' },
  { hash: '#/penduduk', label: 'Penduduk' },
  { hash: '#/ekonomi', label: 'Ekonomi' },
  { hash: '#/harga', label: 'Harga & Kerja' },
  { hash: '#/kesehatan', label: 'Kesehatan & Pendidikan' },
  { hash: '#/daerah', label: 'Daerah' },
  { hash: '#/sumber', label: 'Sumber & Metode' },
];

// Keadaan kontrol yang bertahan selama sesi (tidak disimpan ke server).
const state = {
  gdpYear: 2024,
  priceTab: 'inflasi',
  regionSort: 'pop',
  regionDir: 'desc',
  regionQuery: '',
};

const app = document.getElementById('app');
const navEl = document.getElementById('nav');

function route() {
  const hash = location.hash || '#/ikhtisar';
  const path = hash.replace(/^#\/?/, '').split('/')[0] || 'ikhtisar';
  return NAV.some((n) => n.hash === '#/' + path) ? path : 'ikhtisar';
}

function renderNav(current) {
  navEl.innerHTML = NAV.map((n) =>
    `<a href="${n.hash}"${'#/' + current === n.hash ? ' aria-current="page" class="active"' : ''}>${n.label}</a>`).join('');
}

function render() {
  const current = route();
  renderNav(current);
  let html;
  if (current === 'penduduk') html = viewPopulation();
  else if (current === 'ekonomi') html = viewEconomy(state.gdpYear);
  else if (current === 'harga') html = viewPrices(state.priceTab);
  else if (current === 'kesehatan') html = viewHealth();
  else if (current === 'daerah') html = viewRegions(state.regionSort, state.regionDir, state.regionQuery);
  else if (current === 'sumber') html = viewSources();
  else html = viewOverview();
  app.innerHTML = html;
  document.title = 'NusaStat — ' + (NAV.find((n) => n.hash === '#/' + current)?.label || 'Ikhtisar');
  wireControls(current);
  window.scrollTo(0, 0);
}

function wireControls(current) {
  // Pemilih tahun di halaman Ekonomi: perbarui panel angka tahun itu.
  const yearSel = document.getElementById('gdp-year');
  if (yearSel) {
    yearSel.addEventListener('change', () => {
      state.gdpYear = Number(yearSel.value);
      const picked = GDP.find((g) => g.year === state.gdpYear) || GDP[GDP.length - 1];
      const detail = document.getElementById('gdp-detail');
      if (detail) {
        detail.querySelector('.big-num').textContent = 'Rp' + picked.nominal.toLocaleString('id-ID') + ' triliun';
        detail.querySelector('.big-sub').textContent =
          'PDB harga berlaku ' + picked.year + ' · tumbuh ' + picked.growth.toFixed(2).replace('.', ',') + '%';
      }
    });
  }

  // Tab di halaman Harga & Tenaga Kerja.
  if (current === 'harga') {
    document.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.priceTab = btn.dataset.tab;
        render();
      });
    });
  }

  // Urut dan cari di halaman Daerah.
  if (current === 'daerah') {
    document.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (state.regionSort === key) {
          state.regionDir = state.regionDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.regionSort = key;
          state.regionDir = key === 'name' ? 'asc' : 'desc';
        }
        render();
      });
    });
    const search = document.getElementById('region-search');
    if (search) {
      search.addEventListener('input', () => {
        state.regionQuery = search.value;
        // Perbarui tabel saja, tanpa memindahkan fokus dari kotak cari.
        const card = search.closest('.card');
        const next = viewRegions(state.regionSort, state.regionDir, state.regionQuery);
        const tmp = document.createElement('div');
        tmp.innerHTML = next;
        const nextCard = tmp.querySelector('.card');
        card.replaceWith(nextCard);
        const again = document.getElementById('region-search');
        again.focus();
        again.setSelectionRange(again.value.length, again.value.length);
        wireControls('daerah');
      });
    }
  }
}

window.addEventListener('hashchange', render);
render();
