# Brief Proyek — Portofolio Zayyan Rizka

## Tujuan
Website portofolio dwibahasa untuk mendukung **pendaftaran Apple Developer Academy** dan **lamaran magang**. Menampilkan bukti pertumbuhan: proyek end-to-end yang hidup, budaya dokumentasi (PRD/ADR), dan kegiatan (beasiswa BI/GENBI).

## Audiens
1. Reviewer Apple Developer Academy (menilai proses, pertumbuhan, kolaborasi)
2. Recruiter magang (menilai bukti kerja nyata)

## Identitas
- Nama brand: **Zayyan Rizka** (lengkap: Muhammad Zayyan Rizka)
- Mahasiswa S1 Sistem Informasi semester 5, UPN "Veteran" Jakarta
- Kontak: rzayyanrizka@gmail.com · linkedin.com/in/rzayyanr · github.com/rzayyanr
- Hosting: Vercel → zayyan.tech (alamat bawaan rzayyanr.vercel.app masih hidup)

## Keputusan inti
| Aspek | Keputusan |
|---|---|
| Stack | Next.js + TypeScript + Tailwind CSS (animasi CSS & IntersectionObserver, tanpa library animasi) |
| Bahasa | Indonesia default + Inggris (routing `/id`, `/en`) |
| Referensi desain | nevinjojo.com — ditiru ide & proporsinya, **kode & SVG 100% orisinal** (desain asli tak berlisensi) |
| Tone | Profesional-personal: bukti kerja dulu, kepribadian secukupnya |
| CTA | Hero: Lihat Proyek + Unduh CV; penutup: kirim email |
| Analytics | Vercel Web Analytics |
| Di luar v1 | Testimoni, sinyal minat Swift, fitur gambar "chaos" |

## Struktur halaman
Beranda: Navbar (+ bilah progres baca) → Hero (nama + peran + coretan SVG + foto berbingkai coretan biru) → Tentang (cerita, pendidikan, pengalaman & kegiatan, skill) → Proyek (grid 6 kartu unggulan 3 × 2: PKM UPNVJ, CapSL, Matra Landing, Mash Studio, CTI Foundation, PRONUTS ERP; Luma tetap tampil di Arsip Proyek) → Kontak → Footer.

Halaman pendukung: Arsip Proyek (`/id/proyek`, `/en/projects`), Studi Kasus per proyek (`/id/proyek/[case]`, `/en/projects/[case]`), Katalog Design System tersembunyi (`/id/design-system`, `/en/design-system`, `noindex`), dan 404 dwibahasa.

## Rencana pengembangan
- `src/content/dictionary.ts` — seluruh teks antarmuka dwibahasa
- `src/content/cases.ts` — isi Studi Kasus dwibahasa
- `docs/konten.md` — ringkasan konten untuk review
- `docs/design-system.md` — tokens dan pola visual aktual
- `docs/sitemap.md` — peta rute aktual
