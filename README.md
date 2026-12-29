# Sistem Inventaris - Airnav Medan

Website inventaris internal untuk mengelola barang-barang perusahaan dengan fitur lengkap untuk tracking barang masuk, keluar, peminjaman, dan pengembalian.

## 🚀 Fitur Utama

### 1. Dashboard

- Statistik real-time (Total Barang, Tersedia, Stok Menipis, Stok Habis)
- Tampilan barang terbaru
- Overview sistem inventaris

### 2. Data Barang

- Tambah, Edit, dan Hapus barang
- Pencarian barang berdasarkan nama/kode
- Filter berdasarkan kategori dan status stok
- Informasi lengkap: kode, nama, kategori, stok, lokasi

### 3. Transaksi Barang Masuk/Keluar

- **Barang Masuk**: Mencatat barang yang masuk ke inventaris
- **Barang Keluar**: Mencatat barang yang keluar dari inventaris
- **Status Transaksi**:
  - **Stok Baru**: Barang baru yang ditambahkan
  - **Peminjaman**: Barang dipinjam (dengan data peminjam & estimasi pengembalian)
  - **Pengembalian**: Barang dikembalikan dari peminjaman
  - **Barang Rusak**: Barang rusak (dengan deskripsi kerusakan)
- Pencarian dan filter transaksi
- History lengkap pergerakan barang

### 4. Kategori

- Manajemen kategori barang
- Tampilan jumlah barang per kategori
- CRUD kategori

### 5. Laporan

- Generate laporan inventaris
- Filter berdasarkan periode
- Export data (akan datang)

## 📁 Struktur Folder

```
TEST-WEB-Inventaris-Airnav-Medan/
│
├── index.html              # Halaman utama
├── README.md               # Dokumentasi
│
├── css/
│   └── style.css           # Styling lengkap
│
└── js/
    ├── database.js         # Modul database (dengan placeholder untuk koneksi DB)
    └── app.js              # Logic aplikasi utama
```

## 🔧 Koneksi Database

### Status Saat Ini

Aplikasi menggunakan **localStorage** sebagai penyimpanan sementara untuk development dan testing.

### Untuk Koneksi ke Database Real

File `js/database.js` sudah disiapkan dengan placeholder untuk koneksi database. Berikut langkah-langkahnya:

#### 1. Backend API (PHP/Node.js/Python)

Buat API endpoints untuk:

- `/api/items` (GET, POST, PUT, DELETE)
- `/api/categories` (GET, POST, PUT, DELETE)
- `/api/transactions` (GET, POST, PUT, DELETE)
- `/api/statistics` (GET)

#### 2. Aktifkan Kode Database

Di `js/database.js`, uncomment bagian kode yang bertanda:

```javascript
// UNTUK DATABASE NANTI:
// const response = await fetch('/api/items');
// return await response.json();
```

Dan comment/hapus bagian localStorage:

```javascript
// SEMENTARA: Gunakan localStorage
const items = localStorage.getItem("items");
return items ? JSON.parse(items) : [];
```

#### 3. Konfigurasi Database

Edit kredensial database di `database.js`:

```javascript
this.db_host = "localhost"; // Host database
this.db_name = "inventaris_airnav"; // Nama database
this.db_user = "root"; // Username
this.db_pass = ""; // Password
```

#### 4. Database Schema (MySQL)

```sql
-- Tabel Kategori
CREATE TABLE categories (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Barang
CREATE TABLE items (
    id VARCHAR(50) PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    category_id VARCHAR(50),
    quantity INT DEFAULT 0,
    unit VARCHAR(20),
    location VARCHAR(100),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Tabel Transaksi
CREATE TABLE transactions (
    id VARCHAR(50) PRIMARY KEY,
    type ENUM('in', 'out') NOT NULL,
    item_id VARCHAR(50) NOT NULL,
    quantity INT NOT NULL,
    date DATE NOT NULL,
    status ENUM('stok_baru', 'peminjaman', 'pengembalian', 'barang_rusak') NOT NULL,
    notes TEXT,
    borrower_name VARCHAR(100),
    borrower_department VARCHAR(100),
    expected_return_date DATE,
    damage_description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (item_id) REFERENCES items(id)
);
```

## 🎨 Teknologi yang Digunakan

- **HTML5**: Struktur halaman
- **CSS3**: Styling modern dengan CSS Variables
- **JavaScript (Vanilla)**: Logic aplikasi tanpa framework
- **Font Awesome**: Icons
- **Google Fonts (Inter)**: Typography

## 📱 Responsive Design

Website sudah responsive dan dapat diakses dari:

- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Cara Menggunakan

### Development (Tanpa Database)

1. Buka folder project
2. Jalankan `index.html` di browser
3. Data akan tersimpan di localStorage browser

### Production (Dengan Database)

1. Setup backend API (PHP/Node.js/Python)
2. Buat database dan import schema
3. Update konfigurasi di `js/database.js`
4. Uncomment kode API di `database.js`
5. Deploy ke server

## 📝 Catatan Penting

- Sample data akan otomatis dimuat saat pertama kali dibuka
- Data localStorage akan hilang jika browser cache dibersihkan
- Untuk production, wajib menggunakan database real
- Pastikan validasi keamanan di sisi backend saat implementasi database

## 🔐 Keamanan (Untuk Production)

Saat mengimplementasikan database:

1. Gunakan prepared statements untuk mencegah SQL Injection
2. Implementasi autentikasi user
3. Tambahkan authorization per role (admin, user)
4. Validasi input di frontend dan backend
5. Gunakan HTTPS untuk koneksi aman

## 📞 Support

Untuk pertanyaan atau bantuan, hubungi tim IT Airnav Medan.

---

**Version**: 1.0.0  
**Last Updated**: 2026  
**Developer**: Internal IT Team
