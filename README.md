# 🏍️ Motor POS Pro - Sistem Point of Sale Profesional

![Version](https://img.shields.io/badge/version-2.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Sistem Point of Sale (POS) profesional untuk dealer motor dengan fitur lengkap, tampilan modern, dan pengalaman pengguna yang optimal.

## ✨ Fitur Utama

### 📊 Dashboard Real-Time
- **Statistik Penjualan Harian**: Monitor total penjualan, transaksi, dan motor terjual
- **Analisis Performa**: Rata-rata transaksi dan tren penjualan
- **Alert Stok**: Notifikasi otomatis untuk stok rendah dan habis
- **Motor Terlaris**: Identifikasi produk paling laku

### 🛒 Manajemen Transaksi
- **Keranjang Belanja Dinamis**: Tambah, edit, dan hapus item dengan mudah
- **Sistem Diskon Fleksibel**: Diskon per item dengan persentase custom
- **Multi Metode Pembayaran**:
  - 💵 Tunai (Cash) dengan quick cash button
  - 💳 Kartu Debit/Kredit
  - 🏦 Transfer Bank
  - 📱 QRIS
  - 📝 Kredit/Cicilan
- **Data Customer**: Simpan informasi customer untuk setiap transaksi
- **Catatan Transaksi**: Tambahkan notes khusus (COD, VIP, dll)

### 📦 Manajemen Inventori
- **Pencarian Cepat**: Search motor berdasarkan kode, nama, atau harga
- **Filter & Sorting**:
  - Sort: Nama (A-Z), Harga (Low-High), Stok
  - Filter: Tersedia, Stok Rendah, Habis
- **Validasi Stok Real-Time**: Cegah overselling dengan validasi otomatis
- **Update Stok Otomatis**: Stok berkurang otomatis saat transaksi

### 🧾 Struk & Reporting
- **Struk Digital Profesional**: Layout modern dengan informasi lengkap
- **Multi Export**: Cetak, Download PDF, Email (Coming Soon)
- **Riwayat Transaksi**: Semua transaksi tersimpan dengan detail lengkap
- **Laporan Penjualan**: Filter berdasarkan tanggal dengan statistik detail
- **View Receipt**: Lihat kembali struk transaksi lama

### ⚙️ Pengaturan Sistem
- **Auto-Print Receipt**: Cetak otomatis setelah pembayaran
- **Data Persistence**: Simpan data otomatis di browser
- **Sound Notifications**: Notifikasi suara untuk setiap aksi
- **Info Toko Kustom**: Nama, alamat, dan telepon toko
- **Export Data**: Backup seluruh data dalam format JSON
- **Reset Data**: Kembalikan ke kondisi awal

## 🎨 Desain & UX

- **Material Design**: Interface modern dengan gradient dan shadows
- **Responsive Layout**: Optimal di desktop, tablet, dan mobile
- **Dark Mode Ready**: Siap untuk tema gelap
- **Smooth Animations**: Transisi halus untuk pengalaman premium
- **Accessible**: Semantic HTML dan ARIA labels
- **Touch-Friendly**: Button dan input optimal untuk touchscreen

## 🚀 Teknologi

- **HTML5**: Semantic markup
- **CSS3**: Custom properties, Grid, Flexbox, Animations
- **Vanilla JavaScript**: No framework, pure ES6+
- **LocalStorage**: Data persistence
- **Poppins Font**: Modern typography dari Google Fonts

## 📱 Responsivitas

### Desktop (1400px+)
- Layout 2 kolom dengan sidebar
- Stats grid 4 kolom
- Full features visible

### Tablet (768px - 1024px)
- Optimized layout dengan sidebar lebih sempit
- Stats grid 2 kolom
- Navigation tetap horizontal

### Mobile (< 768px)
- Stack layout 1 kolom
- Stats grid 1 kolom
- Navigation menjadi bottom tabs
- Simplified table (hide price column di < 480px)
- Touch-optimized buttons

## 🎯 Workflow Transaksi

```
1. Pilih Motor → Search/Filter atau Dropdown
2. Input Qty & Diskon → Tambahkan ke keranjang
3. Edit Keranjang → Ubah qty atau hapus item
4. Pilih Metode Bayar → Cash/Card/Transfer/QRIS/Credit
5. Input Pembayaran → Nominal atau nomor referensi
6. (Optional) Data Customer → Nama, telepon, alamat
7. Proses Pembayaran → Validasi dan commit
8. Struk Digital → Cetak atau download
```

## 💾 Data Structure

### Motor
```javascript
{
  kode: 'M001',
  nama: 'Honda Beat 2023',
  harga: 17500000,
  stok: 15
}
```

### Transaction
```javascript
{
  id: 'TXN202511271234',
  timestamp: '2025-11-27T12:34:56.789Z',
  items: [{ kode, nama, harga, qty, discount }],
  subtotal: 17500000,
  discount: 875000,
  total: 16625000,
  paymentMethod: 'cash',
  paid: 17000000,
  change: 375000,
  refNumber: '',
  note: 'Customer VIP',
  customer: { name, phone, address }
}
```

## 🔧 Setup & Installation

1. **Clone atau Download**
```bash
# Clone repository
git clone https://github.com/yourusername/projectkasir.git
cd projectkasir

# Atau download ZIP dan extract
```

2. **Buka di Browser**
```bash
# Double click index.html
# Atau gunakan Live Server di VS Code
# Atau buka langsung: file:///d:/PORTOFOLIO/projectkasir/index.html
```

3. **Configure Store Info**
- Klik icon ⚙️ Settings di header
- Isi informasi toko (nama, alamat, telepon)
- Atur preferensi (auto-print, sound, dll)
- Klik tombol X untuk menyimpan

## 📝 Usage Guide

### Transaksi Pertama
1. Sistem sudah terisi 8 motor default
2. Klik **🛒 Transaksi** di navigation (atau sudah aktif)
3. Pilih motor dari daftar atau dropdown
4. Masukkan jumlah (dan diskon jika ada)
5. Klik **"+ Keranjang"**
6. Pilih metode pembayaran **"💵 Tunai"**
7. Gunakan quick cash button atau input manual
8. Klik **"Proses Pembayaran"**
9. Struk akan muncul, klik **"🖨️ Cetak Struk"**

### Lihat Dashboard
1. Klik **📊 Dashboard** di navigation
2. Lihat statistik penjualan real-time
3. Monitor alert stok dan motor terlaris
4. Track performa harian

### Lihat Laporan
1. Klik **📈 Laporan** di navigation
2. Pilih rentang tanggal (default: bulan ini)
3. Klik **"Filter"** untuk update laporan
4. Lihat statistik dan riwayat transaksi
5. Klik **"👁️ Lihat"** untuk melihat struk lama

### Export Data
1. Klik icon **⚙️ Settings** di header
2. Scroll ke bawah ke **"Danger Zone"**
3. Klik **"📾 Export Data"**
4. File JSON akan terdownload otomatis

### Reset Data
1. Klik icon ⚙️ Settings
2. Scroll ke bawah ke "Danger Zone"
3. Klik **"Reset Semua Data"**
4. Konfirmasi dialog
5. Data kembali ke kondisi awal dengan 8 motor default

## 🎓 Tips & Best Practices

### Untuk Kasir
- Gunakan **quick cash button** untuk pembayaran tunai cepat
- Manfaatkan fitur **diskon** untuk promo khusus
- Isi **data customer** untuk transaksi penting
- Gunakan **catatan** untuk info tambahan (COD, Kredit, dll)
- Cek **dashboard** setiap hari untuk monitoring

### Untuk Owner
- Review **laporan penjualan** secara berkala
- Monitor **alert stok** dan restock sebelum habis
- **Export data** secara rutin untuk backup
- Analisis **motor terlaris** untuk strategi stok
- Gunakan **filter laporan** untuk analisis periode tertentu

### Untuk Developer
- Data disimpan di localStorage (max ~10MB)
- Untuk production, integrasikan dengan backend API
- Implement proper authentication & authorization
- Add SSL certificate untuk keamanan
- Consider PWA untuk offline capability

## 🔐 Security Notes

⚠️ **Penting untuk Production:**
- Data disimpan di browser local (tidak di server)
- Tidak ada data sensitif yang dikirim ke internet
- **Untuk production: implement proper authentication**
- Consider encryption untuk data sensitive
- Regular backup sangat disarankan
- Gunakan HTTPS untuk deployment
- Implement rate limiting untuk API

## 🐛 Troubleshooting

### Data Hilang Setelah Refresh
- Pastikan toggle **"Simpan data secara otomatis"** aktif di Settings
- Check browser localStorage limit (10MB)
- Jangan gunakan Incognito/Private mode

### Struk Tidak Tercetak
- Pastikan printer terhubung
- Check print preview di browser
- Toggle **"Cetak struk otomatis"** di Settings jika ingin auto-print

### Stok Tidak Update
- Check apakah transaksi sudah di-commit (klik Proses Pembayaran)
- Refresh halaman jika data tidak sync
- Export data sebagai backup sebelum clear cache

## 🚧 Roadmap / Coming Soon

- [ ] **Backend API Integration** - Database real untuk multi-user
- [ ] **User Authentication & Roles** - Login kasir, admin, owner
- [ ] **PDF Export** untuk struk profesional
- [ ] **Email Receipt** - Kirim struk via email
- [ ] **WhatsApp Integration** - Share struk via WA
- [ ] **Barcode Scanner** - Scan product dengan kamera
- [ ] **Payment Gateway** - Integrasi midtrans, xendit
- [ ] **Multi-Store Support** - Kelola banyak cabang
- [ ] **Advanced Analytics** - Chart, graph, trend analysis
- [ ] **PWA Support** - Install sebagai aplikasi mobile

## 📄 License

MIT License - bebas digunakan untuk personal maupun komersial

Copyright (c) 2025 Motor POS Pro

## 👤 Author

**Your Name**
- Portfolio: [yourportfolio.com](https://yourportfolio.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourname)

## 🙏 Acknowledgments

- Design inspiration dari modern POS systems
- Icons menggunakan emoji untuk simplicity
- Font dari Google Fonts (Poppins)
- Color scheme inspired by Material Design

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Transaction
![Transaction](screenshots/transaction.png)

### Reports
![Reports](screenshots/reports.png)

### Mobile View
![Mobile](screenshots/mobile.png)

---

**⭐ Jika project ini bermanfaat, berikan star di GitHub!**

**📧 Untuk pertanyaan atau kustomisasi, hubungi: your.email@example.com**

**💼 Tersedia untuk hire untuk kustomisasi atau development fitur tambahan**
