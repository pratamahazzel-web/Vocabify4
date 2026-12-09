# Panduan Deployment Vocabify (GitHub ke Hosting PHP & MySQL)

Panduan ini menjelaskan langkah demi langkah untuk meng-online-kan project **Vocabify** (PHP Native + MySQL) ke layanan hosting (cPanel, Hostinger hPanel, Niagahoster, InfinityFree, atau VPS/PaaS) tanpa mengubah fitur yang ada.

---

## Prasyarat Hosting
Pastikan layanan hosting Anda mendukung:
- **PHP 8.0+** (atau minimal PHP 7.4) dengan ekstensi `pdo` dan `pdo_mysql` aktif (aktif secara default di hampir semua hosting).
- **MySQL 5.7+ / 8.0+** atau **MariaDB 10.3+** beserta akses **phpMyAdmin**.
- Akun **GitHub** untuk menyimpan kode sumber project.

---

## Langkah 1 — Upload Project ke GitHub

Buka PowerShell / Terminal di folder project:
```powershell
cd C:\Users\Hp\.gemini\antigravity\scratch\vocabify-web
```

Inisialisasi Git dan push ke repository GitHub Anda:
```powershell
git init
git add .
git commit -m "Initial commit: Vocabify PHP Native & MySQL"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/vocabify-web.git
git push -u origin main
```

> **Keamanan:** File `.gitignore` sudah disiapkan agar `config/env.php`, `database/vocabify.sqlite`, dan file session sementara **tidak ikut ter-upload ke GitHub**.

---

## Langkah 2 — Siapkan Database MySQL di Hosting

1. Masuk ke panel kontrol hosting Anda (**cPanel** / **hPanel Hostinger** / **InfinityFree**).
2. Buka menu **MySQL Databases** (atau **Databases → Management**).
3. Buat database baru (misal: `u123456_vocabify`).
4. Buat user database baru beserta password yang kuat, lalu hubungkan (**Add User to Database**) dengan hak akses **ALL PRIVILEGES**.
5. Catat 4 informasi berikut:
   - **DB Host** (biasanya `localhost`, atau host khusus seperti `sqlXXX.infinityfree.com`)
   - **DB Name** (contoh: `u123456_vocabify`)
   - **DB User** (contoh: `u123456_admin`)
   - **DB Pass** (password database yang baru dibuat)
6. Buka **phpMyAdmin** dari panel hosting, pilih database yang baru Anda buat di sebelah kiri.
7. Klik tab **Import** → pilih file **`database/vocabify_database.sql`** → klik **Import / Go**.
   - File `vocabify_database.sql` sudah disesuaikan agar kompatibel dengan shared hosting (tidak memakai `CREATE DATABASE` yang sering ditolak oleh phpMyAdmin hosting).

---

## Langkah 3 — Deploy Kode dari GitHub ke Hosting

Pilih salah satu cara sesuai fitur hosting Anda:

### Cara A: Menggunakan Fitur Git di cPanel / Hostinger (Direkomendasikan)
1. Di **cPanel** buka **Git™ Version Control** (atau di **Hostinger hPanel** buka **Advanced → Git**).
2. Klik **Create** / **Connect Repository**:
   - **Repository URL:** `https://github.com/USERNAME_ANDA/vocabify-web.git`
   - **Branch:** `main`
   - **Repository Path / Directory:** arahkan ke `public_html` (atau subfolder seperti `public_html/vocabify` jika ingin memakai subfolder).
3. Klik **Create / Deploy** agar seluruh file dari GitHub otomatis ditarik ke hosting.
   *(Keuntungan cara ini: jika nanti ada update kode di GitHub, cukup klik **Pull / Deploy** di panel hosting.)*

### Cara B: Upload ZIP dari GitHub (Cocok untuk Hosting Gratis seperti InfinityFree)
1. Buka repository Anda di GitHub → klik tombol **Code → Download ZIP**.
2. Buka **File Manager** di panel hosting → masuk ke folder **`public_html`** (atau **`htdocs`**).
3. Upload file ZIP tersebut lalu klik **Extract**.
4. Pastikan file `index.php`, `beranda.php`, `assets/`, `config/`, `database/`, dan `includes/` berada langsung di dalam `public_html` (bukan di dalam folder ganda `public_html/vocabify-web-main/`).

---

## Langkah 4 — Konfigurasi Koneksi Database (`config/env.php`)

1. Buka **File Manager** di hosting → masuk ke folder **`config/`**.
2. Salin/duplikat file **`config/env.example.php`** menjadi **`config/env.php`** (atau buat file baru bernama `env.php` di dalam folder `config/`).
3. Edit `config/env.php` dan isi sesuai kredensial MySQL dari **Langkah 2**:

```php
<?php
return [
    'APP_ENV'   => 'production',
    'DB_HOST'   => 'localhost',           // Ganti jika host MySQL bukan localhost
    'DB_PORT'   => '3306',
    'DB_NAME'   => 'u123456_vocabify',    // Nama database dari panel hosting
    'DB_USER'   => 'u123456_admin',       // Username database dari panel hosting
    'DB_PASS'   => 'password_kuat_anda',  // Password database Anda
    'DB_ALLOW_SQLITE_FALLBACK' => false,
];
```

> **Catatan untuk PaaS (Railway / Render / Docker):** Anda tidak perlu membuat `config/env.php`; cukup masukkan Environment Variables `APP_ENV=production`, `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASS` (atau `MYSQLHOST`, `MYSQLDATABASE`, dll — sudah didukung otomatis oleh `config/database.php`).

---

## Langkah 5 — Verifikasi Website Online

Buka domain website Anda di browser (contoh: `https://domainanda.com`) lalu uji seluruh alur berikut:

1. **Landing Page (`index.php`):** Pastikan gambar, ikon pastel, font, dan *Interactive Guest Playground* tampil rapi.
2. **Register (`register.php`):** Coba buat akun baru, pastikan otomatis masuk ke `beranda.php`.
3. **Login (`login.php`):** Uji login memakai akun yang baru dibuat atau akun demo (`nabilah` / `password123`).
4. **Vocabulary (`vocabulary.php`) & Flashcard (`flashcard.php`):** Pilih kategori & level dari `setup.php`, pastikan kata tampil dari MySQL dan kartu bisa dibalik.
5. **Quiz (`quiz.php`) & Kata Rumpang (`kata-rumpang.php`):** Kerjakan hingga selesai dan pastikan setelah klik **Lihat hasil**, nilai tersimpan dan muncul di tabel **Riwayat Progres Kuis Tersimpan** pada **`hasil.php`**.
6. **Keamanan Folder:** Coba akses `https://domainanda.com/config/env.php` atau `https://domainanda.com/database/vocabify_database.sql` — pastikan muncul **403 Forbidden** (dilindungi `.htaccess`).

---

## Troubleshooting Cepat
- **Error `Koneksi database MySQL gagal`:** Periksa kembali `DB_HOST`, `DB_NAME`, `DB_USER`, dan `DB_PASS` di `config/env.php` serta pastikan user database sudah diberi izin `ALL PRIVILEGES`.
- **Error `404` atau gambar tidak muncul:** Pastikan seluruh isi folder berada langsung di root web (`public_html` / `htdocs`) dan nama folder tetap huruf kecil (`assets/`, `config/`, `database/`, `includes/`).
- **HTTPS / SSL:** Aktifkan **AutoSSL / Let's Encrypt** di panel hosting agar `https://` aktif dan cookie login berjalan aman.
