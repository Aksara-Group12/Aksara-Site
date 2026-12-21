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
      'Website portfolio personal fullstack developer yang mencakup ekosistem Laravel, aplikasi mobile, hingga IoT.',
    summary:
      'Portfolio personal Faraytodi Atmajaya (Faraysz), mahasiswa D4 Teknik Informatika Politeknik Negeri Jember. Menampilkan rekam jejak pembuatan sistem fullstack dari perancangan database, backend Laravel, antarmuka mobile React Native & Flutter, hingga integrasi perangkat IoT.',
    url: 'https://faraysz.my.id',
    domain: 'faraysz.my.id',
    preview: '/preview/faraysz.webp',
    previewAlt: 'Tampilan beranda website portfolio Faraysz - Faraytodi Atmajaya',
    highlights: [
      'Showcase proyek fullstack dari database sampai antarmuka',
      'Portofolio Laravel, React Native, Flutter, dan eksperimen IoT',
      'Desain dark mode minimalis dengan animasi modern',
      'Fully responsive di semua ukuran layar',
    ],
    stack: ['Laravel', 'React Native', 'Flutter', 'IoT'],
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
      'Personal full-stack engineering portfolio spanning Laravel systems, mobile apps, and IoT hardware.',
    summary:
      'Personal portfolio of Faraytodi Atmajaya (Faraysz), Software Engineering student at Politeknik Negeri Jember. Demonstrating end-to-end fullstack systems: database schema design, Laravel backends, React Native & Flutter mobile clients, and IoT telemetry.',
    url: 'https://faraysz.my.id',
    domain: 'faraysz.my.id',
    preview: '/preview/faraysz.webp',
    previewAlt: 'Home view of Faraysz personal portfolio website',
    highlights: [
      'Fullstack showcase from schema architecture to UI',
      'Laravel, React Native, Flutter, and IoT engineering highlights',
      'Minimalist dark mode aesthetic with fluid motion',
      'Fully responsive across all screen viewports',
    ],
    stack: ['Laravel', 'React Native', 'Flutter', 'IoT'],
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
];

export const projects = projectsId;

export function getProjects(locale: Locale = 'id'): Project[] {
  return locale === 'en' ? projectsEn : projectsId;
}

export const featuredProject = projects[0];

export function getFeaturedProject(locale: Locale = 'id'): Project {
  return getProjects(locale)[0];
}
