import type { Locale } from "./config";
import type { Sector } from "@/data/projects";

/**
 * Semua teks antarmuka per bahasa. Bahasa Inggris = sumber; `id` wajib berbentuk sama (dicek TypeScript).
 * Teks proyek (tagline, fitur, dst.) ada di `data/projects.ts` (EN) dan `data/projects.id.ts` (ID).
 */
const en = {
  meta: {
    // Satu format judul di semua situs (D-Tech, D-Warunk, D-Kantor): beranda "D-Tech — …", halaman lain "Halaman — D-Tech".
    title: "D-Tech — Arya Disastra, Fullstack Developer & DevOps Engineer",
    description:
      "D-Tech is the digital studio of Arya Disastra — system analyst, fullstack developer and DevOps engineer from Bandung, building scalable web, mobile and cloud products end-to-end.",
  },
  nav: {
    products: "Products",
    services: "Services",
    work: "Projects",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
    switchTo: "Bahasa Indonesia",
    switchShort: "ID",
  },
  hero: {
    titleA: "Building the future",
    titleB: "with code.",
    introA: "I'm",
    introB: "— {roles} from Bandung. I design, build and ship products end-to-end: from system architecture to mobile apps to the servers they run on.",
    ctaProducts: "See my products",
    ctaProject: "Start a project",
    scroll: "Scroll to products",
    logoAlt: "D-Tech logo",
  },
  products: {
    eyebrow: "Products",
    titleA: "Things I've",
    titleB: "built and run",
    titleC: "myself",
    desc: "Products I own end-to-end — from the idea and system design to the apps, the infrastructure and the people using them.",
    caseStudy: "Read the case study",
    more: "More products are in the works — this list grows.",
  },
  services: {
    eyebrow: "Services",
    title: "What I can build for you",
    desc: "One person who speaks both business and infrastructure — from the first workshop to the production server.",
    list: [
      {
        title: "System Analysis & Architecture",
        desc: "Turning business processes into clear requirements, data models and system designs that stay maintainable as they grow.",
        items: ["Requirements & process mapping", "Database & API design", "Integration planning"],
      },
      {
        title: "Fullstack Web Development",
        desc: "Production web apps, admin panels and REST APIs — for government workflows, enterprise tools and startups.",
        items: ["Laravel · Go · .NET", "Vue.js · Next.js · Angular", "Admin dashboards & reporting"],
      },
      {
        title: "Mobile Apps",
        desc: "Cross-platform apps with Flutter, connected to your backend with realtime updates, maps, payments and push notifications.",
        items: ["Flutter (Android & iOS)", "Maps, payments, push", "Offline-friendly flows"],
      },
      {
        title: "DevOps & Cloud",
        desc: "Containerised deployments, CI/CD and hardened servers so releases are boring and uptime isn't.",
        items: ["Docker & Compose", "CI/CD pipelines", "Nginx · Traefik · Caddy"],
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "Systems I've delivered for clients",
    desc: "Government, enterprise and manufacturing platforms I've analysed, built or deployed over the years.",
    filterLabel: "Filter by sector",
    all: "All",
    sectors: {
      Government: "Government",
      Enterprise: "Enterprise",
      Manufacturing: "Manufacturing",
      International: "International",
      Social: "Social",
      Commerce: "Commerce",
    } as Record<Sector, string>,
  },
  about: {
    eyebrow: "About",
    hi: "Hi, I'm {name}.",
    p1: [
      "I'm a ",
      "system analyst, fullstack developer and DevOps engineer",
      " who loves building systems that are scalable, maintainable and actually pleasant to use — from the database schema to the button users tap.",
    ],
    p2: [
      "Over ",
      "5+ years",
      " I've worked on government, enterprise and public platforms with Laravel, Go, Vue.js and Flutter, shipped with Docker, Nginx and CI/CD pipelines. My strengths are system architecture, API integration and automating the path to production.",
    ],
    p3: [" is where I build my own products — like ", " — and take on client work, based in Bandung."],
    stats: {
      years: "years building software",
      projects: "projects delivered",
      sectors: "sectors served",
      e2e: "web, mobile & ops",
    },
    stack: "Tech stack",
  },
  contact: {
    eyebrow: "Contact",
    titleA: "Have a project in mind?",
    titleB: "Let's talk.",
    desc: "Need a system designed, an app built or your deployment sorted out? Tell me a bit about it and I'll get back to you.",
    name: "Name",
    namePh: "Your name",
    email: "Email",
    emailPh: "you@company.com",
    message: "Message",
    messagePh: "What are you building?",
    send: "Send message",
    sending: "Sending…",
    ok: "Thanks! Your message is on its way — I'll reply soon.",
    error: "Couldn't send your message. Please try again.",
    network: "Network error. Please try again.",
  },
  project: {
    caseStudy: "case study",
    pageTitle: "{name} case study",
    allProducts: "All projects",
    eyebrow: "Case study",
    role: "Role",
    status: "Status",
    platforms: "Platforms",
    whatItDoes: "What it does",
    keyFeatures: "Key features",
    underTheHood: "Under the hood",
    architecture: "Architecture",
    ctaTitle: "Want something like this?",
    ctaDesc: "I can help you design, build and run it — end to end.",
    ctaButton: "Get in touch",
  },
  notFound: {
    title: "Lost in space.",
    desc: "The page you're looking for doesn't exist.",
    back: "Back to home",
  },
  projects: {
    title: "Projects & case studies",
    eyebrow: "Portfolio",
    heading: "Projects",
    desc: "Products I build and run myself — like D-Warunk, D-Kantor and D-Toko — plus the government, enterprise and manufacturing systems I've delivered for clients.",
  },
  og: { title: "Building the future with code." },
};

export type Dict = typeof en;

const id: Dict = {
  meta: {
    title: "D-Tech — Arya Disastra, Developer Aplikasi & DevOps di Bandung",
    description:
      "D-Tech adalah studio digital Arya Disastra — system analyst, fullstack developer, dan DevOps engineer dari Bandung yang membangun produk web, mobile, dan cloud yang skalabel dari ujung ke ujung.",
  },
  nav: {
    products: "Produk",
    services: "Layanan",
    work: "Proyek",
    about: "Tentang",
    contact: "Kontak",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    skip: "Langsung ke konten",
    switchTo: "English",
    switchShort: "EN",
  },
  hero: {
    titleA: "Membangun masa depan",
    titleB: "lewat kode.",
    introA: "Saya",
    introB: "— {roles} dari Bandung. Saya merancang, membangun, dan merilis produk dari ujung ke ujung: dari arsitektur sistem, aplikasi mobile, sampai server tempatnya berjalan.",
    ctaProducts: "Lihat produk saya",
    ctaProject: "Mulai proyek",
    scroll: "Gulir ke produk",
    logoAlt: "Logo D-Tech",
  },
  products: {
    eyebrow: "Produk",
    titleA: "Produk yang",
    titleB: "saya bangun dan jalankan",
    titleC: "sendiri",
    desc: "Produk yang saya pegang penuh — dari ide dan desain sistem, sampai aplikasinya, infrastrukturnya, dan orang-orang yang memakainya.",
    caseStudy: "Baca studi kasus",
    more: "Produk lain sedang dikerjakan — daftar ini akan terus bertambah.",
  },
  services: {
    eyebrow: "Layanan",
    title: "Yang bisa saya bangun untukmu",
    desc: "Satu orang yang paham bisnis sekaligus infrastruktur — dari workshop pertama sampai server produksi.",
    list: [
      {
        title: "Analisis & Arsitektur Sistem",
        desc: "Mengubah proses bisnis menjadi kebutuhan yang jelas, model data, dan desain sistem yang tetap mudah dirawat saat terus berkembang.",
        items: ["Kebutuhan & pemetaan proses", "Desain database & API", "Perencanaan integrasi"],
      },
      {
        title: "Pengembangan Web Fullstack",
        desc: "Aplikasi web produksi, panel admin, dan REST API — untuk alur kerja pemerintahan, sistem perusahaan, hingga startup.",
        items: ["Laravel · Go · .NET", "Vue.js · Next.js · Angular", "Dasbor admin & laporan"],
      },
      {
        title: "Aplikasi Mobile",
        desc: "Aplikasi lintas platform dengan Flutter, terhubung ke backend-mu dengan pembaruan realtime, peta, pembayaran, dan notifikasi push.",
        items: ["Flutter (Android & iOS)", "Peta, pembayaran, push", "Tetap nyaman saat offline"],
      },
      {
        title: "DevOps & Cloud",
        desc: "Deploy berbasis container, CI/CD, dan server yang aman — supaya rilis jadi rutinitas biasa dan layanan tetap menyala.",
        items: ["Docker & Compose", "Pipeline CI/CD", "Nginx · Traefik · Caddy"],
      },
    ],
  },
  work: {
    eyebrow: "Portofolio",
    title: "Sistem yang sudah saya kerjakan untuk klien",
    desc: "Platform pemerintahan, perusahaan, dan manufaktur yang saya analisis, bangun, atau deploy selama bertahun-tahun.",
    filterLabel: "Saring berdasarkan sektor",
    all: "Semua",
    sectors: {
      Government: "Pemerintahan",
      Enterprise: "Korporasi",
      Manufacturing: "Manufaktur",
      International: "Internasional",
      Social: "Sosial",
      Commerce: "Niaga",
    },
  },
  about: {
    eyebrow: "Tentang",
    hi: "Halo, saya {name}.",
    p1: [
      "Saya seorang ",
      "system analyst, fullstack developer, dan DevOps engineer",
      " yang senang membangun sistem yang skalabel, mudah dirawat, dan benar-benar enak dipakai — dari skema database sampai tombol yang diketuk pengguna.",
    ],
    p2: [
      "Selama ",
      "5+ tahun",
      " saya mengerjakan platform pemerintahan, perusahaan, dan layanan publik dengan Laravel, Go, Vue.js, dan Flutter, dirilis lewat Docker, Nginx, dan pipeline CI/CD. Keahlian saya: arsitektur sistem, integrasi API, dan otomatisasi jalur menuju produksi.",
    ],
    p3: [" adalah tempat saya membangun produk sendiri — seperti ", " — sekaligus menerima proyek klien, berbasis di Bandung."],
    stats: {
      years: "tahun membangun software",
      projects: "proyek selesai",
      sectors: "sektor dilayani",
      e2e: "web, mobile & ops",
    },
    stack: "Teknologi",
  },
  contact: {
    eyebrow: "Kontak",
    titleA: "Punya ide proyek?",
    titleB: "Ayo ngobrol.",
    desc: "Butuh sistem dirancang, aplikasi dibangun, atau deploy dirapikan? Ceritakan sedikit, nanti saya hubungi kembali.",
    name: "Nama",
    namePh: "Nama kamu",
    email: "Email",
    emailPh: "kamu@perusahaan.com",
    message: "Pesan",
    messagePh: "Apa yang sedang kamu bangun?",
    send: "Kirim pesan",
    sending: "Mengirim…",
    ok: "Terima kasih! Pesanmu sudah terkirim — saya akan segera membalas.",
    error: "Pesan gagal dikirim. Silakan coba lagi.",
    network: "Gangguan jaringan. Silakan coba lagi.",
  },
  project: {
    caseStudy: "studi kasus",
    pageTitle: "Studi kasus {name}",
    allProducts: "Semua proyek",
    eyebrow: "Studi kasus",
    role: "Peran",
    status: "Status",
    platforms: "Platform",
    whatItDoes: "Apa yang dilakukan",
    keyFeatures: "Fitur utama",
    underTheHood: "Di balik layar",
    architecture: "Arsitektur",
    ctaTitle: "Mau dibuatkan yang seperti ini?",
    ctaDesc: "Saya bisa bantu merancang, membangun, dan menjalankannya — dari ujung ke ujung.",
    ctaButton: "Hubungi saya",
  },
  notFound: {
    title: "Tersesat di luar angkasa.",
    desc: "Halaman yang kamu cari tidak ada.",
    back: "Kembali ke beranda",
  },
  projects: {
    title: "Proyek & studi kasus",
    eyebrow: "Portofolio",
    heading: "Proyek",
    desc: "Produk yang saya bangun dan jalankan sendiri — seperti D-Warunk, D-Kantor, dan D-Toko — serta sistem pemerintahan, korporat, dan manufaktur yang sudah saya kerjakan untuk klien.",
  },
  og: { title: "Membangun masa depan lewat kode." },
};

const dictionaries: Record<Locale, Dict> = { en, id };

export function getDict(locale: Locale): Dict {
  return dictionaries[locale];
}
