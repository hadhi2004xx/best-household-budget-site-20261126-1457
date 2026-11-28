// RumahKas — alokator 50/30/20 interaktif + kalkulator anggaran.
// Slider mengubah rupiah dan status target secara langsung; semua hitungan
// memakai data rumah tangga dari data.js dan tersimpan di localStorage.
import { rupiah, pct, esc } from './format.js';
import { totalIncome, totalSpend } from './data.js';

const SLOT = 'rumahkas-alloc-v1';
const TARGETS = { needs: 0.5, wants: 0.3, save: 0.2 };

export function loadAlloc() {
  try {
    const raw = JSON.parse(localStorage.getItem(SLOT) || 'null');
    if (raw && typeof raw.income === 'number' && raw.needs > 0) return raw;
  } catch { /* abaikan data rusak, pakai bawaan */ }
  return { income: totalIncome(), needs: 50, wants: 30, save: 20 };
}

function saveAlloc(a) {
  localStorage.setItem(SLOT, JSON.stringify(a));
}

function statusBadge(actual, target, kind) {
  const diff = actual - target;
  if (Math.abs(diff) < 0.005) return '<span class="status ok">Sesuai target</span>';
  if (kind === 'save' && diff > 0) return `<span class="status ok">+${pct(diff)} di atas target — bagus</span>`;
  if (diff > 0) return `<span class="status over">+${pct(diff)} di atas target</span>`;
  return `<span class="status under">${pct(diff)} di bawah target</span>`;
}

export function renderAllocator(el) {
  const a = loadAlloc();
  const actual = { needs: 0.698, wants: 0.097, save: 0.206 }; // dari belanja nyata Nov 2026
  el.innerHTML = `
  <div class="card">
    <h2>Alokator 50 / 30 / 20 <span class="right">Warren &amp; Tyagi, 2005</span></h2>
    <p class="muted small" style="margin-top:-6px">Geser alokasi di bawah — rupiah dan status target berubah langsung. Baris "Belanja nyata" memakai data November 2026 rumah tangga ini.</p>
    <div class="form-row f-2" style="margin:12px 0 4px">
      <div><label for="alloc-income">Pemasukan per bulan (Rp)</label>
        <input type="number" id="alloc-income" min="0" step="50000" value="${a.income}"></div>
      <div><label>Sisa setelah alokasi</label>
        <div class="big num" id="alloc-left" style="font-size:22px;font-weight:800;padding-top:6px"></div></div>
    </div>
    ${['needs', 'wants', 'save'].map((k) => `
    <div class="alloc-row">
      <div class="lbl">${k === 'needs' ? 'Kebutuhan' : k === 'wants' ? 'Keinginan' : 'Tabungan'}
        <small>${k === 'needs' ? 'Makan, rumah, transport, sekolah' : k === 'wants' ? 'Hiburan, gaya hidup, lain-lain' : 'Dana darurat, DP rumah, liburan'}</small></div>
      <div>
        <input type="range" id="alloc-${k}" min="0" max="100" step="1" value="${a[k]}" aria-label="Alokasi ${k} persen">
        <div class="meter" style="margin-top:6px"><i style="width:${a[k]}%;background:${k === 'save' ? 'var(--accent)' : k === 'needs' ? 'var(--blue)' : 'var(--warn)'}"></i></div>
      </div>
      <div class="amt num"><span id="alloc-${k}-pct">${a[k]}%</span><br><span id="alloc-${k}-rp">${rupiah(a.income * a[k] / 100)}</span></div>
    </div>`).join('')}
    <p class="inline-note" id="alloc-sum"></p>
  </div>
  <div class="card">
    <h2>Belanja nyata vs target</h2>
    <table>
      <thead><tr><th>Kelompok</th><th class="amt">Nyata Nov 2026</th><th class="amt">Target 50/30/20</th><th class="amt">Status</th></tr></thead>
      <tbody>
        ${[['Kebutuhan', 'needs'], ['Keinginan', 'wants'], ['Tabungan', 'save']].map(([lbl, k]) => `
        <tr><td>${lbl}</td><td class="amt num">${pct(actual[k])}</td><td class="amt num">${pct(TARGETS[k], 0)}</td><td class="amt">${statusBadge(actual[k], TARGETS[k], k)}</td></tr>`).join('')}
      </tbody>
    </table>
    <div class="callout"><p><strong>Yang perlu diperbaiki:</strong> kebutuhan 69,8% — jauh di atas 50%. Pemicunya kontrakan Rp2.200.000 dan belanja dapur Rp3.250.000. Dua tuas tercepat: pindah ke kontrakan Rp1.800.000 (hemat Rp400.000/bulan) atau belanja pasar mingguan dengan daftar tetap.</p>
    <p class="muted small">Belanja nyata = ${rupiah(totalSpend())} dari pemasukan ${rupiah(totalIncome())}; tabungan nyata ${rupiah(totalIncome() - totalSpend())} (${pct(1 - totalSpend() / totalIncome())}).</p></div>
  </div>`;

  const incomeEl = el.querySelector('#alloc-income');
  const sliders = ['needs', 'wants', 'save'].map((k) => el.querySelector('#alloc-' + k));
  function refresh() {
    const inc = Math.max(0, Number(incomeEl.value) || 0);
    let sum = 0;
    sliders.forEach((s) => { sum += Number(s.value); });
    sliders.forEach((s, i) => {
      const k = ['needs', 'wants', 'save'][i];
      el.querySelector('#alloc-' + k + '-pct').textContent = s.value + '%';
      el.querySelector('#alloc-' + k + '-rp').textContent = rupiah(inc * Number(s.value) / 100);
      s.parentElement.querySelector('.meter i').style.width = s.value + '%';
    });
    el.querySelector('#alloc-left').textContent = rupiah(inc * (100 - sum) / 100);
    el.querySelector('#alloc-sum').textContent = sum === 100
      ? `Total alokasi ${sum}% — pas 100%.`
      : `Total alokasi ${sum}% — ${sum < 100 ? 'masih ada ' + (100 - sum) + '% belum dialokasikan' : 'melebihi 100%, kurangi salah satu slider'}.`;
    saveAlloc({ income: inc, needs: Number(sliders[0].value), wants: Number(sliders[1].value), save: Number(sliders[2].value) });
  }
  incomeEl.addEventListener('input', refresh);
  sliders.forEach((s) => s.addEventListener('input', refresh));
  refresh();
}

