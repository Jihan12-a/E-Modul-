# Aku Bisa Merawat Diri
E-modul statis (HTML, CSS, JavaScript). Tidak perlu instalasi paket.

## Menjalankan
1. Ekstrak ZIP, buka `index.html` di Chrome atau Edge.
2. Atau jalankan `python -m http.server 8000`, buka http://localhost:8000.

## Publikasi GitHub Pages
1. Buat repositori publik di github.com, misalnya `emodul-rawat-diri`.
2. Add file > Upload files: unggah ISI folder ini (`index.html` harus di akar), lalu Commit.
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
4. Tunggu beberapa menit: `https://NAMAPENGGUNA.github.io/emodul-rawat-diri/`. Aktifkan Enforce HTTPS bila tersedia.
Alternatif: tarik folder ke Netlify Drop.

## Aset dan penggantian
Aset wajib: tidak ada. Ilustrasi memakai emoji dan SVG; suara memakai Web Speech API.
- Gambar unit: simpan di `assets/images/`, isi `gambar:'assets/images/unit1.png'` di `js/data.js`.
- Audio materi unit: simpan MP3 di `assets/audio/`, isi `audio:'assets/audio/unit1.mp3'`.
Disarankan: foto/gambar tiap langkah cuci tangan dan sikat gigi (emoji hanya penanda, bukan peragaan gerakan).

## Catatan
- Data tersimpan hanya di browser perangkat itu (satu peserta aktif).
- Fon Atkinson Hyperlegible dimuat dari Google Fonts; tanpa internet memakai Verdana.
- Suara Bahasa Indonesia bergantung pada perangkat.
- Belum diuji lapangan atau divalidasi ahli. Referensi ada di menu Referensi.
