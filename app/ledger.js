// RumahKas — buku transaksi: daftar, filter kategori, tambah, hapus.
// Tagihan tetap + transaksi = total belanja; semua tersimpan di localStorage.
import { rupiah, esc } from './format.js';
import { BILLS, TRANSACTIONS, CATEGORIES, totalSpend } from './data.js';

const SLOT = 'rumahkas-tx-v1';

export function loadTx() {
  try {
    const raw = JSON.parse(localStorage.getItem(SLOT) || 'null');
    if (Array.isArray(raw)) return raw;
  } catch { /* data rusak: kembali ke bawaan */ }
  return TRANSACTIONS.map((t) => ({ ...t }));
}

function saveTx(list) {
  localStorage.setItem(SLOT, JSON.stringify(list));
}

export function renderLedger(el) {
  let filter = 'Semua';
  let list = loadTx();
  el.innerHTML = `
  <div class="card">
    <h2>Transaksi November 2026 <span class="right num" id="tx-total"></span></h2>
    <div class="chips" id="tx-chips"></div>
    <div id="tx-table"></div>
  </div>
  <div class="card">
    <h2>Catat transaksi baru</h2>
    <div class="form-row f-4">
      <div><label for="tx-label">Keterangan</label><input type="text" id="tx-label" placeholder="cth. Belanja pasar" maxlength="60"></div>
      <div><label for="tx-cat">Kategori</label><select id="tx-cat">${CATEGORIES.map((c) => `<option>${esc(c.name)}</option>`).join('')}</select></div>
      <div><label for="tx-day">Tanggal</label><input type="number" id="tx-day" min="1" max="30" value="28"></div>
      <div><label for="tx-amount">Jumlah (Rp)</label><input type="number" id="tx-amount" min="0" step="1000" placeholder="0"></div>
      <div style="align-self:end"><button id="tx-add" type="button">+ Catat</button></div>
    </div>
    <p class="inline-note">Tagihan tetap bulan ini (kontrakan, listrik, air, internet, SPP — ${rupiah(BILLS.reduce((s, b) => s + b.amount, 0))}) sudah termasuk dalam total belanja di Dasbor.</p>
  </div>`;

  const chipsEl = el.querySelector('#tx-chips');
  const tableEl = el.querySelector('#tx-table');
  const totalEl = el.querySelector('#tx-total');

  function draw() {
    const cats = ['Semua', ...CATEGORIES.map((c) => c.name)];
    chipsEl.innerHTML = cats.map((c) => `<button type="button" class="chip${c === filter ? ' on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
    chipsEl.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.cat; draw(); }));
    const rows = list.filter((t) => filter === 'Semua' || t.category === filter).sort((a, b) => a.day - b.day);
    const sub = rows.reduce((s, t) => s + t.amount, 0);
    tableEl.innerHTML = rows.length ? `<table>
      <thead><tr><th>Tgl</th><th>Keterangan</th><th>Kategori</th><th class="amt">Jumlah</th><th></th></tr></thead>
      <tbody>${rows.map((t) => {
        const i = list.indexOf(t);
        return `<tr><td class="num">${t.day} Nov</td><td>${esc(t.label)}</td><td><span class="tag">${esc(t.category)}</span></td><td class="amt num">${rupiah(t.amount)}</td><td style="text-align:right"><button class="danger" data-i="${i}" type="button">Hapus</button></td></tr>`;
      }).join('')}</tbody>
      <tfoot><tr><td colspan="3">${filter === 'Semua' ? 'Total transaksi variabel' : 'Subtotal ' + esc(filter)}</td><td class="amt num">${rupiah(sub)}</td><td></td></tr></tfoot></table>`
      : '<p class="empty">Tidak ada transaksi pada kategori ini.</p>';
    totalEl.textContent = 'Belanja bulan ini ' + rupiah(totalSpend());
    tableEl.querySelectorAll('button.danger').forEach((b) => b.addEventListener('click', () => {
      list.splice(Number(b.dataset.i), 1); saveTx(list); draw();
    }));
  }
  el.querySelector('#tx-add').addEventListener('click', () => {
    const label = el.querySelector('#tx-label').value.trim();
    const amount = Number(el.querySelector('#tx-amount').value) || 0;
    const day = Math.min(30, Math.max(1, Number(el.querySelector('#tx-day').value) || 28));
    if (!label || amount <= 0) { el.querySelector('#tx-label').focus(); return; }
    list.push({ day, label, category: el.querySelector('#tx-cat').value, amount });
    saveTx(list);
    el.querySelector('#tx-label').value = '';
    el.querySelector('#tx-amount').value = '';
    draw();
  });
  draw();
}
