# Primus

**Starter kit autentikasi ala [Laravel Breeze](https://github.com/laravel/breeze) untuk [Laravel for Rust](https://laravel.com/rust).**

Di Laravel PHP, kamu menjalankan `composer require laravel/breeze` lalu `php artisan breeze:install`. Primus memberi alur yang sama untuk Laravel for Rust: satu perintah menyiapkan handler, route, halaman React, dan test untuk login, register, logout, dashboard, dan ganti password.

```bash
cargo install --git https://github.com/baskorocr/Primus-Laravel primus
primus install
```

![Halaman login](docs/screenshots/login.png)

| Dashboard (terang) | Dashboard (gelap) |
| --- | --- |
| ![Dashboard mode terang](docs/screenshots/dashboard-light.png) | ![Dashboard mode gelap](docs/screenshots/dashboard-dark.png) |

![Halaman ganti password](docs/screenshots/change-password.png)

## Fitur

- **Login** dengan "Remember me", dibatasi 5 percobaan gagal per menit per email dan IP.
- **Register**, lalu otomatis login. Email dinormalisasi ke huruf kecil dan harus unik.
- **Logout**, termasuk menghapus riwayat Inertia supaya tombol Back tidak menampilkan halaman privat.
- **Dashboard** dengan sidebar, navbar, dan menu profil (nama, ganti password, logout).
- **Ganti password** dengan meteran kekuatan dan daftar syarat yang tercentang langsung. Sesi di perangkat lain otomatis keluar.
- **Mode Light / Dark / System**, tersimpan di browser dan tanpa kedipan saat halaman dimuat.
- **Responsif**: sidebar berubah menjadi laci di layar kecil.
- **17 feature test** untuk semua alur di atas.

Dibangun dengan Inertia v3, React 19, TypeScript, dan Tailwind CSS v4, mengikuti konvensi bawaan Laravel for Rust.

## Persyaratan

| Kebutuhan | Versi |
| --- | --- |
| Rust | 1.99 atau lebih baru (`rustup update`) |
| Node.js | 22.18+ atau 24.11+ |
| Laravel CLI | `curl -fsSL https://laravel.com/install.sh \| sh` |
| laravel-rust | 0.3.x (versi yang dipakai `laravel new --rust` saat ini) |
| Database | SQLite, PostgreSQL, atau MySQL/MariaDB |

## Instalasi di project baru

### 1. Buat aplikasi Laravel for Rust

```bash
laravel new my-app --rust
cd my-app
```

### 2. Pasang installer Primus

Sama seperti `composer require laravel/breeze`, langkah ini cukup sekali per komputer:

```bash
cargo install --git https://github.com/baskorocr/Primus-Laravel primus
```

Cek hasilnya dengan `primus --version`.

### 3. Jalankan installer

Dari folder root aplikasi:

```bash
primus install
```

Installer menyalin 26 file ke project. Untuk melihat apa yang akan berubah tanpa menulis apa pun, jalankan `primus install --dry-run` terlebih dulu.

### 4. Siapkan database

Aplikasi baru memakai PostgreSQL di `127.0.0.1:5432`. Kalau kamu sudah punya PostgreSQL, sesuaikan `DATABASE_URL` di `.env` dan lanjut ke langkah 5.

Untuk development lokal tanpa server database, pakai **SQLite**:

1. Di `Cargo.toml`, ganti feature `database-postgres` menjadi `database-sqlite`:

   ```toml
   laravel-rust = { version = "0.3", features = ["database-sqlite", "redis", "sqs"] }
   ```

2. Di `.env`:

   ```ini
   DB_CONNECTION=sqlite
   DATABASE_URL=sqlite://storage/app/database.sqlite?mode=rwc
   ```

3. Di `src/config/database.rs`, ganti koneksi default:

   ```rust
   database
       .add_connection(
           "sqlite",
           ConnectionConfig::new("sqlite://storage/app/database.sqlite?mode=rwc"),
       )
       .apply_env(env);
   ```

### 5. Migrasi, test, dan jalankan

```bash
laravel migrate
cargo test
laravel dev
```

Buka http://localhost:8000/register untuk membuat akun pertama.

## Opsi installer

```
primus install [OPTIONS]
```

| Opsi | Fungsi |
| --- | --- |
| `--dry-run` | Tampilkan file yang akan dibuat atau diganti, tanpa menulis apa pun |
| `--path <DIR>` | Pasang ke folder lain, bukan folder saat ini |
| `-f`, `--force` | Timpa juga file yang sudah kamu ubah |

### Apakah installer menimpa kode saya?

Tidak, kecuali kamu memakai `--force`. Untuk setiap file, installer mengikuti aturan ini:

| Kondisi file di project | Tindakan |
| --- | --- |
| Belum ada | **created**: file dibuat |
| Sudah sama persis dengan versi Primus | **unchanged**: tidak disentuh |
| Masih versi bawaan `laravel new --rust` | **replaced**: diganti versi Primus |
| Sudah kamu ubah | **skipped**: dilewati dan dilaporkan di akhir |

Jadi installer aman dijalankan berulang kali. File yang dilewati bisa kamu gabungkan manual, atau timpa dengan `primus install --force`.

## File yang dipasang

**Backend (Rust)**

| File | Isi |
| --- | --- |
| `src/http/handlers/sessions.rs` | Halaman login, proses login (dengan rate limit), logout |
| `src/http/handlers/registrations.rs` | Halaman dan proses register |
| `src/http/handlers/dashboard.rs` | Halaman dashboard |
| `src/http/handlers/password.rs` | Halaman dan proses ganti password |
| `src/http/handlers/mod.rs` | *Diganti*: mendaftarkan handler di atas |
| `src/http/middleware/handle_inertia_requests.rs` | *Diganti*: membagikan user yang login ke semua halaman, mengaktifkan enkripsi riwayat |
| `src/routes/web.rs` | *Diganti*: route guest dan route yang butuh login |

**Frontend (React + Tailwind)**

| File | Isi |
| --- | --- |
| `resources/js/pages/auth/Login.tsx`, `Register.tsx` | Halaman login dan register |
| `resources/js/pages/Dashboard.tsx` | Dashboard |
| `resources/js/pages/settings/Password.tsx` | Ganti password |
| `resources/js/pages/Welcome.tsx` | *Diganti*: menambah tautan Log in / Register / Dashboard |
| `resources/js/layouts/AppLayout.tsx` | Layout dengan sidebar, navbar, menu profil, dan toast |
| `resources/js/layouts/AuthLayout.tsx` | Layout dua kolom untuk login dan register |
| `resources/js/components/*` | Komponen form, ikon, avatar, dan pemilih tema |
| `resources/js/hooks/use-appearance.ts` | Logika mode Light / Dark / System |
| `resources/js/types/index.d.ts` | Tipe `User` dan shared props Inertia |
| `resources/css/app.css` | *Diganti*: token warna terang/gelap dan font |
| `resources/views/app.html` | *Diganti*: font Plus Jakarta Sans dan skrip anti-kedip tema |

**Test**

`tests/sessions.rs`, `tests/registrations.rs`, `tests/dashboard.rs`, `tests/password.rs`

## Route

| Method | URI | Akses | Handler |
| --- | --- | --- | --- |
| GET | `/login` | Tamu | `sessions::create` |
| POST | `/login` | Tamu | `sessions::store` |
| GET | `/register` | Tamu | `registrations::create` |
| POST | `/register` | Tamu (maks. 6/menit) | `registrations::store` |
| GET | `/dashboard` | Login | `dashboard::show` |
| POST | `/logout` | Login | `sessions::destroy` |
| GET | `/settings/password` | Login | `password::edit` |
| PUT | `/settings/password` | Login (maks. 6/menit) | `password::update` |

User yang sudah login dan membuka `/login` atau `/register` diarahkan ke dashboard. Tamu yang membuka halaman khusus login diarahkan ke `/login`, lalu dikembalikan ke halaman tujuan setelah berhasil login.

## Kustomisasi

- **Warna dan tema**: ubah token di `@theme` dan `.dark` pada `resources/css/app.css`. Semua komponen memakai token ini (`bg-card`, `text-muted-foreground`, `bg-primary`, dan seterusnya).
- **Menu sidebar**: tambahkan item di array `navigation` pada `resources/js/layouts/AppLayout.tsx`.
- **Teks panel login/register**: ubah judul dan daftar `highlights` di `resources/js/layouts/AuthLayout.tsx`.
- **Nama aplikasi**: atur `APP_NAME` di `.env`. Nama ini tampil di sidebar dan halaman login.
- **Aturan password**: daftarkan `PasswordRule` di `src/app.rs`, misalnya `PasswordRule::min(12).mixed_case().numbers()`. Lihat dokumentasi validasi Laravel for Rust.

## Menjalankan demo dari repo ini

Repo ini juga berisi aplikasi demo dengan Primus yang sudah terpasang dan memakai SQLite:

```bash
git clone https://github.com/baskorocr/Primus-Laravel.git
cd Primus-Laravel
cp .env.example .env
laravel key:generate
npm install
laravel migrate
laravel dev
```

## Update dan uninstall installer

```bash
# Update ke versi terbaru
cargo install --git https://github.com/baskorocr/Primus-Laravel primus --force

# Hapus installer (file yang sudah dipasang di project tidak ikut terhapus)
cargo uninstall primus
```

## Troubleshooting

**`couldn't connect to database postgres at 127.0.0.1:5432`**
PostgreSQL belum berjalan. Jalankan server PostgreSQL, atau beralih ke SQLite (lihat langkah 4).

**`laravel: command not found`**
Buka terminal baru setelah memasang Laravel CLI, atau jalankan `source ~/.bashrc`.

**Halaman kosong setelah mengubah file frontend**
Kadang Vite melewatkan perubahan file. Simpan ulang file tersebut atau restart `laravel dev`, lalu cek console browser.

**Disk cepat penuh**
Folder build Rust (`target/`) bisa beberapa GB. Kamu bisa memindahkannya ke partisi lain lewat `.cargo/config.local.toml` (sudah di-ignore git):

```toml
[build]
target-dir = "/path/ke/partisi/lain/target"
```

## Struktur repo

```
Primus-Laravel/
├── installer/          # Crate `primus` (CLI installer)
│   ├── src/main.rs     # Logika install; menyematkan file dari aplikasi demo
│   └── skeleton/       # Versi asli file `laravel new --rust` yang diganti Primus
├── src/, resources/,   # Aplikasi demo Laravel for Rust (sumber file installer)
│   tests/, ...
└── docs/screenshots/
```

File yang dipasang installer diambil langsung dari aplikasi demo saat `cargo install`, jadi isinya selalu sama dengan demo.

## Lisensi

MIT. Laravel for Rust adalah milik Laravel Holdings Inc. Primus adalah proyek komunitas dan tidak berafiliasi dengan Laravel.
