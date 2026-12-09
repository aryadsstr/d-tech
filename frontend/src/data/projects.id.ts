import type { Project } from "./projects";

type Translatable = Pick<
  Project,
  "tagline" | "summary" | "role" | "status" | "platforms" | "highlights" | "features" | "architecture" | "links"
>;

/** Teks Bahasa Indonesia per proyek (kunci = slug). Field yang tidak diisi memakai versi Inggris. */
export const projectsId: Record<string, Partial<Translatable>> = {
  "d-warunk": {
    tagline: "Belanja kebutuhan harian dari warung sebelah, diantar langsung.",
    summary:
      "D-Warunk memudahkan warga Bandung dan sekitarnya memesan kebutuhan harian dari warung di lingkungannya. Pembeli hanya melihat warung yang radius antarnya menjangkau mereka, dan setiap warung menentukan ongkirnya sendiri serta mengantar pesanannya sendiri — tanpa kurir pihak ketiga, sehingga warung kecil tetap memegang margin dan pelanggannya.",
    role: "Founder — produk, desain sistem, backend, mobile & DevOps",
    status: "Uji coba · area Bandung",
    platforms: ["Android · Aplikasi pembeli", "Android · Aplikasi mitra", "Web · Panel admin & portal mitra"],
    links: [{ label: "Kunjungi D-Warunk", href: "https://warunk.d-tech.works" }],
    highlights: [
      { value: "3", label: "aplikasi — pembeli, mitra, admin" },
      { value: "Realtime", label: "status pesanan, chat & telepon" },
      { value: "COD + QRIS", label: "pembayaran via Midtrans" },
      { value: "Geo", label: "warung sesuai radius antar" },
    ],
    features: [
      {
        title: "Warung sesuai jangkauan",
        desc: "Hanya warung yang radius antarnya mencakup lokasi pembeli yang ditampilkan, diurutkan dari yang terdekat dan yang sedang buka. Jarak dihitung di MySQL dengan ST_Distance_Sphere dan divalidasi ulang saat checkout.",
      },
      {
        title: "Checkout yang pas untuk warung kecil",
        desc: "Satu pesanan per warung, minimum order opsional, ongkir per warung (dasar + per km), dan biaya layanan flat. Bayar tunai saat barang tiba (COD) atau QRIS / e-wallet lewat Midtrans Snap.",
      },
      {
        title: "Lacak pesanan realtime",
        desc: "Setiap perubahan status — diterima, diproses, diantar, selesai — dikirim lewat WebSocket (Laravel Reverb) dan Firebase Cloud Messaging, dengan polling sebagai cadangan.",
      },
      {
        title: "Chat & telepon dalam aplikasi",
        desc: "Pembeli dan pemilik warung berkomunikasi di dalam pesanan: chat dengan tanda dibaca dan telepon suara WebRTC, tanpa perlu berbagi nomor HP.",
      },
      {
        title: "Aplikasi mitra",
        desc: "Pemilik warung mengelola produk, varian, dan stok, radius antar, ongkir, dan jam buka, menerima atau menolak pesanan, serta memantau penjualan harian dan bulanan.",
      },
      {
        title: "Admin & operasional",
        desc: "Panel Filament untuk memverifikasi atau menangguhkan warung, mengelola kategori, banner promo, dan area layanan, merilis APK, serta memantau GMV dan pendapatan biaya layanan.",
      },
    ],
    architecture: [
      { layer: "Klien", items: ["Aplikasi pembeli (Flutter)", "Aplikasi mitra (Flutter)", "Panel admin (Filament)"] },
      { layer: "Backend", items: ["REST API Laravel 12", "Auth Sanctum + OTP email", "Antrean & penjadwal"] },
      { layer: "Realtime", items: ["Laravel Reverb", "Firebase Cloud Messaging", "WebRTC + TURN"] },
      { layer: "Data & infra", items: ["MySQL 8 (geo)", "Redis", "Docker Compose + Caddy"] },
    ],
  },
  "who-partners-platform": { tagline: "Platform kolaborasi untuk pengelolaan data pandemi." },
  "smart-city-kendari": { tagline: "Sistem IoT dan dasbor yang mengintegrasikan layanan kota." },
  "smart-city-batu": { tagline: "Sistem IoT dan dasbor yang mengintegrasikan layanan kota." },
  "e-office-kemenhan": { tagline: "Manajemen alur kerja digital untuk Kementerian Pertahanan." },
  sisperdi: { tagline: "Sistem persuratan digital Pemerintah Kabupaten Bandung Barat." },
  sidatal: { tagline: "Sistem data kepegawaian digital Pemerintah Kabupaten Bandung Barat." },
  sivespa: { tagline: "Alur verifikasi alokasi anggaran Pemerintah Kabupaten Bandung Barat." },
  "e-absensi": { tagline: "Manajemen absensi digital." },
  "e-retribusi": { tagline: "Pengelolaan retribusi daerah secara digital." },
  zisnu: { tagline: "Platform pengelolaan zakat, infak, sedekah, dan wakaf." },
  "wms-uchimura": { tagline: "Sistem inventaris gudang web & mobile untuk pabrik PT. Uchimura." },
  "wms-sanipak": { tagline: "Sistem inventaris gudang web & mobile untuk PT. Sanipak Indonesia." },
  "new-engine-system": { tagline: "Manajemen part dan mesin di PT. Toyota Motor Manufacturing Indonesia." },
  jobtomori: { tagline: "Platform manajemen SDM untuk PT. Pertamina." },
};
