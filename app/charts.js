// charts.js — pembuat grafik SVG tanpa pustaka.
// Semua fungsi mengembalikan string SVG yang bisa disisipkan ke halaman.
// Warna memakai palet NusaStat (hijau tua, teal, kuning) agar konsisten.

const GREEN = '#0b5d3b';
const TEAL = '#1b8a6b';
const LIGHT = '#7fc4a8';
const AMBER = '#d9a441';
const GREY = '#e7ece9';
const INK = '#17352a';
const MUTED = '#5c6f66';

function fmt(n, decimals = 1) {
  return n.toFixed(decimals).replace('.', ',');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(points, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.12; max += span * 0.12;
  const x = (i) => padL + (i * (w - padL - padR)) / (points.length - 1);
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${line} L${x(points.length - 1).toFixed(1)},${h - padB} L${x(0).toFixed(1)},${h - padB} Z`;
  const dots = points.map((p, i) =>
    `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="#fff" stroke="${GREEN}" stroke-width="2.5"/>`).join('');
  const labels = points.map((p, i) => {
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? x(i) + 4 : (i === points.length - 1 ? x(i) - 4 : x(i));
    return `<text x="${lx.toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="12" font-weight="700" fill="${INK}">${esc(p.labelValue ?? fmt(p.value))}</text>`;
  }).join('');
  const axis = points.map((p, i) =>
    `<text x="${x(i).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(p.label)}</text>`).join('');
  const grid = [0, 0.5, 1].map((t) => {
    const gy = padT + t * (h - padT - padB);
    const gv = max - t * (max - min);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="${GREY}" stroke-width="1"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(gv)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Grafik garis')}" class="chart">${grid}<path d="${area}" fill="${TEAL}" opacity="0.12"/><path d="${line}" fill="none" stroke="${GREEN}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${dots}${labels}${axis}</svg>`;
}

// Grafik batang vertikal.
export function barChart(bars, opts = {}) {
  const w = opts.width || 640;
  const h = opts.height || 260;
  const padL = 52, padR = 16, padT = 24, padB = 34;
  const vals = bars.map((b) => b.value);
  const min = Math.min(0, ...vals);
  const max = Math.max(...vals) * 1.12;
  const y = (v) => padT + ((max - v) / (max - min)) * (h - padT - padB);
  const slot = (w - padL - padR) / bars.length;
  const bw = Math.min(44, slot * 0.62);
  const rects = bars.map((b, i) => {
    const yTop = y(Math.max(0, b.value));
    const yBot = y(Math.min(0, b.value));
    const bx = padL + i * slot + (slot - bw) / 2;
    const color = b.negative ? '#b3402e' : (b.highlight ? AMBER : TEAL);
    const labelY = yTop - 7;
    return `<rect x="${bx.toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw.toFixed(1)}" height="${(yBot - yTop).toFixed(1)}" rx="4" fill="${color}"/>` +
      `<text x="${(bx + bw / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${esc(b.labelValue ?? fmt(b.value))}</text>` +
      `<text x="${(bx + bw / 2).toFixed(1)}" y="${h - 12}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(b.label)}</text>`;
  }).join('');
  const grid = [0, 0.5, 1].map((t) => {
    const gy = padT + t * (h - padT - padB);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${w - padR}" y2="${gy.toFixed(1)}" stroke="${GREY}" stroke-width="1"/><text x="${padL - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(max - t * (max - min), 0)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Grafik batang')}" class="chart">${grid}${rects}</svg>`;
}

// Piramida penduduk: batang kiri laki-laki, kanan perempuan.
export function pyramid(groups, opts = {}) {
  const w = opts.width || 640;
  const rowH = 24;
  const h = groups.length * rowH + 52;
  const mid = w / 2;
  const gap = 34; // kolom tengah untuk label kelompok umur
  const maxV = Math.max(...groups.flatMap((g) => [g.male, g.female]));
  const scale = (mid - gap - 52) / (maxV * 1.08);
  const rows = groups.map((g, i) => {
    const y = 30 + i * rowH;
    const mw = g.male * scale, fw = g.female * scale;
    return `<text x="${mid}" y="${y + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="${INK}">${esc(g.group)}</text>` +
      `<rect x="${(mid - gap - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="18" rx="3" fill="${TEAL}"/>` +
      `<rect x="${mid + gap}" y="${y}" width="${fw.toFixed(1)}" height="18" rx="3" fill="${AMBER}"/>` +
      `<text x="${(mid - gap - mw - 5).toFixed(1)}" y="${y + 14}" text-anchor="end" font-size="11" font-weight="700" fill="${INK}">${fmt(g.male)}</text>` +
      `<text x="${(mid + gap + fw + 5).toFixed(1)}" y="${y + 14}" font-size="11" font-weight="700" fill="${INK}">${fmt(g.female)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Piramida penduduk')}" class="chart">` +
    `<text x="${mid - 90}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${TEAL}">Laki-laki</text>` +
    `<text x="${mid + 90}" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="${AMBER}">Perempuan</text>` +
    `<line x1="${mid - gap}" y1="24" x2="${mid - gap}" y2="${h - 22}" stroke="${GREY}" stroke-width="1"/>` +
    `<line x1="${mid + gap}" y1="24" x2="${mid + gap}" y2="${h - 22}" stroke="${GREY}" stroke-width="1"/>` +
    `${rows}<text x="${mid}" y="${h - 4}" text-anchor="middle" font-size="11" fill="${MUTED}">Persen dari total penduduk, 2024 (BPS, dibulatkan)</text></svg>`;
}

// Batang horizontal untuk pangsa sektor.
export function shareBars(items, opts = {}) {
  const w = opts.width || 640;
  const rowH = 38;
  const h = items.length * rowH + 8;
  const labelW = 210;
  const maxV = Math.max(...items.map((i) => i.share));
  const colors = [GREEN, TEAL, LIGHT, AMBER, '#8a6d2b', '#4d7a68', '#b9c4bd'];
  const rows = items.map((it, i) => {
    const y = 6 + i * rowH;
    const bw = ((w - labelW - 64) * it.share) / (maxV * 1.12);
    return `<text x="0" y="${y + 16}" font-size="13" fill="${INK}">${esc(it.name)}</text>` +
      `<rect x="${labelW}" y="${y}" width="${bw.toFixed(1)}" height="22" rx="4" fill="${colors[i % colors.length]}"/>` +
      `<text x="${(labelW + bw + 8).toFixed(1)}" y="${y + 16}" font-size="13" font-weight="700" fill="${INK}">${fmt(it.share)}%</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'Pangsa sektor')}" class="chart">${rows}</svg>`;
}
