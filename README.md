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

Simpan gambar proyek di `src/assets/projects/`, lalu tambahkan satu file `.md` per proyek di `src/content/projects/`. Nama file menjadi URL case study (`/projects/<nama-file>`). Contoh format:

```md
---
title: "Nama proyek"
summary: "Masalah yang diselesaikan proyek ini (maks 280 karakter)."
categories: [enterprise-systems, data-system-integration]
highlights: ["Keputusan teknis yang nyata"]
stack: ["Astro", "Tailwind CSS"]
featured: true
order: 4
visual: "../../assets/projects/nama-proyek.png"
visualAlt: "Deskripsi singkat isi gambar proyek."
---
```

- `categories`: minimal satu, tanpa duplikat. Kategori pertama tampil sebagai label kartu. Pilihan: `enterprise-systems`, `data-system-integration`, `ai-intelligent-systems`, `business-process-automation`, `developer-infrastructure`, `applied-research` (sumbernya `src/data/project-categories.ts`).
- Opsional: `highlights` (maks 6), `year` (hanya jika faktual), `github` dan `demo` (URL `https://`), `overview` (`objective`, `users`, `scope`, `methodology`, `focus`), dan `caseStudy`.
- Field yang tidak dikenal (misalnya salah ketik) menggagalkan build.

Semua proyek tampil di `/projects`, diurutkan dari `order` terkecil. Beranda menampilkan maksimal tiga proyek dengan `featured: true`.

### Case study

Atur `caseStudy: true` dan tulis isi case study sebagai Markdown di bawah frontmatter. Halaman `/projects/<nama-file>` lalu dibuat dan tombol **View Case Study** di kartu menjadi link.

- Pakai `##` untuk setiap section (tampil bernomor dan di daftar isi), `###` atau `####` untuk sub-bagian. Jangan pakai `#`: judul halaman adalah satu-satunya h1.
- Gambar dan diagram ditulis dengan path relatif ke `src/assets/`, misalnya `![Alt singkat](../../assets/projects/diagram.svg)`. Susun diagram secara vertikal (lebar sekitar 560 px) agar terbaca di ponsel, dan tulis alternatif teks di paragraf sesudahnya.
- Markdown diperlakukan sebagai konten tepercaya milik pemilik situs. Tidak ada sanitasi HTML, jadi jangan menempelkan HTML dari sumber luar.

### Development fixtures

`src/content/projects/fixtures/` berisi dua case study test data untuk menguji tata letak. Fixture hanya dimuat jika build dijalankan dengan `PORTFOLIO_FIXTURES=true`, dan tidak pernah masuk beranda, `/projects`, atau jumlah proyek. Bangun ke folder terpisah agar tidak tercampur dengan `dist`:

```sh
PORTFOLIO_FIXTURES=true npx astro build --outDir .fixture-dist
npx astro preview --outDir .fixture-dist
```

Di PowerShell: `$env:PORTFOLIO_FIXTURES='true'; npx astro build --outDir .fixture-dist`, lalu hapus variabelnya dengan `Remove-Item Env:PORTFOLIO_FIXTURES`.
