// RumahKas — grafik 12 bulan pemasukan vs belanja (batang CSS murni,
// tanpa pustaka) + tabel ringkasan per bulan.
import { rupiah, rupiahShort, esc } from './format.js';
import { HISTORY } from './data.js';

export function renderChart(el) {
  const max = Math.max(...HISTORY.map((h) => Math.max(h.income, h.spend)));
  const avgSave = HISTORY.reduce((s, h) => s + (h.income - h.spend), 0) / HISTORY.length;
  const best = HISTORY.reduce((a, b) => (b.income - b.spend > a.income - a.spend ? b : a));
  el.innerHTML = `
  <div class="card">
    <h2>Pemasukan vs belanja — 12 bulan terakhir</h2>
    <div class="legend"><span><i style="background:var(--accent)"></i>Pemasukan</span><span><i style="background:#3A4356"></i>Belanja</span><span class="muted">Rata-rata tabungan/bulan: <strong class="num" style="color:var(--text)">${rupiah(avgSave)}</strong></span></div>
    <div class="bars" role="img" aria-label="Grafik batang pemasukan dan belanja 12 bulan terakhir">
      ${HISTORY.map((h) => `
      <div class="col">
        <div class="pair">
          <i class="inc" style="height:${(h.income / max * 160).toFixed(0)}px" title="Pemasukan ${esc(h.month)}: ${rupiah(h.income)}"></i>
          <i class="sp" style="height:${(h.spend / max * 160).toFixed(0)}px" title="Belanja ${esc(h.month)}: ${rupiah(h.spend)}"></i>
        </div>
        <span class="mlab">${esc(h.month)}</span>
      </div>`).join('')}
    </div>
    <table style="margin-top:16px">
      <thead><tr><th>Bulan</th><th class="amt">Pemasukan</th><th class="amt">Belanja</th><th class="amt">Selisih</th></tr></thead>
      <tbody>${HISTORY.map((h) => `<tr><td>${esc(h.month)}</td><td class="amt num">${rupiah(h.income)}</td><td class="amt num">${rupiah(h.spend)}</td><td class="amt num" style="color:${h.income - h.spend >= 0 ? 'var(--accent)' : 'var(--bad)'}">${rupiah(h.income - h.spend)}</td></tr>`).join('')}</tbody>
    </table>
    <div class="callout"><p><strong>Bulan terbaik:</strong> ${esc(best.month)} — selisih ${rupiah(best.income - best.spend)} (${rupiahShort(best.income - best.spend)}). Mei 2026 melonjak karena THR Rp1.500.000, tapi belanjanya ikut naik ke Rp11.800.000 (Lebaran): pelajaran tahun ini, THR langsung dipindah ke dana darurat sebelum sempat dibelanjakan.</p></div>
  </div>`;
}
