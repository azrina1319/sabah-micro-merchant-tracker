const STORAGE_KEY = 'sabah_merchant_tx_v3';
const THEME_KEY = 'sabah_theme';
const LANG_KEY = 'sabah_lang';
const GOAL_KEY = 'sabah_profit_goal';

const i18n = {
  en: {
    title: 'Sabah Micro-Merchant Tracker',
    subtitle: 'Daily OPEX, Profit Margin & Payment Channels',
    logTransaction: 'Log Transaction',
    date: 'Date',
    category: 'Category',
    sales: 'Sales',
    stock: 'Stock Cost',
    opex: 'Operating Expense (OPEX)',
    other: 'Other',
    channel: 'Payment Channel',
    cash: 'Cash',
    qr: 'QR / E-Wallet',
    digital: 'Digital Wallet',
    description: 'Description',
    descPlaceholder: 'e.g. Waffle ingredients, DuitNow QR sales',
    amount: 'Amount (MYR)',
    addTransaction: 'Add Transaction',
    updateTransaction: 'Update Transaction',
    cancel: 'Cancel',
    dailyGoal: 'Daily Net Profit Goal (MYR)',
    saveGoal: 'Save Goal',
    loadSample: 'Load Sample Data',
    importCSV: 'Import CSV',
    exportCSV: 'Export CSV',
    exportJSON: 'Export JSON',
    clearAll: 'Clear All',
    weeklySummary: 'Weekly Summary',
    dailySummary: 'Daily Summary & Alerts',
    channelChart: 'Payment Channels (Sales)',
    trendChart: 'Daily Net Cash Flow',
    recentTx: 'Recent Transactions',
    noData: 'No transactions yet. Add some or load sample data.',
    weekOf: 'Week of',
    salesLabel: 'Sales',
    stockOpex: 'Stock + OPEX',
    netCash: 'Net Cash',
    margin: 'Margin',
    highCost: 'High Cost',
    healthy: 'Healthy',
    highCostInsight: 'High cost day ({pct}%): Stock + OPEX exceeded 60% of sales. Check ingredient waste or high OPEX items.',
    goalReached: 'Goal reached! Net: {net} (Goal: {goal})',
    goalProgress: 'Progress: {net} / {goal} ({pct}%)',
    edit: 'Edit',
    delete: 'Delete',
    confirmDelete: 'Delete this transaction?',
    confirmSample: 'Replace current data with sample transactions?',
    confirmClear: 'Clear all transactions? This cannot be undone.',
    noExport: 'No data to export',
    goalSaved: 'Goal saved',
    importSuccess: 'Imported {n} transactions',
    importError: 'Could not parse CSV. Expected headers: date,category,channel,description,amount'
  },
  ms: {
    title: 'Penjejak Mikro-Peniaga Sabah',
    subtitle: 'OPEX Harian, Margin Keuntungan & Saluran Pembayaran',
    logTransaction: 'Rekod Transaksi',
    date: 'Tarikh',
    category: 'Kategori',
    sales: 'Jualan',
    stock: 'Kos Stok',
    opex: 'Perbelanjaan Operasi (OPEX)',
    other: 'Lain-lain',
    channel: 'Saluran Pembayaran',
    cash: 'Tunai',
    qr: 'QR / E-Wallet',
    digital: 'Dompet Digital',
    description: 'Penerangan',
    descPlaceholder: 'cth. Bahan waffle, jualan DuitNow QR',
    amount: 'Jumlah (MYR)',
    addTransaction: 'Tambah Transaksi',
    updateTransaction: 'Kemaskini Transaksi',
    cancel: 'Batal',
    dailyGoal: 'Sasaran Untung Bersih Harian (MYR)',
    saveGoal: 'Simpan Sasaran',
    loadSample: 'Muat Data Contoh',
    importCSV: 'Import CSV',
    exportCSV: 'Eksport CSV',
    exportJSON: 'Eksport JSON',
    clearAll: 'Kosongkan Semua',
    weeklySummary: 'Ringkasan Mingguan',
    dailySummary: 'Ringkasan Harian & Amaran',
    channelChart: 'Saluran Pembayaran (Jualan)',
    trendChart: 'Aliran Tunai Bersih Harian',
    recentTx: 'Transaksi Terkini',
    noData: 'Belum ada transaksi. Tambah atau muat data contoh.',
    weekOf: 'Minggu',
    salesLabel: 'Jualan',
    stockOpex: 'Stok + OPEX',
    netCash: 'Tunai Bersih',
    margin: 'Margin',
    highCost: 'Kos Tinggi',
    healthy: 'Sihat',
    highCostInsight: 'Hari kos tinggi ({pct}%): Stok + OPEX melebihi 60% jualan. Semak pembaziran bahan atau item OPEX tinggi.',
    goalReached: 'Sasaran tercapai! Bersih: {net} (Sasaran: {goal})',
    goalProgress: 'Kemajuan: {net} / {goal} ({pct}%)',
    edit: 'Sunting',
    delete: 'Padam',
    confirmDelete: 'Padam transaksi ini?',
    confirmSample: 'Ganti data semasa dengan data contoh?',
    confirmClear: 'Kosongkan semua transaksi? Tindakan ini tidak boleh dibatalkan.',
    noExport: 'Tiada data untuk dieksport',
    goalSaved: 'Sasaran disimpan',
    importSuccess: 'Diimport {n} transaksi',
    importError: 'Tidak dapat membaca CSV. Header yang dijangka: date,category,channel,description,amount'
  }
};

