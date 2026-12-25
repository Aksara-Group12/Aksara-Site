import type { Locale } from './i18n';

export interface Project {
  slug: string;
  title: string;
  client: string;
  industry: string;
  year: string;
  service: string;
  serviceSlug: string;
  shortSummary: string;
  summary: string;
  url: string;
  domain: string;
  preview: string;
  previewAlt: string;
  highlights: string[];
  stack: string[];
}

export const projectsId: Project[] = [
  {
    slug: 'faraysz-portfolio',
    title: 'Website Portfolio Faraysz',
    client: 'Faraytodi Atmajaya (Personal)',
    industry: 'Personal Portfolio',
    year: '2026',
    service: 'Website Bisnis',
    serviceSlug: 'website-bisnis',
    shortSummary:
      'Portfolio statis ultra-ringan tanpa framework dan tanpa build tool, dibangun murni dengan HTML5, CSS3 kustom, dan Vanilla JS (<15KB).',
    summary:
      'Website portofolio pribadi Faraytodi Atmajaya (Fullstack Web & Mobile Developer) yang dibangun dengan filosofi "Less is More". Tanpa framework berat, tanpa build tool, dan tanpa dependency npm, murni HTML5, CSS3 kustom bertema dark tech-noir, serta Vanilla JavaScript dengan total aset di bawah 15KB. Dilengkapi interaksi modern seperti scroll-reveal, efek typewriter, counter statistik, cursor glow, filter proyek client-side, dan form kontak via EmailJS tanpa backend.',
    url: 'https://faraysz.my.id',
    domain: 'faraysz.my.id',
    preview: '/preview/faraysz.webp',
    previewAlt: 'Tampilan beranda website portfolio Faraysz - Faraytodi Atmajaya',
    highlights: [
      'Ultra-ringan & cepat dengan total ukuran aset di bawah 15KB',
      'Desain Dark Tech-Noir dengan tipografi presisi dan efek glow',
      'Micro-interactions: scroll-reveal, typewriter effect, cursor glow, dan counter statistik',
      'Filter kategori proyek 100% client-side tanpa request ke server',
      'Form kontak fungsional terintegrasi EmailJS tanpa backend',
      'Fully responsive dari layar mobile hingga desktop ultrawide',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'EmailJS'],
  },
  {
    slug: 'laila-rahmad',
    title: 'Undangan Pernikahan Digital Laila & Rahmad',
    client: 'Laila & Rahmad (Personal)',
    industry: 'Wedding Invitation',
    year: '2026',
    service: 'Website Bisnis',
    serviceSlug: 'website-bisnis',
    shortSummary:
      'Website undangan pernikahan digital bertema biru elegan yang ringan, cepat, dan mudah diakses tamu dari berbagai perangkat.',
    summary:
      'Laila-Rahmad adalah website undangan pernikahan digital yang dirancang khusus untuk pasangan Laila & Rahmad. Website ini menghadirkan pengalaman undangan yang modern, elegan, dan mudah diakses oleh para tamu dari mana saja, kapan saja. Dibangun dengan arsitektur Static Site Generation (SSG) menggunakan Astro dan TypeScript, website ini menghasilkan output HTML murni yang sangat ringan, cepat dimuat, dan ramah SEO. Desain mengusung tema biru elegan yang memberikan kesan tenang, romantis, dan profesional.',
    url: 'https://laila-rahmad.vercel.app/',
    domain: 'laila-rahmad.vercel.app',
    preview: '/preview/laila-rahmad.webp',
    previewAlt: 'Tampilan halaman pembuka undangan pernikahan digital Laila & Rahmad',
    highlights: [
      'Tema biru elegan yang menciptakan suasana romantis dan classy',
      'Performa maksimal dengan output statis murni dari Astro (loading cepat)',
      'Fully responsive di semua perangkat, dari smartphone hingga desktop',
      'Detail acara lengkap: waktu, lokasi, peta, serta rundown Akad & Resepsi',
      'RSVP & buku tamu digital untuk konfirmasi kehadiran dan ucapan',
      'Animasi halus, musik latar, serta amplop digital yang menyempurnakan pengalaman',
    ],
    stack: ['Astro', 'TypeScript', 'CSS Kustom'],
  },
  {
    slug: 'sin-arsip',
    title: 'Sinarsip - Platform Pembelajaran Digital',
    client: 'ZeroBug Team (EdTech)',
    industry: 'EdTech & Pembelajaran',
    year: '2026',
    service: 'Aplikasi Web & Mobile',
    serviceSlug: 'aplikasi-web',
    shortSummary:
      'Platform pembelajaran mobile dan desktop inovatif yang menyediakan akses edukasi interaktif, terstruktur, dan mudah diakses.',
    summary:
      'Sinarsip adalah inisiatif pengembangan aplikasi pembelajaran mobile (APK) dan desktop di bidang teknologi pendidikan (EdTech) yang dirancang oleh ZeroBug Team. Platform ini bertujuan menyediakan pengalaman belajar yang aksesibel, interaktif, terstruktur, dan mudah digunakan oleh siswa, mahasiswa, maupun pembelajar mandiri.',
    url: 'https://sin-arsip.vercel.app/',
    domain: 'sin-arsip.vercel.app',
    preview: '/preview/sin-arsip.webp',
    previewAlt: 'Tampilan beranda platform pembelajaran digital Sinarsip',
    highlights: [
      'Katalog materi terstruktur untuk modul pembelajaran, video, dan kuis',
      'Antarmuka intuitif yang bersih, modern, dan mudah dinavigasi semua usia',
      'Pelacakan progres belajar, pencapaian, dan riwayat aktivitas pengguna',
      'Notifikasi & pengingat jadwal belajar, pengumuman, dan tenggat tugas',
      'Dirancang mendukung akses lintas perangkat mobile dan desktop',
    ],
    stack: ['EdTech', 'Figma', 'Web & Mobile'],
  },
  {
    slug: 'konveksihub',
    title: 'KonveksiHub - Sistem POS & Manajemen Pesanan',
    client: 'CV. Aksara Inovatif',
    industry: 'POS & Manufaktur Konveksi',
    year: '2026',
    service: 'Aplikasi Web',
    serviceSlug: 'aplikasi-web',
    shortSummary:
      'Sistem POS dan manajemen pesanan usaha konveksi untuk mencatat order custom, pembayaran bertahap, pantau produksi, hingga cetak kwitansi resmi.',
    summary:
      'KonveksiHub adalah aplikasi Point of Sale (POS) dan manajemen pesanan yang dirancang khusus untuk membantu operasional usaha konveksi (seperti CV. Aksara Inovatif) dalam mengelola siklus pesanan dari penerimaan hingga pelunasan. Mencatat data pelanggan beserta spesifikasi pesanan custom, memantau tahap produksi, mengelola pembayaran bertahap (DP, cicilan, pelunasan), serta mencetak kwitansi resmi dengan generator terbilang rupiah otomatis.',
    url: 'https://konveksihub.vercel.app/',
    domain: 'konveksihub.vercel.app',
    preview: '/preview/konveksihub.webp',
    previewAlt: 'Tampilan beranda sistem POS dan manajemen pesanan KonveksiHub',
    highlights: [
      'Dashboard overview metrik omset, terbayar, sisa piutang, dan filter order',
      'Manajemen pesanan custom dengan pelacakan status produksi (Pending hingga Completed)',
      'Pembayaran bertahap (DP, cicilan, pelunasan) dengan kalkulasi sisa tagihan otomatis',
      'Manajemen pelanggan (CRUD) terintegrasi dengan riwayat order terkait',
      'Kwitansi cetak resmi dengan auto-print, ekspor PNG, dan terbilang rupiah otomatis',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
  },
];

export const projectsEn: Project[] = [
  {
    slug: 'faraysz-portfolio',
    title: 'Faraysz Portfolio Website',
    client: 'Faraytodi Atmajaya (Personal)',
    industry: 'Personal Portfolio',
    year: '2026',
    service: 'Business Website',
    serviceSlug: 'website-bisnis',
    shortSummary:
      'Ultra-lightweight static portfolio built without frameworks or build tools, using pure HTML5, custom CSS3, and Vanilla JS (<15KB total assets).',
    summary:
      'Personal portfolio of Faraytodi Atmajaya (Fullstack Web & Mobile Developer) built with a "Less is More" philosophy. Zero heavy frameworks, zero build tools, and zero npm dependencies, crafted with pure HTML5, custom dark tech-noir CSS3, and Vanilla JavaScript under 15KB total assets. Features scroll-reveal animations, typewriter effect, stat counters, cursor glow, client-side project filtering, and a backendless EmailJS contact form.',
    url: 'https://faraysz.my.id',
    domain: 'faraysz.my.id',
    preview: '/preview/faraysz.webp',
    previewAlt: 'Home view of Faraysz personal portfolio website',
    highlights: [
      'Ultra-fast and lightweight with total assets under 15KB',
      'Dark Tech-Noir aesthetic with precision typography and subtle glow effects',
      'Micro-interactions: scroll-reveal, typewriter effect, cursor glow, and stat counters',
      '100% client-side project category filtering with zero server requests',
      'Functional contact form powered by EmailJS without a backend',
      'Fully responsive from mobile screens to ultrawide desktops',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'EmailJS'],
  },
  {
    slug: 'laila-rahmad',
    title: 'Laila & Rahmad Digital Wedding Invitation',
    client: 'Laila & Rahmad (Personal)',
    industry: 'Wedding Invitation',
    year: '2026',
    service: 'Business Website',
    serviceSlug: 'website-bisnis',
    shortSummary:
      'An elegant blue-themed digital wedding invitation website built for speed, clarity, and effortless guest access across all devices.',
    summary:
      'Laila-Rahmad is a bespoke digital wedding invitation website crafted for Laila & Rahmad. It delivers a modern, elegant invitation experience guests can access anytime from anywhere. Built with Static Site Generation (SSG) using Astro and TypeScript, it outputs ultra-lightweight pure HTML for fast load times and strong SEO. Its calm blue palette creates a romantic, polished, and timeless feel.',
    url: 'https://laila-rahmad.vercel.app/',
    domain: 'laila-rahmad.vercel.app',
    preview: '/preview/laila-rahmad.webp',
    previewAlt: 'Cover view of Laila & Rahmad digital wedding invitation website',
    highlights: [
      'Elegant blue theme with a calm, romantic, and classy visual mood',
      'Maximum performance powered by pure static output from Astro',
      'Fully responsive layout across smartphones, tablets, and desktops',
      'Complete event details: schedule, venue, maps, Akad & Reception info',
      'RSVP form and digital guestbook for attendance confirmation and wishes',
      'Smooth scroll animations, background music, and digital gift envelope',
    ],
    stack: ['Astro', 'TypeScript', 'Custom CSS'],
  },
  {
    slug: 'sin-arsip',
    title: 'Sinarsip - Digital Learning Platform',
    client: 'ZeroBug Team (EdTech)',
    industry: 'EdTech & Learning',
    year: '2026',
    service: 'Web & Mobile App',
    serviceSlug: 'aplikasi-web',
    shortSummary:
      'An innovative mobile and desktop learning platform delivering interactive, structured, and accessible education.',
    summary:
      'Sinarsip is an educational technology (EdTech) initiative for mobile (APK) and desktop designed by ZeroBug Team. The platform aims to provide an accessible, interactive, and well-structured learning experience for students, university learners, and independent self-learners.',
    url: 'https://sin-arsip.vercel.app/',
    domain: 'sin-arsip.vercel.app',
    preview: '/preview/sin-arsip.webp',
    previewAlt: 'Home view of Sinarsip digital learning platform',
    highlights: [
      'Structured learning catalog for modules, video lessons, and quizzes',
      'Clean, intuitive UI/UX built for effortless navigation across age groups',
      'Personal learning progress tracking, achievements, and activity history',
      'Notification and reminder system for study schedules and deadlines',
      'Designed for seamless access across mobile and desktop devices',
    ],
    stack: ['EdTech', 'Figma', 'Web & Mobile'],
  },
  {
    slug: 'konveksihub',
    title: 'KonveksiHub - Garment POS & Order Management',
    client: 'CV. Aksara Inovatif',
    industry: 'POS & Garment Manufacturing',
    year: '2026',
    service: 'Web Application',
    serviceSlug: 'aplikasi-web',
    shortSummary:
      'A POS and order management system for garment businesses handling custom orders, staged payments, production tracking, and official receipts.',
    summary:
      'KonveksiHub is a Point of Sale (POS) and order management web application tailored for garment businesses (such as CV. Aksara Inovatif) to manage the full order lifecycle from intake to final settlement. It records customer and custom order specifications, tracks production stages, manages staged payments (down payments, installments, settlement), and prints official receipts with automatic Indonesian Rupiah wording.',
    url: 'https://konveksihub.vercel.app/',
    domain: 'konveksihub.vercel.app',
    preview: '/preview/konveksihub.webp',
    previewAlt: 'Home view of KonveksiHub POS and order management system',
    highlights: [
      'Dashboard overview with revenue, paid totals, receivables, and date-filtered orders',
      'Custom order management with production status tracking (Pending to Completed)',
      'Staged payments (DP, installments, settlement) with automatic balance updates',
      'Customer management (CRUD) linked directly to order history',
      'Official printable receipts with auto-print, PNG export, and automated amount-in-words',
    ],
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Tailwind CSS'],
  },
];

export const projects = projectsId;

export function getProjects(locale: Locale = 'id'): Project[] {
  return locale === 'en' ? projectsEn : projectsId;
}

export const featuredProject = projects[0];

export function getFeaturedProject(locale: Locale = 'id'): Project {
  return getProjects(locale)[0];
}
