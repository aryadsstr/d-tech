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
  "d-kantor": {
    tagline: "Satu aplikasi untuk urusan kantor perusahaan Indonesia — dari absensi dan penggajian sampai proyek dan chat tim.",
    summary:
      "D-Kantor adalah SaaS multi-perusahaan untuk administrasi kantor sehari-hari: absensi GPS/QR dengan shift, cuti dan lembur, persetujuan bertingkat, reimburse dengan foto struk, kasbon, serta penggajian lengkap sesuai aturan Indonesia — iuran BPJS, PPh 21 tarif TER 2024 dengan perhitungan akhir tahun, dan slip gaji PDF. Di atasnya ada board proyek ala Jira, laporan kerja harian, penilaian kinerja KPI/OKR & 360°, serta chat tim ala Discord dengan telepon suara/video dan rapat LiveKit. Siklus SDM dan operasional juga tercakup — rekrutmen ATS dengan halaman karier publik, checklist onboarding/offboarding, dokumen karyawan, manajemen aset, survei engagement, pengadaan, inventaris multi gudang, pengeluaran & anggaran, kontrak, booking ruang, dan basis pengetahuan — ditambah lapisan platform: SSO (Google, Microsoft, OIDC), API publik dengan webhook, kebijakan keamanan lanjutan, pembuat formulir & field kustom tanpa kode, serta berkas transfer massal bank untuk gaji. Setiap perusahaan punya peran, cakupan data, dan log audit sendiri. Privasi jadi bawaan: chat tim terenkripsi end-to-end, nominal gaji terenkripsi di database, dan PDF slip gaji dikunci AES-256. Perusahaan berlangganan dengan satu tarif per karyawan per bulan untuk semua fitur, sementara platform mengelola masa aktif, masa tenggang, dan perpanjangan secara otomatis.",
    role: "Founder — produk, desain sistem, full-stack & DevOps",
    status: "Live · aplikasi web",
    platforms: ["Web · Ruang kerja karyawan & HR", "Android · Aplikasi karyawan (uji coba)"],
    links: [{ label: "Kunjungi D-Kantor", href: "https://kantor.d-tech.works" }],
    highlights: [
      { value: "Multi-tenant", label: "perusahaan, peran & cakupan data" },
      { value: "PPh 21 TER", label: "penggajian dengan BPJS & pajak akhir tahun" },
      { value: "40+ modul", label: "SDM, operasional & platform" },
      { value: "Realtime", label: "chat tim, telepon & rapat" },
      { value: "E2EE", label: "chat, gaji & slip gaji terenkripsi" },
    ],
    features: [
      {
        title: "Absensi yang pas dengan shift nyata",
        desc: "Absen dengan geofence GPS atau QR yang berganti dan swafoto, jadwal shift dengan jadwal khusus dan libur nasional, deteksi terlambat/alpa otomatis, serta lembur yang disetujui.",
      },
      {
        title: "Satu mesin persetujuan untuk semua",
        desc: "Cuti, lembur, reimburse, dan kasbon melewati alur bertingkat yang sama — atasan langsung, kepala departemen, peran, atau orang tertentu — lengkap dengan kotak masuk, badge, dan riwayat.",
      },
      {
        title: "Cuti, reimburse & kasbon",
        desc: "Saldo cuti dengan carry-over dan setengah hari, klaim reimburse dengan foto struk dan batas per kategori, serta kasbon dengan kebijakan, pencairan, dan jadwal cicilan.",
      },
      {
        title: "Penggajian sesuai aturan Indonesia",
        desc: "Gaji prorata, tunjangan tetap dan per hari hadir, lembur sesuai Kepmenaker 102/2004, BPJS Kesehatan & Ketenagakerjaan dengan batas upah, PPh 21 tarif TER PP 58/2023 dengan perhitungan Desember, dan slip gaji PDF.",
      },
      {
        title: "Proyek, board & laporan harian",
        desc: "Kanban drag & drop dengan sprint, epic, backlog, dan burndown, laporan kerja harian per proyek, serta @mention orang, divisi, atau departemen di setiap tempat tim berkoordinasi.",
      },
      {
        title: "Penilaian kinerja",
        desc: "Periode penilaian dengan target KPI/OKR, umpan balik 360° yang tetap anonim untuk kelompok kecil, dan skor akhir gabungan target, penilaian, absensi, dan penyelesaian tugas.",
      },
      {
        title: "Chat tim & telepon suara",
        desc: "Kanal yang mengikuti struktur organisasi, kanal privat, dan DM dengan thread, reaksi, dan berkas; telepon suara WebRTC yang tidak putus saat pindah halaman, status online, indikator mengetik, dan notifikasi push browser.",
      },
      {
        title: "Dibuat untuk banyak perusahaan",
        desc: "Setiap perusahaan punya struktur organisasi, peran, dan hak akses dengan cakupan data (sendiri, divisi, departemen, perusahaan), login dua langkah, dan jejak audit setiap perubahan.",
      },
      {
        title: "Dari rekrutmen sampai offboarding",
        desc: "Rekrutmen ATS dengan kanban kandidat, wawancara lewat rapat video bawaan, dan halaman karier publik; sekali klik kandidat menjadi karyawan lengkap dengan checklist onboarding. Offboarding otomatis memuat aset yang harus dikembalikan dan menonaktifkan akun saat selesai. Dokumen karyawan dengan pengingat kedaluwarsa, serah terima & perawatan aset, survei pulse/eNPS anonim, apresiasi, dan kotak saran.",
      },
      {
        title: "Operasional kantor",
        desc: "Permintaan pembelian yang melewati persetujuan menjadi purchase order, penerimaan barang ke inventaris multi gudang dengan harga pokok rata-rata dan stock opname, pengeluaran terhadap anggaran bulanan, kontrak dengan riwayat versi dan pengingat perpanjangan, booking ruang & kendaraan tanpa bentrok, serta basis pengetahuan Markdown dengan revisi.",
      },
      {
        title: "Platform, integrasi & keamanan",
        desc: "SSO dengan Google Workspace, Microsoft Entra, atau penyedia OIDC lain (PKCE, akun otomatis), API publik baca-saja dengan kunci berizin dan webhook bertanda tangan HMAC, kebijakan password/2FA/IP allowlist/timeout dengan riwayat login, pembuat formulir & field kustom tanpa kode, serta batch pencairan gaji dalam format transfer massal BCA, Mandiri, BNI, atau BRI.",
      },
      {
        title: "Privat sejak awal",
        desc: "Chat tim — kanal, DM, dan berkas — terenkripsi end-to-end di web dan mobile (pertukaran kunci X25519, AES-256-GCM, kunci dicadangkan dengan kata sandi chat), sehingga server hanya menyimpan teks sandi, sementara anggota baru tetap bisa membaca riwayat kanal. Nominal gaji terenkripsi di database, dan PDF slip gaji dikunci kata sandi AES-256 berupa tanggal lahir karyawan.",
      },
      {
        title: "Langganan sederhana per karyawan",
        desc: "Satu tarif per karyawan per bulan dengan semua modul, bisa diatur pemilik platform dan dinegosiasikan per perusahaan. Setiap perusahaan punya masa aktif dengan masa tenggang, riwayat perpanjangan, dan email pengingat; saat langganan habis, akses dijeda tetapi data tetap utuh sampai diperpanjang.",
      },
      {
        title: "Dua bahasa sejak awal",
        desc: "Semua layar, email, dan PDF tersedia dalam Bahasa Indonesia dan Inggris sesuai pilihan pengguna.",
      },
    ],
    architecture: [
      { layer: "Klien", items: ["Inertia + React 19 (TypeScript)", "Tailwind CSS 4 + shadcn/ui", "Aplikasi Flutter (Android)"] },
      { layer: "Backend", items: ["Laravel 12", "Multi-tenant + spatie/permission", "Mesin persetujuan & penjadwal", "Masa aktif & perpanjangan langganan"] },
      { layer: "Domain", items: ["Penggajian: PPh 21 TER, BPJS, lembur", "Aturan absensi & cuti", "Pengadaan, inventaris & kontrak", "Skor kinerja", "Slip gaji PDF (dompdf + qpdf AES-256)"] },
      { layer: "Keamanan", items: ["Chat E2EE: X25519 + HKDF + AES-256-GCM", "Kripto identik di web & Flutter, vektor uji bersama", "Kolom gaji terenkripsi"] },
      { layer: "Integrasi", items: ["SSO OIDC (PKCE)", "REST API publik + kunci berizin", "Webhook bertanda tangan HMAC dengan retry"] },
      { layer: "Realtime", items: ["Laravel Reverb (WebSocket)", "WebRTC + TURN", "Web Push (VAPID)"] },
      { layer: "Data & infra", items: ["MySQL 8", "Docker + Caddy (HTTPS)", "Test Pest"] },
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
