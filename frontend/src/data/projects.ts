import { projectsId } from "./projects.id";

/**
 * Semua isi portofolio ada di file ini.
 *
 * - kind "product" = aplikasi buatan sendiri (tampil di bagian "Products" + punya halaman studi kasus /projects/<slug>).
 * - kind "client"  = proyek untuk klien/instansi (tampil di grid "Selected Work").
 *
 * Menambah aplikasi baru cukup menambah satu objek di `projects`.
 */

export type Sector = "Government" | "Enterprise" | "Manufacturing" | "International" | "Social" | "Commerce";

export type Feature = { title: string; desc: string };

export type Project = {
  slug: string;
  name: string;
  kind: "product" | "client";
  sector: Sector;
  /** Satu kalimat pendek untuk kartu. */
  tagline: string;
  /** Paragraf ringkasan untuk halaman detail / kartu besar. */
  summary?: string;
  tech: string[];
  role?: string;
  status?: string;
  platforms?: string[];
  /** Angka/fakta singkat yang ditonjolkan di halaman detail. */
  highlights?: { value: string; label: string }[];
  features?: Feature[];
  /** Komponen sistem (ditampilkan sebagai diagram arsitektur sederhana). */
  architecture?: { layer: string; items: string[] }[];
  links?: { label: string; href: string }[];
  /** Data tambahan untuk structured data (schema.org SoftwareApplication) & meta keywords. */
  seo?: {
    alternateName?: string[];
    applicationCategory?: string;
    operatingSystem?: string;
    keywords?: string[];
  };
};

