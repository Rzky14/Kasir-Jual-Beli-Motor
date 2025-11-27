// ========================================
// MOTOR POS PRO - Professional POS System
// ========================================

// ---- Configuration ----
const CONFIG = {
  STORAGE_KEY: 'motorpos_data_v2',
  TRANSACTIONS_KEY: 'motorpos_transactions_v2',
  SETTINGS_KEY: 'motorpos_settings_v2',
  LOW_STOCK_THRESHOLD: 3
};

// ---- Initial Data ----
const DEFAULT_MOTORS = [
  { kode: 'M001', nama: 'Honda Beat 2023', harga: 17500000, stok: 15 },
  { kode: 'M002', nama: 'Yamaha Nmax 2023', harga: 32000000, stok: 8 },
  { kode: 'M003', nama: 'Suzuki Satria F150', harga: 28000000, stok: 5 },
  { kode: 'M004', nama: 'Honda Vario 125', harga: 21000000, stok: 12 },
  { kode: 'M005', nama: 'Kawasaki Ninja 250', harga: 65000000, stok: 3 },
  { kode: 'M006', nama: 'Honda PCX 160', harga: 31000000, stok: 10 },
  { kode: 'M007', nama: 'Yamaha Aerox 155', harga: 24500000, stok: 7 },
  { kode: 'M008', nama: 'Suzuki GSX-R150', harga: 35000000, stok: 4 }
];

// ---- Global State ----
let motors = [];
let originalStock = {};
let cart = [];
let transactions = [];
let settings = {
  autoPrint: false,
  persist: true,
  sound: true,
  storeName: 'Motor POS Pro',
  storeAddress: '',
  storePhone: ''
};
let currentView = 'dashboard';

// ---- DOM Elements ----
const elements = {
  // Navigation
  dashboardBtn: document.getElementById('dashboardBtn'),
  transactionBtn: document.getElementById('transactionBtn'),
  reportBtn: document.getElementById('reportBtn'),
  helpBtn: document.getElementById('helpBtn'),
  settingsBtn: document.getElementById('settingsBtn'),
  
  // Sections
  statsSection: document.getElementById('statsSection'),
  mainContent: document.getElementById('mainContent'),
  reportSection: document.getElementById('reportSection'),
  
  // Stats
  statSalesToday: document.getElementById('statSalesToday'),
  statTransactions: document.getElementById('statTransactions'),
  statMotorsSold: document.getElementById('statMotorsSold'),
  statAvgTransaction: document.getElementById('statAvgTransaction'),
  statSalesChange: document.getElementById('statSalesChange'),
  statTransTime: document.getElementById('statTransTime'),
  statTopSeller: document.getElementById('statTopSeller'),
  statStockAlert: document.getElementById('statStockAlert'),
  
  // Motor List
  motorList: document.getElementById('motorList'),
  searchInput: document.getElementById('searchInput'),
  sortSelect: document.getElementById('sortSelect'),
  filterStock: document.getElementById('filterStock'),
  totalStok: document.getElementById('total-stok'),
  selectMotor: document.getElementById('selectMotor'),
  
  // Transaction Form
  qtyInput: document.getElementById('qtyInput'),
  discountInput: document.getElementById('discountInput'),
  noteInput: document.getElementById('noteInput'),
  addBtn: document.getElementById('addBtn'),
  
  // Cart
  cartTable: document.querySelector('#cartTable tbody'),
  subtotalAmount: document.getElementById('subtotalAmount'),
  discountAmount: document.getElementById('discountAmount'),
  totalAmount: document.getElementById('totalAmount'),
  discountRow: document.getElementById('discountRow'),
  
  // Payment
  paymentMethod: document.getElementById('paymentMethod'),
  cashPaymentSection: document.getElementById('cashPaymentSection'),
  nonCashSection: document.getElementById('nonCashSection'),
  paidInput: document.getElementById('paidInput'),
  refNumber: document.getElementById('refNumber'),
  quickCash: document.getElementById('quickCash'),
  changeDisplay: document.getElementById('changeDisplay'),
  changeAmt: document.getElementById('changeAmt'),
  payBtn: document.getElementById('payBtn'),
  clearBtn: document.getElementById('clearBtn'),
  
  // Customer
  customerName: document.getElementById('customerName'),
  customerPhone: document.getElementById('customerPhone'),
  customerAddress: document.getElementById('customerAddress'),
  
  // Receipt Modal
  overlay: document.getElementById('overlay'),
  receiptContent: document.getElementById('receiptContent'),
  closeReceipt: document.getElementById('closeReceipt'),
  printReceipt: document.getElementById('printReceipt'),
  downloadReceipt: document.getElementById('downloadReceipt'),
  emailReceipt: document.getElementById('emailReceipt'),
  
  // Help Modal
  helpOverlay: document.getElementById('helpOverlay'),
  closeHelp: document.getElementById('closeHelp'),
  
  // Settings Modal
  settingsOverlay: document.getElementById('settingsOverlay'),
  closeSettings: document.getElementById('closeSettings'),
  autoPrintReceipt: document.getElementById('autoPrintReceipt'),
  persistToggle: document.getElementById('persistToggle'),
  soundEnabled: document.getElementById('soundEnabled'),
  storeName: document.getElementById('storeName'),
  storeAddress: document.getElementById('storeAddress'),
  storePhone: document.getElementById('storePhone'),
  resetDataBtn: document.getElementById('resetDataBtn'),
  exportDataBtn: document.getElementById('exportDataBtn'),
  
  // Reports
  reportStartDate: document.getElementById('reportStartDate'),
  reportEndDate: document.getElementById('reportEndDate'),
  filterReportBtn: document.getElementById('filterReportBtn'),
  reportTotalTrans: document.getElementById('reportTotalTrans'),
  reportTotalSales: document.getElementById('reportTotalSales'),
  reportMotorsSold: document.getElementById('reportMotorsSold'),
  reportAvgSale: document.getElementById('reportAvgSale'),
  reportTable: document.querySelector('#reportTable tbody')
};

