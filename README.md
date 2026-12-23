<p align="center">
  <img src="assets/banner.svg" alt="BEM UNARA Portofolio Banner" width="100%">
</p>

<p align="center">
  <img src="public/logo/logobem.png" alt="BEM UNARA Logo" width="140" height="140">
</p>

<h1 align="center">BEM UNARA — Portofolio</h1>

<p align="center">
  <strong>Suara Mahasiswa, Gerakan Nusantara.</strong> Portal resmi kegiatan, aspirasi &amp; kabinet periode 2026/2027.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Turso-libSQL-0078D4?logo=sqlite" alt="Turso libSQL">
  <img src="https://img.shields.io/badge/Static%20Export-out%2F-blue" alt="Static Export">
  <img src="https://img.shields.io/badge/License-MIT-green" alt="MIT License">
</p>

<p align="center">
  Kampus • Organisasi • Static-Site • Zero-Trust DB • Self-Hosted Fonts • Tailwind v4
</p>

---

## ✨ Preview

<p align="center">
  <img src="public/logo/logobem.png" alt="BEM UNARA Logo" width="140" height="140">
</p>

**BEM UNARA Portofolio** adalah *company profile* statis untuk Badan Eksekutif Mahasiswa Universitas Nusantara periode 2026/2027.  
Dibangun dengan **Next.js 16 (App Router)**, diekspor ke HTML/CSS/JS murni (`output: "export"`), sehingga **ringan, cepat, &amp; bisa di-hosting di mana saja** — Cloudflare Pages, Vercel, Netlify, VPS, GitHub Pages, dll.

| Halaman | Fungsi |
|---------|--------|
| `/` | Landing page: Hero, Visi/Misi, Kalender Kegiatan, Pengurus, Program Kerja, Departemen, Catatan Terbaru, Kontak |
| `/admin` | Dashboard *Zero-Trust* (password) untuk CRUD Ormawa, Kegiatan, &amp; Catatan Terbaru |
| `/pengurus/[slug]` | Detail profil pengurus (jika diperluas) |

**Visual theme:** Bersih ala kampus — warna *paper* `#f7f4ee`, *ink* `#0d2145`, aksen kuning `#ffc528` &amp; biru `#2b4eff`. Font self-hosted: **Fraunces** (display), **Archivo** (body), **IBM Plex Mono** (mono).

---

## 🧩 Fitur Utama

| Fitur | Ikon | Poin-poin Utama |
|-------|------|-----------------|
| **Landing Page Lengkap** | 🎯 | Hero dengan marquee animasi • Visi/Misi tipografis • Kalender interaktif + filter real-time • Daftar pengurus dengan foto &amp; modal zoom • Program kerja &amp; Departemen card grid • Catatan Terbaru dinamis dari DB • Kontak &amp; Footer |
| **Kalender Kegiatan** | 📅 | React Calendar custom styling • Filter: Pencarian, Periode, Ormawa, Jenis • Indikator hari berkegiatan (logo Ormawa / warna) • Panel agenda tanggal terpilih dengan status badge |
| **Admin Dashboard** | 🔐 | Login *Zero-Trust* (password env) • Tab: Kegiatan / Ormawa / Catatan Terbaru • CRUD lengkap + upload logo (base64) • Auto-slug • Toast notifikasi (Sonner) • Responsive mobile |
| **Database Turso (libSQL)** | 🗄️ | 3 tabel: `ormawa`, `kegiatan_ormawa`, `berita` • Query builder mirip Supabase • Koneksi `@libsql/client/web` (edge-ready) • Migrasi SQL terpisah di `docs/` |
| **Animasi & UX** | ✨ | Lenis smooth scroll • Framer Motion entry/scroll reveal • Modal foto pengurus (backdrop blur + zoom) • Hover/tap feedback di seluruh komponen |
| **Static Export & SEO** | 🚀 | `next.config.ts` → `output: "export"` • Metadata di `app/layout.tsx` • Sitemap &amp; robots siap generate • Image unoptimized (static hosting friendly) |
| **Self-Hosted Fonts** | 🔤 | `next/font/local` → zero request eksternal • Variabel font: Fraunces, Archivo, IBM Plex Mono • Performa &amp; privasi maksimal |
| **Responsive & Mobile-First** | 📱 | Tailwind v4 + CSS custom • Grid/stack adaptif • Tab admin horizontal scroll • Form input `h-11` touch-friendly • Calendar tile resize |

---

## 🚀 Quick Start

