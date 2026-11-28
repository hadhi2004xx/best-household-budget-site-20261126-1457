// RumahKas — pelacak tujuan tabungan: progres, sisa, estimasi bulan.
// Setoran bulanan mengikuti alokasi tabungan dari alokator (20% pemasukan).
import { rupiah, pct, esc } from './format.js';
import { GOALS, totalIncome, totalSpend } from './data.js';

const SLOT = 'rumahkas-goals-v1';
const MONTHLY_SAVE = () => totalIncome() - totalSpend();

export function loadGoals() {
  try {
    const raw = JSON.parse(localStorage.getItem(SLOT) || 'null');
    if (Array.isArray(raw) && raw.length === GOALS.length) return raw;
  } catch { /* data rusak: kembali ke bawaan */ }
  return GOALS.map((g) => ({ ...g }));
}

function saveGoals(list) {
  localStorage.setItem(SLOT, JSON.stringify(list));
}

export function renderGoals(el) {
  let list = loadGoals();
  el.innerHTML = `
  <div class="card">
    <h2>Tujuan tabungan <span class="right">Setoran/bulan ${rupiah(MONTHLY_SAVE())}</span></h2>
    <p class="muted small" style="margin-top:-6px">Setoran bulanan = pemasukan dikurangi belanja bulan ini. Tambah setoran ke satu tujuan — progres dan perkiraan bulan tercapai dihitung ulang.</p>
    <div id="goal-list"></div>
  </div>
  <div class="card">
    <h2>Buat tujuan baru</h2>
    <div class="form-row f-3">
      <div><label for="goal-name">Nama tujuan</label><input type="text" id="goal-name" placeholder="cth. Umrah 2027" maxlength="50"></div>
      <div><label for="goal-target">Target (Rp)</label><input type="number" id="goal-target" min="0" step="100000" placeholder="0"></div>
      <div style="align-self:end"><button id="goal-add" type="button">+ Buat tujuan</button></div>
    </div>
  </div>`;

  const listEl = el.querySelector('#goal-list');
  function draw() {
    listEl.innerHTML = list.map((g, i) => {
      const p = Math.min(1, g.saved / g.target);
      const left = Math.max(0, g.target - g.saved);
      const months = left === 0 ? 0 : Math.ceil(left / Math.max(1, MONTHLY_SAVE()));
      return `<div class="goal">
        <div class="goal-top"><span class="t">${esc(g.name)}</span><span class="num"><strong>${pct(p)}</strong> · ${rupiah(g.saved)} dari ${rupiah(g.target)}</span></div>
        <div class="bar"><i style="width:${(p * 100).toFixed(1)}%"></i></div>
        <div class="meta"><span>${esc(g.note)}</span><span>${left === 0 ? 'Tercapai' : 'Sisa ' + rupiah(left) + ' · ±' + months + ' bulan lagi'}</span></div>
        <div class="add">
          <input type="number" min="0" step="50000" placeholder="Tambah setoran (Rp)" data-goal="${i}" aria-label="Setoran untuk ${esc(g.name)}">
          <button type="button" data-add="${i}">+ Setor</button>
        </div>
      </div>`;
    }).join('');
    listEl.querySelectorAll('button[data-add]').forEach((b) => b.addEventListener('click', () => {
      const i = Number(b.dataset.add);
      const input = listEl.querySelector(`input[data-goal="${i}"]`);
      const amt = Number(input.value) || 0;
      if (amt <= 0) { input.focus(); return; }
      list[i].saved += amt;
      saveGoals(list);
      draw();
    }));
  }
  el.querySelector('#goal-add').addEventListener('click', () => {
    const name = el.querySelector('#goal-name').value.trim();
    const target = Number(el.querySelector('#goal-target').value) || 0;
    if (!name || target <= 0) { el.querySelector('#goal-name').focus(); return; }
    list.push({ name, target, saved: 0, note: 'Tujuan baru' });
    saveGoals(list);
    el.querySelector('#goal-name').value = '';
    el.querySelector('#goal-target').value = '';
    draw();
  });
  draw();
}
