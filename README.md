# Mmoney Web — Desktop Edition

Versi **desktop widescreen** dari proyek Mmoney (`https://mmoney1.vercel.app/`), menjaga seluruh fitur dari versi mobile kamu sekaligus menghadirkan layout dashboard desktop yang lega dengan sidebar permanen, topbar, dan bento grid.

## Struktur File

```text
mmoney-desktop/
├── index.html       # Struktur HTML desktop (sidebar, topbar, views & modal)
├── styles.css       # Design system desktop-first (light/dark) + fallback mobile
├── data.js          # Konstanta, palet pastel, tanggal dinamis & state awal
├── app.js           # Logika akun dummy, localStorage per akun, kalender, grafik & CRUD
├── logo.svg         # Logo dompet Mmoney (favicon & PWA)
├── manifest.json    # Konfigurasi dasar Web App / PWA
├── .gitignore
└── README.md
```

## Yang Diperbarui dari Versi Mobile

- **Sidebar & Topbar Desktop permanen:** menghapus override `max-width: 430px` dan menampilkan navigasi kiri (`260px`) + topbar tanggal real-time (`Asia/Jakarta`) + tombol cepat `Catat transaksi` (shortcut keyboard `N`).
- **Layout Bento Widescreen:**
  - **Beranda:** hero saldo + 2 kartu KPI (`Tagihan bulan ini` & `Total tabungan`), grid dompet, transaksi terbaru, grafik 7 hari terakhir, kalender tagihan, dan target tabungan.
  - **Statistik:** baris ringkasan 3 kolom (Total + Tren mingguan + Insight) dan split 2 kolom (breakdown kategori + riwayat transaksi yang bisa dicari).
  - **Modal Desktop di tengah layar** (tidak dipaksa bottom-sheet saat di layar lebar).
- **Perbaikan bug kecil:**
  - Profil di **sidebar** sekarang otomatis sinkron dengan akun yang login (`Ucok`, `Budi`, `Siti`, atau `Belum masuk`) — sebelumnya masih tertulis statis.
  - Label jatuh tempo tagihan sekarang memakai bulan berjalan otomatis (`MONTH_SHORT[now.getMonth()]`), bukan hardcoded `Des`.
  - Empty state **Atur dompet** di Beranda menyediakan tombol `+ Tambah dompet` langsung.
  - File `logo.svg` disertakan agar favicon dan manifest tidak 404 saat di-deploy ke Vercel / GitHub Pages.

## Cara Menjalankan / Deploy

- **Lokal di Chrome:** buka langsung `index.html` atau jalankan `python3 -m http.server 8000`.
- **Deploy ke Vercel / GitHub Pages:** upload seluruh isi folder `mmoney-desktop/` ke root repository kamu (tanpa perlu build step atau API key).
