# Yudistira Ramadhan Senoaji | Portfolio

Versi V14: struktur folder terpisah dari V13. Desain, isi dan animasi tetap sama. Tidak memerlukan npm, framework, database, atau build step.

## Struktur
- `index.html`: struktur halaman, profil, pengalaman, kontak.
- `css/style.css`: seluruh styling, tema warna, responsive layout, hover dan cursor.
- `js/data.js`: data proyek, sertifikat dan lokasi CV.
- `js/main.js`: filter, detail proyek, navigasi, sertifikat, unduhan CV dan kontak.
- `js/animations.js`: animasi nama, foto, cursor ring, glow 600px, dan efek kartu.
- `assets/images/`: foto profil, screenshot proyek, dan gambar sertifikat.
- `assets/documents/`: PDF CV yang dapat diunduh.

## Menjalankan secara lokal
Buka folder ini di VS Code, lalu buka `index.html` dengan browser atau extension Live Server. Alternatif: jalankan `python -m http.server 8000` dari folder ini, kemudian buka `http://localhost:8000`.

## Hosting
Upload seluruh isi folder (bukan hanya index.html) ke root hosting atau repository GitHub Pages. Pertahankan nama file dan susunan folder. Untuk GitHub Pages, pilih branch main dan /(root). Custom domain dapat dikonfigurasi dari pengaturan hosting dan DNS penyedia domain.

## Mengedit
Edit `index.html` untuk profil dan kontak, `css/style.css` untuk tampilan (cari `.cursor-glow` untuk ukuran glow), dan `js/data.js` untuk proyek/sertifikat. Ganti file gambar di assets dengan nama yang sama atau perbarui path terkait. Form kontak membuka aplikasi email (mailto), tidak menggunakan server pengiriman pesan.

Periksa isi CV dan data kontak sebelum memublikasikan repository atau website karena file tersebut akan menjadi publik.
