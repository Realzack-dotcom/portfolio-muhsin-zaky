# Personal Portfolio - Muhsin Zaky Ramadhan

Website portofolio pribadi untuk Project Pemrograman Web 1.

## Teknologi
- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Bootstrap Icons
- AOS 2.3.4 (animasi scroll)

## Cara menjalankan
1. Ekstrak file ZIP.
2. Buka folder `portfolio_muhsin_zaky` di Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi Live Server, atau buka langsung di browser.
4. Koneksi internet diperlukan untuk memuat Bootstrap, Bootstrap Icons, dan Google Fonts dari CDN.

## Fitur interaktif tambahan
- **AOS Scroll Animation:** judul bagian dan kartu kemampuan/proyek muncul saat digulir.
- **Typing Animation:** teks profesi/minat pada bagian Home berganti otomatis.
- **Detail Proyek:** klik kartu proyek atau fokuskan lalu tekan Enter/Spasi untuk membuka deskripsi dan teknologi/materi.

## Personalisasi sebelum dikumpulkan
1. Ganti foto placeholder dengan foto pribadi. Simpan foto sebagai `profile.jpg` di folder `assets`.
2. Di `index.html`, cari `assets/profile-placeholder.svg` lalu ubah menjadi `assets/profile.jpg`.
3. Ganti `emailkamu@example.com` dengan email aktif pada bagian About, Contact, tautan email, dan `script.js`.
4. Ganti tautan GitHub dan Instagram `username` dengan akun milik sendiri.
5. Periksa deskripsi proyek agar sesuai dengan karya yang benar-benar pernah dibuat. Tambahkan screenshot proyek jika tersedia.
6. Uji semua menu, tautan, dan tampilan mobile sebelum dikumpulkan.

## Struktur folder
```text
portfolio_muhsin_zaky/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    └── profile-placeholder.svg
```

## Cara upload ke GitHub Pages
1. Login ke https://github.com lalu klik **New repository**.
2. Isi nama repository, misalnya `portfolio-muhsin-zaky`.
3. Pilih **Public**, lalu klik **Create repository**.
4. Pada halaman repository, pilih **Add file > Upload files**.
5. Upload `index.html`, `style.css`, `script.js`, `README.md`, dan folder `assets` beserta isinya. Pastikan `index.html` berada di root repository, bukan di dalam folder tambahan.
6. Klik **Commit changes**.
7. Buka **Settings > Pages**.
8. Pada **Build and deployment**, pilih **Deploy from a branch**.
9. Pilih branch **main** dan folder **/(root)**, lalu klik **Save**.
10. Tunggu proses publikasi. Tautan website akan muncul di halaman GitHub Pages, biasanya berbentuk:
   `https://USERNAME.github.io/portfolio-muhsin-zaky/`

## Catatan
- Form kontak memakai `mailto:` sehingga membuka aplikasi email pengguna. Form belum menyimpan pesan ke database/server.
- Jangan menaruh password, token, atau data pribadi sensitif di repository publik.
- Jika dosen meminta bukti proses, sertakan screenshot website desktop, mobile, dan repository GitHub.