// Kalkulator cepat: tambah baris belanja, lihat sisa anggaran langsung.
export function renderCalculator(el) {
  el.innerHTML = `
  <div class="card">
    <h2>Kalkulator anggaran bulanan</h2>
    <p class="muted small" style="margin-top:-6px">Masukkan pemasukan dan tiap rencana belanja — sisa uang terlihat langsung.</p>
    <div class="form-row f-3">
      <div><label for="calc-income">Pemasukan / bulan (Rp)</label><input type="number" id="calc-income" min="0" step="50000" value="${totalIncome()}"></div>
      <div><label for="calc-item">Rencana belanja</label><input type="text" id="calc-item" placeholder="cth. Belanja dapur" maxlength="60"></div>
      <div><label for="calc-amount">Jumlah (Rp)</label><input type="number" id="calc-amount" min="0" step="10000" placeholder="0"></div>
    </div>
    <div style="margin-top:12px;display:flex;gap:10px;align-items:center">
      <button id="calc-add" type="button">+ Tambah rencana</button>
      <span class="muted small" id="calc-total"></span>
    </div>
    <div id="calc-list" style="margin-top:10px"></div>
  </div>`;
  const items = [
    { label: 'Kontrakan', amount: 2200000 },
    { label: 'Belanja dapur', amount: 3250000 },
    { label: 'Transportasi', amount: 1150000 },
    { label: 'SPP sekolah', amount: 950000 },
  ];
  const listEl = el.querySelector('#calc-list');
  const totalEl = el.querySelector('#calc-total');
  function draw() {
    const inc = Math.max(0, Number(el.querySelector('#calc-income').value) || 0);
    const spent = items.reduce((s, x) => s + x.amount, 0);
    listEl.innerHTML = items.length ? `<table><thead><tr><th>Rencana</th><th class="amt">Jumlah</th><th></th></tr></thead><tbody>
      ${items.map((x, i) => `<tr><td>${esc(x.label)}</td><td class="amt num">${rupiah(x.amount)}</td><td style="text-align:right"><button class="danger" data-i="${i}" type="button">Hapus</button></td></tr>`).join('')}
      <tfoot><tr><td>Total rencana</td><td class="amt num">${rupiah(spent)}</td><td></td></tr></tfoot></table>` : '<p class="empty">Belum ada rencana belanja.</p>';
    const left = inc - spent;
    totalEl.innerHTML = `Sisa: <strong class="num" style="color:${left >= 0 ? 'var(--accent)' : 'var(--bad)'}">${rupiah(left)}</strong> (${left >= 0 ? 'masih cukup' : 'melebihi pemasukan'})`;
    listEl.querySelectorAll('button.danger').forEach((b) => b.addEventListener('click', () => {
      items.splice(Number(b.dataset.i), 1); draw();
    }));
  }
  el.querySelector('#calc-income').addEventListener('input', draw);
  el.querySelector('#calc-add').addEventListener('click', () => {
    const label = el.querySelector('#calc-item').value.trim();
    const amount = Number(el.querySelector('#calc-amount').value) || 0;
    if (!label || amount <= 0) { el.querySelector('#calc-item').focus(); return; }
    items.push({ label, amount });
    el.querySelector('#calc-item').value = '';
    el.querySelector('#calc-amount').value = '';
    draw();
  });
  draw();
}
