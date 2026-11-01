# Portfolio Bagus Untoro

Portofolio statis berbahasa Indonesia, kompatibel dengan GitHub Pages. Tidak memerlukan proses build.

## Struktur

- `index.html`: konten, navigasi, bagian portofolio, dan dialog dokumentasi seminar.
- `style.css`: token warna, komponen, tema gelap, serta layout responsif.
- `script.js`: preferensi tema, status navigasi, menu mobile, dan tombol kembali ke atas.
- `img/`: foto profil dan dokumentasi kegiatan.

## Menjalankan secara lokal

Dari direktori proyek, jalankan `python -m http.server 8000`, lalu buka http://localhost:8000.

## Mengubah konten

Edit bagian ber-ID `home`, `about`, `projects`, `experience`, `skills`, `certifications`, `papers-seminars`, dan `contact` di HTML. Detail pengalaman memakai elemen native `details` sehingga dapat digunakan tanpa JavaScript.

Untuk menambah dokumentasi seminar, gunakan ID modal dan carousel yang unik. Sesuaikan `data-bs-target` serta `aria-labelledby` dengan ID tersebut. Gambar selain foto pembuka dimuat secara lazy.

Warna dan tema diatur lewat CSS custom properties pada `:root` dan `body.dark-mode`. Breakpoint utama berada pada 991px dan 767px. Preferensi reduced motion dihormati.

Bootstrap 5.3 menyediakan grid, navigasi mobile, modal, dan carousel. Bootstrap, Font Awesome, dan Google Fonts dimuat melalui CDN dan membutuhkan koneksi internet. Tidak ada framework atau dependency build tambahan.

Tombol akses paper membuka email karena URL publik paper belum tersedia pada sumber awal. Ganti dengan URL publik apabila sudah tersedia.

## Musik latar

Musik mencoba diputar otomatis saat halaman dibuka. Jika browser menolak autoplay bersuara, pemutaran dicoba lagi setelah interaksi pengguna. Tombol di kiri bawah dapat memutar atau menjeda musik; jeda manual tidak akan dibatalkan oleh klik pada halaman.

Pengalaman Jobhun Academy ada di bagian perjalanan, dengan dokumentasi `img/jobhun/1.jpeg`. Agenda Engineering Edu tanggal 15 November 2026 beserta posternya ada di bagian seminar.