let currentLang = localStorage.getItem(LANG_KEY) || 'en';
let transactions = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
let profitGoal = parseFloat(localStorage.getItem(GOAL_KEY) || '0') || 0;
let channelChart = null;
let trendChart = null;
let editingId = null;

const form = document.getElementById('txForm');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelEdit = document.getElementById('cancelEdit');
const editIdInput = document.getElementById('editId');
const txDate = document.getElementById('txDate');
const category = document.getElementById('category');
const channel = document.getElementById('channel');
const description = document.getElementById('description');
const amount = document.getElementById('amount');
const profitGoalInput = document.getElementById('profitGoal');
const saveGoalBtn = document.getElementById('saveGoal');
const dailySummary = document.getElementById('dailySummary');
const weeklySummary = document.getElementById('weeklySummary');
const txList = document.getElementById('txList');
const loadSampleBtn = document.getElementById('loadSample');
const importCSVBtn = document.getElementById('importCSV');
const csvFileInput = document.getElementById('csvFile');
const exportCSVBtn = document.getElementById('exportCSV');
const exportJSONBtn = document.getElementById('exportJSON');
const clearAllBtn = document.getElementById('clearAll');
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');

function t(key, params = {}) {
  let str = i18n[currentLang][key] || i18n.en[key] || key;
  Object.keys(params).forEach(k => {
    str = str.replace(`{${k}}`, params[k]);
  });
  return str;
}

function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'OPTION') el.textContent = t(key);
    else el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
  });
  langToggle.textContent = currentLang === 'en' ? 'MS' : 'EN';
  if (editingId) {
    formTitle.textContent = t('logTransaction'); // will be overridden below if editing
    submitBtn.textContent = t('updateTransaction');
  } else {
    formTitle.textContent = t('logTransaction');
    submitBtn.textContent = t('addTransaction');
  }
  render();
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem(THEME_KEY, theme);
}

const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
applyTheme(savedTheme);
applyLang();

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

langToggle.addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'ms' : 'en';
  localStorage.setItem(LANG_KEY, currentLang);
  applyLang();
});

txDate.valueAsDate = new Date();
if (profitGoal > 0) profitGoalInput.value = profitGoal;

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatMoney(n) {
  return 'RM ' + Number(n).toFixed(2);
}

function getWeekKey(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const start = new Date(d);
  start.setDate(d.getDate() - d.getDay());
  return start.toISOString().slice(0, 10);
}

function render() {
  renderWeeklySummary();
  renderDailySummary();
  renderTransactionList();
  renderCharts();
}