```bash
# 1. Clone & masuk folder
git clone https://github.com/ARFAMFADHILLAH/BEM-Portofolio.git
cd BEM-Portofolio

# 2. Install dependensi
npm install

# 3. Siapkan environment variables
cp .env.example .env.local
# Isi NEXT_PUBLIC_TURSO_DATABASE_URL & NEXT_PUBLIC_TURSO_AUTH_TOKEN

# 4. Jalankan development server
npm run dev
# Buka http://localhost:3000

# 5. Build static (output ke folder out/)
npm run build

# 6. Lint
npm run lint
```

**Variabel wajib di `.env.local`:**

```env
NEXT_PUBLIC_TURSO_DATABASE_URL=libsql://your-db.turso.io
NEXT_PUBLIC_TURSO_AUTH_TOKEN=your-auth-token
# Optional: ADMIN_PASSWORD=your-password (default: "adminbem2026")
```

---

## 🎮 Cara Pakai

1. **Buka halaman utama** → scroll untuk melihat semua section.
2. **Kalender Kegiatan** → pilih tanggal, gunakan filter pencarian/ormawa/jenis/periode.
3. **Admin Dashboard** → akses `/admin`, masukkan password.
4. **Kelola Ormawa** → tambah/edit/hapus, upload logo (auto base64).
5. **Kelola Kegiatan** → isi form lengkap (judul, jenis, tanggal, lokasi, status, deskripsi).
6. **Catatan Terbaru** → tambah kategori, judul, tanggal, ringkasan, konten opsional.
7. **Deploy** → push ke Git, Cloudflare Pages otomatis build dari folder `out/`.

### Contoh Data (Tabel Berita)

| Kategori  | Judul                                        | Tanggal      | Ringkasan                                      |
|-----------|----------------------------------------------|--------------|------------------------------------------------|
| ADVOKASI  | Kopi Darat Aspirasi bersama Pimpinan Kampus  | 12 Mar 2026  | Kanal keluh kesah dibuka di ruang terbuka...   |
| PSDM      | 40 Mahasiswa Menjalani Leadership Camp       | 28 Feb 2026  | Tiga hari dua malam di luar kampus...          |
| MINAT BAKAT | Festival Mahasiswa Nusantara Dibuka        | 05 Jan 2026  | Stand, pentas, dan turnamen lintas prodi...    |

---

## 🗺️ Struktur Folder

```
BEM-Portofolio/
├── app/
│   ├── layout.tsx          # Root layout, metadata, font self-hosted
│   ├── page.tsx            # Halaman utama (komposisi section)
│   ├── globals.css         # Design system: warna, tipografi, utilitas, animasi
│   ├── admin/
│   │   └── page.tsx        # Dashboard admin (CRUD Ormawa, Kegiatan, Berita)
│   └── fonts/              # .woff2 self-hosted (Fraunces, Archivo, IBM Plex Mono)
├── components/
│   ├── Nav.tsx             # Navbar + logo + smooth scroll link
│   ├── Hero.tsx            # Hero + marquee animasi
│   ├── VisiMisi.tsx        # Visi & Misi card
│   ├── Pengurus.tsx        # Grid pengurus + modal foto zoom
│   ├── ProgramKerja.tsx    # Program kerja card grid
│   ├── Departemen.tsx      # Departemen/Kementerian card
│   ├── Berita.tsx          # Catatan Terbaru (fetch Turso real-time)
│   ├── KalenderKegiatan.tsx# Kalender + filter + agenda panel
│   ├── KontakFooter.tsx    # Kontak info + footer
│   ├── SmoothScroll.tsx    # Lenis wrapper + FadeIn/SlideUp
│   └── ui.tsx              # Komponen atom: SectionHead, Avatar, ArrowRight
├── data/
│   ├── site.ts             # Konten statis: meta, nav, program, dept, social
│   └── pengurus.ts         # Data pengurus & kementerian (nama, jabatan, foto)
├── lib/
│   └── supabase.ts         # Turso client + Supabase-like query builder
├── public/
│   ├── logo/logobem.png    # Logo bitmap fallback
│   └── pengurus/           # Foto pengurus (jpg)
├── docs/
│   ├── turso_schema.sql    # Schema tabel ormawa & kegiatan_ormawa
│   └── berita_schema.sql   # Schema tabel berita
├── assets/
│   ├── logo.svg            # Logo animasi (SMIL, no JS)
│   └── banner.svg          # Banner landing page animasi
├── next.config.ts          # output: "export", images.unoptimized: true
├── tsconfig.json
├── package.json
└── README.md               # File ini
```

---

## 🔐 Keamanan & Privasi

