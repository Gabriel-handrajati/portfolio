# DESIGN.md

Spesifikasi desain, struktur informasi, dan visual website portfolio.

## Design Source of Truth

- Figma: acuan visual identity, design system, Navigation, Hero, Work Experience, About Me & Expertise, Contact, dan Footer.
- Google Stitch terbaru: acuan target refinement Selected Projects, All Projects, dan Engineering Case Study, setelah analisis dan persetujuan pemilik.
- DESIGN.md: spesifikasi dan keputusan desain yang disetujui, serta baseline implementasi yang terdokumentasi.

Jika referensi berbeda, gunakan cakupan masing-masing dan keputusan terbaru pemilik. Pertahankan design system existing. Nilai yang ditandai [cek Figma] atau belum diverifikasi dari Stitch tidak boleh ditebak.

Status revisi: Engineering Portfolio sudah diimplementasikan (Selected Projects, All Projects, dan halaman Engineering Case Study, lihat bagian Engineering Portfolio). Konten proyek masih placeholder dari Figma. Ketiga proyek memakai caseStudy: true dengan kerangka section bertanda [PLACEHOLDER] (atas permintaan pemilik) sampai isi asli tersedia. Bagian existing lainnya tetap mencatat baseline.

## Engineering Philosophy

Problem-Driven Engineering. Security by Design. Quality at Every Layer.

Portfolio menonjolkan alasan sistem dibangun, urgensi masalah, metodologi, arsitektur, keputusan teknis, implementasi, dan bukti pengujian. Prinsip lintas project:

- Security by Design dan perlindungan data.
- Software architecture, code quality, maintainability, dan testability.
- Penyimpanan dan pertukaran data yang aman, konsisten, dan efisien.
- Performance, scalability, dan reliability sesuai kebutuhan dan risiko.
- Problem solving, business value, testing, dan validation.

Prinsip tersebut bukan kategori filter terpisah. Setiap project memiliki Engineering Highlights sesuai tantangan teknisnya. Jangan mengklaim keamanan, performa, atau dampak tanpa bukti; bedakan target dari hasil terverifikasi.

## Referensi Figma

- File: https://www.figma.com/design/yQDc2NNF6rCs6mNCJHObNU/Untitled
- File key: yQDc2NNF6rCs6mNCJHObNU
- Frame utama: 19:2 ("Html → Body"), 1280 × 5781 px, desktop saja.
- Figma variables: tidak ada. Semua nilai di-hardcode di desain, jadi token dibuat sendiri di CSS dari nilai di bawah.

| # | Section | Node ID | Tinggi (px) |
|---|---|---|---|
| 1 | Navigation bar | 19:3 | 76 |
| 2 | Hero | 19:22 | 662 |
| 3 | Selected Projects | 19:63 | 1870 |
| 4 | Work Experience | 19:176 | 1218 |
| 5 | About Me & Expertise | 19:273 | 1334 |
| 6 | Contact | 19:364 | 514 |
| 7 | Footer | 19:387 | 107 |

Untuk detail per section (copy, ukuran, aset), panggil get_design_context per node ID di atas. Jangan memanggil frame 19:2 utuh: output terlalu besar (sekitar 115 KB).

## Referensi Stitch (Engineering Portfolio)

Referensi aktif berada di docs/design-reference/stitch/portfolio-design/: Homepage (Selected Projects), AllProjectsDesktop, AllProjectsMobile, CaseStudyDesktop, dan CaseStudyMobile. Tiap folder berisi screen.png, code.html, dan DESIGN.md. Kelima DESIGN.md Stitch adalah salinan versi lama dan bertentangan dengan code.html, jadi yang dipakai adalah screen.png dan code.html.

Analisis screen.png, code.html, dan DESIGN.md yang tersedia per screen. Jika berbeda, laporkan konflik dan minta keputusan bila berdampak pada implementasi. HTML export hanya referensi, bukan production source code. Jangan menggunakan path Stitch lama yang sudah dihapus. Figma tetap berlaku untuk section lain.

## Layout (baseline existing)

- Lebar desain 1280 px. Gutter horizontal 32 px.
- Padding vertikal section: 128 px (atas dan bawah).
- Max-width konten: 1280 px termasuk gutter 32 px, jadi lebar isi 1216 px (node 19:4). Di kode: utility container-page.
- Desain mobile/tablet: tidak ada di Figma. Breakpoint ditentukan saat implementasi dan wajib dicatat di bagian "Keputusan responsif" di bawah.

## Struktur per section (baseline existing; target project lihat bagian Engineering Portfolio di bawah)