function renderWeeklySummary() {
  const byWeek = {};
  transactions.forEach(tx => {
    const wk = getWeekKey(tx.date);
    if (!byWeek[wk]) byWeek[wk] = { sales: 0, stock: 0, opex: 0, other: 0 };
    if (tx.category === 'SALES') byWeek[wk].sales += tx.amount;
    else if (tx.category === 'STOCK') byWeek[wk].stock += tx.amount;
    else if (tx.category === 'OPEX') byWeek[wk].opex += tx.amount;
    else byWeek[wk].other += tx.amount;
  });

  const weeks = Object.keys(byWeek).sort().reverse();
  if (weeks.length === 0) {
    weeklySummary.innerHTML = `<p>${t('noData')}</p>`;
    return;
  }

  weeklySummary.innerHTML = weeks.map(wk => {
    const w = byWeek[wk];
    const costs = w.stock + w.opex + w.other;
    const net = w.sales - costs;
    const margin = w.sales > 0 ? ((net / w.sales) * 100).toFixed(1) : 0;
    const alert = w.sales > 0 && costs > 0.6 * w.sales;
    return `
      <div class="week-block">
        <h3>${t('weekOf')} ${wk}</h3>
        <div class="summary-grid">
          <div class="stat"><div class="label">${t('salesLabel')}</div><div class="value">${formatMoney(w.sales)}</div></div>
          <div class="stat"><div class="label">${t('stockOpex')}</div><div class="value">${formatMoney(costs)}</div></div>
          <div class="stat"><div class="label">${t('netCash')}</div><div class="value">${formatMoney(net)}</div></div>
          <div class="stat ${alert ? 'alert' : ''}"><div class="label">${t('margin')}</div><div class="value">${margin}%</div><div>${alert ? t('highCost') : t('healthy')}</div></div>
        </div>
      </div>
    `;
  }).join('');
}

function renderDailySummary() {
  const byDate = {};
  transactions.forEach(tx => {
    if (!byDate[tx.date]) byDate[tx.date] = { sales: 0, stock: 0, opex: 0, other: 0 };
    if (tx.category === 'SALES') byDate[tx.date].sales += tx.amount;
    else if (tx.category === 'STOCK') byDate[tx.date].stock += tx.amount;
    else if (tx.category === 'OPEX') byDate[tx.date].opex += tx.amount;
    else byDate[tx.date].other += tx.amount;
  });

  const dates = Object.keys(byDate).sort().reverse();
  if (dates.length === 0) {
    dailySummary.innerHTML = `<p>${t('noData')}</p>`;
    return;
  }

  dailySummary.innerHTML = dates.map(date => {
    const d = byDate[date];
    const costs = d.stock + d.opex + d.other;
    const net = d.sales - costs;
    const margin = d.sales > 0 ? ((net / d.sales) * 100).toFixed(1) : 0;
    const costPct = d.sales > 0 ? ((costs / d.sales) * 100).toFixed(1) : 0;
    const alert = d.sales > 0 && costs > 0.6 * d.sales;
    let insight = '';
    if (alert) {
      insight = `<div class="insight">${t('highCostInsight', { pct: costPct })}</div>`;
    }
    let goalHtml = '';
    if (profitGoal > 0) {
      const pct = Math.min(100, Math.round((net / profitGoal) * 100));
      const reached = net >= profitGoal;
      goalHtml = `<div class="goal-progress">${reached ? t('goalReached', { net: formatMoney(net), goal: formatMoney(profitGoal) }) : t('goalProgress', { net: formatMoney(net), goal: formatMoney(profitGoal), pct })}</div>`;
    }
    return `
      <div class="summary-grid">
        <div class="stat"><div class="label">${date}</div><div class="value">${t('salesLabel')}</div><div>${formatMoney(d.sales)}</div></div>
        <div class="stat"><div class="label">Stock</div><div class="value">${formatMoney(d.stock)}</div></div>
        <div class="stat"><div class="label">OPEX</div><div class="value">${formatMoney(d.opex)}</div></div>
        <div class="stat"><div class="label">${t('netCash')}</div><div class="value">${formatMoney(net)}</div></div>
        <div class="stat ${alert ? 'alert' : ''}"><div class="label">${t('margin')}</div><div class="value">${margin}%</div><div>${alert ? t('highCost') : t('healthy')}</div></div>
      </div>
      ${insight}
      ${goalHtml}
    `;
  }).join('');
}

