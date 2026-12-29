# Design System — Portofolio Zayyan Rizka

Base visual: nevinjojo.com (ide & proporsi; semua kode & SVG orisinal — desain asli milik Nikolai Bain dan tidak berlisensi).

## Prinsip
1. **Konten adalah desain** — tipografi besar, banyak whitespace, warna netral, satu aksen.
2. **Coretan tangan = kepribadian** — SVG stroke di belakang/di bawah kata kunci; dipakai hemat, tidak memenuhi layar.
3. **Gerak secukupnya** — reveal saat scroll, hover terangkat halus, tinggi tombol beranimasi saat masuk; hormati `prefers-reduced-motion`.

## Warna
Token di `src/app/globals.css` (`@theme`):

| Token | Nilai | Peran |
|---|---|---|
| `ink` | `#131313` | Judul & teks utama |
| `body` | `#5a6065` | Paragraf hero, tagline, tautan |
| `muted` | `#5d6872` | Deskripsi proyek, teks About, metadata |
| `accent` | `#1e8bf1` | Aksen dekoratif & hover |
| `accent-dark` | `#005bb1` | Tautan teks (kontras AA) |
| `scribble-blue` | `#a4dcfe` | Coretan oval & bingkai foto |
| `scribble-red` | `#ff9595` | Garis coret bawah frasa |
| `scribble-teal` | `#7cdfcd` | Anotasi doodle heading |
| `btn` / `btn-hover` | `#edf2f5` / `#e0e7eb` | Latar tombol pill |
| `tag-bg` / `tag-text` | `#ebeef3` / `#595d6d` | Pill teknologi |
| `rule` / `rule-strong` | `#c9d6e8` / `#a9bbd6` | Grid kertas & titik spiral |
| `margin-red` | `#e9a6a0` | Garis margin kertas |
| `shadow-hard` | `rgba(19, 19, 19, 0.13)` | Bayangan keras `sticker` |
| Latar | `#ffffff` | Seluruh halaman |

Tautan `accent-dark` memakai hover `#004a94`.

## Tipografi — Public Sans (OFL, self-host via next/font)
| Gaya | Ukuran |
|---|---|
| Hero (`.text-hero`, 600) | `clamp(24px, 1.6vw + 12px, 38px)`, leading 1.25, letter-spacing 0.5px |
| Judul section/proyek (`.text-title`, 700) | `clamp(28px, 1.4vw + 14px, 34px)`, leading 1.2 |
| Paragraf pembuka (`.text-lead`, 400/600) | `clamp(19px, 1vw + 12px, 22px)`, leading 1.45 |
| Deskripsi (`.text-desc`, 400) | `clamp(18px, 0.8vw + 12px, 20px)`, leading 1.45 |
| Nama navbar (700) | 23px → 32px (`lg`) |
| Tag/pill (500) | 12–13px |

## Spasi & layout
- Container `.container-site`: max-width **1300px**; gutter **80px** → 50px (≤991) → 20px (≤479). Mulai 992px ditambah padding kiri **92px** untuk memberi ruang spiral dan garis margin kertas.
- Kertas (`PaperBackground`, fixed): grid 28px; strip spiral 44px dan garis margin di 78px dari kiri, tampil pada ≥992px.
- Hero: `min-h` 76vh (mobile) → 82vh (`lg`); grid 12 kolom, teks 8 kolom + foto 4 kolom.
- Tentang: dua kolom (`lg`): kartu cerita/pendidikan dan kartu timeline pengalaman + `PixelCat`; kartu skill di bawahnya.
- Proyek: grid 1 → 2 → 3 kolom (`sm` → `lg`), gap 32px; 3 kartu unggulan.
- Arsip Proyek: grid 1 → 2 → 3 kolom.
- Studi Kasus: cover dengan angka statistik; gambar dan kartu stat berdampingan dari 1024px dan kolom gambar dikunci 720px pada ≥1280px; empat bab bernomor berselang-seling gambar/teks.
- Breakpoint: 480 / 640 / 768 / 992 / 1024 / 1280.

## Bentuk & pola
- `.sticker`: radius 3px, border 1px `ink`, bayangan keras `4px 5px 0 var(--shadow-hard)`, kemiringan lewat `--tilt`; hover/focus mengangkat dan memperbesar bayangan.
- Tombol: pill (radius penuh), latar `btn`, hover `btn-hover` (sekunder: border `ink/15`).
- Tag teknologi: pill `tag-bg`/`tag-text`, radius penuh.
- Selotip kontak (`.contact-tape`): pita merah miring dengan garis diagonal.
- Screenshot proyek ada di dalam kartu `sticker`; thumbnail zoom `1.03` saat kartu di-hover.

## Komponen SVG khas (orisinal)
| Komponen | Bentuk | Pemakaian |
|---|---|---|
| `OvalMark` | oval coretan tangan, stroke 4, `scribble-blue`; varian `wide` untuk blok teks | nama di hero (animasi gambar), judul Studi Kasus |
| `SquiggleMark` | garis gelombang, stroke 4, `scribble-red` | bawah peran hero (`drawOnLoad`), bawah judul kartu & bab saat hover/statis |
| `TealDoodle` | swash kecil + titik, `scribble-teal` | samping heading Tentang & halaman 404 |
| `FrameMark` (di `HeroPortrait`) | bingkai coretan biru di sekeliling foto | foto hero |
| `.mark-stabilo` | stabilo biru dua lapis, 3 varian | kata skill di Tentang |
| `PixelCat` | kucing pixel, 12 frame sprite ekor + kedip | duduk di tepi kartu pengalaman |

## Gerak
- `Reveal`: IntersectionObserver menambah `.reveal-visible` (opacity + translateY); tanpa JS konten langsung tampil (kelas `.js`).
- Hero saat muat: oval nama menggambar (`oval-draw`), squiggle peran (`squiggle-load`), kata paragraf naik bertahap (`kata-naik` via `--i`), tombol muncul (`tombol-kembang`).
- Hover: kartu `sticker` terangkat, thumbnail zoom, squiggle judul menggambar, tautan bergaris bawah.
- `ReadingProgress`: bilah 3px di tepi bawah navbar mengikuti posisi scroll.
- `prefers-reduced-motion`: semua animasi/transisi dimatikan.

## Aksesibilitas
- Skip link ke `#main-content`.
- `alt` deskriptif untuk foto & screenshot; ikon dekoratif `aria-hidden`.
- `aria-label` untuk ikon sosial & toggle bahasa; toggle bahasa memakai `lang`.
- Kontras teks AA: `muted` digelapkan ke `#5d6872`, tautan memakai `accent-dark`.
- Fokus terlihat (outline) dan hierarki heading terjaga.