// ---- Storage Functions ----
function loadData() {
  try {
    const stored = localStorage.getItem(CONFIG.STORAGE_KEY);
    motors = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_MOTORS));
    motors.forEach(m => originalStock[m.kode] = m.stok);
    
    const txns = localStorage.getItem(CONFIG.TRANSACTIONS_KEY);
    transactions = txns ? JSON.parse(txns) : [];
    
    const sets = localStorage.getItem(CONFIG.SETTINGS_KEY);
    if (sets) {
      settings = { ...settings, ...JSON.parse(sets) };
    }
  } catch (e) {
    console.error('Load error:', e);
    motors = JSON.parse(JSON.stringify(DEFAULT_MOTORS));
    motors.forEach(m => originalStock[m.kode] = m.stok);
  }
}

function saveData() {
  if (!settings.persist) return;
  try {
    localStorage.setItem(CONFIG.STORAGE_KEY, JSON.stringify(motors));
    localStorage.setItem(CONFIG.TRANSACTIONS_KEY, JSON.stringify(transactions));
    localStorage.setItem(CONFIG.SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Save error:', e);
  }
}

// ---- Utility Functions ----
function formatRupiah(num) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(num);
}

function generateTxnId() {
  const d = new Date();
  const date = d.toISOString().split('T')[0].replace(/-/g, '');
  const random = Math.floor(1000 + Math.random() * 9000);
  return `TXN${date}${random}`;
}

function findMotor(kode) {
  return motors.find(m => m.kode === kode);
}

function playSound() {
  if (!settings.sound) return;
  // Simple beep simulation
  const audio = new Audio('data:audio/wav;base64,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');
  audio.play().catch(() => {});
}

