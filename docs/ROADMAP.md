# ROADMAP.md

Tahapan implementasi website portfolio sesuai [DESIGN.md](DESIGN.md). Kerjakan berurutan. Satu fase selesai jika semua acceptance criteria terpenuhi dan `npm run build` lolos.

## Kondisi awal

- Stack: Astro 7, Tailwind CSS 4 (`@tailwindcss/vite`), TypeScript strict.
- Sudah ada: `SiteLayout.astro`, `ProjectList.astro`, content collection `projects` (kosong saat awal), data `src/data/profile.ts`, halaman `/` dan `/proyek`.
- Styling saat ini (IBM Plex Sans, palet krem dan merah bata) **tidak sesuai Figma** dan akan diganti di Fase 0.

## Progress

| Fase | Status | Catatan |
|---|---|---|
| 0. Fondasi | Selesai | Token, font, `Button`, `Tag`, `SectionHeader`, `Icon` |
| 1. Navigation bar | Selesai | `SiteNav.astro`. "Download CV" masih placeholder sampai `public/cv.pdf` ditambahkan |
| 2. Hero | Selesai | `Hero.astro`. Konten dan badge di `profile.ts`, foto di `src/assets/profile.png` |
| 3. Selected Projects | Selesai | `ProjectCard.astro`, `ProjectList.astro`, 3 proyek di `src/content/projects/`. Konten masih placeholder dari Figma, link proyek masih placeholder |
| 4. Work Experience | Selesai | `ExperienceItem.astro`, data di `profile.experience`. Isi masih placeholder dari Figma (peran, perusahaan, periode) sampai diganti data asli |
| 5. About Me & Expertise | Selesai | `AboutSection.astro`, `Card.astro`, `AboutText.astro`, data di `profile.about` dan `profile.expertise`. Isi dan foto masih placeholder dari Figma (foto bukan pemilik) |
| 6. Contact & 7. Footer | Selesai | Dikerjakan bersama atas permintaan pemilik. `ContactSection.astro`, `SiteFooter.astro`, data di `profile.contact`, `profile.email`, `profile.socials`, link section di `src/data/navigation.ts`. Email, tombol Contact, dan link sosial masih placeholder tanpa link 404 |
| Animasi | Selesai | Di luar Figma, ditambahkan atas permintaan pemilik. Scroll reveal dan stagger lewat `data-reveal`, detail di DESIGN.md bagian "Animasi". Smooth scroll native dengan `scroll-padding-top` 80 px |
| All Projects | Selesai | Di luar Figma, acuan Stitch. Halaman `/projects` dengan filter kategori, tombol "See All Projects", dan redirect `/proyek` ke `/projects`. Detail di DESIGN.md |
| Engineering Portfolio | Selesai | Acuan Stitch terbaru. Kategori engineering (`categories`), Engineering Highlights, "View Case Study" di kartu, halaman `/projects/[slug]` dengan TOC, dan development fixtures. Ketiga proyek placeholder memakai `caseStudy: true` dengan kerangka case study bertanda `[PLACEHOLDER]` sampai isi asli tersedia. Detail di DESIGN.md bagian "Engineering Portfolio" |
| 8 | Belum | |

## Pertanyaan terbuka

Jawab sebelum fase yang terkait dimulai.

1. ~~Bahasa konten~~ Dijawab: bahasa Inggris, `lang="en"`. Copy berbahasa Indonesia yang tersisa di section lain diganti saat fase section itu dikerjakan.
2. ~~Halaman `/proyek` (arsip semua proyek) tidak ada di Figma. Dipertahankan atau dihapus?~~ Dijawab: diganti `/projects` dengan desain Stitch. `/proyek` dialihkan ke sana.
3. Isi nyata (proyek, pengalaman, pendidikan, kontak): pakai copy Figma atau data asli pemilik? Copy Figma hanya dipakai sebagai placeholder jika disetujui. Untuk proyek: Engineering Highlights, overview, isi case study, tahun, dan kategori final menunggu data asli.
4. Domain produksi: dibutuhkan untuk `site`, canonical URL, dan `og:image` absolut (ditunda).

## Aturan umum setiap fase

- Ambil detail section dengan `get_design_context` per node ID (lihat DESIGN.md). Satu section per panggilan.
- Unduh aset section itu ke `src/assets/`. Jangan pakai URL Figma di runtime.
- Ubah output React + Tailwind dari Figma ke komponen `.astro`. Jangan menyalinnya mentah, dan ganti absolute positioning dengan flex/grid.
- Isi [DESIGN.md](DESIGN.md) bagian "Keputusan responsif" dan ganti tanda **[cek Figma]** yang sudah terverifikasi.

Acceptance criteria yang berlaku di setiap fase:

- Tampilan di 1280 px cocok dengan screenshot node Figma terkait.
- Tidak ada scroll horizontal di lebar 360 px, 768 px, dan 1280 px.
- Semua elemen interaktif bisa dipakai dengan keyboard dan punya focus ring yang terlihat.
- Kontras teks memenuhi WCAG AA.
- Gambar punya `width`/`height` dan `alt`. Gambar di bawah fold memakai lazy loading.
- `npm run build` lolos tanpa error dan tanpa warning baru.

## Fase 0: Fondasi

Pekerjaan:

- Ganti font: hapus `@fontsource-variable/ibm-plex-sans`, tambahkan Space Grotesk, Inter, dan JetBrains Mono (self-hosted lewat Fontsource). Perlu persetujuan sebelum menginstal.
- Tulis token di `src/styles/global.css` (`@theme`): warna, font, radius, shadow dari DESIGN.md.
- Hapus style lama yang tidak dipakai lagi.
- Buat komponen dasar: `Button`, `Tag`, `SectionHeader`, `Icon`.

