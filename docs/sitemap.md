# Sitemap & Struktur Section

Routing: `/` → redirect `/id`; `/id` default; `/en` alternatif. Proxy di `src/proxy.ts` menambahkan prefix locale untuk path tanpa locale.

```
/id  (default, bahasa Indonesia)      /en  (bahasa Inggris)
├─ Beranda
│   ├─ Navbar           — sticky: nama (tautan beranda) kiri; Proyek · GitHub ·
│   │                     LinkedIn · Instagram · toggle ID/EN kanan;
│   │                     bilah progres baca di tepi bawah
│   ├─ Hero             — id="beranda" · 76–82vh · label nama, nama + oval biru,
│   │                     peran + squiggle merah, paragraf + tautan, CTA
│   │                     Lihat Proyek / Unduh CV, foto berbingkai coretan biru
│   ├─ Tentang          — id="tentang" · cerita + pendidikan, timeline
│   │                     pengalaman & kegiatan + PixelCat, kartu skill stabilo
│   ├─ Proyek           — id="proyek" · grid 6 kartu unggulan (3 × 2): PKM UPNVJ,
│   │                     CapSL, Matra Landing, Mash Studio, CTI Foundation,
│   │                     PRONUTS ERP · tombol "Lihat semua proyek"
│   ├─ Kontak           — id="kontak" · "Kirim saya email" + link sosial
│   └─ Footer           — kredit + ©
├─ /id/proyek  (/en/projects)              — Arsip Proyek: grid kartu 7 proyek (6 unggulan
│                                             lebih dulu, Luma di akhir)
├─ /id/proyek/[case]  (/en/projects/[case]) — Studi Kasus: pkm-upnvj, capsl, luma,
│                                             matra, mash-studio, cti-foundation,
│                                             pronuts-erp (cover, statistik, 4 bab
│                                             bernomor, tautan live/GitHub, proyek berikutnya)
└─ /id/design-system  (/en/design-system)  — Katalog Design System (tersembunyi, noindex)
```

Navigasi anchor di beranda: `#proyek`, `#tentang`, `#kontak` (smooth scroll). Tautan "Proyek" di navbar menuju halaman Arsip Proyek. Toggle bahasa mempertahankan halaman yang sama lewat `localizePath` (`/id/proyek/capsl` ↔ `/en/projects/capsl`).

`sitemap.xml` dibuat oleh `src/app/sitemap.ts`: beranda, arsip, dan seluruh studi kasus (daftar slug dari `caseSlugs`) untuk kedua locale beserta alternates hreflang. Katalog design system sengaja tidak diindeks (`robots: noindex`).