1. Nav: logo teks "Gabriel." di kiri. Di kanan, 4 link teks ("Portfolio", "Experience", "About Me & Expertise", "Contact"; Inter Medium 15/24, ink-muted, jarak 32 px) dan 1 tombol CTA pill "Download CV" dengan ikon unduh (latar ink, teks bg). Padding nav 16 × 32.
2. Hero: latar surface-3. Teks "DEVELOPER" berukuran sangat besar dan pudar (ink 4%) di latar. Pill sapaan "Hey, I'm Gabriel Handrajati" (putih 80%, blur 4 px, titik accent-fill) di atas H1. Headline "AI Augmented Software Engineer & Technology Enthusiast.", paragraf intro, dan 2 tombol. Di kanan foto profil dalam arch bergradien accent-fill ke contact (radius atas pill, shadow-md) dengan 6 badge mengambang (putih, border 30%, shadow-sm, ikon 16 px warna accent).
3. Selected Projects: latar gray (#dbdbdb). Label "01 / WORK", judul "Selected Projects", dan deskripsi singkat. Berisi 3 proyek (Aetheris Cloud, Lumina Studio, Synthetix AI), terverifikasi dari struktur node 19:73. Proyek keempat tidak ada. Posisi mockup dan teks berselang-seling kiri-kanan. Tiap proyek: mockup, nomor (mono 13, accent) + garis 32 px + kategori utama (mono 11), judul H3, deskripsi (Inter 15/24), Engineering Highlights (hanya jika ada, berlabel), tag teknologi (tanpa label terlihat, seperti Figma), tombol "View Case Study" (primary md, ikon arrow-right) dan link "GitHub Repository" (text). Data di content collection projects (src/content/projects/*.md), schema di bagian Engineering Portfolio. Homepage menampilkan maksimal 3 proyek dengan featured: true, lalu tombol "See All Projects" (primary lg, ikon arrow-right, di tengah, 64 px di bawah daftar) yang selalu tampil dan menuju /projects. Isi saat ini adalah copy Figma sebagai placeholder (ditandai komentar PLACEHOLDER di tiap file). Gambar mockup dari Figma hanya 512 × 279 px, jadi sedikit buram di desktop sampai diganti mockup asli.
4. Work Experience: latar surface-2 penuh selebar layar. Label "02 / EXPERIENCE", judul "My Professional Journey" (tanpa deskripsi). Daftar 3 entri dipisah garis border 1 px (tanpa garis di atas entri pertama), padding entri 40 px. Kolom kiri (4 dari 12 kolom): periode (JetBrains Mono 13/18, accent), jabatan H4 (Space Grotesk Bold 22/28), perusahaan (Inter Semi Bold 16/24, ink-muted). Kolom kanan (8 kolom): ringkasan (Inter 15/24, ink-muted), poin dengan ikon check-circle 18 px accent (gap 10, poin berjarak 8), lalu tag teknologi varian plain. Data di profile.experience (src/data/profile.ts): role, organization, start, end (kosong berarti "Present"), summary, highlights, stack. Isi saat ini copy Figma sebagai placeholder (ditandai komentar PLACEHOLDER).
5. About Me & Expertise: latar gray penuh selebar layar. Label "03 / ABOUT & EXPERTISE", judul "About Me & Expertise" (tanpa deskripsi). Header ke kartu 64 px. Bento grid 12 kolom (gap 24): kartu Biography (7 kolom: foto 176 px radius 12 object-cover, lalu label, H3, isi), kartu Philosophy (5 kolom, baris "Systems-first mindset" dengan ikon kompas 18 px di bawah), kartu Education + Currently Exploring (12 kolom, dua bagian dipisah garis kiri border 50%). Lalu grid 3 kolom berisi 6 kartu keahlian (ikon 24 px dalam kotak 40 px accent-soft radius 8, judul Inter Semi Bold 18/26, isi Inter 15/24 ink-muted). Semua kartu memakai Card: putih, border 30%, radius 12, shadow-sm, padding 32 (kartu keahlian 24). Label kartu JetBrains Mono 11/16 uppercase accent, judul H4 22/28. Data di profile.about (biography, philosophy, education, exploring) dan profile.expertise (title, description, icon). Isinya copy Figma sebagai placeholder (komentar PLACEHOLDER), termasuk foto orang lain dan "based in Berlin". Foto Figma hanya 512 × 279 px.
6. Contact: latar contact penuh selebar layar, tinggi 514 di 1280 px. Grid 12 kolom (gap 48), kedua kolom rata bawah. Kiri (8 kolom): label "04 / CONTACT" (mono 13, accent-muted), H2 memakai ukuran H1 (Space Grotesk Bold 64/68, putih, dua baris), paragraf Inter 18/28 accent-softer maks 672 px. Kanan (4 kolom, rata kanan): tombol "Contact" (Button primary ukuran xl: Inter Semi Bold 18/26, padding 16 × 32, gap 12, ikon arrow-up-right 20 px), alamat email (mono 13 accent-muted), lalu link "GitHub" dan "LinkedIn" (Inter 15/24 accent-softer, gap 20). Data di profile.contact (title, intro, emailPlaceholder), profile.email, dan profile.socials.
7. Footer (SiteFooter.astro): latar surface-1, padding 32. Kiri: logo "Gabriel." (Space Grotesk 22/28) dan "© <tahun build> Gabriel. All rights reserved." (mono 11 ink-muted). Tengah: 4 link section yang sama dengan nav (Inter 15/24 ink-muted, gap 24, dari src/data/navigation.ts). Kanan: ikon GitHub (code) dan LinkedIn (work) 20 px ink-muted (di Figma memang ikon generik, bukan logo merek), lalu "Back to top" (mono 13 ink, ikon arrow-up 16 px) ke #atas.
8. All Projects (/projects, src/pages/projects/index.astro, Stitch AllProjectsDesktop/Mobile): latar bg. Label "MY WORK / ENGINEERING PORTFOLIO", H1 "All Projects.", intro, jumlah proyek, filter kategori, grid kartu, dan link "Back to Homepage". Semua proyek nyata dari content collection tampil; fixture tidak pernah tampil.
   - Filter: id dari CATEGORY_IDS di src/data/project-categories.ts, label di file yang sama. Satu proyek boleh masuk beberapa kategori. Filter tanpa proyek tidak ditampilkan. Tombol memakai aria-pressed, dan jumlah proyek memakai role="status". Tanpa JS, filter disembunyikan dan semua proyek tampil.
   - Kartu: nomor / kategori utama, judul, ringkasan, Engineering Highlights (berlabel, hanya jika ada), Technology Stack (berlabel), lalu "View Case Study" dan "GitHub Repository".
   - Keputusan terhadap Stitch: proyek fiktif, highlight contoh, dan tahun proyek tidak dipakai karena datanya tidak ada. Titik di pill jumlah proyek dihapus karena tidak menandai status apa pun. Tag stack memakai varian outline yang sudah ada. Chip setinggi 44 px (Stitch 36). Kartu tidak terangkat saat hover karena kartunya sendiri tidak bisa diklik. Label kecil memakai ink-muted, bukan warna outline Stitch (kontras sekitar 4.4:1). Nav dan footer tetap versi Figma.

## Engineering Portfolio (Implemented)

Diimplementasikan setelah Design Gap Analysis disetujui pemilik. Struktur di bawah mencatat implementasi aktual.

### Project information architecture

| Informasi | Fungsi | Field |
|---|---|---|
| Category | Jenis sistem atau solusi. Kategori pertama adalah kategori utama (label kartu dan case study) | categories |
| Title | Identitas sistem | title |
| Summary | Masalah, urgensi ringkas, dan tujuan sistem (maks 280 karakter) | summary |
| Engineering Highlights | Fokus teknis dan keputusan engineering yang benar-benar relevan (maks 6) | highlights |
| Technology Stack | Teknologi implementasi | stack |
| Case Study | Penjelasan proses, keputusan, pengujian, dan hasil | caseStudy + body Markdown |

### Project Classification

| Category | Filter ID |
|---|---|
| Enterprise Systems | enterprise-systems |
| Data & System Integration | data-system-integration |
| AI & Intelligent Systems | ai-intelligent-systems |
| Business Process Automation | business-process-automation |
| Developer Infrastructure | developer-infrastructure |
| Applied Research | applied-research |

Sumber tunggal: CATEGORY_IDS dan categoryLabels di src/data/project-categories.ts (dipakai schema, kartu, dan filter). All Projects menampilkan seluruh project, bukan kategori. Multi-kategori didukung dan filter kosong disembunyikan. Kategori tiga proyek placeholder adalah klasifikasi placeholder (Aetheris: developer-infrastructure, data-system-integration; Lumina: developer-infrastructure; Synthetix: ai-intelligent-systems, developer-infrastructure). Jangan membuat project fiktif untuk mengisi kategori.

### Schema projects

Di src/content.config.ts, dengan .strict() sehingga field tak dikenal (mis. salah ketik) menggagalkan build.

- Wajib: title, summary (maks 280), categories (minimal 1, tanpa duplikat), stack (minimal 1), order, visual, visualAlt.
- Opsional: highlights (maks 6, default kosong), year (hanya jika faktual), featured, github dan demo (hanya https), caseStudy (default false), overview (objective, users, scope, methodology, focus; semua opsional, key lain ditolak), fixture (default false).
- caseStudy: true menerbitkan /projects/<nama file>. Body Markdown adalah isi case study: wajib tidak kosong, minimal satu ##, tanpa # (h1 hanya judul halaman), dan id heading project-overview dicadangkan. Pelanggaran menggagalkan build.
- Markdown diperlakukan sebagai konten tepercaya yang ditulis pemilik situs. Tidak ada sanitasi HTML; jangan memasukkan konten dari pihak luar.
- MDX belum dipakai (butuh dependency @astrojs/mdx) sampai ada kebutuhan nyata.

### Selected Projects dan All Projects

- Homepage tetap maksimal tiga featured project, layout berselang-seling, dan CTA See All Projects selalu tampil.
- Urutan kartu: visual, kategori utama, judul, ringkasan, Engineering Highlights, Technology Stack, aksi.
- Engineering Highlights memakai Tag varian highlight (accent di atas accent-soft 40%, border accent 20%); Technology Stack memakai varian outline. Keduanya lewat TagGroup. Highlights disembunyikan jika kosong.
- Aksi: "View Case Study" menuju /projects/<slug> jika caseStudy: true; jika belum, placeholder <button aria-disabled="true"> dengan teks pembaca layar "(case study coming soon)". "GitHub Repository" tetap terpisah dengan pola placeholder yang sama. Live Demo tidak ada di kartu, hanya di halaman case study.
- Homepage: stack tanpa label terlihat (aria-label "Technology Stack") agar tampilan Figma tetap. Archive: kedua grup berlabel seperti Stitch.

### Engineering Case Study

Route /projects/[slug] (src/pages/projects/[slug].astro). Halaman hanya dibuat untuk proyek dengan caseStudy: true. Homepage dan archive menuju halaman yang sama. /projects dan redirect /proyek tetap.

Struktur halaman (bagian kosong tidak dirender):

1. Hero: link "Back to All Projects", label mono "CASE STUDY / <kategori utama>" (+ tahun jika ada), H1, ringkasan, kartu Engineering Highlights dan Technology Stack (dua kolom mulai 768 px, satu kartu penuh jika tanpa highlight), Live Demo (primary, hanya jika demo ada) dan GitHub Repository (secondary, atau placeholder), lalu visual 16:9 (eager, fetchpriority high).
2. Project Overview: kartu berlabel dari frontmatter overview, hanya field yang diisi. Dua kartu di baris pertama dan tiga di baris kedua mulai 768 px (Stitch), satu kolom di bawahnya.
3. Body Markdown: setiap ## menjadi section bernomor. Urutan section yang disarankan mengikuti 13 bagian di bawah, tetapi penulis hanya menulis bagian yang relevan.
4. Navigasi: previous/next case study (rel prev/next) jika ada, lalu "Back to All Projects", lalu footer existing.

Urutan konten yang disarankan untuk body: Problem Statement & Urgency; Requirements Analysis; Development Methodology; System Architecture; Data Architecture & Integration; Security by Design; Software Quality & Engineering Decisions; Implementation & Core Features; Testing & Validation; Outcomes, Limitations & Lessons Learned. Jangan mengarang benchmark, sertifikasi, pengalaman profesional, atau business impact. Konten contoh Stitch adalah placeholder dan tidak dipakai.

Keputusan desain:

- Nomor section: pill mono 11 (accent di atas accent-soft 50%) sebelum H2, dibuat dengan CSS counter. Nomornya visual saja (alt text kosong pada content), jadi pembaca layar hanya membaca judul. Overview selalu 01 jika ada.
- H2 section 44 px (token h2), H3 22 px (token h4), H4 Inter Semi Bold 18. Paragraf ink-muted dengan lebar baca maks 768 px.
- Label kategori di hero memakai teks mono seperti eyebrow archive, bukan pill di atas H1 seperti Stitch, agar konsisten dan tidak menjadi badge dekoratif.
- Diagram dan gambar: ditampilkan pada ukuran aslinya sampai selebar kolom. Diagram sebaiknya disusun vertikal (lebar sekitar 560 px) agar teksnya terbaca di 360 px, dan disertai alt singkat serta paragraf alternatif teks di bawahnya.
- Tabel tetap elemen table native (tidak dijadikan display block). Di bawah 768 px memakai table-layout fixed sehingga hanya token panjang yang dipotong.
- Code block: Shiki tema github-light-default (semua warna token minimal 4.5:1 di latar putih; tema default github-dark hanya sekitar 3:1 untuk komentar). Baris panjang menggulir horizontal di dalam blok yang bisa difokus.
- SEO: title "<judul> Case Study | <nama>", description dari summary, og:type article. Domain, canonical, dan og:image absolut ditunda sampai domain ada.

### Table of contents

CaseStudyToc.astro, berisi link Project Overview (jika ada) dan semua ## dari body, bernomor sama dengan section.

- Mulai 1024 px: kartu "Case Study Index" di kolom kiri (240 px, 256 px mulai 1280 px), sticky 96 px dari atas, bisa digulir jika lebih tinggi dari layar.
- Di bawah 1024 px: <details> native setelah hero, tertutup secara default, label "Show"/"Hide". Panel tertutup setelah link diklik.
- Indikator aktif (progressive enhancement): IntersectionObserver mengamati heading pada pita 72 px dari atas sampai 40% tinggi layar. Section aktif adalah heading teratas di dalam pita, atau heading terakhir yang sudah lewat di atasnya. Link aktif memakai aria-current="true", warna accent, tebal, dan latar accent-soft 40%.
- Tanpa JS semua link tetap berfungsi; hanya indikator aktif yang tidak ada.

### Development fixtures

- Lokasi: src/content/projects/fixtures/ (dua file: lengkap dan minimal) dan aset di src/assets/projects/fixtures/. Semua ditandai sebagai test data di frontmatter dan dalam teksnya.
- Hanya dimuat jika build dijalankan dengan PORTFOLIO_FIXTURES=true (lihat README). Build normal tidak membaca folder tersebut.
- getProjects() selalu membuang fixture, sehingga fixture tidak masuk homepage, archive, jumlah proyek, atau filter. Previous/next dihitung terpisah untuk fixture dan proyek nyata. Build gagal jika fixture: true ada di luar folder fixtures, atau sebaliknya.
- Halaman fixture menampilkan pemberitahuan "Development fixture: test data" dan meta robots noindex.

### Komponen

- Dipakai ulang: ProjectCard, ProjectList, Tag (varian baru highlight), Button, Card, SiteLayout (prop baru type dan noindex).
- Baru: TagGroup (label + daftar tag, dipakai kartu dan hero), BackLink (link kembali mono dengan panah, dipakai archive dan case study), CaseStudyToc.
- Scroll reveal tidak dipakai di halaman case study agar konten panjang, diagram, dan TOC langsung tampil.

## Design Gap Analysis & sinkronisasi dokumentasi

Sebelum perubahan kode, verifikasi referensi terbaru, schema, routing, komponen, breakpoint, dan konflik visual. Laporkan usulan dan keputusan yang perlu persetujuan. Setelah disetujui, perbarui spesifikasi terkait dan docs/ROADMAP.md; setelah implementasi dan pengujian, sinkronkan baseline dan status Planned dengan hasil aktual. Jangan mengubah bagian yang tidak terdampak.

## Color palette

Semua warna di bawah tersedia sebagai token Tailwind di src/styles/global.css (mis. bg-accent-fill, text-ink-muted, border-border/40). Palet default Tailwind dimatikan.

| Token (usulan) | Hex | Peran |
|---|---|---|
| --color-bg | #fcf9f8 | Latar halaman |
| --color-surface-1 | #f6f3f2 | Latar permukaan |
| --color-surface-2 | #f0edec | Latar permukaan |
| --color-surface-3 | #ebe7e7 | Latar permukaan |
| --color-ink | #1c1b1b | Teks utama |
| --color-ink-muted | #444656 | Teks sekunder |
| --color-accent | #1e35e7 | Teks aksen, link |
| --color-accent-fill | #4054ff | Latar tombol utama |
| --color-accent-soft | #dfe0ff | Latar tag/chip |
| --color-accent-softer | #ecebff | Teks terang di latar gelap |
| --color-accent-muted | #bdc2ff | Teks sekunder di latar gelap |
| --color-border | #c5c5d9 | Border. Dipakai dengan opacity 30%, 40%, 50% |
| --color-contact | #000964 | Latar section Contact |

Warna lain yang muncul: #dbdbdb (latar abu), #ffffffcc (putih 80%, misalnya badge di atas foto), #fcf9f8e6 (latar nav 90%, memakai backdrop-blur 12 px, terverifikasi di node 19:3). Di kode ditulis dengan modifier opacity, misalnya bg-bg/90 dan bg-white/80.

Pemetaan pasti warna ke tiap elemen: [cek Figma] per section.

## Typography

Tiga font. Semuanya ditentukan oleh Figma, jadi jangan diganti.

| Font | Berat | Fungsi |
|---|---|---|
| Space Grotesk | Bold | Display dan heading |
| Inter | Regular, Medium, Semi Bold | Body, link, tombol |
| JetBrains Mono | Medium | Label, tag, meta, tanggal |
| Peran | Font | Size / line-height (px) | Tracking (px) |
| Teks latar "DEVELOPER" | Space Grotesk Bold | 192 / 163.2 | -7.68 |
| H1 hero | Space Grotesk Bold | 64 / 68 | -1.92 |
| H2 section | Space Grotesk Bold | 44 / 50 | -0.88 |
| H3 judul proyek | Space Grotesk Bold | 28 / 34 | -0.42 |
| H4 jabatan (Experience) | Space Grotesk Bold | 22 / 28 | -0.22 |
| Logo | Space Grotesk Bold | 22 / 28 | -0.55 |
| Body besar | Inter | 18 / 28 | — |
| Body | Inter | 16 / 26, 15 / 24 | — |
| Label mono kecil | JetBrains Mono Medium | 11 / 16 | 0.44 |
| Label mono | JetBrains Mono Medium | 13 / 18 | 0.26 |

Pemetaan tracking ke peran diambil dari kemunculan bersama di kode Figma. Verifikasi saat mengerjakan tiap section.

## Spacing

- Skala dasar kelipatan 4: 4, 6, 8, 10, 12, 16, 20, 24, 32, 48, 64, 96, 128.
- Gap yang paling sering: 8, 12, 24.
- Padding kartu: 24–32. Padding tag: 4 × 12. Padding tombol: sekitar 9–10 × 17–20.
- Jarak antarblok besar: 48, 64, 96. Padding section: 128.

## Radius dan shadow

- Radius: 8px (kartu kecil, gambar, tombol utama dan outline), 12px (kartu besar), 9999px (tag dan CTA nav "Download CV"). Tombol "Explore My Work", "Get in Touch", dan "View Project" memakai 8 px, bukan pill.
- Shadow:
  - --shadow-sm: 0 12px 16px #0923630f
  - --shadow-md: 0 12px 32px 0 #0923630f
- Elemen yang memakai shadow: tombol utama Hero memakai shadow-sm (node 19:36). Elemen lain diverifikasi per section. Jangan pasang shadow ke semua kartu.

## Komponen yang berulang

| Komponen | Dipakai di | Catatan |
|---|---|---|
| Button | Nav, Hero, Projects, Contact | Inter Semi Bold 16/24, ikon 18 px, gap 8. Ukuran xl (Contact): 18/26, ikon 20 px, gap 12, padding 16 × 32. Varian: primary (latar accent-fill, teks putih, radius 8), secondary (latar putih, border border, radius 8), ink (latar ink, teks bg, pill), text (teks ink, gap 6, tanpa latar). Ukuran: md 10 × 20 (tinggi 44), lg 14 × 28 (tinggi 52, primary + shadow-sm). Hover dan active tidak ada di Figma, jadi memakai token yang ada: primary menjadi accent, secondary menjadi surface-1, ink menjadi ink-muted, text diberi underline, dan semua turun 1 px saat ditekan. |
| Tag / chip | Projects, Experience, About | Pill, latar putih, JetBrains Mono Medium 11/16, ink-muted. Varian outline (default, Projects): border border 40%, padding 6 × 12 (+1 px border, tinggi 30). Varian plain (Experience): tanpa border, padding 4 × 12 (tinggi 24). Varian highlight (Engineering Highlights): teks accent, latar accent-soft 40%, border accent 20%, tinggi 30 |
| SectionHeader | Projects, Experience, About | Label JetBrains Mono 13/18 warna accent (mis. "01 / WORK"), gap 12, H2. Deskripsi opsional Inter 15/24 ink-muted, maks 448 px, rata bawah di kanan |
| ProjectCard | Projects, All Projects | Prop project (entry collection) dan layout: feature (default, selang-seling lewat imagePosition) atau grid (bertumpuk, untuk /projects). ProjectList meneruskan prop yang sama dan membungkus kartu grid dengan Card |
| TagGroup | Projects, All Projects, Case Study | Label mono 11 uppercase ink-muted, gap 8, lalu <ul> tag yang ditautkan dengan aria-labelledby. hideLabel menyimpan label hanya untuk pembaca layar. Tidak dirender jika daftar kosong |
| BackLink | All Projects, Case Study | Link mono 13 ink-muted dengan panah kiri, tinggi 44 px, hover accent + underline |
| CaseStudyToc | Case Study | Varian sidebar (kartu sticky) dan disclosure (<details>), lihat bagian Table of contents |
| ExperienceItem | Experience | <li> dengan grid 12 kolom (4/8, gap 48) mulai 1024 px. Periode memakai <time> |
| Card | About | Latar putih, border border 30%, radius 12, shadow-sm. Ukuran dan padding ditentukan grid lewat class, bukan varian. Prop as (div/li) |
| AboutText | About | Label mono 11 uppercase, H3 22/28, isi Inter 15/24. Jarak 12 px, atau 8 px dengan prop compact (kartu Education) |
| Icon | Semua | SVG dari Figma di src/assets/icons/. fill diganti currentColor agar ikut warna teks tombol (warnanya di Figma selalu sama dengan teks). Ikon dekoratif memakai aria-hidden |

## Aset visual

Semua aset diunduh dari Figma lewat get_design_context per section. URL Figma bersifat sementara (kedaluwarsa 7 hari), jadi jangan dipakai di runtime.

- Foto profil (hero).
- 4 mockup proyek (laptop dan desktop).
- Gambar laptop di kartu About.
- Sekitar 31 ikon vektor, termasuk GitHub dan LinkedIn.

Lokasi simpan: gambar raster di src/assets/ (dioptimalkan dengan astro:assets), SVG ikon di src/assets/icons/.

## Keputusan responsif (baseline existing)

Figma hanya berisi desktop 1280 px. Catat setiap keputusan mobile/tablet di sini saat implementasi.

- Container: gutter 20 px di bawah 640 px, 32 px mulai 640 px. Max-width 1280 px.
- Padding vertikal section (section-y): 64 px di bawah 768 px, 96 px di 768–1023 px, 128 px mulai 1024 px.
- Display, H1, H2, dan H3 memakai ukuran fluid (clamp) yang tepat sama dengan Figma di 1280 px, dan mengecil sampai 360 px: display 192 → 64, H1 64 → 40, H2 44 → 32, H3 28 → 24. Line-height dan tracking ditulis relatif (rasio dan em) sehingga proporsinya tetap.
- SectionHeader: satu kolom di bawah 1024 px (deskripsi di bawah judul). Mulai 1024 px menjadi dua kolom seperti di Figma. Di 768 px, dua kolom membuat judul terpecah dua baris.
- Nav (SiteNav.astro): sticky di atas dengan latar bg/90 dan blur 12 px. Blur di Figma baru bermakna jika konten bergulir di bawah nav, jadi nav dibuat sticky. scroll-padding-top 80 px agar section tujuan tidak tertutup nav (tinggi nav 76 px).
- Nav di bawah 1024 px: logo dan tombol teks "Menu" (tanpa ikon, karena Figma tidak punya ikon menu). Menu dibuka sebagai panel di bawah bar: link bertumpuk (tinggi 44 px), lalu "Download CV". Tombol memakai aria-expanded dan aria-controls, label berubah "Menu"/"Close", tertutup dengan Escape (fokus kembali ke tombol), saat link diklik, dan saat layar melebar ke 1024 px. Tanpa JavaScript, panel tampil terbuka dan tombol disembunyikan. Mulai 1024 px tampil seperti Figma. Di 768 px, satu baris link dan CTA tidak muat (sekitar 780 px).
- "Download CV": atas keputusan pemilik, tombol tampil sama seperti Figma walau file CV belum ada. Jika public/cv.pdf belum ada saat build, tombol menjadi placeholder (<button aria-disabled="true">, teks tersembunyi "CV coming soon" untuk pembaca layar) tanpa link 404. Begitu file ditambahkan, tombol otomatis menjadi link download.
- Hero (Hero.astro, node 19:22): latar surface-3 penuh selebar layar, jadi container dipindah dari <main> ke pembungkus tiap section. Dua kolom (grid 2 × 584, gap 48, baris 470 px) mulai 1280 px. Baris dikunci 470 px seperti di Figma, jadi kolom kiri (550 px) meluber 40 px ke atas dan bawah. Di bawah 1280 px: satu kolom, teks lalu portrait. Two-column di 1024–1279 px tidak dipakai karena badge kiri (menjorok 88 px) akan menimpa teks.
- Hero badge: posisi absolut dari Figma (relatif ke kotak 440 × 470) mulai 768 px. Di bawah 768 px badge tersusun sebagai baris di bawah foto agar tidak menutupi wajah. Arch memakai aspect-ratio 390/470 sehingga mengecil di layar sempit, foto 73.6% lebar arch.
- Teks latar "DEVELOPER": ink 4%, aria-hidden, section overflow: hidden agar tidak menyebabkan scroll horizontal.
- Padding hero: 40/64 px (mobile), 48/96 px (768 px), 64/128 px (1024 px ke atas).
- Selected Projects (node 19:63): latar gray penuh selebar layar. Header ke daftar 64 px, antarproyek 96 px (48 dan 64 px di bawah 1024 px). Mulai 1024 px tiap proyek memakai grid 12 kolom (gap 48): mockup 7 kolom, teks 5 kolom, berselang-seling lewat prop imagePosition. Di bawah 1024 px satu kolom, selalu mockup lalu teks.
- Mockup proyek: kartu putih (border 30%, radius 12, padding 12, shadow-md), gambar aspect-ratio 663/400 dengan object-cover dan radius 8. Tinggi kartu 426 px di 1280 px tanpa baris grid tetap, jadi tetap proporsional di layar lain.
- "View Project" dan "GitHub Repository": atas keputusan pemilik, tampil seperti Figma walau URL belum ada. Tanpa URL keduanya menjadi <button aria-disabled="true"> dengan teks tersembunyi "<judul> (link coming soon)". Begitu demo atau github diisi di file proyek, keduanya otomatis menjadi link.
- All Projects (/projects): di bawah 768 px satu kolom (gap 20), jumlah proyek sejajar label, dan chip digeser ke samping dalam satu baris. Chip yang terpotong digeser utuh ke layar saat diklik atau mendapat fokus keyboard. Mulai 768 px dua kolom (gap 24), jumlah proyek menjadi pill di kanan bawah header, dan chip membungkus ke baris baru. Padding kartu 20 px, 32 px mulai 1024 px. Link GitHub di kartu memakai mono 11 px (13 px mulai 1024 px) agar sebaris dengan "View Case Study" sampai 360 px.
- Case study (/projects/[slug]): mulai 1024 px dua kolom (TOC 240 px, gap 48; 256 px dan gap 64 mulai 1280 px). Di bawah 1024 px satu kolom dengan TOC <details> setelah hero. Kartu Highlights dan Stack dua kolom mulai 768 px. Overview satu kolom di bawah 768 px. Navigasi previous/next dua kolom mulai 768 px. Tanpa overflow horizontal di 360, 375, 768, 1024, dan 1280 px.
- Work Experience (node 19:176): header ke daftar 64 px (48 px di bawah 1024 px). Mulai 1024 px tiap entri dua kolom (4/8 dari 12, gap 48), sama seperti Figma di 1280 px. Di bawah 1024 px satu kolom (periode, jabatan, perusahaan, lalu ringkasan, poin, tag) dengan gap 16. Tag teknologi membungkus ke baris baru jika tidak muat.
- Periode Experience: atas keputusan pemilik memakai en dash dengan spasi ("2023 – Present"), bukan em dash seperti di Figma.
- About Me & Expertise (node 19:273): mulai 1024 px bento 12 kolom seperti Figma (7 + 5, lalu 12). Di bawah 1024 px semua kartu satu kolom dengan urutan Biography, Philosophy, Education/Exploring. Kartu Biography: foto di atas teks di bawah 640 px, foto di samping teks mulai 640 px. Kartu Education/Exploring: dua bagian dengan garis kiri mulai 768 px, di bawahnya bertumpuk dengan garis atas. Kartu keahlian: 1 kolom (< 640 px), 2 kolom (640–1023 px), 3 kolom (1024 px ke atas); baris sama tinggi karena grid stretch (Figma memakai padding bawah 49 px untuk hal yang sama). Padding kartu besar 24 px di bawah 640 px.
- Semantik About: judul kartu dan judul keahlian memakai h3 (Figma menamai judul keahlian "Heading 4", tetapi h4 akan melompati level karena grid keahlian bukan anak kartu Education). Daftar keahlian memakai <ul aria-label="Expertise">.
- Contact (node 19:364): dua kolom mulai 1024 px seperti Figma. Di bawahnya satu kolom rata kiri: teks, lalu tombol, email, dan link sosial. Judul memakai ukuran fluid H1 (64 → 40 px). Focus ring di section ini memakai accent-softer karena accent tidak terlihat di atas latar contact.
- Footer (node 19:387): satu baris mulai 1280 px. Di bawah 1280 px bertumpuk (logo dan copyright, link section, lalu ikon dan "Back to top"), karena di 1024 px satu baris tidak muat dan link "Contact" turun ke baris kedua.
- Target sentuh di Contact dan Footer: link teks 24 px diberi area klik 44 px lewat padding dan margin negatif (py-2.5 -my-2.5), jadi layout tetap sama dengan Figma. Ikon sosial footer memakai kotak 44 × 44 (Figma 36 × 43, gap 16) dengan gap 8, jadi lebar grup dan posisi ikon tetap sama. Tinggi footer menjadi 108 px (Figma 107).
- Email, tombol Contact, dan link sosial: atas keputusan pemilik tetap tampil seperti Figma walau data asli belum ada, dengan mekanisme yang sama seperti "Download CV". Tanpa profile.email, tombol Contact menjadi <button aria-disabled="true"> (teks tersembunyi "email coming soon") dan alamat Figma hello@andre-dev.example tampil sebagai teks biasa (disembunyikan dari pembaca layar, diganti "Email address coming soon"). Tanpa href, GitHub dan LinkedIn menjadi tombol aria-disabled dengan teks tersembunyi "(link coming soon)". Begitu data diisi, semuanya otomatis menjadi link (mailto: atau URL).
- Font: hanya subset latin yang dimuat (konten berbahasa Indonesia/Inggris). Inter 400 dan Space Grotesk 700 di-preload. Fallback Arial memakai size-adjust buatan Astro agar layout tidak bergeser saat font dimuat.

## Animasi (baseline existing)

Figma tidak berisi animasi. Scroll reveal dan stagger ditambahkan atas keputusan pemilik. Tujuannya mengarahkan perhatian ke konten saat masuk layar, dan tiap elemen hanya beranimasi sekali per page load.

- Sistem: atribut data-reveal pada elemen. CSS ada di src/styles/global.css (layer components), skrip Intersection Observer inline ada di SiteLayout.astro. Tanpa dependency.
- Varian:
  - up: fade + naik 20 px.
  - down: fade + turun 20 px, dipakai untuk Navbar.
  - fade: hanya opacity.
  - scale: fade + scale 0.96 → 1.
- Nilai: durasi 600 ms, easing cubic-bezier(0.22, 1, 0.36, 1), stagger 100 ms. Elemen terungkap saat bagian atasnya melewati 40 px dari bawah viewport.
- Stagger: elemen yang masuk viewport dalam batch yang sama diberi jeda 100 ms berurutan. Urutan dihitung per [data-reveal-group] terdekat (dipakai di Contact), atau per parent langsung. Elemen yang masuk sendiri tidak diberi jeda.
- Penerapan:
  - Navbar: down.
  - Hero: greeting, H1, deskripsi, dan CTA memakai up dengan stagger. Portrait memakai scale. Badge memakai fade dengan stagger, tanpa translate, agar posisi absolutnya tidak berubah.
  - SectionHeader (semua section): up.
  - ProjectCard: mockup memakai fade, lalu lima blok teks dan tombol memakai up dengan stagger.
  - Tombol "See All Projects": pembungkusnya memakai up.
  - All Projects: label, H1, intro, jumlah proyek, dan baris filter memakai up. Tiap kartu memakai up sekali di <li>, sedangkan isi kartunya tidak diberi reveal.
  - Case study: tanpa reveal.
  - Experience: tiap ExperienceItem memakai up.
  - About: tiga kartu bento dan kartu keahlian memakai up.
  - Contact: label, judul, deskripsi, dan kolom tombol memakai up dalam satu grup.
  - Footer: fade.
- Aturan:
  - Hanya opacity, translate, dan scale, sehingga tidak ada layout shift (CLS terukur 0 di 360, 768, dan 1280 px).
  - data-reveal tidak dipasang bersarang dan tidak dipasang pada elemen yang sudah punya transform sendiri. Tombol (active:translate-y-px) tidak diberi reveal langsung; yang diberi reveal adalah pembungkusnya.
- Fallback:
  - Konten hanya disembunyikan jika html.reveal aktif. Kelas ini ditambahkan skrip inline di <head> jika JS berjalan, IntersectionObserver tersedia, dan pengguna tidak memilih prefers-reduced-motion: reduce.
  - Tanpa JS atau dengan reduced motion, semua konten langsung tampil. Jika skrip observer gagal, kelas reveal dilepas.
- Hero: stagger teks Hero selesai sekitar 900 ms setelah load (jeda maksimum 300 ms + durasi 600 ms).

## Catatan antislop

Beberapa pola di desain biasanya dianggap "AI slop": grid kartu dengan ukuran bervariasi, pill di banyak tempat, dan Space Grotesk, Inter, serta JetBrains Mono. Semuanya dipertahankan karena berasal dari Figma (acuan visual identity existing). Yang tetap dijaga:

- Shadow, glow, dan blur hanya di elemen yang memakainya di Figma.
- Tidak ada animasi berulang tanpa pemicu.
- Tidak ada link mati. Setiap link nav punya section tujuan.
