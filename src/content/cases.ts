import { localizedSlugs, type Locale } from "./dictionary";

export const caseSlugs = [
  "pkm-upnvj",
  "capsl",
  "luma",
  "matra",
  "mash-studio",
  "cti-foundation",
  "pronuts-erp",
] as const;
export type CaseSlug = (typeof caseSlugs)[number];

export type CaseSection = {
  number: string;
  title: string;
  paragraphs: string[];
  imageAlt?: string;
  bullets?: string[];
};

export type CaseContent = {
  title: string;
  tagline: string;
  year: string;
  role: string;
  stack: string[];
  image: string;
  imageAlt: string;
  stats: { value: string; label: string }[];
  sections: CaseSection[];
  links: {
    live: { label: string; href: string } | null;
    github: { href: string } | null;
    docs: { label: string; href: string } | null;
  };
};

export function casePath(locale: Locale, caseSlug: string): string {
  return `/${locale}/${localizedSlugs[locale].archive}/${caseSlug}`;
}

export const caseStudies: Record<CaseSlug, Record<Locale, CaseContent>> = {
  "pkm-upnvj": {
    id: {
      title: "PKM UPNVJ",
      tagline: "Satu pintu informasi Program Kreativitas Mahasiswa kampus, yang bisa dikelola tanpa koding",
      year: "2026",
      role: "Solo developer & product owner",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      image: "/images/pkm-upnvj.png",
      imageAlt: "Tangkapan layar beranda website PKM UPNVJ",
      stats: [
        { value: "10", label: "bidang PKM terstruktur" },
        { value: "11", label: "panduan resmi diolah" },
        { value: "v1.1", label: "rilis terbaru" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Halaman Bidang PKM menampilkan kartu sepuluh bidang, skema, dan ringkasan kegiatan",
          paragraphs: [
            "Setiap tahun ribuan mahasiswa UPN Veteran Jakarta menekuni Program Kreativitas Mahasiswa (PKM), tetapi informasinya tersebar di berbagai kanal dan panduan resminya tersedia sebagai belasan file PDF panjang. Calon peserta kesulitan menemukan alur, tema, dan tips yang relevan.",
            "Saya melihat kesempatan yang jelas: satu pintu informasi yang selalu terbarui, yang bisa dikelola sendiri oleh pembina tanpa perlu seorang programmer.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Halaman Tema PKM Tematik 2026 dengan daftar tema bernomor dan ringkasannya",
          paragraphs: [
            "Semuanya mulai dari riset. Sebelas panduan resmi PKM 2026 saya baca dan petakan menjadi data terstruktur, lalu dituangkan ke PRD, ERD, dan serangkaian ADR sebelum satu baris antarmuka ditulis.",
          ],
          bullets: [
            "Membangun situs publik dengan Next.js, TypeScript, dan Tailwind CSS: panduan 10 bidang, alur pendaftaran, tema 2026, tips proposal, dan unduhan resmi",
            "Merancang panel admin ber-autentikasi Google (Supabase) agar pengelola dapat memperbarui pengumuman dan agenda tanpa menyentuh kode, lengkap dengan hapus dua langkah dan ekspor cadangan JSON",
            "Menjaga aksesibilitas: skip link, hierarki heading, dan kontras yang lolos audit",
            "Menyiapkan RUNBOOK dan MANUAL-ADMIN agar situs bisa dilanjutkan organisasi tanpa saya",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Linimasa tahapan PKM 2026 dari penyusunan proposal hingga PIMNAS",
          paragraphs: [
            "Situs rilis sebagai v1.1 dan digunakan pengelola untuk memperbarui informasi secara mandiri. Seluruh siklus dari riset sampai serah terima saya kerjakan sendiri, dengan setiap keputusan penting terdokumentasi dan bisa ditelusuri.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Halaman tips proposal PKM dengan kartu aturan administrasi, format, dan penilaian",
          paragraphs: [
            "Dokumentasi bukan pelengkap. PRD dan ADR mempercepat pengambilan keputusan, dan RUNBOOK membuat kata selesai berarti bisa dilanjutkan orang lain. Pembiasaan inilah yang saya bawa ke setiap proyek berikutnya.",
          ],
        },
      ],
      links: {
        live: { label: "Kunjungi Website", href: "https://pkm-upnvj.vercel.app" },
        github: { href: "https://github.com/rzayyanr/pkm-upnvj" },
        docs: null,
      },
    },
    en: {
      title: "PKM UPNVJ",
      tagline: "A single gateway to the campus Student Creativity Program, manageable without code",
      year: "2026",
      role: "Solo developer & product owner",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      image: "/images/pkm-upnvj.png",
      imageAlt: "Screenshot of the PKM UPNVJ website homepage",
      stats: [
        { value: "10", label: "PKM fields structured" },
        { value: "11", label: "official guides processed" },
        { value: "v1.1", label: "latest release" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "PKM fields page with cards for ten fields, schemes, and activity summaries",
          paragraphs: [
            "Every year, thousands of students at UPN Veteran Jakarta pursue the Student Creativity Program (PKM), yet the information lives across scattered channels and the official guides come as a dozen long PDF files. Prospective participants struggle to find the right flow, themes, and tips.",
            "I saw a clear opportunity: one always-up-to-date gateway that staff could manage themselves, without needing a programmer.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "PKM thematic themes page listing numbered 2026 themes and their summaries",
          paragraphs: [
            "It all started with research. I read and mapped eleven official PKM 2026 guides into structured data, then wrote the PRD, ERD, and a series of ADRs before writing a single line of UI.",
          ],
          bullets: [
            "Built the public site with Next.js, TypeScript, and Tailwind CSS: guides for all 10 fields, the application flow, 2026 themes, proposal tips, and official downloads",
            "Designed a Google-authenticated admin panel (Supabase) so staff can update announcements and schedules without touching code, complete with two-step deletes and JSON backup export",
            "Kept accessibility in check: skip links, heading hierarchy, and contrast that passes audit",
            "Prepared a RUNBOOK and an ADMIN MANUAL so the organization can continue the site without me",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "PKM 2026 timeline from proposal preparation through PIMNAS",
          paragraphs: [
            "The site shipped as v1.1 and is used by staff to keep information up to date on their own. I handled the entire cycle from research to handover solo, with every major decision documented and traceable.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "PKM proposal tips page with cards covering administration, format, and evaluation rules",
          paragraphs: [
            "Documentation is not decoration. The PRD and ADRs sped up decision-making, and the RUNBOOK turned done into someone else can continue this. That habit now travels with me into every project.",
          ],
        },
      ],
      links: {
        live: { label: "Visit Website", href: "https://pkm-upnvj.vercel.app" },
        github: { href: "https://github.com/rzayyanr/pkm-upnvj" },
        docs: null,
      },
    },
  },
  capsl: {
    id: {
      title: "CapSL",
      tagline: "Aplikasi belajar Bahasa Isyarat Indonesia dengan koreksi gestur real-time di kamera",
      year: "2026",
      role: "Sole developer (tim dua orang)",
      stack: ["React", "Vite", "MediaPipe", "Python", "scikit-learn"],
      image: "/images/capsl.png",
      imageAlt: "Tangkapan layar aplikasi CapSL dengan latihan isyarat lewat kamera",
      stats: [
        { value: "89,9%", label: "akurasi model" },
        { value: "24", label: "huruf SIBI" },
        { value: "0", label: "server, murni browser" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Katalog abjad SIBI CapSL dengan 24 kartu huruf dan foto panduan",
          paragraphs: [
            "Belajar Bahasa Isyarat Indonesia (SIBI) dari gambar statis itu sulit: pembelajar tidak pernah tahu apakah gerakan tangannya sudah benar. Kebanyakan aplikasi hanya menyajikan kamus, tanpa umpan balik apa pun.",
            "Bersama satu teman satu tim (yang menangani riset konten dan QA), saya mengambil tantangan ini sebagai proyek capstone: aplikasi web yang mengoreksi gerakan secara real-time, langsung dari kamera browser.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Latihan terpandu CapSL dengan panduan langkah membentuk huruf A sebelum kamera dimulai",
          paragraphs: [
            "Sebagai satu-satunya developer di tim, saya membangun seluruh sisi teknisnya dari nol, dengan setiap keputusan besar dicatat sebagai ADR.",
          ],
          bullets: [
            "Menyiapkan pipeline data: dataset fingerspelling, lalu ekstraksi 21 landmark tangan MediaPipe menjadi vektor fitur",
            "Melatih model MLP dan mengekspornya ke JavaScript murni tanpa runtime TensorFlow, agar seluruh inferensi berjalan di browser pengguna",
            "Membangun pengalaman belajar: latihan terpandu dengan progres, umpan balik korektif berbasis geometri tangan, kuis hafalan, dan gamifikasi XP & streak",
            "Menjaga kualitas dengan 25 unit test dan lima ADR",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Katalog kata dasar SIBI CapSL dengan filter topik dan kartu foto isyarat",
          paragraphs: [
            "Model mencapai akurasi 89,9% pada data uji, melampaui target PRD sebesar 85%. Aplikasi menayangkan 24 huruf SIBI dan berjalan penuh di browser tanpa server, sudah dipublikasikan lewat Vercel.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Progres CapSL dengan data contoh: streak 7 hari, 180 XP, empat huruf dikuasai, dan dua masih berjalan",
          paragraphs: [
            "Batasan justru mempercepat. Huruf dinamis J dan Z sengaja dikecualikan, dan dukungan BISINDO ditunda, supaya versi pertama benar-benar selesai. Mengevaluasi trade-off dengan tenang lewat ADR ternyata lebih berharga daripada menambah fitur.",
          ],
        },
      ],
      links: {
        live: { label: "Coba Aplikasi", href: "https://capstone-sign-language.vercel.app" },
        github: { href: "https://github.com/rzayyanr/capstone-sign-language" },
        docs: null,
      },
    },
    en: {
      title: "CapSL",
      tagline: "An Indonesian Sign Language learning app with real-time camera gesture feedback",
      year: "2026",
      role: "Sole developer (two-person team)",
      stack: ["React", "Vite", "MediaPipe", "Python", "scikit-learn"],
      image: "/images/capsl.png",
      imageAlt: "Screenshot of CapSL practicing sign language with the camera",
      stats: [
        { value: "89.9%", label: "model accuracy" },
        { value: "24", label: "SIBI letters" },
        { value: "0", label: "servers, fully in-browser" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "CapSL SIBI alphabet catalog showing 24 letter cards with gesture photos",
          paragraphs: [
            "Learning Indonesian Sign Language (SIBI) from static images is hard: learners never know whether their hand movements are correct. Most apps only offer a dictionary, with no feedback at all.",
            "Together with one teammate (who handled content research and QA), I took this on as our capstone project: a web app that corrects gestures in real time, straight from the browser camera.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "CapSL guided practice showing steps for forming letter A before the camera starts",
          paragraphs: [
            "As the only developer on the team, I built the entire technical side from scratch, logging every major decision as an ADR.",
          ],
          bullets: [
            "Set up the data pipeline: a fingerspelling dataset, then MediaPipe hand-landmark extraction into feature vectors",
            "Trained an MLP model and exported it to pure JavaScript without a TensorFlow runtime, so all inference runs in the user's browser",
            "Built the learning experience: guided practice with progress, geometry-based corrective feedback, memory quizzes, and XP & streak gamification",
            "Kept quality in check with 25 unit tests and five ADRs",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "CapSL SIBI vocabulary catalog with topic filters and gesture-photo cards",
          paragraphs: [
            "The model reached 89.9% accuracy on held-out data, beating the PRD target of 85%. The app covers 24 SIBI letters and runs fully in the browser without a server, published through Vercel.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "CapSL progress with sample data: a seven-day streak, 180 XP, four mastered letters, and two in progress",
          paragraphs: [
            "Constraints actually sped us up. Dynamic letters J and Z were deliberately excluded, and BISINDO support was postponed, so the first version could truly ship. Calmly evaluating trade-offs through ADRs turned out to be more valuable than adding features.",
          ],
        },
      ],
      links: {
        live: { label: "Try the App", href: "https://capstone-sign-language.vercel.app" },
        github: { href: "https://github.com/rzayyanr/capstone-sign-language" },
        docs: null,
      },
    },
  },
  luma: {
    id: {
      title: "Luma",
      tagline: "Application tracker personal untuk mengelola peluang dan proses lamaran dalam satu tempat",
      year: "2026",
      role: "Pengembangan aplikasi dan arsitektur penyimpanan lokal",
      stack: ["React", "TypeScript", "Vite", "React Router", "Recharts"],
      image: "/images/luma.png",
      imageAlt: "Dashboard Luma Application Tracker dengan ringkasan lamaran, grafik, dan pengingat",
      stats: [
        { value: "10", label: "route aplikasi" },
        { value: "Local", label: "penyimpanan di browser" },
        { value: "JSON", label: "backup dan restore" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          paragraphs: [
            "Peluang kerja, magang, dan beasiswa sering ditemukan dari banyak sumber. Catatan yang tersebar di bookmark, spreadsheet, chat, dan email membuat deadline maupun tindak lanjut mudah terlewat.",
            "Luma menyatukan informasi peluang dan status prosesnya dalam satu tracker personal.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Bangun",
          paragraphs: [
            "Luma membantu pengguna mengelola perjalanan setiap peluang, dari pertama ditemukan hingga prosesnya selesai.",
          ],
          bullets: [
            "Dashboard untuk ringkasan lamaran, aktivitas, dan pengingat terdekat",
            "Daftar peluang dengan pencarian, filter, pengurutan, detail, checklist, dan riwayat aktivitas",
            "Board tracker, kalender bulanan dan mingguan, serta halaman analitik",
            "Export dan restore data JSON untuk backup manual",
          ],
        },
        {
          number: "03",
          title: "Kalender & Pengingat",
          imageAlt: "Kalender Luma bulan Oktober 2026 dengan jadwal wawancara dan tindak lanjut",
          paragraphs: [
            "Jadwal wawancara, tindak lanjut, dan tenggat terhubung ke setiap peluang. Tampilan kalender bulanan dan mingguan membantu pengguna melihat agenda mendatang tanpa berpindah-pindah catatan.",
          ],
        },
        {
          number: "04",
          title: "Penyimpanan Lokal & Backup",
          imageAlt: "Panel Luma untuk mengekspor data JSON dan memulihkan backup",
          paragraphs: [
            "Data profil dan peluang tersimpan di browser aktif tanpa akun atau backend. Export dan import JSON memberi pengguna cara membuat serta memulihkan backup, tetapi sinkronisasi antarperangkat dan pencadangan otomatis belum tersedia.",
          ],
        },
      ],
      links: { live: null, github: null, docs: null },
    },
    en: {
      title: "Luma",
      tagline: "A personal application tracker for managing opportunities and applications in one place",
      year: "2026",
      role: "Application development and local-first data architecture",
      stack: ["React", "TypeScript", "Vite", "React Router", "Recharts"],
      image: "/images/luma.png",
      imageAlt: "Luma Application Tracker dashboard with application summaries, charts, and reminders",
      stats: [
        { value: "10", label: "application routes" },
        { value: "Local", label: "browser-based storage" },
        { value: "JSON", label: "backup and restore" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          paragraphs: [
            "Jobs, internships, and scholarships are often discovered across many sources. Notes scattered through bookmarks, spreadsheets, chats, and email make it easy to miss deadlines or forget to follow up.",
            "Luma brings opportunity details and application status together in one personal tracker.",
          ],
        },
        {
          number: "02",
          title: "What I Built",
          paragraphs: [
            "Luma helps users manage each opportunity from discovery through completion.",
          ],
          bullets: [
            "A dashboard for application summaries, activity, and upcoming reminders",
            "Opportunity lists with search, filters, sorting, details, checklists, and activity history",
            "A tracker board, month and week calendar, and analytics page",
            "JSON export and restore for manual backups",
          ],
        },
        {
          number: "03",
          title: "Calendar & Reminders",
          imageAlt: "Luma calendar for October 2026 with interview and follow-up reminders",
          paragraphs: [
            "Interview dates, follow-ups, and deadlines are linked to each opportunity. Month and week calendar views make upcoming events easier to scan without switching between scattered notes.",
          ],
        },
        {
          number: "04",
          title: "Local Storage & Backups",
          imageAlt: "Luma data-management panel for exporting JSON and restoring a backup",
          paragraphs: [
            "Profile and opportunity data stay in the active browser without an account or backend. JSON export and import let users create and restore backups, but cross-device sync and automatic backups are not available yet.",
          ],
        },
      ],
      links: { live: null, github: null, docs: null },
    },
  },
  matra: {
    id: {
      title: "Matra Landing",
      tagline: "Situs pemasaran ekosistem software Matra, dari tiga produk terhubung hingga layanan sistem custom",
      year: "2026",
      role: "Frontend engineer (tim Matra)",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      image: "/images/matra.png",
      imageAlt: "Tangkapan layar beranda Matra Landing dengan judul ekosistem software untuk bisnis dan lembaga Indonesia",
      stats: [
        { value: "3", label: "produk terhubung" },
        { value: "3", label: "layanan custom" },
        { value: "5", label: "halaman & rute" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Bagian Produk di beranda Matra dengan kartu Matra LMS, Matra ERP, dan Matra CRM",
          paragraphs: [
            "Matra adalah studio transformasi digital tahap awal di Jakarta yang menawarkan produk siap pakai (LMS, ERP, CRM) sekaligus pengembangan sistem custom. Penawaran yang lebar itu sulit dijelaskan oleh satu halaman brosur biasa.",
            "Halaman ini dirancang untuk memosisikan Matra sebagai satu ekosistem software. Setiap produk menyebut statusnya apa adanya, mulai dari segera hadir hingga dalam pengembangan, dan pengunjung diarahkan ke percakapan nyata lewat demo.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Bagian Platform di beranda Matra dengan kartu alur kerja, CRM, automasi, dan dashboard real-time",
          paragraphs: [
            "Sebagai bagian dari tim Matra, saya mengerjakan frontend landing page dan halaman pendukungnya dengan Next.js, TypeScript, Tailwind CSS, dan Motion.",
          ],
          bullets: [
            "Menyusun beranda editorial monokrom: hero, kartu tiga produk, marquee modul, bento platform, arsitektur data, layanan custom, FAQ, dan CTA demo",
            "Membangun interaksi khas: alur bento yang berjalan otomatis, kanvas 2D sinyal operasional di bagian arsitektur, dan modal Jadwalkan Demo yang menyusun pesan WhatsApp dari kebutuhan pengunjung",
            "Menambahkan halaman Tentang, Prinsip Kerja, Partner, dan detail partner yang dirender secara statis dari data",
            "Menjaga gerak tetap terkendali lewat prefers-reduced-motion serta navigasi keyboard dan fokus pada dropdown",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Bagian Arsitektur Data di beranda Matra dengan panel sinyal operasional dan kanvas visual",
          paragraphs: [
            "Matra Landing kini memuat lima kelompok halaman: beranda, Tentang, Prinsip Kerja, daftar partner, dan detail partner. Pengunjung dapat memahami tiga produk dan tiga layanan custom dalam satu alur, lalu membuka modal demo yang menghasilkan ringkasan WhatsApp terisi otomatis.",
            "Situs terbit dan menjadi wajah publik Matra untuk menjelaskan produk yang sedang dibangun tanpa klaim angka atau logo yang tidak benar.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Halaman Prinsip Kerja Matra dengan pernyataan cara membangun dan merawat sistem",
          paragraphs: [
            "Situs pemasaran yang baik bukan yang paling banyak animasinya. Spesifikasi visual dan perilaku disepakati lebih dulu, lalu menjadi acuan saat positioning Matra meluas dari ERP/CRM menjadi ekosistem software.",
            "Saya belajar menjaga detail copy, status produk yang jujur, dan gerak yang tidak mengganggu pembacaan. Ketiganya membuat halaman terasa kredibel meski Matra belum memiliki banyak studi kasus klien.",
          ],
        },
      ],
      links: {
        live: { label: "Kunjungi Website", href: "https://matra-sigma.vercel.app" },
        github: { href: "https://github.com/rzayyanr/matra" },
        docs: null,
      },
    },
    en: {
      title: "Matra Landing",
      tagline: "The marketing site for Matra's software ecosystem, from three connected products to custom system services",
      year: "2026",
      role: "Frontend engineer (Matra team)",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      image: "/images/matra.png",
      imageAlt: "Screenshot of the Matra Landing homepage with a software ecosystem headline for Indonesian businesses and institutions",
      stats: [
        { value: "3", label: "connected products" },
        { value: "3", label: "custom services" },
        { value: "5", label: "pages & routes" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "The Products section on Matra's homepage with Matra LMS, Matra ERP, and Matra CRM cards",
          paragraphs: [
            "Matra is an early-stage digital transformation studio in Jakarta offering ready-to-use products (LMS, ERP, CRM) alongside custom system development. That broad offer is hard to explain on an ordinary brochure page.",
            "The site positions Matra as one software ecosystem. Each product states its real status, from coming soon to in development, and visitors are guided toward a real conversation through a demo.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "The Platform section on Matra's homepage with workflow, CRM, automation, and real-time dashboard cards",
          paragraphs: [
            "As part of the Matra team, I built the landing page frontend and its supporting pages with Next.js, TypeScript, Tailwind CSS, and Motion.",
          ],
          bullets: [
            "Structured the monochrome editorial homepage: hero, three product cards, module marquee, platform bento, data architecture, custom services, FAQ, and demo CTA",
            "Built signature interactions: self-running bento flows, a 2D operational-signal canvas in the architecture section, and a Schedule Demo modal that assembles a WhatsApp message from the visitor's needs",
            "Added About, Engineering Principles, Partners, and partner detail pages, with partner pages rendered statically from data",
            "Kept motion under control with prefers-reduced-motion, plus keyboard navigation and focus handling on dropdowns",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "The Data Architecture section on Matra's homepage with operational signals and a visual canvas",
          paragraphs: [
            "Matra Landing now covers five groups of pages: home, About, Engineering Principles, the partner list, and partner details. Visitors can understand three products and three custom services in one flow, then open the demo modal that produces a pre-filled WhatsApp summary.",
            "The site is live as Matra's public face, explaining products under construction without invented numbers or fake client logos.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "Matra's Engineering Principles page with a statement about building and maintaining systems",
          paragraphs: [
            "A good marketing site is not the one with the most animation. Visual and behavior specifications were agreed first, then became the reference when Matra's positioning widened from ERP/CRM to a software ecosystem.",
            "I learned to keep copy precise, product status honest, and motion out of the way of reading. Those three things made the page credible even before Matra had a large client case-study library.",
          ],
        },
      ],
      links: {
        live: { label: "Visit Website", href: "https://matra-sigma.vercel.app" },
        github: { href: "https://github.com/rzayyanr/matra" },
        docs: null,
      },
    },
  },
  "mash-studio": {
    id: {
      title: "Mash Studio",
      tagline: "Portofolio interaktif desain interior dan furnitur dengan katalog karya dan monograf",
      year: "2026",
      role: "Pengembang situs & interaksi",
      stack: ["React", "TypeScript", "Vite"],
      image: "/images/mash-studio.png",
      imageAlt: "Tangkapan layar beranda Mash Studio dengan kursi Kwasa dan navigasi katalog",
      stats: [
        { value: "5", label: "karya furnitur" },
        { value: "3", label: "kategori katalog" },
        { value: "2025", label: "studio berdiri di Depok" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Layar pembuka Mash Studio dengan wordmark di atas latar gelap",
          paragraphs: [
            "Mash Studio adalah praktik desain interior dan furnitur di Depok yang didirikan Muhammad Farhan Sodik pada 2025. Identitasnya berangkat dari peleburan \"Maskerhan\" dan \"Mash-up\": furnitur yang adaptif terhadap kebutuhan pengguna serta material lokal seperti rotan dan bambu.",
            "Portofolio dibutuhkan bukan sekadar galeri foto. Setiap karya punya konsep, material, dimensi, dan detail konstruksi yang perlu bisa dibaca tanpa keluar dari halaman.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Bagian Studio Practice Mash Studio dengan pernyataan desain dan mosaik detailing karya",
          paragraphs: [
            "Saya merancang dan membangun portofolio web dengan React, TypeScript, dan Vite, seluruhnya memakai aset lokal: foto WebP, font Inter Tight, dan palet gelap editorial dengan aksen tembaga.",
          ],
          bullets: [
            "Membangun layar pembuka sinematik, hero slide untuk karya unggulan, dan bagian Studio Practice dengan mosaik detailing konstruksi",
            "Membuat katalog Furniture & Built-In Index berfilter SEATING, TABLE, dan BUILT-IN dengan tampilan grid/list serta modal monograf berisi galeri, konsep, material, dan dimensi",
            "Menambahkan beam proyektor yang mengikuti kursor dan membesar di elemen interaktif, bisa diaktifkan ulang lewat tombol L",
            "Menonaktifkan beam pada perangkat sentuh dan saat prefers-reduced-motion, serta mengoptimalkan gambar dan font lokal",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Katalog Furniture & Built-In Index Mash Studio dengan filter kategori dan kartu karya",
          paragraphs: [
            "Lima karya (Kwasa, Wuuluu, Go'ib, Banana Paper, Nityam) tersaji dalam satu katalog yang bisa difilter dan dibuka sebagai monograf. Pengunjung dapat melihat konstruksi furnitur dari dekat lewat foto detail dan exploded view tanpa kehilangan narasi studio.",
            "Pengalaman pencahayaan proyektor memberi karakter tanpa mengorbankan keterbacaan konten dan tetap dapat dimatikan oleh pengunjung.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Monograf Wuuluu di Mash Studio dengan galeri foto, konsep, dan spesifikasi",
          paragraphs: [
            "Portofolio desain hidup dari kualitas gambar dan ritme baca. Modalnya bukan animasi tambahan, melainkan aset foto yang konsisten, tipografi yang tenang, dan gerak yang dipakai untuk mengarahkan perhatian.",
            "Memisahkan data karya dari komponen, membatasi kategori, dan menyediakan mode gerak rendah membuat situs lebih mudah dirawat dan tetap nyaman bagi semua pengunjung.",
          ],
        },
      ],
      links: {
        live: null,
        github: { href: "https://github.com/rzayyanr/mash-studio" },
        docs: null,
      },
    },
    en: {
      title: "Mash Studio",
      tagline: "Interactive interior design and furniture portfolio with a catalog of works and monographs",
      year: "2026",
      role: "Site developer & interaction",
      stack: ["React", "TypeScript", "Vite"],
      image: "/images/mash-studio.png",
      imageAlt: "Screenshot of the Mash Studio homepage featuring the Kwasa chair and catalog navigation",
      stats: [
        { value: "5", label: "furniture works" },
        { value: "3", label: "catalog categories" },
        { value: "2025", label: "studio founded in Depok" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "The Mash Studio opening screen with the wordmark on a dark backdrop",
          paragraphs: [
            "Mash Studio is an interior design and furniture practice in Depok founded by Muhammad Farhan Sodik in 2025. Its identity comes from blending \"Maskerhan\" and \"Mash-up\": furniture that adapts to users' needs and local materials such as rattan and bamboo.",
            "The portfolio needed to be more than a photo gallery. Every work carries a concept, materials, dimensions, and construction details that should be readable without leaving the page.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "Mash Studio's Studio Practice section with the design statement and a mosaic of work details",
          paragraphs: [
            "I designed and built the web portfolio with React, TypeScript, and Vite, using entirely local assets: WebP photography, Inter Tight fonts, and a dark editorial palette with copper accents.",
          ],
          bullets: [
            "Built a cinematic opening screen, a hero slider for featured works, and a Studio Practice section with a construction-detail mosaic",
            "Created the filterable Furniture & Built-In Index catalog (SEATING, TABLE, BUILT-IN) with grid/list views and a monograph modal for each work's gallery, concept, materials, and dimensions",
            "Added a projector beam that follows the cursor and expands over interactive elements, toggleable with the L key",
            "Disabled the beam on touch devices and with prefers-reduced-motion, and optimized local images and fonts",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "Mash Studio's Furniture & Built-In Index catalog with category filters and work cards",
          paragraphs: [
            "Five works (Kwasa, Wuuluu, Go'ib, Banana Paper, Nityam) sit in one filterable catalog and open as monographs. Visitors can study furniture construction up close through detail photos and exploded views without losing the studio's narrative.",
            "The projector-light interaction gives the site character without sacrificing content legibility, and visitors can turn it off at any time.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "The Wuuluu monograph on Mash Studio with a photo gallery, concept, and specifications",
          paragraphs: [
            "A design portfolio lives on image quality and reading rhythm. The substance is not extra animation, but consistent photography, calm typography, and motion used to guide attention.",
            "Separating work data from components, limiting categories, and supporting reduced motion made the site easier to maintain and comfortable for every visitor.",
          ],
        },
      ],
      links: {
        live: null,
        github: { href: "https://github.com/rzayyanr/mash-studio" },
        docs: null,
      },
    },
  },
  "cti-foundation": {
    id: {
      title: "CTI Foundation",
      tagline: "Portal editorial dwibahasa untuk pendidikan, pelatihan kerja global, dan dampak sosial CTI Foundation",
      year: "2026",
      role: "Desain & pengembangan situs",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      image: "/images/cti-foundation.png",
      imageAlt: "Tangkapan layar beranda CTI Foundation dengan foto kampus dan judul Empowering People around the Globe",
      stats: [
        { value: "7", label: "program studi" },
        { value: "4", label: "jenjang dalam satu merek" },
        { value: "EN/ID", label: "portal dwibahasa" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Halaman About CTI Foundation dengan identitas Yayasan Cakrawala Talenta Indonesia",
          paragraphs: [
            "CTI Foundation (Yayasan Cakrawala Talenta Indonesia) membangun ekosistem pendidikan dan pelatihan dari CTI Academy (2027), CTI Polytechnic (2028), SMK CTI (2029), hingga rencana CTI University (2030). Sasaran programnya mencakup calon mahasiswa, pekerja migran Indonesia di Taiwan dan Jepang, sekolah, komunitas, hingga mitra P3MI.",
            "Dibutuhkan satu portal yang mempertemukan empat jenjang, tujuh program studi, jalur RPL, dan program sosial dalam identitas yang kredibel dan mudah dibaca oleh audiens yang berbeda bahasa.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Halaman Programs CTI Foundation dengan daftar tujuh program studi",
          paragraphs: [
            "Saya merancang dan membangun redesign portal dengan Next.js, TypeScript, Tailwind CSS, dan Motion, memakai arah editorial universitas: latar putih dan off-white, aksen Navy, Gold, Academic Blue, tipografi Plus Jakarta Sans dan JetBrains Mono.",
          ],
          bullets: [
            "Menyusun delapan kelompok rute: beranda, Programs, detail program, Academy, RPL, Social, About, dan Apply",
            "Membangun pengalaman dwibahasa EN/ID yang bisa diganti langsung dari navbar dan disimpan di localStorage, dengan seluruh konten program dan jalur dalam dua bahasa",
            "Merancang beranda interaktif: tab Education Pathways, akordeon tujuh program studi, peta jalan One Brand, Four Levels 2027–2030, serta direktori dampak sosial",
            "Membuat halaman Apply yang menyusun pesan WhatsApp terstruktur dari minat calon peserta, jalur pendidikan, dan kontak",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Bagian One Brand, Four Levels di beranda CTI Foundation dengan peta jalan empat jenjang 2027-2030",
          paragraphs: [
            "Portal terbit di cti-foundation.vercel.app dan menyatukan tujuh program studi, empat jenjang, jalur RPL untuk PMI Taiwan dan Jepang, serta program sosial dalam satu identitas dwibahasa. Setiap program punya halaman detail dengan jalur gelar, fokus tujuan, dan prospek karier.",
            "Halaman Academy, RPL, dan Apply menjelaskan setiap jalur beserta langkahnya, sehingga calon peserta bisa memilih jalur yang relevan sebelum menghubungi tim.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Halaman Apply CTI Foundation dengan formulir minat dan tautan WhatsApp",
          paragraphs: [
            "Proyek dengan banyak audiens menuntut arsitektur informasi lebih dari dekorasi. Menyimpan konten dwibahasa sebagai data terstruktur dan memisahkan halaman jalur membuat penambahan program atau jenjang berikutnya tidak mengacak navigasi.",
            "Fokus konversi juga tidak harus berupa formulir panjang. Halaman Apply yang menyusun ringkasan WhatsApp mempertemukan calon peserta dengan tim tanpa hambatan teknis.",
          ],
        },
      ],
      links: {
        live: { label: "Kunjungi Website", href: "https://cti-foundation.vercel.app" },
        github: { href: "https://github.com/rzayyanr/cti-foundation" },
        docs: null,
      },
    },
    en: {
      title: "CTI Foundation",
      tagline: "Bilingual editorial portal for CTI Foundation's education, global job training, and social impact",
      year: "2026",
      role: "Site design & development",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
      image: "/images/cti-foundation.png",
      imageAlt: "Screenshot of the CTI Foundation homepage with a campus photo and the Empowering People around the Globe headline",
      stats: [
        { value: "7", label: "study programs" },
        { value: "4", label: "levels under one brand" },
        { value: "EN/ID", label: "bilingual portal" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "CTI Foundation's About page with the identity of Yayasan Cakrawala Talenta Indonesia",
          paragraphs: [
            "CTI Foundation (Yayasan Cakrawala Talenta Indonesia) is building an education and training ecosystem spanning CTI Academy (2027), CTI Polytechnic (2028), SMK CTI (2029), and a planned CTI University (2030). Its audiences include prospective students, Indonesian migrant workers in Taiwan and Japan, schools, communities, and licensed P3MI partners.",
            "It needed one portal bringing together four levels, seven study programs, RPL pathways, and social programs in an identity that feels credible across different languages.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "CTI Foundation's Programs page listing its seven study programs",
          paragraphs: [
            "I designed and built the portal redesign with Next.js, TypeScript, Tailwind CSS, and Motion, guided by an editorial university direction: white and off-white surfaces, Navy, Gold, and Academic Blue accents, and Plus Jakarta Sans with JetBrains Mono.",
          ],
          bullets: [
            "Structured eight route groups: home, Programs, program detail, Academy, RPL, Social, About, and Apply",
            "Built the EN/ID bilingual experience with a live navbar switch persisted to localStorage, storing all program and pathway content in both languages",
            "Designed an interactive homepage: Education Pathways tabs, a seven-program accordion, the One Brand, Four Levels roadmap for 2027–2030, and a social impact directory",
            "Created an Apply page that assembles a structured WhatsApp message from the visitor's interest, education pathway, and contact details",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "The One Brand, Four Levels section on CTI Foundation's homepage with the 2027-2030 roadmap",
          paragraphs: [
            "The portal is live at cti-foundation.vercel.app, bringing seven study programs, four levels, RPL pathways for Indonesian migrant workers in Taiwan and Japan, and social programs under one bilingual identity. Each program has a detail page with degree tracks, destination focus, and career outcomes.",
            "The Academy, RPL, and Apply pages explain each pathway and its steps, helping prospective learners choose the relevant route before contacting the team.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "CTI Foundation's Apply page with an inquiry form and WhatsApp link",
          paragraphs: [
            "Projects with many audiences need information architecture more than decoration. Keeping bilingual content as structured data and separating pathway pages made adding programs or future levels possible without scrambling navigation.",
            "Conversion does not require a long form either. An Apply page that builds a WhatsApp summary connects prospective learners with the team without technical friction.",
          ],
        },
      ],
      links: {
        live: { label: "Visit Website", href: "https://cti-foundation.vercel.app" },
        github: { href: "https://github.com/rzayyanr/cti-foundation" },
        docs: null,
      },
    },
  },
  "pronuts-erp": {
    id: {
      title: "PRONUTS ERP",
      tagline: "ERP mikro untuk operasional PRONUTS, dari pesanan dan produksi hingga stok, keuangan, dan CRM",
      year: "2026",
      role: "Pengembangan aplikasi & arsitektur data",
      stack: ["React", "TypeScript", "Vite", "Supabase", "Vitest"],
      image: "/images/pronuts-erp.png",
      imageAlt: "Dashboard Ringkasan PRONUTS ERP dengan indikator pesanan, tiket, stok, dan keuangan",
      stats: [
        { value: "16", label: "halaman aplikasi" },
        { value: "6", label: "kanal pelanggan" },
        { value: "203", label: "tes lulus" },
      ],
      sections: [
        {
          number: "01",
          title: "Latar Belakang",
          imageAlt: "Kotak Masuk PRONUTS ERP dengan percakapan enam kanal dan balasan sebagai riwayat",
          paragraphs: [
            "PRONUTS adalah usaha donat protein berbasis kacang bambara. Setelah tumbuh dari tugas mata kuliah Customer Relationship Management, pencatatan pesanan, produksi, stok, dan keuangan dari enam kanal komunikasi perlu disatukan dalam satu dashboard.",
            "Aplikasi dimulai sebagai prototipe CRM, lalu dikembangkan menjadi ERP mikro yang dirancang untuk tim layanan dan admin bekerja dari basis data yang sama.",
          ],
        },
        {
          number: "02",
          title: "Yang Saya Kerjakan",
          imageAlt: "Halaman Produksi PRONUTS ERP dengan batch produksi dan perhitungan HPP",
          paragraphs: [
            "Saya mengembangkan aplikasi web dengan React, TypeScript, Vite, dan Supabase, lalu memisahkan logika domain murni dari lapisan data agar perilaku bisnis bisa diuji tanpa browser.",
          ],
          bullets: [
            "Membangun 16 halaman aplikasi, termasuk Ringkasan, Kotak Masuk, Pesanan, Pelanggan, Produksi, Stok, Keuangan, Tiket, Broadcast, dan Pengaturan",
            "Menyatukan alur operasional: pesanan mengurangi stok dan pembatalan mengembalikannya, produksi mengubah batch menjadi stok, serta HPP dan laporan laba per pesanan serta per kanal dihitung dari data yang sama",
            "Menambahkan Kotak Masuk enam kanal, tiket keluhan dengan target SLA, deteksi pelanggan ganda, broadcast berbasis segmen, dan ekspor CSV",
            "Menggunakan Supabase Auth, Row Level Security, dan Realtime supaya hanya staf terdaftar yang bisa mengakses data dan perubahan tersinkron antarperangkat",
          ],
        },
        {
          number: "03",
          title: "Hasil",
          imageAlt: "Halaman Keuangan PRONUTS ERP dengan omzet, laba kotor, biaya operasional, dan laba bersih",
          paragraphs: [
            "PRONUTS ERP berjalan di pronuts-erp.vercel.app dengan Supabase sebagai basis data. Ringkasan bulanan, status pesanan, stok, produksi, dan laba per kanal kini terbaca dari satu sumber.",
            "Logika stok, produksi, tiket, dan keuangan dicakup 203 tes Vitest yang semuanya lulus. Aplikasi juga menyediakan cadangan JSON, pengelolaan akun staf, dan ekspor CSV untuk laporan operasional.",
          ],
        },
        {
          number: "04",
          title: "Pelajaran",
          imageAlt: "Halaman Tiket Keluhan PRONUTS ERP dengan antrean tiket dan target respons SLA",
          paragraphs: [
            "Memisahkan logika domain dari React membuat aturan rumit seperti pengembalian stok saat pembatalan, penggabungan pelanggan ganda, dan target SLA dapat diuji cepat. 203 tes yang berjalan di Vitest menjaga perubahan fitur tidak merusak alur lama.",
            "Realtime dan isolasi akses lewat RLS menuntut disiplin di lapisan data: semua perubahan dari UI lewat satu repository, dan UI tidak pernah menyentuh tabel database secara langsung.",
          ],
        },
      ],
      links: {
        live: { label: "Buka Aplikasi", href: "https://pronuts-erp.vercel.app" },
        github: { href: "https://github.com/rzayyanr/pronuts-erp" },
        docs: null,
      },
    },
    en: {
      title: "PRONUTS ERP",
      tagline: "A micro ERP for PRONUTS operations, from orders and production to stock, finance, and CRM",
      year: "2026",
      role: "Application development & data architecture",
      stack: ["React", "TypeScript", "Vite", "Supabase", "Vitest"],
      image: "/images/pronuts-erp.png",
      imageAlt: "Screenshot of the PRONUTS ERP Overview dashboard with order, ticket, stock, and finance indicators",
      stats: [
        { value: "16", label: "application pages" },
        { value: "6", label: "customer channels" },
        { value: "203", label: "passing tests" },
      ],
      sections: [
        {
          number: "01",
          title: "Background",
          imageAlt: "The PRONUTS ERP Inbox with conversations from six channels and replies kept as history",
          paragraphs: [
            "PRONUTS is a high-protein donut business made with bambara groundnuts. After starting as a Customer Relationship Management course assignment, orders, production, stock, and finance across six communication channels needed to live in one dashboard.",
            "The app began as a CRM prototype and grew into a micro ERP designed for service staff and admins to work from the same database.",
          ],
        },
        {
          number: "02",
          title: "What I Did",
          imageAlt: "The PRONUTS ERP Production page with production batches and cost calculations",
          paragraphs: [
            "I built the web application with React, TypeScript, Vite, and Supabase, separating pure domain logic from the data layer so business behavior could be tested without a browser.",
          ],
          bullets: [
            "Built 16 application pages, including Overview, Inbox, Orders, Customers, Production, Stock, Finance, Tickets, Broadcast, and Settings",
            "Connected the operational flow: orders deduct stock and cancellations restore it, production batches add stock, and cost of goods and profit by order and channel are calculated from the same data",
            "Added a six-channel Inbox, complaint tickets with SLA targets, duplicate customer detection, segment-based broadcasts, and CSV export",
            "Used Supabase Auth, Row Level Security, and Realtime so only registered staff can access data and changes stay in sync across devices",
          ],
        },
        {
          number: "03",
          title: "Results",
          imageAlt: "The PRONUTS ERP Finance page with revenue, gross profit, operating costs, and net profit",
          paragraphs: [
            "PRONUTS ERP runs at pronuts-erp.vercel.app on Supabase. Monthly summaries, order statuses, stock, production, and profit per channel now come from one source.",
            "Stock, production, ticket, and finance logic is covered by 203 passing Vitest tests. The app also provides JSON backups, staff account management, and CSV exports for operational reports.",
          ],
        },
        {
          number: "04",
          title: "Lessons",
          imageAlt: "The PRONUTS ERP Complaints page with a ticket queue and SLA response targets",
          paragraphs: [
            "Separating domain logic from React made tricky rules such as restoring stock on cancellation, merging duplicate customers, and SLA targets quick to test. The 203 Vitest tests keep new features from breaking older flows.",
            "Realtime and RLS isolation demand discipline in the data layer: every UI change goes through one repository, and components never touch database tables directly.",
          ],
        },
      ],
      links: {
        live: { label: "Open App", href: "https://pronuts-erp.vercel.app" },
        github: { href: "https://github.com/rzayyanr/pronuts-erp" },
        docs: null,
      },
    },
  },
};