function renderTransactionList() {
  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  if (sorted.length === 0) {
    txList.innerHTML = `<p>${t('noData')}</p>`;
    return;
  }
  txList.innerHTML = sorted.slice(0, 30).map(tx => `
    <div class="tx-item">
      <span>${tx.date}</span>
      <span class="badge ${tx.category}">${tx.category}</span>
      <span>${escapeHtml(tx.description)} <small>(${tx.channel})</small></span>
      <span style="font-weight:600">${formatMoney(tx.amount)}</span>
      <span class="actions">
        <button class="small secondary" onclick="startEdit(${tx.id})">${t('edit')}</button>
        <button class="small danger" onclick="deleteTx(${tx.id})">${t('delete')}</button>
      </span>
    </div>
  `).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c]));
}

function renderCharts() {
  const sales = transactions.filter(t => t.category === 'SALES');
  const channels = { CASH: 0, QR_EWALLET: 0, DIGITAL_WALLET: 0 };
  sales.forEach(t => { channels[t.channel] = (channels[t.channel] || 0) + t.amount; });

  const ctx1 = document.getElementById('channelChart');
  if (channelChart) channelChart.destroy();
  channelChart = new Chart(ctx1, {
    type: 'doughnut',
    data: {
      labels: [t('cash'), t('qr'), t('digital')],
      datasets: [{
        data: [channels.CASH, channels.QR_EWALLET, channels.DIGITAL_WALLET],
        backgroundColor: ['#0d9488', '#f59e0b', '#3b82f6']
      }]
    },
    options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
  });

  const byDate = {};
  transactions.forEach(tx => {
    if (!byDate[tx.date]) byDate[tx.date] = { sales: 0, costs: 0 };
    if (tx.category === 'SALES') byDate[tx.date].sales += tx.amount;
    else byDate[tx.date].costs += tx.amount;
  });
  const dates = Object.keys(byDate).sort();
  const nets = dates.map(d => byDate[d].sales - byDate[d].costs);

  const ctx2 = document.getElementById('trendChart');
  if (trendChart) trendChart.destroy();
  trendChart = new Chart(ctx2, {
    type: 'line',
    data: {
      labels: dates,
      datasets: [{
        label: t('netCash'),
        data: nets,
        borderColor: '#0d9488',
        backgroundColor: 'rgba(13,148,136,0.15)',
        tension: 0.3,
        fill: true
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: false } }
    }
  });
}

function startEdit(id) {
  const tx = transactions.find(t => t.id === id);
  if (!tx) return;
  editingId = id;
  editIdInput.value = id;
  txDate.value = tx.date;
  category.value = tx.category;
  channel.value = tx.channel;
  description.value = tx.description;
  amount.value = tx.amount;
  formTitle.textContent = t('logTransaction');
  submitBtn.textContent = t('updateTransaction');
  cancelEdit.style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEditMode() {
  editingId = null;
  editIdInput.value = '';
  form.reset();
  txDate.valueAsDate = new Date();
  formTitle.textContent = t('logTransaction');
  submitBtn.textContent = t('addTransaction');
  cancelEdit.style.display = 'none';
}

function deleteTx(id) {
  if (!confirm(t('confirmDelete'))) return;
  transactions = transactions.filter(t => t.id !== id);
  save();
  render();
}

window.startEdit = startEdit;
window.deleteTx = deleteTx;

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = {
    date: txDate.value,
    category: category.value,
    channel: channel.value,
    description: description.value.trim(),
    amount: parseFloat(amount.value)
  };
  if (editingId) {
    const idx = transactions.findIndex(t => t.id === editingId);
    if (idx >= 0) transactions[idx] = { ...transactions[idx], ...data };
    cancelEditMode();
  } else {
    transactions.push({ id: Date.now(), ...data });
  }
  save();
  render();
  if (!editingId) {
    form.reset();
    txDate.valueAsDate = new Date();
  }
});