Acceptance criteria:

- Semua token dari DESIGN.md tersedia sebagai utility atau variabel CSS. Tidak ada hex yang di-hardcode di komponen.
- Font hanya memuat berat yang dipakai: Space Grotesk 700, Inter 400/500/600, JetBrains Mono 500.
- Teks memakai `font-display: swap`. Layout tidak bergeser secara mencolok saat font dimuat.

## Fase 1: Navigation bar (`19:3`)

- Logo, 4 link, dan CTA sesuai Figma.
- Setiap link menuju section yang ada. Tidak ada link mati.
- Di layar kecil: pola navigasi ditentukan dan dicatat di DESIGN.md. Jika memakai menu toggle: `aria-expanded`, tutup dengan Escape, dan fokus kembali ke tombol pemicu.
- Skip link tetap ada (karena konten berbahasa Inggris, teksnya "Skip to content").

## Fase 2: Hero (`19:22`)

- H1 tunggal di halaman.
- Teks latar "DEVELOPER" dekoratif: `aria-hidden="true"` dan tidak menyebabkan overflow horizontal.
- Foto profil di HTML dengan `fetchpriority="high"`, tanpa lazy loading, dan ukuran eksplisit.
- Badge mengambang tidak menutupi wajah di layar kecil.

## Fase 3: Selected Projects (`19:63`)

- Sesuaikan schema `projects` di `src/content.config.ts` dengan field di Figma, misalnya label dan tag. Tambah field hanya jika Figma memakainya.
- Data proyek berasal dari content collection, bukan di-hardcode di komponen.
- `ProjectCard` mendukung posisi gambar kiri atau kanan lewat satu prop.
- Di mobile, layout menjadi satu kolom dengan urutan gambar lalu teks yang konsisten.
- "View Project" dan "GitHub Repository" hanya tampil jika URL-nya ada.
- Mockup dioptimalkan dengan `astro:assets` (WebP, `srcset`).

## Fase 4: Work Experience (`19:176`)

- Data berasal dari `profile.experience`. Tambahkan field poin-poin jika Figma memakainya.
- Markup semantik: daftar (`<ol>`) dengan `<time>` untuk periode.
- Dua kolom di desktop, satu kolom di mobile.

## Fase 5: About Me & Expertise (`19:273`)

- Grid kartu mengikuti komposisi Figma di desktop.
- Kartu memakai satu komponen `Card`. Ukuran diatur grid, bukan varian komponen.
- Di mobile, kartu tersusun satu kolom dengan urutan sesuai bacaan.
- Data keahlian berasal dari `profile.expertise`.

## Fase 6: Contact (`19:364`)

- Latar `#000964`. Semua teks di atasnya lolos kontras AA.
- Tombol mengarah ke tujuan nyata (`mailto:` atau link). ~~Jika data kontak belum ada, sembunyikan tombolnya.~~ Diubah atas keputusan pemilik: tombol tetap tampil sebagai placeholder (`aria-disabled`, tanpa link 404) sampai data diisi.

## Fase 7: Footer (`19:387`)

- Ikon GitHub dan LinkedIn punya nama aksesibel (`aria-label`).
- "Back to top" mengarah ke `#atas`.
- ~~Link sosial hanya tampil jika URL-nya ada di `profile`.~~ Diubah atas keputusan pemilik: link sosial tetap tampil sebagai placeholder sampai URL diisi di `profile.socials`.

## Fase Engineering Portfolio (selesai)

Acuan: Stitch `Homepage`, `AllProjectsDesktop`, `AllProjectsMobile`, `CaseStudyDesktop`, `CaseStudyMobile`.

- Kategori dari `CATEGORY_IDS` (`src/data/project-categories.ts`), dipakai schema, kartu, dan filter. Kategori pertama adalah label kartu.
- Kartu: Engineering Highlights (jika ada) dan Technology Stack terpisah, aksi "View Case Study" dan "GitHub Repository". Placeholder aksesibel jika tujuan belum ada.
- `/projects/[slug]` hanya untuk `caseStudy: true`. Body Markdown wajib berisi minimal satu `##` dan tanpa `#`.
- TOC sticky mulai 1024 px, `<details>` di bawahnya, indikator aktif dengan IntersectionObserver.
- Fixture hanya dimuat dengan `PORTFOLIO_FIXTURES=true` dan tidak pernah masuk homepage, archive, atau jumlah proyek.

Acceptance criteria (terpenuhi):

- Build normal lolos dan tidak berisi fixture. Build fixture lolos.
- Schema menolak kategori tidak dikenal, field tak dikenal, URL non-https, dan case study tanpa isi.
- Tidak ada overflow horizontal di 360, 375, 768, 1024, dan 1280 px. Keyboard, no-JS, dan reduced motion berfungsi.

Sisa pekerjaan:

- Isi data asli proyek dan case study pertama (lihat pertanyaan terbuka 3).
- `site`, canonical, dan `og:image` setelah domain ada (pertanyaan terbuka 4).
- Pertimbangkan `@astrojs/check` (dependency baru, perlu persetujuan) untuk type checking file `.astro`.

## Fase 8: Finalisasi

- Uji keyboard di seluruh halaman dan uji zoom 200%.
- `prefers-reduced-motion` dihormati jika ada animasi.
- Meta title, description, dan favicon sesuai pemilik.
- Bandingkan setiap section dengan screenshot Figma. Catat selisih yang disengaja di DESIGN.md.

## Di luar cakupan

- Dark mode, CMS, blog, form kontak dengan backend, dan multi-bahasa. Semuanya tidak ada di Figma.
- Animasi yang tidak ada di Figma, kecuali scroll reveal dan smooth scroll yang sudah disetujui pemilik (lihat DESIGN.md bagian "Animasi").
