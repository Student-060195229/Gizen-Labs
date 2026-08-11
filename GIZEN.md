# Gizen Labs — Software & Web Development Studio

## 📌 Ringkasan Perusahaan
**Gizen Labs** adalah studio pengembang perangkat lunak independen yang berfokus pada pembuatan **website profil usaha**, **landing page conversion-oriented**, **aplikasi web kustom**, serta **dashboard visualisasi data**. Kami membantu UMKM, bisnis lokal, institusi, dan profesional membangun kehadiran digital yang terstruktur, cepat, responsif, berkinerja tinggi, dan ramah SEO.

---

## 🏢 Detail Informasi Bisnis
- **Nama Studio**: Gizen Labs
- **Tagline**: Pengembangan Website & Aplikasi Web Terstruktur.
- **Lokasi**: Pucanganom, Kebonsari, Madiun, Jawa Timur, Indonesia
- **Kontak WhatsApp**: [082337729193](https://wa.me/6282337729193) (+62 823-3772-9193)
- **Email Resmi**: `admin.gizen@gmail.com` / `admin@gizen.web.id`
- **Portofolio & Layanan**:
  - Website Profil Usaha & Company Profile
  - Landing Page Produk & Layanan
  - Web Application & Internal Portal
  - Custom Data Analytics & Management Dashboard

---

## 🛠️ Arsitektur & Spesifikasi Teknologi
Aplikasi web Gizen Labs dibangun menggunakan arsitektur modern berkinerja tinggi:

1. **Framework & Runtime**:
   - **React 18** + **TypeScript**
   - **Vite** (Build Tool & Dev Server)
   - **React Router DOM v6** (SPA Routing)

2. **Styling & Antarmuka**:
   - **Tailwind CSS v4** (Utility-First Styling)
   - **Lucide React** (Modern Vector Icons)
   - Font Pairing: *Plus Jakarta Sans* & *Playfair Display* / *Space Grotesk*

3. **SEO & Skema Metadata**:
   - Dynamic Open Graph & Meta Tags (`SEO.tsx`)
   - Interactive FAQ Accordion dengan Injeksi Otomatis `FAQPage` JSON-LD Schema
   - Mobile-Friendly & Performance-Optimized Asset Loading

4. **Konektivitas & Integrasi**:
   - Direct WhatsApp Deep-Linking Engine (`getWhatsAppUrl`)
   - Direct E-mail Protocol Generator (`mailto:`)
   - Google Tag Manager & Google Analytics Ready

---

## 📂 Struktur Direktori Proyek
```text
/
├── GIZEN.md                    # Dokumentasi utama Gizen Labs
├── index.html                  # Entry point HTML & Meta SEO
├── package.json                # Dependensi & NPM Scripts
├── src/
│   ├── main.tsx                # Entry point React DOM
│   ├── App.tsx                 # Root Router & Layout Container
│   ├── types.ts                # TypeScript interfaces & type declarations
│   ├── data/
│   │   └── gizenData.ts        # Database konfigurasional & konten utama
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.tsx          # Bilah navigasi responsif
│   │   ├── Footer.tsx          # Footer & quick links
│   │   ├── Hero.tsx            # Hero banner & value proposition
│   │   ├── FaqAccordion.tsx    # Accordion FAQ & Dynamic JSON-LD engine
│   │   ├── SEO.tsx             # Pengelola meta tags & structured data
│   │   ├── ContactModal.tsx    # Modal estimasi & pemesanan proyek
│   │   └── ...
│   └── pages/                  # Halaman utama aplikasi (SPA)
│       ├── HomePage.tsx        # Halaman Beranda
│       ├── ServicesPage.tsx    # Halaman Layanan & Paket
│       ├── PortfolioPage.tsx   # Halaman Portofolio Proyek
│       ├── ProcessPage.tsx     # Halaman Alur Kerja
│       ├── WhyUsPage.tsx       # Halaman Keunggulan
│       ├── FaqPage.tsx         # Halaman Pertanyaan Umum (FAQ)
│       ├── ContactPage.tsx     # Halaman Hubungi Kami
│       └── ConsultationPage.tsx # Halaman Form Konsultasi Proyek
```

---

## 💡 Fitur Utama Aplikasi Web
1. **Interactive Consultation & Project Estimation**: Formulir pemesanan dengan kalkulasi estimasi kebutuhan proyek, pemilihan skala anggaran, dan pengiriman draf pemesanan langsung ke WhatsApp atau Email.
2. **Dynamic FAQ & Schema Engine**: Sistem accordion FAQ pencarian kata kunci interaktif yang secara otomatis membuat dan memperbarui *Schema.org JSON-LD* di dalam `<head>` dokumen secara real-time.
3. **Accessibility & Responsive First**: Memenuhi standar aksesibilitas keyboard (ARIA attributes), penanganan *Escape key* pada modal, serta penguncian *scroll* tubuh saat dialog aktif.
4. **Clean Code & Zero Linter Error**: Dipelihara dengan standar TypeScript ketat, tanpa error kompilasi, serta performa *bundle* yang sangat teroptimasi.

---

© 2026 Gizen Labs. All Rights Reserved.
