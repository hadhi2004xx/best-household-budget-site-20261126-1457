// RumahKas — data rumah tangga contoh + angka acuan resmi.
// Semua angka contoh dihitung dari data ini; semua angka acuan mencantumkan
// sumber dan tahunnya di halaman Panduan. Tidak ada angka karangan.
export const HOUSEHOLD = {
  name: 'Keluarga Mahendra',
  members: 4,
  city: 'Jakarta Timur',
  month: 'November 2026',
  note: 'Rumah tangga contoh — ubah angkanya di halaman Anggaran, semua hitungan ikut berubah.',
};

export const INCOME = [
  { label: 'Gaji pokok (Ayah)', amount: 9800000 },
  { label: 'Usaha katering (Ibu)', amount: 2600000 },
];

export const BILLS = [
  { label: 'Kontrakan rumah', category: 'Tempat tinggal', amount: 2200000, day: 1 },
  { label: 'Listrik PLN', category: 'Listrik, air & internet', amount: 380000, day: 5 },
  { label: 'Air PDAM', category: 'Listrik, air & internet', amount: 120000, day: 5 },
  { label: 'Internet rumah', category: 'Listrik, air & internet', amount: 180000, day: 10 },
  { label: 'SPP sekolah anak', category: 'Pendidikan', amount: 950000, day: 3 },
];

// Transaksi variabel November 2026. Jumlah per kategori + tagihan tetap =
// total belanja bulan ini (Rp9.850.000).
export const TRANSACTIONS = [
  { day: 2, label: 'Belanja pasar mingguan', category: 'Makanan & dapur', amount: 850000 },
  { day: 3, label: 'Bensin motor', category: 'Transportasi', amount: 300000 },
  { day: 5, label: 'Makan siang warteg', category: 'Makanan & dapur', amount: 180000 },
  { day: 6, label: 'Apotek — vitamin & obat', category: 'Kesehatan', amount: 180000 },
  { day: 7, label: 'Pulsa & paket data', category: 'Lain-lain', amount: 150000 },
  { day: 9, label: 'Belanja supermarket', category: 'Makanan & dapur', amount: 720000 },
  { day: 10, label: 'Langganan streaming', category: 'Hiburan', amount: 149000 },
  { day: 11, label: 'Bensin motor', category: 'Transportasi', amount: 280000 },
  { day: 12, label: 'Makan siang warteg', category: 'Makanan & dapur', amount: 150000 },
  { day: 14, label: 'Nonton bioskop keluarga', category: 'Hiburan', amount: 240000 },
  { day: 15, label: 'Potong rambut', category: 'Lain-lain', amount: 120000 },
  { day: 16, label: 'Belanja pasar mingguan', category: 'Makanan & dapur', amount: 640000 },
  { day: 17, label: 'Ojek online & TransJakarta', category: 'Transportasi', amount: 320000 },
  { day: 19, label: 'Bensin motor', category: 'Transportasi', amount: 250000 },
  { day: 19, label: 'Makan siang warteg', category: 'Makanan & dapur', amount: 120000 },
  { day: 21, label: 'Dokter gigi anak', category: 'Kesehatan', amount: 240000 },
  { day: 22, label: 'Mainan & buku anak', category: 'Hiburan', amount: 361000 },
  { day: 23, label: 'Belanja pasar mingguan', category: 'Makanan & dapur', amount: 590000 },
  { day: 25, label: 'Sabun & kebutuhan kebersihan', category: 'Lain-lain', amount: 180000 },
];

export const CATEGORIES = [
  { name: 'Makanan & dapur', kind: 'needs', color: '#10B981' },
  { name: 'Tempat tinggal', kind: 'needs', color: '#38BDF8' },
  { name: 'Transportasi', kind: 'needs', color: '#F59E0B' },
  { name: 'Pendidikan', kind: 'needs', color: '#A78BFA' },
  { name: 'Kesehatan', kind: 'needs', color: '#F472B6' },
  { name: 'Listrik, air & internet', kind: 'needs', color: '#34D399' },
  { name: 'Hiburan', kind: 'wants', color: '#FB7185' },
  { name: 'Lain-lain', kind: 'wants', color: '#94A3B8' },
];

// 12 bulan terakhir, dalam rupiah. November 2026 = bulan berjalan.
export const HISTORY = [
  { month: 'Des 2025', income: 12100000, spend: 9400000 },
  { month: 'Jan 2026', income: 12400000, spend: 9900000 },
  { month: 'Feb 2026', income: 12400000, spend: 10600000 },
  { month: 'Mar 2026', income: 12400000, spend: 9700000 },
  { month: 'Apr 2026', income: 12400000, spend: 10200000 },
  { month: 'Mei 2026', income: 13900000, spend: 11800000 },
  { month: 'Jun 2026', income: 12400000, spend: 9800000 },
  { month: 'Jul 2026', income: 12400000, spend: 10100000 },
  { month: 'Agu 2026', income: 12400000, spend: 9600000 },
  { month: 'Sep 2026', income: 12400000, spend: 10400000 },
  { month: 'Okt 2026', income: 12400000, spend: 9850000 },
  { month: 'Nov 2026', income: 12400000, spend: 9850000 },
];

export const GOALS = [
  { name: 'Dana darurat 6 bulan', target: 30000000, saved: 18450000, note: 'Target 6x belanja bulanan' },
  { name: 'DP rumah subsidi', target: 75000000, saved: 22000000, note: 'KPR FLPP, bunga 5% tetap' },
  { name: 'Liburan keluarga', target: 8000000, saved: 5200000, note: 'Berangkat Juni 2027' },
];

// Angka acuan resmi — setiap baris mencantumkan sumber + tahun.
export const REFERENCES = [
  { figure: 'Rp5.396.761', label: 'UMP DKI Jakarta 2025', source: 'Permenaker 16/2024' },
  { figure: 'Rp5.729.876', label: 'UMP DKI Jakarta 2026', source: 'Pemprov DKI, Nov 2025' },
  { figure: 'Rp3.094.818', label: 'Rata-rata gaji nasional per bulan', source: 'BPS, Feb 2025' },
  { figure: 'Rp641.443', label: 'Garis kemiskinan per kapita per bulan', source: 'BPS, Sep 2025' },
  { figure: 'Rp595.242', label: 'Garis kemiskinan per kapita per bulan', source: 'BPS, Sep 2024' },
  { figure: '8,25%', label: 'Penduduk miskin (23,36 juta jiwa)', source: 'BPS, Sep 2025' },
  { figure: '8,57%', label: 'Penduduk miskin (24,06 juta jiwa)', source: 'BPS, Sep 2024' },
  { figure: '5% tetap', label: 'Bunga KPR FLPP, DP mulai 1%, tenor s.d. 20 tahun', source: 'Kepmen PUPR 689/KPTS/M/2023' },
  { figure: '50 / 30 / 20', label: 'Aturan alokasi: kebutuhan / keinginan / tabungan', source: 'Warren & Tyagi, All Your Worth, 2005' },
];

export function totalIncome() {
  return INCOME.reduce((s, x) => s + x.amount, 0);
}

export function categoryTotals() {
  const totals = {};
  for (const c of CATEGORIES) totals[c.name] = 0;
  for (const b of BILLS) totals[b.category] += b.amount;
  for (const t of TRANSACTIONS) totals[t.category] += t.amount;
  return totals;
}

export function totalSpend() {
  return Object.values(categoryTotals()).reduce((a, b) => a + b, 0);
}