- **Database:** Turso libSQL dengan auth token di environment variable (tidak di-commit).
- **Admin Auth:** Password sederhana di `.env.local` (`ADMIN_PASSWORD`), default `adminbem2026`. Untuk produksi ganti dengan hash/argon2 + session/cookie httpOnly.
- **Zero External Fonts:** Semua font self-hosted → tidak ada request ke Google Fonts/CDN eksternal.
- **Static Export:** Tidak ada server-side runtime → surface area attack minimal.
- **Image Handling:** `images.unoptimized: true` → gambar disajikan langsung, tidak ada Image Optimization API.
- **CSP Ready:** Karena static, mudah ditambahkan header `Content-Security-Policy` di hosting (Cloudflare Pages, Nginx, dll).

---

## 🛠️ Troubleshooting

<details>
<summary><strong>❌ Build error: "Output directory 'out' not found"</strong></summary>

**Penyebab:** `next.config.ts` tidak punya `output: "export"` atau build gagal sebelum fase export.

**Solusi:**
```bash
# Pastikan next.config.ts berisi:
# const nextConfig = { output: "export", images: { unoptimized: true } }
npm run build
# Cek folder out/ ada index.html
```
</details>

<details>
<summary><strong>❌ Kalender tidak muncul / error react-calendar</strong></summary>

**Penyebab:** CSS `react-calendar/dist/Calendar.css` tidak di-import atau konflik class Tailwind.

**Solusi:**
```tsx
// Di KalenderKegiatan.tsx pastikan ada:
import 'react-calendar/dist/Calendar.css'
// Dan wrapper class .custom-calendar-wrapper di globals.css
```
</details>

<details>
<summary><strong>❌ Font tidak load / fallback ke system font</strong></summary>

**Penyebab:** File `.woff2` tidak ada di `app/fonts/` atau path salah di `layout.tsx`.

**Solusi:**
```bash
ls app/fonts/
# Harus ada: Fraunces-Variable.woff2, Archivo-Variable.woff2, IBMPlexMono-*.woff2
```
</details>

<details>
<summary><strong>❌ Admin login gagal / "Password salah"</strong></summary>

**Penyebab:** `ADMIN_PASSWORD` di `.env.local` tidak match dengan yang diketik, atau variabel tidak terbaca.

**Solusi:**
```bash
# Cek .env.local
cat .env.local | grep ADMIN_PASSWORD
# Default hardcoded di admin/page.tsx: "adminbem2026" atau "admin"
```
</details>

<details>
<summary><strong>❌ Data tidak muncul di Berita / Kalender (kosong)</strong></summary>

**Penyebab:** Tabel `berita` / `kegiatan_ormawa` belum dibuat di Turso, atau koneksi gagal.

**Solusi:**
```bash
# Jalankan migrasi (pastikan env sudah benar)
node migrate.js       # untuk ormawa & kegiatan
node migrate_berita.js # untuk berita
# Atau jalankan SQL di Turso Web Shell (docs/turso_schema.sql, docs/berita_schema.sql)
```
</details>

<details>
<summary><strong>❌ Animasi Lenis / Framer Motion error di build</strong></summary>

**Penyebab:** `lenis` atau `framer-motion` butuh `'use client'` di component yang pakai.

**Solusi:**
```tsx
// Pastikan component yang pakai useLenis / motion.div punya:
'use client'
```
</details>

---

## 📦 Tech Stack

| Layer | Tech | Versi |
|-------|------|-------|
| Framework | Next.js | 16.3.6 (App Router) |
| Language | TypeScript | 5.x |
| UI Library | React | 19.2.8 |
| Styling | Tailwind CSS | 4.3.5 (via PostCSS) |
| Database | Turso (libSQL) | @libsql/client 0.18 |
| Animation | Framer Motion | 15.0.3 |
| Smooth Scroll | Lenis | 1.3.32 |
| Calendar | React Calendar | 6.0.1 |
| Toast/Notif | Sonner | 2.0.8 |
| Theming | next-themes | 0.4.6 |
| Icons | Lucide React (via UI components) | - |
| Fonts | Self-hosted Variable Fonts | Fraunces, Archivo, IBM Plex Mono |
| Linting | ESLint | 9.x (flat config) |
| Deploy Target | Static Export (`out/`) | Cloudflare Pages ready |

---

## 📄 License & Copyright

**MIT License** — bebas dipakai, dimodifikasi, & didistribusikan.  
Kecuali aset branding khusus (logo BEM UNARA, foto pengurus) yang hak ciptanya milik **BEM UNARA / Universitas Nusantara**.

```
Copyright (c) 2026 Arfa Muhammad Fadhillah
```

---

<p align="center">
  <img src="public/logo/logobem.png" alt="BEM UNARA" width="80" height="80">
</p>

<p align="center">
  Made by <strong>Arfa</strong> with ❤️
</p>