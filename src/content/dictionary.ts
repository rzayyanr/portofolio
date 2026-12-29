export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

/** Slug halaman yang berbeda per bahasa (keputusan: /id/proyek + /en/projects). */
export const localizedSlugs = {
  id: { archive: "proyek", catalog: "design-system" },
  en: { archive: "projects", catalog: "design-system" },
} as const;

export function archivePath(locale: Locale): string {
  return `/${locale}/${localizedSlugs[locale].archive}`;
}

export function catalogPath(locale: Locale): string {
  return `/${locale}/${localizedSlugs[locale].catalog}`;
}

/**
 * Menerjemahkan slug halaman ke locale lain supaya tombol bahasa tidak
 * kehilangan konteks. `path` adalah sisa path setelah prefix locale,
 * misalnya "" | "/proyek" | "/proyek/capsl" | "/design-system".
 */
export function localizePath(locale: Locale, other: Locale, path: string): string {
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0) return `/${other}`;
  const [first, ...rest] = segments;
  const kind = (["archive", "catalog"] as const).find(
    (key) => localizedSlugs[locale][key] === first
  );
  if (!kind) return `/${other}${path.startsWith("/") ? path : `/${path}`}`;
  const suffix = rest.length > 0 ? `/${rest.join("/")}` : "";
  return `/${other}/${localizedSlugs[other][kind]}${suffix}`;
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const dictionary = {
  id: {
    meta: {
      title: "Zayyan Rizka | Frontend Engineer & Mahasiswa Sistem Informasi",
      description:
        "Frontend engineer & mahasiswa Sistem Informasi UPN Veteran Jakarta yang membangun produk web rapi: PKM UPNVJ, CapSL, Matra Landing, CTI Foundation, PRONUTS ERP.",
    },
    nav: {
      name: "Zayyan",
      home: "Beranda",
      projects: "Proyek",
      menuAria: "Menu utama",
      instagramAria: "Instagram Zayyan Rizka",
      toLang: "EN",
      toLangAria: "Beralih ke bahasa Inggris",
      githubAria: "GitHub Zayyan Rizka",
      linkedinAria: "LinkedIn Zayyan Rizka",
      skipToContent: "Lewati ke konten utama",
    },
    hero: {
      nameLabel: "halo, saya",
      name: "Muhammad Zayyan Rizka",
      role: "Frontend engineer · Mahasiswa Sistem Informasi",
      paragraphLead:
        "Sehari-hari saya membangun antarmuka web, sekarang dengan penugasan berbasis proyek di Skalar Solution.",
      paragraphLinks: {
        pre: " Lebih banyak cerita di ",
        github: "GitHub",
        mid: " dan ",
        linkedin: "LinkedIn",
        mid2: ", atau ",
        email: "kirim email",
        post: " bilang halo.",
      },
      ctaProjects: "Lihat Proyek",
      ctaCv: "Unduh CV",
      portraitAlt: "Foto Zayyan Rizka, setengah badan, dengan tangan menyilang",
    },
    projects: {
      heading: "Proyek Pilihan",
      allButton: "Lihat semua proyek",
      caseLabel: "Selengkapnya",
      githubLabel: "GitHub",
      items: [
        {
          title: "PKM UPNVJ",
          tagline: "Portal informasi PKM kampus dengan panel admin tanpa koding",
          year: "2026",
          featured: true,
          caseSlug: "pkm-upnvj",
          description:
            "Portal informasi PKM UPNVJ: panduan sepuluh bidang, alur pendaftaran, dan panel admin tanpa koding untuk pengelola.",
          role: "Peran: riset kebutuhan, PRD, design system, pengembangan, deploy, hingga runbook serah terima; semua dikerjakan sendiri dari nol.",
          stats: [
            { value: "10", label: "bidang PKM terstruktur" },
            { value: "11", label: "panduan resmi diolah" },
            { value: "v1.1", label: "rilis terbaru" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
          links: { live: { label: "Kunjungi Website", href: "https://pkm-upnvj.vercel.app" } },
          image: "/images/pkm-upnvj.png",
          imageAlt: "Tangkapan layar beranda website PKM UPNVJ",
        },
        {
          title: "CapSL",
          tagline: "Belajar SIBI dengan koreksi gestur real-time di kamera",
          year: "2026",
          featured: true,
          caseSlug: "capsl",
          description:
            "Aplikasi web belajar Bahasa Isyarat Indonesia dengan koreksi gerakan real-time langsung dari kamera browser.",
          role: "Peran: satu-satunya developer di tim dua orang, dari pipeline dataset & pelatihan model hingga produk akhir.",
          stats: [
            { value: "89,9%", label: "akurasi model" },
            { value: "24", label: "huruf SIBI" },
            { value: "0", label: "server, murni browser" },
          ],
          tech: ["React", "Vite", "MediaPipe", "Python", "scikit-learn"],
          links: { live: { label: "Coba Aplikasi", href: "https://capstone-sign-language.vercel.app" } },
          image: "/images/capsl.png",
          imageAlt: "Tangkapan layar aplikasi CapSL dengan latihan isyarat lewat kamera",
        },
        {
          title: "Luma",
          tagline: "Application tracker untuk mengelola proses lamaran dalam satu tempat",
          year: "2026",
          featured: false,
          caseSlug: "luma",
          description:
            "Aplikasi personal untuk mengatur peluang kerja, magang, dan beasiswa, dari ditemukan sampai tindak lanjut.",
          role: "Peran: mengembangkan aplikasi dan arsitektur penyimpanan data lokal.",
          stats: [
            { value: "10", label: "route aplikasi" },
            { value: "Local", label: "penyimpanan privat di browser" },
            { value: "JSON", label: "format backup dan restore" },
          ],
          tech: ["React", "TypeScript", "Vite", "React Router", "Recharts"],
          links: { live: null },
          image: "/images/luma.png",
          imageAlt: "Dashboard Luma Application Tracker dengan ringkasan dan grafik lamaran",
        },
        {
          title: "Matra Landing",
          tagline: "Landing page ekosistem software Matra untuk bisnis dan lembaga",
          year: "2026",
          featured: true,
          caseSlug: "matra",
          description:
            "Situs pemasaran Matra yang menyatukan tiga produk terhubung (Matra LMS, ERP, CRM), layanan sistem custom, dan alur demo lewat WhatsApp.",
          role: "Peran: frontend engineering, motion, dan pengalaman interaktif bersama tim Matra.",
          stats: [
            { value: "3", label: "produk terhubung" },
            { value: "3", label: "layanan custom" },
            { value: "5", label: "halaman & rute" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
          links: { live: { label: "Kunjungi Website", href: "https://matra-sigma.vercel.app" } },
          image: "/images/matra.png",
          imageAlt: "Tangkapan layar beranda Matra Landing dengan judul ekosistem software untuk bisnis dan lembaga Indonesia",
        },
        {
          title: "Mash Studio",
          tagline: "Portofolio interaktif desain interior dan furnitur dengan katalog dan monograf",
          year: "2026",
          featured: true,
          caseSlug: "mash-studio",
          description:
            "Portofolio Mash Studio: lima karya furnitur dalam katalog berfilter, monograf detail, dan pengalaman pencahayaan proyektor yang mengikuti kursor.",
          role: "Peran: pengembangan situs, motion, dan pengalaman interaktif.",
          stats: [
            { value: "5", label: "karya furnitur" },
            { value: "3", label: "kategori katalog" },
            { value: "2025", label: "studio berdiri di Depok" },
          ],
          tech: ["React", "TypeScript", "Vite"],
          links: { live: null },
          image: "/images/mash-studio.png",
          imageAlt: "Tangkapan layar beranda Mash Studio dengan kursi Kwasa dan navigasi katalog",
        },
        {
          title: "CTI Foundation",
          tagline: "Portal editorial dwibahasa untuk pendidikan, pelatihan kerja global, dan dampak sosial",
          year: "2026",
          featured: true,
          caseSlug: "cti-foundation",
          description:
            "Redesain portal CTI Foundation: empat jenjang pendidikan, tujuh program studi, jalur RPL untuk PMI, program sosial, dan formulir minat ke WhatsApp.",
          role: "Peran: desain & pengembangan situs.",
          stats: [
            { value: "7", label: "program studi" },
            { value: "4", label: "jenjang dalam satu merek" },
            { value: "EN/ID", label: "portal dwibahasa" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
          links: { live: { label: "Kunjungi Website", href: "https://cti-foundation.vercel.app" } },
          image: "/images/cti-foundation.png",
          imageAlt: "Tangkapan layar beranda CTI Foundation dengan foto kampus dan judul Empowering People around the Globe",
        },
        {
          title: "PRONUTS ERP",
          tagline: "ERP mikro untuk pesanan, produksi, stok, keuangan, dan CRM PRONUTS",
          year: "2026",
          featured: true,
          caseSlug: "pronuts-erp",
          description:
            "ERP mikro untuk usaha donat PRONUTS: menyatukan kotak masuk enam kanal, pesanan, produksi, stok, keuangan, tiket keluhan, dan broadcast di atas Supabase.",
          role: "Peran: pengembangan aplikasi & arsitektur data.",
          stats: [
            { value: "16", label: "halaman aplikasi" },
            { value: "6", label: "kanal pelanggan" },
            { value: "203", label: "tes lulus" },
          ],
          tech: ["React", "TypeScript", "Vite", "Supabase", "Vitest"],
          links: { live: { label: "Buka Aplikasi", href: "https://pronuts-erp.vercel.app" } },
          image: "/images/pronuts-erp.png",
          imageAlt: "Tangkapan layar dashboard Ringkasan PRONUTS ERP dengan indikator pesanan, tiket, stok, dan keuangan",
        },
      ] as ProjectItem[],
    },
    archive: {
      heading: "Semua Proyek",
      intro: "Seluruh proyek yang pernah saya bangun, dari yang unggulan sampai eksperimen kecil.",
      back: "Kembali ke beranda",
    },
    case: {
      next: "Proyek berikutnya",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      text: "Alamat yang kamu tuju tidak ada atau sudah dipindahkan.",
      back: "Kembali ke beranda",
    },
    catalog: {
      heading: "Katalog Design System",
      short: "Design System",
      intro: "Warna, tipografi, dan komponen yang membangun situs ini: dokumentasi visual untuk diriku sendiri.",
      back: "Kembali ke beranda",
      labels: {
        colors: "Warna",
        typography: "Tipografi",
        buttons: "Tombol & Tautan",
        scribbles: "Coretan Tangan",
        components: "Komponen",
      },
      colors: [
        { hex: "#131313", name: "Ink", role: "Judul & teks utama" },
        { hex: "#5a6065", name: "Body", role: "Paragraf hero & tautan" },
        { hex: "#5d6872", name: "Muted", role: "Deskripsi proyek & About" },
        { hex: "#1e8bf1", name: "Accent", role: "Aksen dekoratif & hover" },
        { hex: "#005bb1", name: "Accent Dark", role: "Tautan teks (kontras AA)" },
        { hex: "#a4dcfe", name: "Scribble Blue", role: "Coretan oval kata kunci" },
        { hex: "#ff9595", name: "Scribble Red", role: "Garis coret frasa" },
        { hex: "#7cdfcd", name: "Scribble Teal", role: "Anotasi doodle" },
        { hex: "#edf2f5", name: "Button", role: "Latar tombol pill & kartu" },
      ],
      typography: [
        { label: "Hero (24-38px, semi-bold)", className: "text-hero", text: "Membangun produk web" },
        { label: "Judul (28-34px, bold)", className: "text-title", text: "Proyek Pilihan" },
        { label: "Deskripsi (18-20px)", className: "text-desc", text: "Produk yang saya bangun sudah hidup dan bisa dicoba." },
      ],
      fontNote: "Public Sans, bobot 400/500/600/700 (Google Fonts, lisensi OFL)",
      components: [
        { name: "Navbar", path: "src/components/Navbar.tsx", role: "Nama + ikon sosial + toggle bahasa" },
        { name: "Hero", path: "src/components/Hero.tsx", role: "Kalimat pembuka + coretan + CTA" },
        { name: "HeroPortrait", path: "src/components/HeroPortrait.tsx", role: "Foto + bingkai coret biru" },
        { name: "Projects", path: "src/components/Projects.tsx", role: "Grid kartu proyek unggulan" },
        { name: "About", path: "src/components/About.tsx", role: "Cerita, pendidikan, kegiatan, skill" },
        { name: "Contact", path: "src/components/Contact.tsx", role: "CTA email + tautan sosial" },
        { name: "Footer", path: "src/components/Footer.tsx", role: "Kredit + hak cipta" },
        { name: "Reveal", path: "src/components/Reveal.tsx", role: "Animasi muncul saat scroll" },
        { name: "scribbles", path: "src/components/scribbles.tsx", role: "OvalMark, SquiggleMark, TealDoodle" },
        { name: "Archive", path: "src/components/Archive.tsx", role: "Grid kartu Arsip Proyek" },
        { name: "CaseStudy", path: "src/components/CaseStudy.tsx", role: "Studi kasus bernomor + statistik + proyek berikutnya" },
        { name: "Catalog", path: "src/components/Catalog.tsx", role: "Katalog warna, tipografi, dan komponen" },
        { name: "NotFound", path: "src/components/NotFound.tsx", role: "Halaman 404 dwibahasa" },
        { name: "PaperBackground", path: "src/components/PaperBackground.tsx", role: "Grid kertas, spiral, dan garis margin" },
        { name: "PixelCat", path: "src/components/PixelCat.tsx", role: "Kucing pixel dengan ekor beranimasi sprite" },
        { name: "ReadingProgress", path: "src/components/ReadingProgress.tsx", role: "Bilah progres baca di bawah navbar" },
      ],
    },
    about: {
      heading: "Tentang Saya",
      story: [
        "Saya Zayyan, mahasiswa Sistem Informasi semester 5 (IPK 3,82) di UPN Veteran Jakarta. Saya suka membangun hal-hal yang benar-benar dipakai orang, bukan sekadar tugas yang selesai.",
        "Kalau tidak di depan layar, saya biasanya main gitar atau menumpuk komik yang belum selesai dibaca.",
      ],
      educationTitle: "Pendidikan",
      education: {
        name: "S1 Sistem Informasi, UPN Veteran Jakarta",
        note: "2024 sampai sekarang · IPK 3,82",
      },
      activitiesTitle: "Pengalaman & Kegiatan",
      activities: [
        {
          icon: "code",
          name: "Frontend Engineer di Skalar Solution",
          note: "2026 - sekarang · berbasis proyek: implementasi UI, menjaga design system, integrasi API",
        },
        {
          icon: "donut",
          name: "CEO & Co-Founder Pronuts",
          note: "2026 - sekarang · startup donat protein tinggi berawal dari proposal Program Kreativitas Mahasiswa, Juara 2 UNEX 2026 tingkat nasional",
        },
        {
          icon: "medal",
          name: "Beasiswa Bank Indonesia, GENBI Jakarta",
          note: "Penerima beasiswa & anggota aktif GENBI Jakarta",
        },
        {
          icon: "megaphone",
          name: "KSM Multimedia, UPNVJ",
          note: "Staf Divisi Humas, komunikasi & kemitraan",
        },
      ],
      skillsTitle: "Perkakas yang biasa saya pakai",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Python", "MediaPipe", "Figma"],
    },
    contact: {
      pre: "Punya ide, lowongan magang, atau sekadar ingin menyapa? ",
      link: "Kirim saya email",
      email: "mailto:rzayyanrizka@gmail.com?subject=Halo%20dari%20portofolio",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      instagramLabel: "Instagram",
    },
    footer: "© 2026 Zayyan Rizka, dirancang & dikode sendiri.",
  },
  en: {
    meta: {
      title: "Zayyan Rizka | Frontend Engineer & Information Systems Student",
      description:
        "A frontend engineer & Information Systems student at UPN Veteran Jakarta building clean web products: PKM UPNVJ, CapSL, Matra Landing, CTI Foundation, PRONUTS ERP.",
    },
    nav: {
      name: "Zayyan",
      home: "Home",
      projects: "Projects",
      menuAria: "Main menu",
      instagramAria: "Zayyan Rizka on Instagram",
      toLang: "ID",
      toLangAria: "Switch to Indonesian",
      githubAria: "Zayyan Rizka on GitHub",
      linkedinAria: "Zayyan Rizka on LinkedIn",
      skipToContent: "Skip to main content",
    },
    hero: {
      nameLabel: "hi, I'm",
      name: "Muhammad Zayyan Rizka",
      role: "Frontend engineer · Information Systems student",
      paragraphLead:
        "I build web interfaces, currently on a project basis at Skalar Solution.",
      paragraphLinks: {
        pre: " More of my story on ",
        github: "GitHub",
        mid: " and ",
        linkedin: "LinkedIn",
        mid2: ", or just ",
        email: "send me an email",
        post: " saying hi.",
      },
      ctaProjects: "View Projects",
      ctaCv: "Download CV",
      portraitAlt: "Photo of Zayyan Rizka, half-body, with crossed arms",
    },
    projects: {
      heading: "Selected Projects",
      allButton: "View all projects",
      caseLabel: "More details",
      githubLabel: "GitHub",
      items: [
        {
          title: "PKM UPNVJ",
          tagline: "The campus PKM information hub with a no-code admin panel",
          year: "2026",
          featured: true,
          caseSlug: "pkm-upnvj",
          description:
            "The PKM UPNVJ information hub: guides for ten fields, a registration flow, and a no-code admin panel for staff.",
          role: "Role: requirements research, PRD, design system, development, deployment, and handover runbook; done solo from zero.",
          stats: [
            { value: "10", label: "PKM fields structured" },
            { value: "11", label: "official guides processed" },
            { value: "v1.1", label: "latest release" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
          links: { live: { label: "Visit Website", href: "https://pkm-upnvj.vercel.app" } },
          image: "/images/pkm-upnvj.png",
          imageAlt: "Screenshot of the PKM UPNVJ website homepage",
        },
        {
          title: "CapSL",
          tagline: "Learn SIBI with real-time camera gesture feedback",
          year: "2026",
          featured: true,
          caseSlug: "capsl",
          description:
            "A web app for learning Indonesian Sign Language with real-time gesture correction from the browser camera.",
          role: "Role: the sole developer in a two-person team, from the dataset pipeline & model training to the final product.",
          stats: [
            { value: "89.9%", label: "model accuracy" },
            { value: "24", label: "SIBI letters" },
            { value: "0", label: "servers, fully in-browser" },
          ],
          tech: ["React", "Vite", "MediaPipe", "Python", "scikit-learn"],
          links: { live: { label: "Try the App", href: "https://capstone-sign-language.vercel.app" } },
          image: "/images/capsl.png",
          imageAlt: "Screenshot of CapSL practicing sign language with the camera",
        },
        {
          title: "Luma",
          tagline: "An application tracker for managing every opportunity in one place",
          year: "2026",
          featured: false,
          caseSlug: "luma",
          description:
            "A personal app for organizing jobs, internships, and scholarships from discovery through follow-up.",
          role: "Role: application development and local-first data architecture.",
          stats: [
            { value: "10", label: "application routes" },
            { value: "Local", label: "private browser storage" },
            { value: "JSON", label: "backup and restore format" },
          ],
          tech: ["React", "TypeScript", "Vite", "React Router", "Recharts"],
          links: { live: null },
          image: "/images/luma.png",
          imageAlt: "Luma Application Tracker dashboard with application summaries and charts",
        },
        {
          title: "Matra Landing",
          tagline: "Marketing site for Matra's software ecosystem, built for Indonesian businesses and institutions",
          year: "2026",
          featured: true,
          caseSlug: "matra",
          description:
            "Matra's marketing site uniting three connected products (Matra LMS, ERP, CRM), custom system services, and a WhatsApp demo flow.",
          role: "Role: frontend engineering, motion, and interactive experience with the Matra team.",
          stats: [
            { value: "3", label: "connected products" },
            { value: "3", label: "custom services" },
            { value: "5", label: "pages & routes" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
          links: { live: { label: "Visit Website", href: "https://matra-sigma.vercel.app" } },
          image: "/images/matra.png",
          imageAlt: "Screenshot of the Matra Landing homepage with a software ecosystem headline for Indonesian businesses and institutions",
        },
        {
          title: "Mash Studio",
          tagline: "Interactive interior design and furniture portfolio with a catalog and monographs",
          year: "2026",
          featured: true,
          caseSlug: "mash-studio",
          description:
            "Mash Studio's portfolio: five furniture works in a filterable catalog, detailed monographs, and a projector-light experience that follows the cursor.",
          role: "Role: site development, motion, and interactive experience.",
          stats: [
            { value: "5", label: "furniture works" },
            { value: "3", label: "catalog categories" },
            { value: "2025", label: "studio founded in Depok" },
          ],
          tech: ["React", "TypeScript", "Vite"],
          links: { live: null },
          image: "/images/mash-studio.png",
          imageAlt: "Screenshot of the Mash Studio homepage featuring the Kwasa chair and catalog navigation",
        },
        {
          title: "CTI Foundation",
          tagline: "Bilingual editorial portal for education, global job training, and social impact",
          year: "2026",
          featured: true,
          caseSlug: "cti-foundation",
          description:
            "CTI Foundation's redesigned portal: four education levels, seven study programs, RPL for migrant workers, social programs, and a WhatsApp inquiry form.",
          role: "Role: site design & development.",
          stats: [
            { value: "7", label: "study programs" },
            { value: "4", label: "levels under one brand" },
            { value: "EN/ID", label: "bilingual portal" },
          ],
          tech: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
          links: { live: { label: "Visit Website", href: "https://cti-foundation.vercel.app" } },
          image: "/images/cti-foundation.png",
          imageAlt: "Screenshot of the CTI Foundation homepage with a campus photo and the Empowering People around the Globe headline",
        },
        {
          title: "PRONUTS ERP",
          tagline: "Micro ERP for PRONUTS orders, production, stock, finance, and CRM",
          year: "2026",
          featured: true,
          caseSlug: "pronuts-erp",
          description:
            "Micro ERP for the PRONUTS donut business: a six-channel inbox, orders, production, stock, finance, complaint tickets, and broadcasts on Supabase.",
          role: "Role: application development & data architecture.",
          stats: [
            { value: "16", label: "application pages" },
            { value: "6", label: "customer channels" },
            { value: "203", label: "passing tests" },
          ],
          tech: ["React", "TypeScript", "Vite", "Supabase", "Vitest"],
          links: { live: { label: "Open App", href: "https://pronuts-erp.vercel.app" } },
          image: "/images/pronuts-erp.png",
          imageAlt: "Screenshot of the PRONUTS ERP Overview dashboard with order, ticket, stock, and finance indicators",
        },
      ] as ProjectItem[],
    },
    archive: {
      heading: "All Projects",
      intro: "Everything I've built, from featured work to small experiments.",
      back: "Back to home",
    },
    case: {
      next: "Next project",
    },
    notFound: {
      title: "Page not found",
      text: "The address you're looking for doesn't exist or has moved.",
      back: "Back to home",
    },
    catalog: {
      heading: "Design System Catalog",
      short: "Design System",
      intro: "The colors, typography, and components powering this site: a visual documentation for myself.",
      back: "Back to home",
      labels: {
        colors: "Colors",
        typography: "Typography",
        buttons: "Buttons & Links",
        scribbles: "Hand-drawn Scribbles",
        components: "Components",
      },
      colors: [
        { hex: "#131313", name: "Ink", role: "Headings & primary text" },
        { hex: "#5a6065", name: "Body", role: "Hero paragraphs & links" },
        { hex: "#5d6872", name: "Muted", role: "Project & about text" },
        { hex: "#1e8bf1", name: "Accent", role: "Decorative accent & hover" },
        { hex: "#005bb1", name: "Accent Dark", role: "Text links (AA contrast)" },
        { hex: "#a4dcfe", name: "Scribble Blue", role: "Oval keyword highlight" },
        { hex: "#ff9595", name: "Scribble Red", role: "Phrase underline" },
        { hex: "#7cdfcd", name: "Scribble Teal", role: "Doodle annotation" },
        { hex: "#edf2f5", name: "Button", role: "Pill buttons & card background" },
      ],
      typography: [
        { label: "Hero (24-38px, semi-bold)", className: "text-hero", text: "Building web products" },
        { label: "Title (28-34px, bold)", className: "text-title", text: "Selected Projects" },
        { label: "Description (18-20px)", className: "text-desc", text: "The products I build are live and ready to try." },
      ],
      fontNote: "Public Sans, weights 400/500/600/700 (Google Fonts, OFL license)",
      components: [
        { name: "Navbar", path: "src/components/Navbar.tsx", role: "Name + social icons + language toggle" },
        { name: "Hero", path: "src/components/Hero.tsx", role: "Opening line + scribbles + CTA" },
        { name: "HeroPortrait", path: "src/components/HeroPortrait.tsx", role: "Photo + blue scribble frame" },
        { name: "Projects", path: "src/components/Projects.tsx", role: "Featured project card grid" },
        { name: "About", path: "src/components/About.tsx", role: "Story, education, activities, skills" },
        { name: "Contact", path: "src/components/Contact.tsx", role: "Email CTA + social links" },
        { name: "Footer", path: "src/components/Footer.tsx", role: "Credit + copyright" },
        { name: "Reveal", path: "src/components/Reveal.tsx", role: "Scroll-in animation" },
        { name: "scribbles", path: "src/components/scribbles.tsx", role: "OvalMark, SquiggleMark, TealDoodle" },
        { name: "Archive", path: "src/components/Archive.tsx", role: "Project archive card grid" },
        { name: "CaseStudy", path: "src/components/CaseStudy.tsx", role: "Numbered case study + stats + next project" },
        { name: "Catalog", path: "src/components/Catalog.tsx", role: "Colors, typography, and components catalog" },
        { name: "NotFound", path: "src/components/NotFound.tsx", role: "Bilingual 404 page" },
        { name: "PaperBackground", path: "src/components/PaperBackground.tsx", role: "Paper grid, spiral, and margin line" },
        { name: "PixelCat", path: "src/components/PixelCat.tsx", role: "Pixel cat with sprite-animated tail" },
        { name: "ReadingProgress", path: "src/components/ReadingProgress.tsx", role: "Reading progress bar under the navbar" },
      ],
    },
    about: {
      heading: "About Me",
      story: [
        "I'm Zayyan, a 5th-semester Information Systems student (GPA 3.82) at UPN Veteran Jakarta. I like building things people actually use, not just assignments that get done.",
        "When I'm not in front of a screen, I'm usually playing guitar or stacking up comics I haven't finished reading.",
      ],
      educationTitle: "Education",
      education: {
        name: "BSc Information Systems, UPN Veteran Jakarta",
        note: "2024 to present · GPA 3.82",
      },
      activitiesTitle: "Experience & Activities",
      activities: [
        {
          icon: "code",
          name: "Frontend Engineer at Skalar Solution",
          note: "2026 - present · project-based: implementing UI, maintaining the design system, API integration",
        },
        {
          icon: "donut",
          name: "CEO & Co-Founder Pronuts",
          note: "2026 - present · high-protein donut startup incubated through a student creativity program, 2nd winner of UNEX 2026, national level",
        },
        {
          icon: "medal",
          name: "Bank Indonesia Scholarship, GENBI Jakarta",
          note: "Scholarship recipient & active GENBI Jakarta member",
        },
        {
          icon: "megaphone",
          name: "KSM Multimedia, UPNVJ",
          note: "Public Relations staff, communications & partnerships",
        },
      ],
      skillsTitle: "Tools I usually work with",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Python", "MediaPipe", "Figma"],
    },
    contact: {
      pre: "Have an idea, an internship opening, or just want to say hi? ",
      link: "Send me an email",
      email: "mailto:rzayyanrizka@gmail.com?subject=Hi%20from%20your%20portfolio",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
      instagramLabel: "Instagram",
    },
    footer: "© 2026 Zayyan Rizka, designed & coded from scratch.",
  },
} as const;

export type ProjectItem = {
  title: string;
  tagline: string;
  year: string;
  featured: boolean;
  caseSlug: string;
  description: string;
  role: string;
  stats: { value: string; label: string }[];
  tech: string[];
  links: {
    live: { label: string; href: string } | null;
  };
  image: string;
  imageAlt: string;
};

export function getDictionary(locale: string) {
  return isLocale(locale) ? dictionary[locale] : dictionary[defaultLocale];
}