function showToast(message, type = '') {
  const toastWrap = document.querySelector('.toast-wrap') || createToastWrap();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  toastWrap.appendChild(toast);
  
  if (settings.sound) playSound();
  
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastWrap() {
  const wrap = document.createElement('div');
  wrap.className = 'toast-wrap';
  document.body.appendChild(wrap);
  return wrap;
}

// ---- Navigation ----
function switchView(view) {
  currentView = view;
  
  // Update nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
  
  if (view === 'dashboard') {
    elements.dashboardBtn.classList.add('active');
    elements.statsSection.style.display = 'grid';
    elements.mainContent.style.display = 'grid';
    elements.reportSection.style.display = 'none';
  } else if (view === 'transaction') {
    elements.transactionBtn.classList.add('active');
    elements.statsSection.style.display = 'none';
    elements.mainContent.style.display = 'grid';
    elements.reportSection.style.display = 'none';
  } else if (view === 'report') {
    elements.reportBtn.classList.add('active');
    elements.statsSection.style.display = 'none';
    elements.mainContent.style.display = 'none';
    elements.reportSection.style.display = 'block';
    renderReport();
  }
}

// ---- Render Functions ----
function renderMotorList() {
  const filter = elements.searchInput.value.toLowerCase();
  const sortBy = elements.sortSelect.value;
  const stockFilter = elements.filterStock.value;
  
  let filtered = motors.filter(m => {
    const matchSearch = !filter || 
      m.kode.toLowerCase().includes(filter) || 
      m.nama.toLowerCase().includes(filter) ||
      m.harga.toString().includes(filter);
    
    let matchStock = true;
    if (stockFilter === 'available') matchStock = m.stok > CONFIG.LOW_STOCK_THRESHOLD;
    else if (stockFilter === 'low') matchStock = m.stok > 0 && m.stok <= CONFIG.LOW_STOCK_THRESHOLD;
    else if (stockFilter === 'empty') matchStock = m.stok === 0;
    
    return matchSearch && matchStock;
  });
  
  // Sort
  filtered.sort((a, b) => {
    if (sortBy === 'nama-asc') return a.nama.localeCompare(b.nama);
    if (sortBy === 'nama-desc') return b.nama.localeCompare(a.nama);
    if (sortBy === 'harga-asc') return a.harga - b.harga;
    if (sortBy === 'harga-desc') return b.harga - a.harga;
    if (sortBy === 'stok-asc') return a.stok - b.stok;
    if (sortBy === 'stok-desc') return b.stok - a.stok;
    return 0;
  });
  
  elements.motorList.innerHTML = '';
  elements.selectMotor.innerHTML = '<option value="">-- Pilih Motor --</option>';
  
  let totalStok = 0;
  filtered.forEach(m => {
    totalStok += m.stok;
    
    const card = document.createElement('div');
    card.className = 'motor-card';
    
    const left = document.createElement('div');
    left.style.flex = '1';
    left.innerHTML = `
      <div style="font-weight:600;font-size:15px;margin-bottom:4px">${m.nama}</div>
      <div class="muted" style="font-size:12px">Kode: ${m.kode}</div>
      <div style="font-weight:600;color:var(--accent);margin-top:4px">${formatRupiah(m.harga)}</div>
    `;
    
    const right = document.createElement('div');
    right.style.textAlign = 'right';
    
    let stokHTML = '';
    if (m.stok === 0) stokHTML = '<span class="danger" style="font-weight:600">Habis</span>';
    else if (m.stok <= CONFIG.LOW_STOCK_THRESHOLD) stokHTML = `<span class="danger" style="font-weight:600">Stok: ${m.stok}</span>`;
    else stokHTML = `<span style="font-weight:600;color:var(--success)">Stok: ${m.stok}</span>`;
    
    right.innerHTML = `<div style="margin-bottom:8px">${stokHTML}</div>`;
    
    const btn = document.createElement('button');
    btn.textContent = '+ Pilih';
    btn.className = 'btn-primary';
    btn.disabled = m.stok === 0;
    btn.onclick = () => {
      elements.selectMotor.value = m.kode;
      elements.qtyInput.value = 1;
      elements.qtyInput.max = m.stok;
      elements.discountInput.value = 0;
      showToast(`${m.nama} dipilih`, 'success');
    };
    right.appendChild(btn);
    
    card.appendChild(left);
    card.appendChild(right);
    elements.motorList.appendChild(card);
    
    const opt = document.createElement('option');
    opt.value = m.kode;
    opt.textContent = `${m.kode} - ${m.nama} (${formatRupiah(m.harga)})`;
    elements.selectMotor.appendChild(opt);
  });
  
  elements.totalStok.textContent = `Total Stok: ${totalStok}`;
  updateStockAlert();
}

function renderCart() {
  elements.cartTable.innerHTML = '';
  
  if (cart.length === 0) {
    elements.cartTable.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;color:var(--text-secondary)">🛒 Keranjang kosong</td></tr>';
  }
  
  let subtotal = 0;
  let totalDiscount = 0;
  
  cart.forEach(item => {
    const itemTotal = item.harga * item.qty;
    const itemDiscount = item.discount ? (itemTotal * item.discount / 100) : 0;
    subtotal += itemTotal;
    totalDiscount += itemDiscount;
    
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><strong>${item.kode}</strong></td>
      <td>${item.nama}</td>
      <td>${formatRupiah(item.harga)}</td>
      <td>
        <div class="qty-editor">
          <button data-op="dec" data-kode="${item.kode}">-</button>
          <input data-kode="${item.kode}" type="number" min="1" value="${item.qty}" />
          <button data-op="inc" data-kode="${item.kode}">+</button>
        </div>
        ${item.discount > 0 ? `<div style="font-size:11px;color:var(--danger);margin-top:4px">Diskon ${item.discount}%</div>` : ''}
      </td>
      <td><strong>${formatRupiah(itemTotal - itemDiscount)}</strong></td>
      <td><button data-kode="${item.kode}" class="removeBtn btn-danger" style="padding:6px 10px;font-size:12px">🗑️</button></td>
    `;
    elements.cartTable.appendChild(tr);
  });
  
  // Event listeners
  document.querySelectorAll('.removeBtn').forEach(btn => {
    btn.addEventListener('click', e => removeFromCart(e.target.dataset.kode));
  });
  
  document.querySelectorAll('.qty-editor button').forEach(btn => {
    btn.addEventListener('click', e => {
      const kode = e.target.dataset.kode;
      const op = e.target.dataset.op;
      changeQty(kode, op === 'inc' ? 1 : -1);
    });
  });
  
  document.querySelectorAll('.qty-editor input').forEach(inp => {
    inp.addEventListener('change', e => {
      setQty(e.target.dataset.kode, parseInt(e.target.value) || 1);
    });
  });
  
  const total = subtotal - totalDiscount;
  elements.subtotalAmount.textContent = formatRupiah(subtotal);
  elements.totalAmount.textContent = formatRupiah(total);
  
  if (totalDiscount > 0) {
    elements.discountAmount.textContent = `- ${formatRupiah(totalDiscount)}`;
    elements.discountRow.style.display = 'flex';
  } else {
    elements.discountRow.style.display = 'none';
  }
  
  updateQuickCash(total);
}

function updateQuickCash(total) {
  const amounts = [
    Math.ceil(total / 1000000) * 1000000,
    Math.ceil(total / 500000) * 500000 + 500000,
    Math.ceil(total / 100000) * 100000
  ];
  
  elements.quickCash.innerHTML = '';
  [...new Set(amounts)].sort((a, b) => a - b).forEach(amt => {
    const btn = document.createElement('button');
    btn.textContent = formatRupiah(amt);
    btn.onclick = () => {
      elements.paidInput.value = amt;
      updateChange();
    };
    elements.quickCash.appendChild(btn);
  });
}

function updateChange() {
  const total = calcTotal();
  const paid = parseInt(elements.paidInput.value) || 0;
  const change = paid - total;
  
  if (paid > 0 && change >= 0) {
    elements.changeAmt.textContent = formatRupiah(change);
    elements.changeDisplay.style.display = 'flex';
  } else {
    elements.changeDisplay.style.display = 'none';
  }
}

function renderStats() {
  const today = new Date().toDateString();
  const todayTxns = transactions.filter(t => new Date(t.timestamp).toDateString() === today);
  
  const salesToday = todayTxns.reduce((sum, t) => sum + t.total, 0);
  const motorsSold = todayTxns.reduce((sum, t) => sum + t.items.reduce((s, i) => s + i.qty, 0), 0);
  const avgTxn = todayTxns.length > 0 ? salesToday / todayTxns.length : 0;
  
  elements.statSalesToday.textContent = formatRupiah(salesToday);
  elements.statTransactions.textContent = todayTxns.length;
  elements.statMotorsSold.textContent = motorsSold;
  elements.statAvgTransaction.textContent = formatRupiah(avgTxn);
  
  // Last transaction time
  if (todayTxns.length > 0) {
    const lastTxn = todayTxns[todayTxns.length - 1];
    const time = new Date(lastTxn.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    elements.statTransTime.textContent = `Terakhir: ${time}`;
  } else {
    elements.statTransTime.textContent = 'Belum ada transaksi';
  }
  
  // Top seller
  const motorCount = {};
  todayTxns.forEach(t => {
    t.items.forEach(item => {
      motorCount[item.nama] = (motorCount[item.nama] || 0) + item.qty;
    });
  });
  
  const topSeller = Object.entries(motorCount).sort((a, b) => b[1] - a[1])[0];
  if (topSeller) {
    elements.statTopSeller.textContent = `Terlaris: ${topSeller[0]}`;
  } else {
    elements.statTopSeller.textContent = '-';
  }
}

function updateStockAlert() {
  const lowStock = motors.filter(m => m.stok > 0 && m.stok <= CONFIG.LOW_STOCK_THRESHOLD);
  const outOfStock = motors.filter(m => m.stok === 0);
  
  if (outOfStock.length > 0) {
    elements.statStockAlert.textContent = `⚠️ ${outOfStock.length} motor habis`;
    elements.statStockAlert.style.color = 'var(--danger)';
  } else if (lowStock.length > 0) {
    elements.statStockAlert.textContent = `⚠️ ${lowStock.length} stok rendah`;
    elements.statStockAlert.style.color = 'var(--warning)';
  } else {
    elements.statStockAlert.textContent = '✓ Stok aman';
    elements.statStockAlert.style.color = 'var(--success)';
  }
}

function renderReport() {
  const start = elements.reportStartDate.value ? new Date(elements.reportStartDate.value) : null;
  const end = elements.reportEndDate.value ? new Date(elements.reportEndDate.value + 'T23:59:59') : null;
  
  let filtered = transactions;
  if (start && end) {
    filtered = transactions.filter(t => {
      const txnDate = new Date(t.timestamp);
      return txnDate >= start && txnDate <= end;
    });
  }
  
  const totalSales = filtered.reduce((sum, t) => sum + t.total, 0);
  const motorsSold = filtered.reduce((sum, t) => sum + t.items.reduce((s, i) => s + i.qty, 0), 0);
  const avgSale = filtered.length > 0 ? totalSales / filtered.length : 0;
  
  elements.reportTotalTrans.textContent = filtered.length;
  elements.reportTotalSales.textContent = formatRupiah(totalSales);
  elements.reportMotorsSold.textContent = motorsSold;
  elements.reportAvgSale.textContent = formatRupiah(avgSale);
  
  elements.reportTable.innerHTML = '';
  
  if (filtered.length === 0) {
    elements.reportTable.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:20px">Tidak ada transaksi</td></tr>';
    return;
  }
  
  filtered.slice().reverse().forEach(txn => {
    const tr = document.createElement('tr');
    const date = new Date(txn.timestamp).toLocaleString('id-ID');
    const motorNames = txn.items.map(i => `${i.nama} (${i.qty})`).join(', ');
    const totalQty = txn.items.reduce((s, i) => s + i.qty, 0);
    
    tr.innerHTML = `
      <td><strong>${txn.id}</strong></td>
      <td>${date}</td>
      <td style="max-width:200px">${motorNames}</td>
      <td>${totalQty}</td>
      <td><strong>${formatRupiah(txn.total)}</strong></td>
      <td>${getPaymentMethodLabel(txn.paymentMethod)}</td>
      <td><button class="btn-secondary" style="padding:6px 12px;font-size:12px" onclick="viewReceipt('${txn.id}')">👁️ Lihat</button></td>
    `;
    elements.reportTable.appendChild(tr);
  });
}

function getPaymentMethodLabel(method) {
  const labels = {
    cash: '💵 Tunai',
    card: '💳 Kartu',
    transfer: '🏦 Transfer',
    qris: '📱 QRIS',
    credit: '📝 Kredit'
  };
  return labels[method] || method;
}

// ---- Cart Operations ----
function calcTotal() {
  let subtotal = 0;
  let totalDiscount = 0;
  
  cart.forEach(item => {
    const itemTotal = item.harga * item.qty;
    const itemDiscount = item.discount ? (itemTotal * item.discount / 100) : 0;
    subtotal += itemTotal;
    totalDiscount += itemDiscount;
  });
  
  return subtotal - totalDiscount;
}

function addToCart() {
  const kode = elements.selectMotor.value;
  const qty = parseInt(elements.qtyInput.value) || 0;
  const discount = parseInt(elements.discountInput.value) || 0;
  
  if (!kode) {
    showToast('Pilih motor terlebih dahulu', 'warn');
    return;
  }
  
  const motor = findMotor(kode);
  if (!motor) {
    showToast('Motor tidak ditemukan', 'error');
    return;
  }
  
  if (qty <= 0) {
    showToast('Jumlah minimal 1', 'warn');
    return;
  }
  
  if (discount < 0 || discount > 100) {
    showToast('Diskon harus 0-100%', 'warn');
    return;
  }
  
  const inCart = cart.find(c => c.kode === kode && c.discount === discount);
  const alreadyQty = inCart ? inCart.qty : 0;
  const allowed = originalStock[kode] - alreadyQty;
  
  if (qty > allowed) {
    showToast('Jumlah melebihi stok tersedia', 'error');
    return;
  }
  
  if (inCart) {
    inCart.qty += qty;
  } else {
    cart.push({
      kode: motor.kode,
      nama: motor.nama,
      harga: motor.harga,
      qty,
      discount
    });
  }
  
  motor.stok -= qty;
  renderMotorList();
  renderCart();
  showToast('Ditambahkan ke keranjang', 'success');
  
  // Reset form
  elements.qtyInput.value = 1;
  elements.discountInput.value = 0;
  saveData();
}

function removeFromCart(kode) {
  const idx = cart.findIndex(c => c.kode === kode);
  if (idx === -1) return;
  
  const item = cart[idx];
  const motor = findMotor(kode);
  if (motor) motor.stok += item.qty;
  
  cart.splice(idx, 1);
  renderMotorList();
  renderCart();
  showToast('Dihapus dari keranjang', 'success');
  saveData();
}

function changeQty(kode, delta) {
  const item = cart.find(c => c.kode === kode);
  if (!item) return;
  setQty(kode, item.qty + delta);
}

function setQty(kode, qty) {
  const item = cart.find(c => c.kode === kode);
  if (!item) return;
  
  const motor = findMotor(kode);
  if (!motor) return;
  
  const otherQty = cart.reduce((s, c) => c.kode === kode ? 0 : s + c.qty, 0);
  const allowed = originalStock[kode] - otherQty;
  
  if (qty < 1) qty = 1;
  if (qty > allowed) {
    showToast('Jumlah melebihi stok tersedia', 'error');
    qty = allowed;
  }
  
  const delta = qty - item.qty;
  item.qty = qty;
  motor.stok -= delta;
  
  renderMotorList();
  renderCart();
  saveData();
}

function clearCart() {
  if (!confirm('Kosongkan keranjang?')) return;
  
  cart.forEach(item => {
    const motor = findMotor(item.kode);
    if (motor) motor.stok += item.qty;
  });
  
  cart.length = 0;
  renderMotorList();
  renderCart();
  showToast('Keranjang dikosongkan', 'success');
  saveData();
}

// ---- Payment ----
function processPayment() {
  if (cart.length === 0) {
    showToast('Keranjang kosong', 'warn');
    return;
  }
  
  const total = calcTotal();
  const method = elements.paymentMethod.value;
  
  if (method === 'cash') {
    const paid = parseInt(elements.paidInput.value) || 0;
    if (paid < total) {
      showToast('Uang pembayaran kurang', 'error');
      return;
    }
  }
  
  const txnId = generateTxnId();
  const customerInfo = {
    name: elements.customerName.value || '-',
    phone: elements.customerPhone.value || '-',
    address: elements.customerAddress.value || '-'
  };
  
  const transaction = {
    id: txnId,
    timestamp: new Date().toISOString(),
    items: JSON.parse(JSON.stringify(cart)),
    subtotal: cart.reduce((s, i) => s + i.harga * i.qty, 0),
    discount: cart.reduce((s, i) => s + (i.harga * i.qty * (i.discount || 0) / 100), 0),
    total: total,
    paymentMethod: method,
    paid: method === 'cash' ? parseInt(elements.paidInput.value) : total,
    change: method === 'cash' ? parseInt(elements.paidInput.value) - total : 0,
    refNumber: method !== 'cash' ? elements.refNumber.value : '',
    note: elements.noteInput.value || '',
    customer: customerInfo
  };
  
  // Commit sale
  cart.forEach(item => {
    originalStock[item.kode] = (originalStock[item.kode] || 0) - item.qty;
  });
  
  motors.forEach(m => {
    m.stok = originalStock[m.kode] ?? m.stok;
  });
  
  transactions.push(transaction);
  saveData();
  
  // Show receipt
  displayReceipt(transaction);
  
  // Clear cart and form
  cart.length = 0;
  elements.paidInput.value = 0;
  elements.refNumber.value = '';
  elements.noteInput.value = '';
  elements.customerName.value = '';
  elements.customerPhone.value = '';
  elements.customerAddress.value = '';
  elements.changeDisplay.style.display = 'none';
  
  renderMotorList();
  renderCart();
  renderStats();
  showToast('Pembayaran berhasil!', 'success');
  
  if (settings.autoPrint) {
    setTimeout(() => window.print(), 500);
  }
}

function displayReceipt(txn) {
  const lines = [];
  lines.push(`<div style="text-align:center;margin-bottom:20px">`);
  lines.push(`<h2 style="margin:0">${settings.storeName}</h2>`);
  if (settings.storeAddress) lines.push(`<div>${settings.storeAddress}</div>`);
  if (settings.storePhone) lines.push(`<div>Telp: ${settings.storePhone}</div>`);
  lines.push(`</div>`);
  
  lines.push(`<div style="border-top:2px dashed #ccc;border-bottom:2px dashed #ccc;padding:12px 0;margin:12px 0">`);
  lines.push(`<div style="display:flex;justify-content:space-between"><span>ID Transaksi:</span><strong>${txn.id}</strong></div>`);
  lines.push(`<div style="display:flex;justify-content:space-between"><span>Tanggal:</span><span>${new Date(txn.timestamp).toLocaleString('id-ID')}</span></div>`);
  lines.push(`<div style="display:flex;justify-content:space-between"><span>Kasir:</span><span>Admin</span></div>`);
  lines.push(`</div>`);
  
  lines.push(`<table style="width:100%;margin:16px 0">`);
  txn.items.forEach(item => {
    const itemTotal = item.harga * item.qty;
    const itemDiscount = item.discount ? itemTotal * item.discount / 100 : 0;
    lines.push(`<tr><td colspan="3" style="font-weight:600;padding-top:8px">${item.nama}</td></tr>`);
    lines.push(`<tr><td style="padding-left:16px">${item.qty} x ${formatRupiah(item.harga)}</td><td></td><td style="text-align:right">${formatRupiah(itemTotal)}</td></tr>`);
    if (item.discount > 0) {
      lines.push(`<tr><td style="padding-left:16px;color:var(--danger)">Diskon ${item.discount}%</td><td></td><td style="text-align:right;color:var(--danger)">-${formatRupiah(itemDiscount)}</td></tr>`);
    }
  });
  lines.push(`</table>`);
  
  lines.push(`<div style="border-top:2px solid #333;padding-top:12px;margin-top:12px">`);
  lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0"><span>Subtotal:</span><span>${formatRupiah(txn.subtotal)}</span></div>`);
  if (txn.discount > 0) {
    lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0;color:var(--danger)"><span>Diskon:</span><span>-${formatRupiah(txn.discount)}</span></div>`);
  }
  lines.push(`<div style="display:flex;justify-content:space-between;margin:12px 0;font-size:20px;font-weight:700"><span>TOTAL:</span><span>${formatRupiah(txn.total)}</span></div>`);
  lines.push(`</div>`);
  
  lines.push(`<div style="border-top:2px dashed #ccc;padding-top:12px;margin-top:12px">`);
  lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0"><span>Metode Bayar:</span><strong>${getPaymentMethodLabel(txn.paymentMethod)}</strong></div>`);
  if (txn.paymentMethod === 'cash') {
    lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0"><span>Dibayar:</span><span>${formatRupiah(txn.paid)}</span></div>`);
    lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0"><span>Kembalian:</span><strong>${formatRupiah(txn.change)}</strong></div>`);
  } else if (txn.refNumber) {
    lines.push(`<div style="display:flex;justify-content:space-between;margin:8px 0"><span>Ref:</span><span>${txn.refNumber}</span></div>`);
  }
  lines.push(`</div>`);
  
  if (txn.customer.name !== '-') {
    lines.push(`<div style="border-top:2px dashed #ccc;padding-top:12px;margin-top:12px">`);
    lines.push(`<div><strong>Customer:</strong></div>`);
    lines.push(`<div>${txn.customer.name}</div>`);
    if (txn.customer.phone !== '-') lines.push(`<div>Telp: ${txn.customer.phone}</div>`);
    if (txn.customer.address !== '-') lines.push(`<div>${txn.customer.address}</div>`);
    lines.push(`</div>`);
  }
  
  if (txn.note) {
    lines.push(`<div style="border-top:2px dashed #ccc;padding-top:12px;margin-top:12px">`);
    lines.push(`<div><strong>Catatan:</strong> ${txn.note}</div>`);
    lines.push(`</div>`);
  }
  
  lines.push(`<div style="text-align:center;margin-top:24px;padding-top:12px;border-top:2px dashed #ccc">`);
  lines.push(`<div style="font-weight:600">Terima Kasih</div>`);
  lines.push(`<div style="font-size:13px;color:var(--text-secondary)">Barang yang sudah dibeli tidak dapat dikembalikan</div>`);
  lines.push(`</div>`);
  
  elements.receiptContent.innerHTML = lines.join('');
  elements.overlay.classList.add('open');
}

function viewReceipt(txnId) {
  const txn = transactions.find(t => t.id === txnId);
  if (txn) displayReceipt(txn);
}

// ---- Settings ----
function loadSettings() {
  elements.autoPrintReceipt.checked = settings.autoPrint;
  elements.persistToggle.checked = settings.persist;
  elements.soundEnabled.checked = settings.sound;
  elements.storeName.value = settings.storeName;
  elements.storeAddress.value = settings.storeAddress;
  elements.storePhone.value = settings.storePhone;
}

function saveSettings() {
  settings.autoPrint = elements.autoPrintReceipt.checked;
  settings.persist = elements.persistToggle.checked;
  settings.sound = elements.soundEnabled.checked;
  settings.storeName = elements.storeName.value;
  settings.storeAddress = elements.storeAddress.value;
  settings.storePhone = elements.storePhone.value;
  saveData();
  showToast('Pengaturan disimpan', 'success');
}

function resetData() {
  if (!confirm('Reset semua data ke kondisi awal? Ini akan menghapus semua transaksi!')) return;
  
  localStorage.removeItem(CONFIG.STORAGE_KEY);
  localStorage.removeItem(CONFIG.TRANSACTIONS_KEY);
  
  motors = JSON.parse(JSON.stringify(DEFAULT_MOTORS));
  motors.forEach(m => originalStock[m.kode] = m.stok);
  transactions = [];
  cart = [];
  
  saveData();
  renderMotorList();
  renderCart();
  renderStats();
  showToast('Data direset ke kondisi awal', 'success');
}

function exportData() {
  const data = {
    motors,
    transactions,
    settings,
    exportDate: new Date().toISOString()
  };
  
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `motorpos_export_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
  
  showToast('Data berhasil diexport', 'success');
}

// ---- Event Listeners ----
function initEventListeners() {
  // Navigation
  elements.dashboardBtn.addEventListener('click', () => switchView('dashboard'));
  elements.transactionBtn.addEventListener('click', () => switchView('transaction'));
  elements.reportBtn.addEventListener('click', () => switchView('report'));
  elements.helpBtn.addEventListener('click', () => elements.helpOverlay.classList.add('open'));
  elements.settingsBtn.addEventListener('click', () => {
    loadSettings();
    elements.settingsOverlay.classList.add('open');
  });
  
  // Motor list
  elements.searchInput.addEventListener('input', renderMotorList);
  elements.sortSelect.addEventListener('change', renderMotorList);
  elements.filterStock.addEventListener('change', renderMotorList);
  
  // Transaction
  elements.addBtn.addEventListener('click', addToCart);
  elements.qtyInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') addToCart();
  });
  
  // Payment
  elements.paymentMethod.addEventListener('change', () => {
    const method = elements.paymentMethod.value;
    if (method === 'cash') {
      elements.cashPaymentSection.style.display = 'block';
      elements.nonCashSection.style.display = 'none';
    } else {
      elements.cashPaymentSection.style.display = 'none';
      elements.nonCashSection.style.display = 'block';
    }
  });
  
  elements.paidInput.addEventListener('input', updateChange);
  elements.payBtn.addEventListener('click', processPayment);
  elements.clearBtn.addEventListener('click', clearCart);
  
  // Modals
  elements.closeReceipt.addEventListener('click', () => elements.overlay.classList.remove('open'));
  elements.printReceipt.addEventListener('click', () => window.print());
  elements.downloadReceipt.addEventListener('click', () => {
    showToast('Fitur download PDF akan segera hadir', 'warn');
  });
  elements.emailReceipt.addEventListener('click', () => {
    showToast('Fitur email akan segera hadir', 'warn');
  });
  
  elements.closeHelp.addEventListener('click', () => elements.helpOverlay.classList.remove('open'));
  elements.closeSettings.addEventListener('click', () => {
    saveSettings();
    elements.settingsOverlay.classList.remove('open');
  });
  
  // Settings
  elements.resetDataBtn.addEventListener('click', resetData);
  elements.exportDataBtn.addEventListener('click', exportData);
  
  // Reports
  elements.filterReportBtn.addEventListener('click', renderReport);
  
  // Close modals on overlay click
  [elements.overlay, elements.helpOverlay, elements.settingsOverlay].forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) {
        overlay.classList.remove('open');
      }
    });
  });
  
  // Set default dates for report
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  elements.reportStartDate.valueAsDate = firstDay;
  elements.reportEndDate.valueAsDate = today;
}

// ---- Initialize App ----
function init() {
  loadData();
  initEventListeners();
  renderMotorList();
  renderCart();
  renderStats();
  switchView('dashboard');
  
  showToast('✨ Motor POS Pro siap digunakan!', 'success');
}

// Start the app
init();
