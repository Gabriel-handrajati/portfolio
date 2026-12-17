# Portofolio Developer

## Jalankan secara lokal

```sh
npm install
npm run dev -- --background
npm run build
```

Gunakan `npm run astro -- dev stop` untuk menghentikan server lokal.

## Isi profil

Isi nama, keahlian, pengalaman, dan kontak di `src/data/profile.ts`. Untuk mengaktifkan tautan **Unduh CV**, simpan berkasnya sebagai `public/cv.pdf` dan atur `cv: '/cv.pdf'`.

## Tambahkan proyek

Simpan gambar proyek di `src/assets/projects/`, lalu tambahkan satu file `.md` per proyek di `src/content/projects/`. Contoh format:

```md
---
title: "Nama proyek"
category: "Label singkat di kartu"
summary: "Masalah yang diselesaikan proyek ini."
stack: ["Astro", "Tailwind CSS"]
filters: [web-development, developer-tools]
featured: true
order: 4
visual: "../../assets/projects/nama-proyek.png"
visualAlt: "Deskripsi singkat isi gambar proyek."
---
```

Gunakan `github` dan `demo` untuk URL repositori dan demo, jika tersedia. Pilihan `filters`: `web-development`, `ai-automation`, `ui-ux`, `developer-tools` (minimal satu).

Semua proyek tampil di `/projects`, diurutkan dari `order` terkecil. Beranda menampilkan maksimal tiga proyek dengan `featured: true`.
