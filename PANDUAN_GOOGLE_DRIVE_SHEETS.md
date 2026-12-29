# Panduan Integrasi Google Drive, Google Sheets & Keamanan Admin — HiPort HIMATRONIKA-AI

Struktur aplikasi sekarang sudah dipisahkan agar **user biasa tidak dapat membuka dashboard pengurus**, dan seluruh lampiran (**Surat Permohonan, Bukti DANA, Foto Before, Foto After, Bukti Denda**) tersimpan otomatis ke **Google Drive** dan tercatat di **Google Sheets**.

---

## Struktur File
- `index.html` — Portal User (Katalog Barang & Lacak/Pengembalian). Tidak memiliki tombol maupun logika admin.
- `admin.html` — Portal khusus Pengurus Logistik (terproteksi login server-side).
- `css/style.css` — Stylesheet kustom.
- `js/config.js` — Tempat menaruh `APPS_SCRIPT_URL`.
- `js/shared.js`, `js/api.js`, `js/user.js`, `js/admin.js` — Modul JavaScript terpisah.
- `gas/Code.gs` — Skrip backend Google Apps Script untuk Google Drive, Google Sheets, dan autentikasi pengurus.

---

## Langkah Setup Google Drive & Google Sheets

### 1. Buat Spreadsheet & Buka Apps Script
1. Buka Google Drive akun himpunan/pengurus, buat **Google Sheets** baru (misal beri nama `HiPort HIMATRONIKA-AI Database`).
2. Di menu atas Google Sheets, klik **Extensions → Apps Script**.
3. Hapus isi default `Code.gs`, lalu salin seluruh isi file `gas/Code.gs` dan tempel ke editor Apps Script, lalu simpan (`Ctrl + S`).

### 2. Jalankan Setup Awal (`setupDatabase`)
1. Di toolbar Apps Script, pilih fungsi **`setupDatabase`** pada dropdown fungsi, lalu klik **Run**.
2. Klik **Review permissions** → pilih akun Google → **Advanced** → **Go to ... (unsafe)** → **Allow** untuk memberi izin akses Google Drive & Google Sheets.
3. Setelah selesai, Google Sheets akan otomatis berisi 4 sheet:
   - `Inventaris` (terisi 5 barang awal)
   - `Peminjaman` (berisi data transaksi + kolom link Google Drive)
   - `Pengaturan` (berisi nomor & nama DANA)
   - `Pengurus` (berisi akun pengurus)
4. Di Google Drive juga otomatis dibuat folder **`HiPort_HIMATRONIKA_AI_Files`** (tiap kode booking akan dibuatkan subfoldernya otomatis).

### 3. Ganti Password Pengurus Default (PENTING!)
Password bawaan saat setup awal adalah user `admin` dan password `hima2026`. Segera ubah sebelum dipakai:
1. Di `gas/Code.gs`, cari fungsi `updateDefaultAdminPassword()`.
2. Ubah `'GantiPasswordKuatDiSini2026'` menjadi password rahasia pengurus.
3. Pilih fungsi `updateDefaultAdminPassword` di dropdown toolbar Apps Script, lalu klik **Run**.
   *(Password tersimpan sebagai hash SHA-256 di sheet `Pengurus`, tidak terlihat di kode HTML/JS mana pun).*

### 4. Deploy sebagai Web App
1. Di Apps Script, klik **Deploy → New deployment**.
2. Klik ikon gir di samping *Select type* → pilih **Web app**.
3. Atur:
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
4. Klik **Deploy**, lalu salin **Web App URL** (berakhiran `/exec`).

### 5. Hubungkan ke Website
1. Buka file `js/config.js`.
2. Tempelkan URL Web App ke `APPS_SCRIPT_URL`:
   ```js
   APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycb.../exec',
   ```
3. Simpan file. Sekarang:
   - User membuka `index.html` → pengajuan, surat, bukti DANA, foto Before & After otomatis tersimpan ke **Google Drive** dan **Google Sheets**.
   - Pengurus membuka `admin.html` → login diverifikasi langsung oleh **Google Apps Script**.

> **Catatan**: Jika suatu saat mengubah isi `Code.gs`, deploy ulang via **Deploy → Manage deployments → Edit (ikon pensil) → Version: New version → Deploy** agar perubahan aktif pada URL yang sama.
