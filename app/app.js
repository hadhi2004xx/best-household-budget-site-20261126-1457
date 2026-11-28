// RumahKas — router hash + tampilan Dasbor dan Panduan.
// Semua tampilan dirender dari data.js; tidak ada pengambilan jaringan.
import { HOUSEHOLD, INCOME, CATEGORIES, REFERENCES, categoryTotals, totalIncome, totalSpend } from './data.js';
import { rupiah, rupiahShort, pct, esc } from './format.js';
import { renderAllocator, renderCalculator } from './allocator.js';
import { renderLedger } from './ledger.js';
import { renderGoals } from './goals.js';
import { renderChart } from './chart.js';

const view = document.getElementById('view');

function renderDashboard() {
  const income = totalIncome();
  const spend = totalSpend();
  const saved = income - spend;
  const totals = categoryTotals();
  const top = Object.entries(totals).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxCat = top[0][1];
  const needsPct = (totals['Makanan & dapur'] + totals['Tempat tinggal'] + totals['Transportasi'] + totals['Pendidikan'] + totals['Kesehatan'] + totals['Listrik, air & internet']) / income;
  view.innerHTML = `
  <section class="card hero">
    <h1>Anggaran ${esc(HOUSEHOLD.name)} — ${esc(HOUSEHOLD.month)}</h1>
    <p class="sub">${esc(HOUSEHOLD.members)} jiwa · ${esc(HOUSEHOLD.city)} · ${esc(HOUSEHOLD.note)}</p>
    <div class="kpi-row">
      <div class="kpi"><div class="lbl">Pemasukan</div><div class="val num">${rupiah(income)}</div><div class="delta num">Gaji ${rupiah(INCOME[0].amount)} + usaha ${rupiah(INCOME[1].amount)}</div></div>
      <div class="kpi"><div class="lbl">Belanja</div><div class="val num">${rupiah(spend)}</div><div class="delta num">${pct(spend / income)} dari pemasukan</div></div>
      <div class="kpi good"><div class="lbl">Ditabung</div><div class="val num">${rupiah(saved)}</div><div class="delta num">Tingkat tabungan ${pct(saved / income)}</div><div class="bar"><i style="width:${(saved / income * 100).toFixed(1)}%"></i></div></div>
      <div class="kpi"><div class="lbl">Kebutuhan (50/30/20)</div><div class="val num">${pct(needsPct)}</div><div class="delta num">Target 50% — <a href="#/anggaran">lihat alokator</a></div></div>
    </div>
  </section>
  <div class="grid g-32" style="margin-top:14px">
    <section class="card">
      <h2>Belanja per kategori <span class="right"><a href="#/transaksi">Semua transaksi &rarr;</a></span></h2>
      ${Object.entries(totals).sort((a, b) => b[1] - a[1]).map(([name, amt]) => {
        const cat = CATEGORIES.find((c) => c.name === name);
        return `<div class="cat-row"><span><span class="cat-dot" style="background:${cat.color}"></span>${esc(name)}</span>
          <span class="bar"><i style="width:${(amt / maxCat * 100).toFixed(1)}%;background:${cat.color}"></i></span>
          <span class="amt num">${rupiah(amt)}</span><span class="pct num">${pct(amt / spend)}</span></div>`;
      }).join('')}
    </section>
    <section class="card">
      <h2>5 pengeluaran terbesar</h2>
      <table><thead><tr><th>#</th><th>Kategori</th><th class="amt">Jumlah</th></tr></thead><tbody>
      ${top.map(([name, amt], i) => `<tr><td class="num">${i + 1}</td><td>${esc(name)}</td><td class="amt num">${rupiah(amt)}</td></tr>`).join('')}
      </tbody></table>
      <div class="callout"><p><strong>Ringkasnya:</strong> lima kategori teratas menyerap ${rupiah(top.reduce((s, [, a]) => s + a, 0))} dari ${rupiah(spend)} belanja bulan ini.</p>
      <p class="muted small">Belanja dapur Rp3.250.000 = ${pct(totals['Makanan & dapur'] / spend)} belanja — jauh di bawah porsi pangan rumah tangga miskin (74,5%, BPS Sep 2024), wajar untuk rumah tangga menengah.</p></div>
      <h2 style="margin-top:18px">Jalan pintas</h2>
      <p><a href="#/anggaran">Alokator 50/30/20 &rarr;</a><br><a href="#/tujuan">Tujuan tabungan &rarr;</a><br><a href="#/laporan">Laporan 12 bulan &rarr;</a></p>
    </section>
  </div>`;
}

function renderBudget() {
  view.innerHTML = `<h1 style="margin-bottom:14px">Anggaran 50 / 30 / 20</h1>
  <div class="grid" style="margin-bottom:14px"><div id="alloc"></div></div>
  <div class="grid"><div id="calc"></div></div>`;
  renderAllocator(view.querySelector('#alloc'));
  renderCalculator(view.querySelector('#calc'));
}