cancelEdit.addEventListener('click', cancelEditMode);

saveGoalBtn.addEventListener('click', () => {
  profitGoal = parseFloat(profitGoalInput.value) || 0;
  localStorage.setItem(GOAL_KEY, profitGoal);
  alert(t('goalSaved'));
  render();
});

loadSampleBtn.addEventListener('click', () => {
  if (!confirm(t('confirmSample'))) return;
  transactions = [
    {id:1001,date:'2026-11-18',category:'STOCK',channel:'CASH',description:'Tepung, gula, coklat & bahan waffle',amount:85.0},
    {id:1002,date:'2026-11-18',category:'OPEX',channel:'QR_EWALLET',description:'Gas memasak & pembungkus kertas',amount:32.5},
    {id:1003,date:'2026-11-18',category:'SALES',channel:'CASH',description:'Jualan tunai gerai depan rumah',amount:145.0},
    {id:1004,date:'2026-11-18',category:'SALES',channel:'QR_EWALLET',description:'Jualan DuitNow QR',amount:110.0},
    {id:1005,date:'2026-11-18',category:'SALES',channel:'DIGITAL_WALLET',description:'Penyelesaian dompet digital',amount:45.0},
    {id:1006,date:'2026-11-19',category:'STOCK',channel:'QR_EWALLET',description:'Tambah stok topping & minuman',amount:60.0},
    {id:1007,date:'2026-11-19',category:'OPEX',channel:'CASH',description:'Ais batu & elektrik harian',amount:18.0},
    {id:1008,date:'2026-11-19',category:'SALES',channel:'CASH',description:'Jualan tunai petang',amount:160.0},
    {id:1009,date:'2026-11-19',category:'SALES',channel:'QR_EWALLET',description:'Jualan DuitNow QR',amount:135.0},
    {id:1010,date:'2026-11-19',category:'SALES',channel:'DIGITAL_WALLET',description:'Penyelesaian dompet digital',amount:50.0}
  ];
  save();
  render();
});

importCSVBtn.addEventListener('click', () => csvFileInput.click());

csvFileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const text = ev.target.result;
      const lines = text.trim().split(/\r?\n/);
      if (lines.length < 2) throw new Error('empty');
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase().replace(/"/g,''));
      const required = ['date','category','channel','description','amount'];
      if (!required.every(r => headers.includes(r))) throw new Error('headers');
      const idx = {};
      required.forEach(r => idx[r] = headers.indexOf(r));
      const imported = [];
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',').map(c => c.trim().replace(/^"|"$/g,''));
        if (cols.length < 5) continue;
        imported.push({
          id: Date.now() + i,
          date: cols[idx.date],
          category: cols[idx.category].toUpperCase(),
          channel: cols[idx.channel].toUpperCase(),
          description: cols[idx.description],
          amount: parseFloat(cols[idx.amount]) || 0
        });
      }
      if (imported.length === 0) throw new Error('none');
      transactions = imported;
      save();
      render();
      alert(t('importSuccess', { n: imported.length }));
    } catch (err) {
      alert(t('importError'));
    }
    csvFileInput.value = '';
  };
  reader.readAsText(file);
});

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

exportCSVBtn.addEventListener('click', () => {
  if (transactions.length === 0) return alert(t('noExport'));
  const headers = ['id','date','category','channel','description','amount'];
  const rows = transactions.map(t => headers.map(h => `"${String(t[h] || '').replace(/"/g,'""')}"`).join(','));
  download('sabah-merchant-transactions.csv', [headers.join(','), ...rows].join('\n'), 'text/csv');
});

exportJSONBtn.addEventListener('click', () => {
  if (transactions.length === 0) return alert(t('noExport'));
  download('sabah-merchant-transactions.json', JSON.stringify(transactions, null, 2), 'application/json');
});

clearAllBtn.addEventListener('click', () => {
  if (confirm(t('confirmClear'))) {
    transactions = [];
    save();
    render();
  }
});

render();
