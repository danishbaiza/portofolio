# Personal Portfolio

Website portofolio pribadi untuk siswa SMK jurusan TKJ, web developer, dan network engineer. Bertema gelap (hitam, putih, merah), responsif, dengan bagian Hero, About Me, My Skills, My Projects, Experience, Contact, dan Footer.

## Fitur
- Latar partikel, animasi masuk, dan scroll reveal
- Navbar sticky dengan indikator section aktif dan menu mobile
- Jendela detail untuk setiap proyek
- Tautan Email, GitHub, Instagram, dan WhatsApp

## Teknologi
- HTML, CSS, dan JavaScript murni (tanpa framework, tanpa proses build)
- [Lucide Icons](https://lucide.dev) 0.460.0, disertakan di `assets/vendor`
- Font [Manrope](https://fonts.google.com/specimen/Manrope), disertakan di `assets/fonts`

## Struktur
```
portfolio-website/
├── index.html
├── css/style.css
├── js/config.js      # data: nama, kontak, skill, proyek, pengalaman
├── js/main.js        # render dan interaksi
├── assets/
│   ├── fonts/
│   ├── images/       # foto dan gambar proyek
│   └── vendor/
├── .gitignore
└── README.md
```

## Instalasi dan menjalankan
Tidak ada dependency yang perlu diinstal.

```bash
git clone https://github.com/USERNAME/portfolio-website.git
cd portfolio-website
```

Buka `index.html` di browser, atau jalankan server lokal (disarankan, perlu Python 3):

```bash
python -m http.server 8000
```

Di sebagian Linux dan macOS perintahnya `python3`. Lalu buka http://localhost:8000.

## Mengisi data
1. Edit `js/config.js` (nama, email, username, nomor WhatsApp, skill, proyek, pengalaman).
2. Simpan foto sebagai `assets/images/foto.jpg`. Selama belum ada, tampil kotak placeholder dan console browser mencatat file tidak ditemukan.
3. Untuk gambar proyek, isi `image: "assets/images/nama-file.jpg"`.

Nama file peka huruf besar-kecil di GitHub Pages.

## Publikasi dengan GitHub Pages
Di repository, buka **Settings > Pages**, pilih **Deploy from a branch**, lalu branch `main` dan folder `/ (root)`.