function renderTransactions() {
  view.innerHTML = `<h1 style="margin-bottom:14px">Transaksi</h1><div class="grid" id="ledger-grid"></div>`;
  renderLedger(view.querySelector('#ledger-grid'));
}

function renderGoalsPage() {
  view.innerHTML = `<h1 style="margin-bottom:14px">Tujuan tabungan</h1><div class="grid" id="goals-grid"></div>`;
  renderGoals(view.querySelector('#goals-grid'));
}

function renderReport() {
  view.innerHTML = `<h1 style="margin-bottom:14px">Laporan</h1><div class="grid" id="chart-grid"></div>`;
  renderChart(view.querySelector('#chart-grid'));
}

function renderGuide() {
  view.innerHTML = `
  <h1 style="margin-bottom:14px">Panduan &amp; angka acuan</h1>
  <div class="grid g-2">
    <section class="card">
      <h2>Cara memakai 50 / 30 / 20</h2>
      <p><strong>50% kebutuhan</strong> — makan, rumah, transport, sekolah, kesehatan, listrik dan air. <strong>30% keinginan</strong> — hiburan, makan di luar, gaya hidup. <strong>20% tabungan</strong> — dana darurat dulu, baru tujuan lain.</p>
      <p>Urutan yang benar: begitu gajian masuk, pindahkan 20% ke rekening tabungan yang berbeda <em>sebelum</em> belanja apa pun. Rumah tangga contoh di situs ini menabung ${rupiah(totalIncome() - totalSpend())} per bulan (${pct(1 - totalSpend() / totalIncome())} dari pemasukan) — sedikit di atas target 20%.</p>
      <p>Dana darurat ideal = 6 bulan belanja. Untuk keluarga ini: 6 × ${rupiah(totalSpend())} = ${rupiah(totalSpend() * 6)}. Saat ini terkumpul Rp18.450.000 (61,5%) — kurang ${rupiah(totalSpend() * 6 - 18450000)} lagi.</p>
      <div class="callout"><p><strong>Aturan KPR:</strong> cicilan rumah sebaiknya tidak melewati 30–40% gaji. Dengan gaji Rp9.800.000, cicilan aman maksimal sekitar ${rupiah(9800000 * 0.35)} per bulan.</p></div>
    </section>
    <section class="card">
      <h2>Angka acuan resmi</h2>
      <ul class="ref-list">
        ${REFERENCES.map((r) => `<li><span class="fig num">${esc(r.figure)}</span><span>${esc(r.label)}</span><span class="src">${esc(r.source)}</span></li>`).join('')}
      </ul>
      <p class="muted small" style="margin-top:10px">Semua angka di atas dikutip dari sumber resmi beserta tahunnya. Angka rumah tangga contoh (pemasukan, belanja, transaksi) adalah data contoh yang konsisten dan bisa diubah — bukan angka acuan resmi.</p>
    </section>
  </div>
  <section class="card" style="margin-top:14px">
    <h2>Lima kebiasaan yang paling menghemat</h2>
    <table><thead><tr><th>#</th><th>Kebiasaan</th><th class="amt">Perkiraan hemat / bulan</th></tr></thead><tbody>
      <tr><td class="num">1</td><td>Belanja pasar dengan daftar mingguan tetap (4× seminggu → 1× seminggu)</td><td class="amt num">Rp400.000</td></tr>
      <tr><td class="num">2</td><td>Bawa bekal 3 hari kerja, warteg 2 hari (dari 5 hari makan di luar)</td><td class="amt num">Rp240.000</td></tr>
      <tr><td class="num">3</td><td>Langganan streaming 1 layanan saja</td><td class="amt num">Rp149.000</td></tr>
      <tr><td class="num">4</td><td>Motor servis rutin tiap 3 bulan (irit bensin ±10%)</td><td class="amt num">Rp83.000</td></tr>
      <tr><td class="num">5</td><td>Matikan AC 1 jam lebih awal tiap malam</td><td class="amt num">Rp57.000</td></tr>
    </tbody><tfoot><tr><td colspan="2">Total perkiraan</td><td class="amt num">Rp929.000</td></tr></tfoot></table>
    <p class="muted small">Perkiraan dihitung dari data belanja rumah tangga contoh di atas (mis. belanja dapur Rp3.250.000, bensin Rp830.000, listrik Rp380.000) — bukan angka acuan nasional.</p>
  </section>`;
}

const ROUTES = {
  '': renderDashboard,
  'anggaran': renderBudget,
  'transaksi': renderTransactions,
  'tujuan': renderGoalsPage,
  'laporan': renderReport,
  'panduan': renderGuide,
};

function route() {
  const hash = location.hash.replace(/^#\/?/, '').split('?')[0];
  const fn = ROUTES[hash] || renderDashboard;
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === (hash || 'dashboard') || (hash === '' && a.dataset.nav === 'dashboard'));
  });
  fn();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
