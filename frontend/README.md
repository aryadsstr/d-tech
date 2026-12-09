# D-Tech — d-tech.works

Situs portofolio D-Tech (Arya Disastra). Next.js 14 (App Router) + Tailwind + Framer Motion.

## Menambah / mengubah proyek
Semua isi proyek ada di `src/data/projects.ts`:
- `kind: "product"` → tampil di bagian **Products**; jika punya `features`, otomatis dapat halaman studi kasus `/projects/<slug>` (+ masuk sitemap).
- `kind: "client"` → tampil di grid **Selected work** (filter per `sector`).
- Visual produk (mockup/screenshot) didaftarkan di `visuals` pada `ProductsSection.tsx` dan `app/projects/[slug]/page.tsx`.

## Pengembangan
```bash
cp .env.example .env.local   # isi RESEND_API_KEY, CONTACT_SENDER, CONTACT_RECEIVER
npm install
npm run dev
```

## Deploy (Docker + Traefik)
Di root repo: buat `.env` (lihat `frontend/.env.example`, opsional `SITE_DOMAIN=d-tech.works`), lalu
`docker compose up -d --build`. Rahasia dibaca saat runtime — tidak ikut ter-bake ke image.
