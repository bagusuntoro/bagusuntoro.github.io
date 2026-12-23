# Portfolio Bagus Untoro

## Halaman personal /love

`love/index.html` menyediakan halaman khusus Imeal Febrian pada `/love/`, terpisah dari CSS dan JavaScript portofolio utama. Jalankan server dari direktori repository, lalu buka `/love/`. Halaman statis ini juga kompatibel dengan direktori GitHub Pages.

Foto disimpan lokal di `love/assets/`; asal foto publik tercatat di `love/assets/sources.json`. Galeri memiliki filter dan pembesar foto dengan navigasi keyboard. Surat personal menggunakan elemen native `dialog`. Halaman tidak mengirim pesan, menyimpan data pengunjung, atau memberikan layanan kesehatan. Tema mahasiswa kesehatan mengikuti informasi yang diberikan pengguna.

Portofolio statis berbahasa Indonesia, kompatibel dengan GitHub Pages. Tidak memerlukan proses build.

## Struktur

- `index.html`: konten, navigasi, bagian portofolio, dan dialog dokumentasi seminar.
- `style.css`: token warna, komponen, tema gelap, serta layout responsif.
- `studio.css`: lapisan desain editorial, ilustrasi proyek, dan penyesuaian responsif terbaru; dimuat setelah `style.css`.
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

Pengalaman Jobhun Academy ada di bagian perjalanan, dengan dokumentasi Oktober (`img/jobhun/1.jpeg`) dan November 2026 (`img/jobhun/2.jpeg`). Dokumentasi November dilengkapi `3.jpeg` (Web Developer) dan `4.png` (Junior Web Developer). Tiga skema persiapan Ujikom BNSP memiliki kartu tersendiri dengan tanggal pelaksanaan pada November 2026; galeri pengalaman trainer memuat empat foto. Seminar Engineering Edu tanggal 15 November 2026 memiliki galeri dokumentasi dan poster. Poster Dentech `img/dentech/7.png` adalah agenda 6 Desember 2026; detail jadwal dan topik ada di modalnya.

## Desain dan interaksi

Ilustrasi proyek dibuat dengan HTML/CSS dan diberi label ilustrasi konsep. Ilustrasi tersebut bukan tangkapan layar aplikasi. Jumlah proyek dan kegiatan pada bagian profil mencerminkan konten yang ditampilkan (6 proyek dan 20 kegiatan); perbarui angka jika menambah atau menghapus entri.

Sertifikasi menggunakan `details` agar tetap dapat dibuka tanpa JavaScript. Filter kegiatan mencakup seluruh penyelenggara dan format offline. Animasi masuk menghormati preferensi reduced motion. Tombol salin email memakai Clipboard API; bila tidak tersedia, alamat email tetap ditampilkan dan tautan email tetap dapat digunakan.