export const projects: Project[] = [
  // ───────────────────────────── Products ─────────────────────────────
  {
    slug: "d-warunk",
    name: "D-Warunk",
    kind: "product",
    sector: "Commerce",
    tagline: "Hyperlocal grocery delivery from the warung next door.",
    summary:
      "D-Warunk lets people around Bandung order daily needs from neighbourhood warungs. Buyers only see warungs whose delivery radius reaches them, and every warung sets its own delivery fee and delivers the order itself — no third-party couriers, so small shops keep their margin and their customers.",
    role: "Founder — product, system design, backend, mobile & DevOps",
    status: "Pilot · Bandung area",
    platforms: ["Android · Buyer app", "Android · Merchant app", "Web · Admin panel & partner portal"],
    tech: ["Laravel 12", "Flutter", "Filament", "MySQL 8", "Redis", "Laravel Reverb", "Midtrans", "FCM", "WebRTC", "Docker"],
    links: [{ label: "Visit D-Warunk", href: "https://warunk.d-tech.works" }],
    seo: {
      alternateName: ["DWarunk", "D Warunk"],
      applicationCategory: "ShoppingApplication",
      operatingSystem: "Android",
      keywords: ["D-Warunk", "DWarunk", "aplikasi belanja warung", "warung terdekat Bandung", "hyperlocal delivery"],
    },
    highlights: [
      { value: "3", label: "apps — buyer, merchant, admin" },
      { value: "Realtime", label: "order status, chat & voice calls" },
      { value: "COD + QRIS", label: "payments via Midtrans" },
      { value: "Geo", label: "radius-based warung discovery" },
    ],
    features: [
      {
        title: "Reach-based discovery",
        desc: "Only warungs whose delivery radius covers the buyer are listed, sorted by distance and opening status. Distance is computed in MySQL with ST_Distance_Sphere and re-validated on checkout.",
      },
      {
        title: "Checkout that fits small shops",
        desc: "One order per warung, optional minimum order, per-warung delivery fee (base + per km) and a flat platform service fee. Pay with cash on delivery or QRIS / e-wallet through Midtrans Snap.",
      },
      {
        title: "Live order tracking",
        desc: "Every status change — accepted, processing, delivering, completed — is pushed over WebSockets (Laravel Reverb) and Firebase Cloud Messaging, with polling as a fallback.",
      },
      {
        title: "In-app chat & voice calls",
        desc: "Buyers and warung owners talk inside the order: chat with read receipts and WebRTC voice calls, so nobody has to share a phone number.",
      },
      {
        title: "Merchant app",
        desc: "Warung owners manage products, variants and stock, delivery radius, fees and opening hours, accept or reject orders, and see daily and monthly sales.",
      },
      {
        title: "Admin & operations",
        desc: "A Filament panel to verify or suspend warungs, manage categories, promo banners and service areas, and follow GMV and service-fee revenue.",
      },
    ],
    architecture: [
      { layer: "Clients", items: ["Buyer app (Flutter)", "Merchant app (Flutter)", "Admin panel (Filament)"] },
      { layer: "Backend", items: ["Laravel 12 REST API", "Sanctum auth + email OTP", "Queues & scheduler"] },
      { layer: "Realtime", items: ["Laravel Reverb", "Firebase Cloud Messaging", "WebRTC + TURN"] },
      { layer: "Data & infra", items: ["MySQL 8 (geo)", "Redis", "Docker Compose + Caddy"] },
    ],
  },

  {
    slug: "d-kantor",
    name: "D-Kantor",
    kind: "product",
    sector: "Enterprise",
    tagline: "An all-in-one office suite for Indonesian companies — attendance and payroll to projects and team chat.",
    summary:
      "D-Kantor is a multi-company SaaS that runs the daily paperwork of an office: GPS/QR attendance with shifts, leave and overtime, multi-level approvals, expense claims with receipt photos, cash advances and a full Indonesian payroll — BPJS contributions, PPh 21 with the 2024 TER rates and year-end reconciliation, and PDF payslips. On top of that sit Jira-style project boards, daily work reports, KPI/OKR and 360° performance reviews, and Discord-style team chat with voice/video calls and LiveKit meetings. It also covers the wider HR and operations cycle — recruitment ATS with a public careers page, onboarding/offboarding checklists, employee documents, asset tracking, engagement surveys, procurement, multi-warehouse inventory, expenses & budgets, contracts, room booking and a knowledge base — plus a platform layer with SSO (Google, Microsoft, OIDC), a public API with webhooks, advanced security policies, no-code form and custom-field builders, and bank bulk-transfer files for payroll. Every company gets its own roles, data scopes and audit log. Privacy is built in: team chat is end-to-end encrypted, salary figures are encrypted at rest and payslip PDFs are locked with AES-256. Companies subscribe at one flat per-employee monthly rate with every feature included, while the platform tracks active periods, grace days and renewals automatically.",
    role: "Founder — product, system design, full-stack & DevOps",
    status: "Live · web app",
    platforms: ["Web · Employee & HR workspace", "Android · Employee app (pilot)"],
    tech: ["Laravel 12", "Inertia.js", "React 19", "TypeScript", "Tailwind CSS 4", "Flutter", "Laravel Reverb", "WebRTC", "LiveKit", "OpenID Connect", "End-to-end encryption", "Web Push", "MySQL 8", "Pest", "Docker"],
    links: [{ label: "Visit D-Kantor", href: "https://kantor.d-tech.works" }],
    seo: {
      alternateName: ["DKantor", "D Kantor"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      keywords: ["D-Kantor", "aplikasi HRIS", "aplikasi absensi", "aplikasi penggajian", "PPh 21 TER", "BPJS", "aplikasi manajemen proyek", "penilaian kinerja KPI OKR", "chat kantor", "HR software Indonesia", "aplikasi rekrutmen ATS", "aplikasi inventaris", "aplikasi pengadaan barang", "SSO karyawan", "chat kantor terenkripsi end-to-end", "slip gaji berkata sandi", "HRIS langganan per karyawan"],
    },
    highlights: [
      { value: "Multi-tenant", label: "companies, roles & data scopes" },
      { value: "PPh 21 TER", label: "payroll with BPJS & year-end tax" },
      { value: "40+ modules", label: "HR, operations & platform" },
      { value: "Realtime", label: "team chat, calls & meetings" },
      { value: "E2EE", label: "encrypted chat, salaries & payslips" },
    ],
    features: [
      {
        title: "Attendance that fits real shifts",
        desc: "Clock in with GPS geofencing or rotating QR codes and a selfie, shift schedules with overrides and public holidays, automatic late/absent detection and approved overtime.",
      },
      {
        title: "One approval engine for everything",
        desc: "Leave, overtime, expense claims and cash advances run through the same multi-step flows — direct manager, department head, role or a named person — with an inbox, badges and full history.",
      },
      {
        title: "Leave, claims & cash advances",
        desc: "Leave balances with carry-over and half days, expense claims with receipt photos and per-category limits, and cash advances with policies, disbursement and an instalment schedule.",
      },
      {
        title: "Indonesian payroll",
        desc: "Pro-rated salaries, fixed and per-day allowances, overtime per Kepmenaker 102/2004, BPJS Health & Employment with wage caps, PPh 21 using the PP 58/2023 TER rates with December reconciliation, and PDF payslips.",
      },
      {
        title: "Projects, boards & daily reports",
        desc: "Drag-and-drop kanban with sprints, epics, backlog and burndown, daily work reports tied to projects, and @mentions of people, divisions or departments wherever the team coordinates.",
      },
      {
        title: "Performance reviews",
        desc: "Review cycles with KPI/OKR goals, 360° feedback that stays anonymous for small groups, and final scores that blend goals, reviews, attendance and task delivery into a grade.",
      },
      {
        title: "Team chat & voice calls",
        desc: "Channels that follow the org chart, private channels and DMs with threads, reactions and files; peer-to-peer WebRTC voice calls that survive page changes, presence, typing indicators and browser push notifications.",
      },
      {
        title: "Built for many companies",
        desc: "Each tenant has its own org chart, roles and permissions with data scopes (own, division, department, company), two-factor login and an audit trail of every change.",
      },
      {
        title: "Recruitment to offboarding",
        desc: "A recruitment ATS with a kanban of candidates, interviews with built-in video meetings and a public careers page; one click turns a hire into an employee with an onboarding checklist. Offboarding pulls in assets to return and deactivates the account when done. Employee documents with expiry reminders, asset handover and maintenance, anonymous pulse/eNPS surveys, kudos and a suggestion box.",
      },
      {
        title: "Office operations",
        desc: "Purchase requests that go through approvals into purchase orders, goods receipt into multi-warehouse inventory with weighted-average cost and stock counts, expenses against monthly budgets, contracts with version history and renewal reminders, clash-free room and vehicle booking, and a Markdown knowledge base with revisions.",
      },
      {
        title: "Platform, integrations & security",
        desc: "SSO with Google Workspace, Microsoft Entra or any OIDC provider (PKCE, auto-provisioning), a read-only public API with scoped keys and HMAC-signed webhooks, password/2FA/IP-allowlist/idle-timeout policies with sign-in history, no-code form and custom-field builders, and payroll disbursement batches exported as BCA, Mandiri, BNI or BRI bulk-transfer files.",
      },
      {
        title: "Private by default",
        desc: "Team chat — channels, DMs and files — is end-to-end encrypted on web and mobile (X25519 key exchange, AES-256-GCM, keys backed up under a chat passphrase), so the server only ever stores ciphertext while new members can still read channel history. Salary amounts are encrypted at rest, and payslip PDFs are AES-256 password-protected with the employee's date of birth.",
      },
      {
        title: "Simple per-seat subscription",
        desc: "One flat rate per employee per month with every module included, adjustable by the platform owner and negotiable per company. Each company has an active period with a grace window, renewal history and reminder emails; when a subscription lapses, access pauses but the data stays intact until it is renewed.",
      },
      {
        title: "Bilingual by design",
        desc: "Every screen, email and PDF is available in Bahasa Indonesia and English, following the user's choice.",
      },
    ],
    architecture: [
      { layer: "Client", items: ["Inertia + React 19 (TypeScript)", "Tailwind CSS 4 + shadcn/ui", "Flutter app (Android)"] },
      { layer: "Backend", items: ["Laravel 12", "Multi-tenant scopes + spatie/permission", "Approval engine & scheduler", "Subscription periods & renewals"] },
      { layer: "Domain", items: ["Payroll: PPh 21 TER, BPJS, overtime", "Attendance & leave rules", "Procurement, inventory & contracts", "Performance scoring", "PDF payslips (dompdf + qpdf AES-256)"] },
      { layer: "Security", items: ["E2EE chat: X25519 + HKDF + AES-256-GCM", "Identical crypto on web & Flutter, shared test vectors", "Encrypted salary columns"] },
      { layer: "Integrations", items: ["OIDC SSO (PKCE)", "Public REST API + scoped keys", "HMAC-signed webhooks with retries"] },
      { layer: "Realtime", items: ["Laravel Reverb (WebSocket)", "WebRTC + TURN", "Web Push (VAPID)"] },
      { layer: "Data & infra", items: ["MySQL 8", "Docker + Caddy (HTTPS)", "Pest test suite"] },
    ],
  },

  {
    slug: "d-toko",
    name: "D-Toko",
    kind: "product",
    sector: "Commerce",
    tagline: "Online store, inventory and point of sale in one — for Indonesian small shops.",
    summary:
      "D-Toko is a multi-store SaaS that gives a small shop everything it needs to sell online and offline from one stock. Each store gets its own storefront at toko.d-tech.works/<store> with SEO, cart and guest checkout; orders run through manual shipping fees, Midtrans or bank transfer with proof upload, and live tracking links. Behind it sit a full catalog with variants, SKU and barcodes, multi-warehouse inventory with weighted-average cost, stock counts, suppliers and purchase orders, and a web POS with cash sessions — all sharing the same stock, so online reservations and counter sales never oversell. Owners follow sales per channel, best sellers, gross profit and stock value, while the Android app lets staff process orders, scan barcodes, adjust stock and ring up sales with a Bluetooth thermal printer. Stores subscribe at one flat monthly price with a free trial.",
    role: "Founder — product, system design, full-stack, mobile & DevOps",
    status: "Live · web app",
    platforms: ["Web · Storefront per store", "Web · Store back office & POS", "Android · Owner & staff app"],
    tech: ["Laravel 12", "Inertia.js", "React 19", "TypeScript", "Tailwind CSS 4", "Flutter", "Midtrans", "FCM", "ESC/POS Bluetooth", "MySQL 8", "Pest", "Docker"],
    links: [{ label: "Visit D-Toko", href: "https://toko.d-tech.works" }],
    seo: {
      alternateName: ["DToko", "D Toko"],
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android",
      keywords: ["D-Toko", "aplikasi toko online", "aplikasi kasir", "aplikasi POS", "aplikasi stok barang", "toko online UMKM", "kasir printer bluetooth", "inventory SaaS Indonesia"],
    },
    highlights: [
      { value: "1 stock", label: "shared by storefront & POS" },
      { value: "Multi-store", label: "own storefront, staff & roles" },
      { value: "HPP", label: "weighted-average cost & gross profit" },
      { value: "Android", label: "orders, barcode scan & thermal printing" },
    ],
    features: [
      { title: "A storefront for every store", desc: "Each store gets /<slug> with categories, search, variant pickers, cart and guest checkout, plus meta tags, Open Graph, Product JSON-LD and a per-store sitemap. Logo, banner, accent colour and contact details are set by the owner." },
      { title: "Orders & payments", desc: "Stock is reserved on order and released on cancel or expiry. Shipping fees can be flat, per city or confirmed by the store; buyers pay through Midtrans or bank transfer with proof upload, and follow every step on a tracking link with email updates and PDF invoices." },
      { title: "Catalog & inventory", desc: "Products with option-based variants, SKU and barcodes, CSV import/export; stock per variant per warehouse with transfers, adjustments, stock counts, low-stock alerts, suppliers and purchase orders received in parts at weighted-average cost." },
      { title: "Web point of sale", desc: "Scan or search, item and order discounts, cash, QRIS, transfer or card, change calculation, receipts and cash sessions with opening float, cash in/out and counted-cash difference — drawing on the same stock as online orders." },
      { title: "Reports that answer real questions", desc: "Sales recognised when paid, split by online and POS, best sellers, gross profit from cost of goods, stock value per warehouse and CSV exports, with a dashboard that compares today with yesterday." },
      { title: "Android app for owners and staff", desc: "Push notifications for new orders and transfer proofs, order processing, barcode lookup with the camera, stock adjustments and a full cashier flow that prints to 58/80 mm Bluetooth thermal printers. Tabs follow each person's permissions." },
      { title: "Subscriptions & platform", desc: "One monthly price per store with a free trial, negotiated prices, grace days, reminders and renewals managed from a superadmin panel; a lapsed store pauses its back office and storefront while past order links keep working." },
      { title: "Bilingual by design", desc: "Back office, storefront, emails, push notifications and the mobile app are available in Bahasa Indonesia and English." },
    ],
    architecture: [
      { layer: "Clients", items: ["Storefront (Inertia + React, SSR-friendly SEO)", "Back office & POS (React 19 + TypeScript)", "Owner & staff app (Flutter)"] },
      { layer: "Backend", items: ["Laravel 12", "Store tenancy + spatie/permission teams", "Stock ledger service (reserve / release / move)", "REST API v1 (Sanctum tokens)"] },
      { layer: "Integrations", items: ["Midtrans Snap + webhooks", "Firebase Cloud Messaging (HTTP v1)", "ESC/POS over Bluetooth", "Email & PDF invoices"] },
      { layer: "Data & infra", items: ["MySQL 8", "Docker + Caddy (HTTPS)", "Pest test suite"] },
    ],
  },

  // ───────────────────────────── Client work ─────────────────────────────
  {
    slug: "who-partners-platform",
    name: "WHO Partners Platform",
    kind: "client",
    sector: "International",
    tagline: "Collaboration platform for pandemic data management.",
    tech: [".NET", "Angular", "Azure"],
  },
  {
    slug: "smart-city-kendari",
    name: "Smart City Kendari",
    kind: "client",
    sector: "Government",
    tagline: "IoT and dashboard system integrating municipal services.",
    tech: ["CodeIgniter", "MySQL", "Nginx"],
  },
  {
    slug: "smart-city-batu",
    name: "Smart City Batu",
    kind: "client",
    sector: "Government",
    tagline: "IoT and dashboard system integrating municipal services.",
    tech: ["CodeIgniter", "MySQL", "Nginx"],
  },
  {
    slug: "e-office-kemenhan",
    name: "E-Office Kemenhan",
    kind: "client",
    sector: "Government",
    tagline: "Digital workflow management for the Ministry of Defense.",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "sisperdi",
    name: "Sisperdi — Kab. Bandung Barat",
    kind: "client",
    sector: "Government",
    tagline: "Digital correspondence system for the West Bandung Regency government.",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "sidatal",
    name: "Sidatal — Kab. Bandung Barat",
    kind: "client",
    sector: "Government",
    tagline: "Digital human-resource data system for the West Bandung Regency government.",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "sivespa",
    name: "Sivespa — Kab. Bandung Barat",
    kind: "client",
    sector: "Government",
    tagline: "Budget allocation verification workflow for the West Bandung Regency government.",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "e-absensi",
    name: "E-Absensi",
    kind: "client",
    sector: "Government",
    tagline: "Digital attendance management.",
    tech: ["CodeIgniter", "REST API", "Bootstrap"],
  },
  {
    slug: "e-retribusi",
    name: "E-Retribusi",
    kind: "client",
    sector: "Government",
    tagline: "Digital management of regional levies (retribusi).",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "zisnu",
    name: "Zisnu",
    kind: "client",
    sector: "Social",
    tagline: "Platform for managing zakat, infaq, sadaqah and waqf.",
    tech: ["Laravel", "REST API", "Bootstrap"],
  },
  {
    slug: "wms-uchimura",
    name: "WMS Uchimura",
    kind: "client",
    sector: "Manufacturing",
    tagline: "Web & mobile warehouse inventory system for PT. Uchimura's factory.",
    platforms: ["Web", "Android"],
    tech: ["CodeIgniter", "REST API", "Java", "SQLite"],
  },
  {
    slug: "wms-sanipak",
    name: "WMS Sanipak",
    kind: "client",
    sector: "Manufacturing",
    tagline: "Web & mobile warehouse inventory system for PT. Sanipak Indonesia.",
    platforms: ["Web", "Android"],
    tech: ["CodeIgniter", "REST API", "Java", "SQLite"],
  },
  {
    slug: "new-engine-system",
    name: "New Engine System",
    kind: "client",
    sector: "Manufacturing",
    tagline: "Part and engine management at PT. Toyota Motor Manufacturing Indonesia.",
    tech: [".NET", "REST API"],
  },
  {
    slug: "jobtomori",
    name: "Jobtomori",
    kind: "client",
    sector: "Enterprise",
    tagline: "Human-resource management platform for PT. Pertamina.",
    tech: [".NET", "REST API"],
  },
];

export const products = projects.filter((p) => p.kind === "product");
export const clientWork = projects.filter((p) => p.kind === "client");

/** Hanya produk yang punya isi studi kasus mendapat halaman /projects/<slug>. */
export const caseStudies = projects.filter((p) => p.kind === "product" && p.features?.length);

export function getProject(slug: string) {
  return caseStudies.find((p) => p.slug === slug);
}

export const sectors = Array.from(new Set(clientWork.map((p) => p.sector)));

/** Versi proyek sesuai bahasa: teks Indonesia dari `projects.id.ts` menimpa teks Inggris bila ada. */
export function localizeProject(p: Project, locale: "en" | "id"): Project {
  if (locale === "en") return p;
  return { ...p, ...(projectsId[p.slug] ?? {}) };
}
