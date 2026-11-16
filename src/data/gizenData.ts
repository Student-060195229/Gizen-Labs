import {
  NavItem,
  BusinessProblem,
  CoreServiceItem,
  SupportingServiceItem,
  DeliveryModel,
  TechCategory,
  TransparencyCostItem,
  CaseStudyItem,
  ProcessStep,
  WhyUsPillar,
  TargetClientGroup,
  InsightCategory,
  FaqItem,
} from '../types';
import { VISUAL_ASSETS } from '../assets/visuals';

export const COMPANY_DETAILS = {
  name: 'Gizen Labs',
  category: 'Mitra Solusi AI & Bisnis',
  tagline: 'Jadikan AI Bekerja untuk Bisnis Anda.',
  heroSubcopy:
    'Kami membantu pemilik bisnis menerapkan AI, mengelola pemasaran dan iklan, serta mengatur hubungan dengan pelanggan agar bisnis berjalan lebih efektif.',
  positioning:
    'Kami membantu pemilik bisnis menerapkan AI, mengelola pemasaran dan iklan, serta mengatur hubungan dengan pelanggan agar bisnis berjalan lebih efektif.',
  partnerRoleStatement:
    'Gizen Labs bukan sekadar penjual software atau tools AI. Kami berperan sebagai mitra konsultasi dan implementasi yang membantu bisnis memahami teknologi, menentukan tools yang sesuai, menghubungkan berbagai aplikasi, serta mengevaluasi hasil penerapannya secara berkelanjutan.',
  logoDriveLink:
    'https://drive.google.com/file/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG/view?usp=drivesdk',
  logoDirectUrl:
    'https://lh3.googleusercontent.com/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG',
  whatsappLink:
    'https://wa.me/6282337729193?text=Assalamualaikum%20Gizen%20Labs%2C%20saya%20ingin%20menjadwalkan%20konsultasi%20solusi%20AI%20dan%20bisnis.',
  whatsappDirectLink: 'https://wa.me/6282337729193',
  whatsappDisplay: '082337729193',
  whatsappNumber: '6282337729193',
  phoneDisplay: '082337729193',
  formattedPhone: '+62 823-3772-9193',
  email: 'admin.gizen@gmail.com',
  secondaryEmail: 'admin@gizen.web.id',
  emails: ['admin.gizen@gmail.com', 'admin@gizen.web.id'],
  address: 'Pucanganom, Kebonsari, Madiun, Jawa Timur, Indonesia',
  serviceHours: 'Senin – Sabtu · 08:00 – 20:00 WIB',
  remoteNote: 'Melayani konsultasi dan implementasi secara remote untuk bisnis di seluruh Indonesia.',
  domain: 'https://gizen.web.id',
  locationCoordinates: {
    city: 'Madiun',
    province: 'Jawa Timur',
    country: 'Indonesia',
  },
};

export const getWhatsAppUrl = (text?: string): string => {
  const number = '6282337729193';
  if (!text) {
    const defaultMsg =
      'Assalamualaikum Gizen Labs, saya ingin menjadwalkan konsultasi solusi AI dan bisnis.';
    return `https://wa.me/${number}?text=${encodeURIComponent(defaultMsg)}`;
  }

  let formattedText = text.trim();
  if (!formattedText.toLowerCase().startsWith('assalamualaikum')) {
    formattedText = `Assalamualaikum Gizen Labs,\n\n${formattedText}`;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(formattedText)}`;
};

export const NAVIGATION_LINKS: NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Solusi', href: '/solutions' },
  { label: 'Studi Kasus', href: '/case-studies' },
  { label: 'Cara Kerja', href: '/how-we-work' },
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Wawasan', href: '/insights' },
  { label: 'Kontak', href: '/contact' },
];

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    id: 'manual-work',
    number: '01',
    title: 'Terlalu Banyak Pekerjaan Manual',
    description:
      'Pekerjaan administratif, rekap data, pemrosesan dokumen, dan input berulang menghabiskan waktu produktif pemilik bisnis dan tim setiap hari.',
    impact: 'Beban kerja operasional tinggi dan rawan kesalahan pencatatan.',
    recommendedSolution: 'Otomatisasi AI & Integrasi Sistem',
    solutionId: 'ai-automation-integration',
  },
  {
    id: 'marketing-time',
    number: '02',
    title: 'Pemasaran Menyita Terlalu Banyak Waktu',
    description:
      'Pemilik usaha kesulitan membagi waktu untuk menyusun konten pemasaran, menjaga konsistensi media sosial, sekaligus mengelola kampanye iklan.',
    impact: 'Aktivitas pemasaran terhenti saat operasional bisnis sedang sibuk.',
    recommendedSolution: 'Pemasaran Digital & Operasional Iklan',
    solutionId: 'digital-marketing-growth-operations',
  },
  {
    id: 'missed-followups',
    number: '03',
    title: 'Tindak Lanjut Pelanggan Sering Terlewat',
    description:
      'Banyak pertanyaan calon pelanggan masuk dari berbagai kanal, namun tidak terdokumentasi atau terlambat ditindaklanjuti karena belum ada sistem CRM.',
    impact: 'Peluang penjualan hilang sebelum sempat diproses tim.',
    recommendedSolution: 'Solusi CRM & Hubungan Pelanggan',
    solutionId: 'crm-customer-relationship-solutions',
  },
  {
    id: 'disorganized-data',
    number: '04',
    title: 'Data Bisnis Belum Terpusat & Rapi',
    description:
      'Data pelanggan, riwayat transaksi, dan laporan penjualan tersebar di berbagai file, chat, dan spreadsheet yang tidak saling terhubung.',
    impact: 'Sulit membaca performa usaha dan mengambil keputusan dengan cepat.',
    recommendedSolution: 'Otomatisasi AI & Solusi CRM',
    solutionId: 'crm-customer-relationship-solutions',
  },
  {
    id: 'ai-implementation-gap',
    number: '05',
    title: 'Tools AI Sulit Diterapkan Sendiri',
    description:
      'Banyak pilihan tools AI di pasar, namun membingungkan untuk memilih yang tepat guna dan sulit mengintegrasikannya ke alur kerja bisnis tanpa tenaga khusus.',
    impact: 'Berlangganan berbagai tools tanpa dampak nyata pada efisiensi kerja.',
    recommendedSolution: 'Konsultasi AI & Strategi Bisnis',
    solutionId: 'ai-consulting-business-strategy',
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'ai-consulting-business-strategy',
    number: '01',
    title: 'Konsultasi AI & Strategi Bisnis',
    subtitle: 'Pahami & Rencanakan',
    shortDescription:
      'Membantu bisnis memahami peluang penggunaan Artificial Intelligence dan menentukan strategi implementasi berdasarkan kebutuhan, proses kerja, dan kapasitas bisnis.',
    fullDescription:
      'Layanan konsultasi strategis untuk pemilik usaha dan tim manajemen yang ingin memanfaatkan AI secara realistis tanpa pemborosan. Kami memetakan alur kerja yang ada, mengevaluasi kesiapan tim serta data, memilih tools yang sesuai anggaran, dan menyusun peta jalan penerapan bertahap.',
    customerProblems: [
      'Bingung menentukan tools AI yang benar-benar relevan untuk jenis usaha',
      'Khawatir berinvestasi pada software yang akhirnya tidak terpakai oleh tim',
      'Belum memiliki peta jalan yang jelas untuk mulai mengadopsi AI',
    ],
    solutionApproach:
      'Kami memulai dari audit proses bisnis harian, bukan dari tren teknologi. Rekomendasi disusun berdasarkan prioritas dampak operasional, kemudahan adopsi tim, dan transparansi biaya.',
    capabilities: [
      'Penilaian Kesiapan AI (AI Readiness)',
      'Analisis Proses Bisnis Harian',
      'Pemetaan Peluang Efisiensi AI',
      'Pemilihan Tools AI yang Tepat',
      'Peta Jalan Adopsi AI Bertahap',
      'Strategi Penerapan AI untuk Bisnis',
      'Konsultasi Produktivitas Tim',
      'Pelatihan & Pendampingan Tim',
    ],
    deliverables: [
      'Dokumen Evaluasi Bisnis',
      'Peta Peluang Implementasi AI',
      'Rekomendasi Arsitektur Teknologi',
      'Rekomendasi Pemilihan Tools',
      'Peta Jalan Implementasi Bertahap',
      'Estimasi Biaya & Tahapan Pengerjaan',
    ],
    deliveryModes: ['Konsultasi'],
    icon: 'Compass',
  },
  {
    id: 'ai-automation-integration',
    number: '02',
    title: 'Otomatisasi AI & Integrasi Sistem',
    subtitle: 'Otomatiskan & Hubungkan',
    shortDescription:
      'Membantu bisnis mengurangi pekerjaan manual dan meningkatkan efisiensi melalui otomatisasi alur kerja serta integrasi antar aplikasi berbasis AI.',
    fullDescription:
      'Kami merancang dan menghubungkan berbagai aplikasi yang sudah digunakan bisnis Anda (mulai dari email, formulir, spreadsheet, dokumen, hingga sistem internal) dengan dukungan AI untuk pemrosesan data, pelaporan otomatis, dan komunikasi pelanggan yang lebih responsif.',
    customerProblems: [
      'Terlalu banyak pekerjaan input data berulang antar file dan aplikasi',
      'Pembuatan laporan operasional dan rekap dokumen memakan waktu lama',
      'Aplikasi bisnis berjalan terpisah sehingga alur informasi sering terhambat',
    ],
    solutionApproach:
      'Menyusun diagram alur kerja terlebih dahulu, lalu mengonfigurasi otomatisasi menggunakan platform integrasi yang sesuai (seperti Make, Zapier, n8n, atau API kustom) disertai pengujian dan panduan pengguna.',
    capabilities: [
      'Otomatisasi Alur Kerja Harian',
      'Implementasi Asisten Kerja AI',
      'Otomatisasi Pemrosesan Dokumen',
      'Pembuatan Laporan Otomatis',
      'Integrasi Antar Aplikasi Bisnis',
      'Otomatisasi Komunikasi Pelanggan',
      'Pengolahan Data Terstruktur',
      'Alur Kerja Internal Perusahaan',
    ],
    deliverables: [
      'Diagram Alur Kerja (Workflow)',
      'Konfigurasi Skenario Otomatisasi',
      'Integrasi Antar Aplikasi Aktif',
      'Dokumentasi Sistem Teknis',
      'Laporan Uji & Validasi Alur',
      'Panduan Penggunaan untuk Tim',
    ],
    deliveryModes: ['Konsultasi', 'Implementasi', 'Layanan Terkelola'],
    icon: 'Workflow',
  },
  {
    id: 'digital-marketing-growth-operations',
    number: '03',
    title: 'Pemasaran Digital & Operasional Iklan',
    subtitle: 'Rencanakan, Jalankan & Evaluasi',
    shortDescription:
      'Membantu bisnis merencanakan, menjalankan, dan mengevaluasi aktivitas pemasaran digital dan iklan dengan dukungan AI serta sistem yang terstruktur.',
    fullDescription:
      'Solusi menyeluruh bagi pemilik bisnis yang tidak memiliki waktu atau tim khusus untuk mengelola pemasaran dan iklan digital. Kami memadukan strategi pemasaran terstruktur, produksi materi konten berbantuan AI, pengelolaan iklan berbayar, dan pelaporan kinerja yang transparan.',
    customerProblems: [
      'Tidak memiliki waktu menyusun konten dan mengelola media sosial secara konsisten',
      'Kesulitan mengatur dan mengevaluasi iklan Meta Ads maupun Google Ads',
      'Aktivitas marketing belum terukur dan belum terhubung ke alur penjualan',
    ],
    solutionApproach:
      'Menyusun kalender konten dan struktur kampanye yang selaras dengan target pasar, memanfaatkan AI untuk mempercepat penyusunan materi sesuai panduan merek, lalu mengevaluasi metrik kampanye secara berkala.',
    capabilities: [
      'Strategi Pemasaran Digital',
      'Produksi Konten Berbantuan AI',
      'Pengelolaan Media Sosial',
      'Pengelolaan Iklan Meta Ads',
      'Pengelolaan Iklan Google Ads',
      'Perencanaan Kampanye Pemasaran',
      'Analisis Performa Pemasaran',
      'Otomatisasi Alur Kerja Pemasaran',
    ],
    deliverables: [
      'Dokumen Strategi Pemasaran',
      'Kalender Konten Terjadwal',
      'Pengaturan & Struktur Kampanye Iklan',
      'Materi Konten Sesuai Ruang Lingkup',
      'Laporan Performa Iklan Berkala',
      'Rekomendasi Optimasi Kampanye',
    ],
    deliveryModes: ['Konsultasi', 'Implementasi', 'Layanan Terkelola'],
    commercialNote:
      'Biaya jasa layanan Gizen Labs dipisahkan secara jelas dari anggaran iklan (biaya iklan Meta Ads / Google Ads) yang dibayarkan langsung oleh pelanggan ke platform iklan.',
    icon: 'TrendingUp',
  },
  {
    id: 'crm-customer-relationship-solutions',
    number: '04',
    title: 'Solusi CRM & Hubungan Pelanggan',
    subtitle: 'Rapikan & Pertahankan',
    shortDescription:
      'Membantu bisnis mengatur database pelanggan, melacak proses penjualan, dan menjaga tindak lanjut komunikasi menggunakan sistem CRM serta otomatisasi.',
    fullDescription:
      'Banyak peluang penjualan terlewat hanya karena pencatatan calon pelanggan masih tersebar di chat pribadi atau spreadsheet. Kami membantu memilih, mengonfigurasi, dan mengotomatisasi sistem CRM agar seluruh tim memiliki visibilitas penuh terhadap pipeline penjualan dan riwayat hubungan pelanggan.',
    customerProblems: [
      'Calon pelanggan yang sudah bertanya sering lupa ditindaklanjuti',
      'Data pelanggan tidak terorganisasi dan sulit disegmentasi untuk penawaran ulang',
      'Belum ada visibilitas tahapan penjualan dari prospek masuk hingga transaksi',
    ],
    solutionApproach:
      'Merancang struktur data pelanggan dan tahapan pipeline sesuai proses penjualan aktual bisnis Anda, kemudian mengonfigurasi CRM serta otomatisasi pengingat tindak lanjut tanpa membebani tim operasional.',
    capabilities: [
      'Konsultasi Pemilihan Sistem CRM',
      'Pengaturan & Konfigurasi CRM',
      'Manajemen Database Pelanggan',
      'Pengelolaan Prospek (Leads)',
      'Penyusunan Sales Pipeline',
      'Otomatisasi Tindak Lanjut Pelanggan',
      'Segmentasi Basis Pelanggan',
      'Ringkasan Pelanggan Berbantuan AI',
    ],
    deliverables: [
      'Konfigurasi Sistem CRM Aktif',
      'Struktur Data & Atribut Pelanggan',
      'Tahapan Sales Pipeline Siap Pakai',
      'Alur Otomatisasi Tindak Lanjut',
      'Dashboard Pelaporan Jika Diperlukan',
      'Dokumentasi Penggunaan untuk Tim',
    ],
    deliveryModes: ['Konsultasi', 'Implementasi', 'Layanan Terkelola'],
    icon: 'Users',
  },
];

export const SUPPORTING_SERVICES: SupportingServiceItem[] = [
  {
    id: 'ai-training-enablement',
    title: 'Pelatihan & Pendampingan AI',
    description:
      'Sesi pelatihan terstruktur untuk membantu pemilik bisnis dan tim menggunakan tools AI secara aman dan produktif dalam pekerjaan harian.',
    whenRelevant: 'Ditawarkan saat tim membutuhkan peningkatan kapabilitas adopsi AI internal.',
    icon: 'GraduationCap',
  },
  {
    id: 'data-processing-reporting',
    title: 'Pengolahan Data & Pelaporan',
    description:
      'Penataan data operasional dan penyusunan dashboard pelaporan agar manajemen lebih mudah memantau kinerja bisnis.',
    whenRelevant: 'Ditawarkan saat data bisnis perlu dirapikan sebagai fondasi otomatisasi atau CRM.',
    icon: 'BarChart3',
  },
  {
    id: 'ai-personal-productivity',
    title: 'Produktivitas AI Personal',
    description:
      'Pendampingan individu profesional dalam menyusun alur kerja pribadi berbasis AI untuk riset, penulisan, dan pengelolaan tugas.',
    whenRelevant: 'Relevan bagi konsultan, manajer, atau praktisi independen.',
    icon: 'Sparkles',
  },
  {
    id: 'website-landing-page-development',
    title: 'Pembuatan Website & Landing Page',
    description:
      'Pengembangan website profil atau landing page kampanye yang terhubung dengan alur pengumpulan prospek, formulir, dan CRM.',
    whenRelevant: 'Ditawarkan sebagai fondasi digital pendukung ketika bisnis belum memiliki titik konversi web yang memadai.',
    icon: 'Globe',
  },
  {
    id: 'custom-digital-tools',
    title: 'Alat Digital & Aplikasi Kustom',
    description:
      'Pembuatan aplikasi web atau perangkat lunak internal khusus ketika kebutuhan alur kerja tidak dapat dipenuhi oleh software siap pakai.',
    whenRelevant: 'Ditawarkan hanya apabila evaluasi konsultasi menunjukkan perlunya sistem kustom.',
    icon: 'Code2',
  },
];

export const DELIVERY_MODELS: DeliveryModel[] = [
  {
    id: 'consulting',
    code: 'A',
    name: 'Konsultasi',
    subtitle: 'Pahami Masalah & Rancang Strategi',
    description:
      'Gizen Labs membantu pemilik bisnis memahami hambatan operasional, mengevaluasi kesiapan teknologi, dan menyusun rekomendasi solusi yang objektif sebelum investasi implementasi.',
    engagementBasis: 'Sesi konsultasi & penyusunan evaluasi satu kali atau bertahap.',
    examples: [
      'Konsultasi Strategi AI',
      'Evaluasi Proses Bisnis',
      'Pemilihan Platform & Tools',
      'Peta Jalan Adopsi AI',
    ],
    icon: 'Compass',
  },
  {
    id: 'implementation',
    code: 'B',
    name: 'Implementasi',
    subtitle: 'Bangun & Hubungkan Sistem',
    description:
      'Gizen Labs mengonfigurasi, mengintegrasikan, dan menerapkan solusi yang telah disepakati hingga siap digunakan oleh tim bisnis Anda lengkap dengan dokumentasi dan pelatihan dasar.',
    engagementBasis: 'Proyek implementasi berbasis ruang lingkup dan hasil kerja yang disepakati.',
    examples: [
      'Penerapan Alur Kerja AI',
      'Otomatisasi Proses Bisnis',
      'Pengaturan CRM & Sales Pipeline',
      'Pengaturan Sistem Pemasaran & Iklan',
      'Integrasi Antar Aplikasi Bisnis',
    ],
    icon: 'Layers',
  },
  {
    id: 'managed-services',
    code: 'C',
    name: 'Layanan Terkelola',
    subtitle: 'Kelola & Optimalkan Berkelanjutan',
    description:
      'Berbeda dari konsultasi satu kali, layanan ini merupakan pendampingan berkelanjutan berbasis kontrak untuk mengelola, memantau, dan mengoptimalkan sistem maupun operasional digital Anda.',
    engagementBasis: 'Kontrak pengelolaan operasional berkelanjutan (bulanan/berkala sesuai perjanjian).',
    examples: [
      'Pengelolaan Sistem CRM',
      'Operasional Pemasaran Digital',
      'Optimasi Kampanye Iklan Berjalan',
      'Pemantauan Sistem Otomatisasi',
      'Pelaporan Performa Berkala',
    ],
    icon: 'RefreshCw',
  },
];

export const TECH_ECOSYSTEM_CATEGORIES: TechCategory[] = [
  {
    id: 'ai',
    category: 'Platform & Model AI',
    icon: 'BrainCircuit',
    summary:
      'Model bahasa dan asisten AI yang dapat dievaluasi untuk penulisan, analisis dokumen, ringkasan informasi, dan asisten kerja internal.',
    tools: [
      {
        name: 'ChatGPT',
        role: 'Workspace & API AI',
        description: 'Digunakan untuk asisten produktivitas tim, penyusunan draf konten, serta pemrosesan teks terstruktur.',
      },
      {
        name: 'Claude',
        role: 'AI Analisis & Dokumen',
        description: 'Pertimbangan kuat untuk analisis dokumen panjang, penyusunan SOP bisnis, dan asisten kerja analitis.',
      },
      {
        name: 'Gemini',
        role: 'AI Multimodal & Workspace',
        description: 'Integrasi fleksibel untuk pengolahan data multimodal, produktivitas dokumen, dan layanan API.',
      },
    ],
  },
  {
    id: 'automation',
    category: 'Otomatisasi Alur Kerja',
    icon: 'Workflow',
    summary:
      'Platform penghubung antar aplikasi untuk mengotomatisasi perpindahan data, notifikasi, dan pemicu tugas tanpa ketergantungan manual.',
    tools: [
      {
        name: 'Make',
        role: 'Pembuat Skenario Visual',
        description: 'Cocok untuk membangun alur kerja multi-langkah dengan visualisasi skenario yang mudah diaudit.',
      },
      {
        name: 'Zapier',
        role: 'Penghubung Antar Aplikasi',
        description: 'Menyediakan ribuan konektor aplikasi SaaS bisnis siap pakai untuk otomatisasi cepat.',
      },
      {
        name: 'n8n',
        role: 'Mesin Alur Kerja Fleksibel',
        description: 'Alternatif otomatisasi alur kerja yang fleksibel untuk skenario integrasi AI dan kontrol data lebih mendalam.',
      },
    ],
  },
  {
    id: 'crm',
    category: 'CRM & Data Pelanggan',
    icon: 'Users',
    summary:
      'Sistem pengelolaan kontak, riwayat komunikasi, dan sales pipeline agar tidak ada prospek yang terlewat.',
    tools: [
      {
        name: 'HubSpot',
        role: 'Platform CRM & Pipeline',
        description: 'Pengelolaan database kontak, pelacakan alur penjualan, dan integrasi formulir pemasaran.',
      },
      {
        name: 'Zoho CRM',
        role: 'CRM Bisnis Terstruktur',
        description: 'Opsi CRM terstruktur untuk pengelolaan prospek, segmentasi pelanggan, dan otomatisasi tindak lanjut.',
      },
    ],
  },
  {
    id: 'marketing',
    category: 'Pemasaran & Iklan Digital',
    icon: 'Target',
    summary:
      'Kanal akuisisi berbayar dan sistem komunikasi pemasaran terarah yang dapat diintegrasikan dengan pelacakan konversi.',
    tools: [
      {
        name: 'Meta Ads',
        role: 'Iklan Media Sosial',
        description: 'Pengelolaan kampanye iklan Facebook & Instagram yang terarah ke formulir prospek atau WhatsApp.',
      },
      {
        name: 'Google Ads',
        role: 'Iklan Pencarian Google',
        description: 'Kampanye pencarian Google untuk menjangkau calon pelanggan yang aktif mencari solusi bisnis Anda.',
      },
      {
        name: 'Brevo',
        role: 'Otomatisasi Email & Kampanye',
        description: 'Pengiriman email pemasaran tersegmentasi dan otomatisasi tindak lanjut komunikasi pelanggan.',
      },
    ],
  },
  {
    id: 'analytics',
    category: 'Analitik & Pelaporan',
    icon: 'BarChart3',
    summary:
      'Perangkat pemantauan trafik, atribusi pemasaran, dan penyajian laporan kinerja bisnis yang mudah dibaca.',
    tools: [
      {
        name: 'Google Analytics',
        role: 'Pelacakan Web & Konversi',
        description: 'Mengukur sumber kunjungan, perilaku pengguna, serta konversi dari kampanye pemasaran.',
      },
      {
        name: 'Looker Studio',
        role: 'Laporan Visual Eksekutif',
        description: 'Menyatukan data pemasaran dan operasional ke dalam laporan visual yang ringkas bagi pemilik bisnis.',
      },
    ],
  },
];

export const THIRD_PARTY_COST_POLICY: TransparencyCostItem[] = [
  {
    id: 'service-fee',
    label: 'Biaya Jasa Konsultasi',
    paidTo: 'Gizen Labs',
    description: 'Biaya jasa konsultasi, analisis proses bisnis, perancangan strategi, dan penyusunan peta jalan implementasi.',
  },
  {
    id: 'implementation-fee',
    label: 'Biaya Implementasi Sistem',
    paidTo: 'Gizen Labs',
    description: 'Biaya pengerjaan teknis untuk konfigurasi CRM, pembangunan alur otomatisasi, integrasi API, dan dokumentasi.',
  },
  {
    id: 'ongoing-management-fee',
    label: 'Biaya Pengelolaan Berkelanjutan',
    paidTo: 'Gizen Labs (Opsional / Kontrak)',
    description: 'Biaya pengelolaan berkelanjutan untuk Layanan Terkelola seperti operasional iklan, pemantauan otomatisasi, dan manajemen CRM.',
  },
  {
    id: 'third-party-subscription',
    label: 'Biaya Langganan Software Pihak Ketiga',
    paidTo: 'Vendor Software (Akun Pelanggan)',
    description: 'Biaya berlangganan platform pihak ketiga seperti langganan AI, CRM, atau platform otomatisasi dibayarkan sesuai paket vendor pilihan Anda.',
  },
  {
    id: 'api-usage',
    label: 'Biaya Pemakaian API AI',
    paidTo: 'Penyedia API AI',
    description: 'Biaya pemakaian token atau API AI yang bergantung pada volume penggunaan operasional bisnis Anda secara aktual.',
  },
  {
    id: 'ad-budget-hosting',
    label: 'Anggaran Iklan, Hosting & Domain',
    paidTo: 'Platform Iklan / Penyedia Layanan',
    description: 'Anggaran iklan (Meta Ads / Google Ads) serta biaya domain atau hosting tetap terpisah dan dimiliki atas nama akun bisnis Anda.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'ai-lead-routing-automation-concept',
    title: 'Alur Otomatisasi Kualifikasi Prospek & Pencatatan CRM',
    statusLabel: 'Proyek Konsep',
    isAiProject: true,
    category: 'Otomatisasi AI',
    clientContext: 'Model Arsitektur untuk Bisnis Jasa & UMKM B2B/B2C',
    overview:
      'Rancangan sistem terintegrasi yang menghubungkan formulir masuk dari website atau kanal pesan ke penyaringan awal berbantuan AI, pencatatan otomatis ke CRM, dan notifikasi tindak lanjut ke tim penjualan.',
    businessChallenge:
      'Pertanyaan calon pelanggan sering menumpuk di chat tanpa ringkasan kebutuhan, sehingga tim lambat merespons prospek yang siap bertransaksi.',
    proposedSolution:
      'Menghubungkan form masuk dengan skenario otomatisasi alur kerja untuk merangkum kebutuhan prospek menggunakan AI, mengategorikan urgensi, membuat kontak di CRM, dan menjadwalkan pengingat tindak lanjut.',
    techUsed: ['Make / n8n', 'AI Text Classification API', 'HubSpot / Zoho CRM', 'Webhook'],
    implementationProcess: [
      'Pemetaan sumber masuk prospek dan format data kebutuhan pelanggan',
      'Penyusunan instruksi klasifikasi AI dan struktur kolom CRM',
      'Konfigurasi skenario otomatisasi dan pengujian penanganan kendala',
      'Penyusunan dokumentasi dan panduan pemantauan untuk tim',
    ],
    deliverables: [
      'Diagram Arsitektur Alur Kerja',
      'Skenario Otomatisasi Terkonfigurasi',
      'Struktur Pipeline & Kolom CRM',
      'Panduan Operasional & Catatan Pengujian',
    ],
    results: [
      'Menghilangkan proses salin-tempel manual data calon pelanggan dari form ke daftar prospek',
      'Menstandarkan ringkasan kebutuhan awal sebelum tim menghubungi calon klien',
      'Memberikan visibilitas status tindak lanjut prospek dalam satu pipeline terstruktur',
    ],
    imageUrl: VISUAL_ASSETS.caseAiAutomation,
    featured: true,
  },
  {
    id: 'crm-sales-pipeline-demo',
    title: 'Sistem Pipeline Penjualan & Otomatisasi Tindak Lanjut Pelanggan',
    statusLabel: 'Demonstrasi Solusi',
    isAiProject: true,
    category: 'CRM & Sales Pipeline',
    clientContext: 'Demonstrasi Solusi untuk Bisnis Online & Usaha Lokal Berkembang',
    overview:
      'Demonstrasi konfigurasi CRM yang memusatkan database pelanggan, membagi tahapan penjualan secara visual, dan memicu pesan pengingat terjadwal ketika prospek belum merespons penawaran.',
    businessChallenge:
      'Data pelanggan tersebar di banyak lembar kerja terpisah dan riwayat komunikasi tidak tercatat saat staf berganti atau sedang sibuk.',
    proposedSolution:
      'Merancang struktur data pelanggan terpusat dengan tahapan pipeline (Baru, Diskusi, Penawaran, Disepakati) serta otomatisasi pengingat tindak lanjut berbasis status.',
    techUsed: ['Platform CRM', 'Otomatisasi Alur Kerja', 'Ringkasan AI', 'Brevo / Email'],
    implementationProcess: [
      'Audit tahapan penjualan dan kategori pelanggan yang dibutuhkan',
      'Standardisasi kolom data kontak dan riwayat interaksi',
      'Konfigurasi tahapan pipeline dan pemicu pengingat otomatis',
      'Simulasi alur transaksi dari prospek masuk hingga pasca-layanan',
    ],
    deliverables: [
      'Skema Struktur Data Pelanggan',
      'Konfigurasi Sales Pipeline',
      'Template Pesan & Alur Tindak Lanjut',
      'Dokumentasi Pengguna untuk Tim Penjualan',
    ],
    results: [
      'Seluruh riwayat prospek terdokumentasi terpusat dan mudah ditelusuri tim',
      'Mengurangi risiko prospek terlewat pada tahap penawaran aktif',
      'Memudahkan pemilik bisnis meninjau status penjualan harian tanpa rekap manual',
    ],
    imageUrl: VISUAL_ASSETS.caseCrmPipeline,
    featured: true,
  },
  {
    id: 'growth-ops-reporting-demo',
    title: 'Operasional Pemasaran Digital & Pelaporan Kinerja Iklan Terpadu',
    statusLabel: 'Demonstrasi Solusi',
    isAiProject: true,
    category: 'Operasional Pemasaran',
    clientContext: 'Demonstrasi Sistem untuk Usaha Ritel & Layanan Jasa',
    overview:
      'Kerangka kerja operasional pemasaran yang menggabungkan kalender konten berbantuan AI, struktur kampanye iklan Meta/Google Ads, dan dashboard laporan berkala untuk evaluasi anggaran iklan.',
    businessChallenge:
      'Pemilik usaha menjalankan iklan tanpa jadwal konten yang terstruktur dan kesulitan membaca efektivitas biaya iklan terhadap jumlah prospek yang masuk.',
    proposedSolution:
      'Menyusun kalender konten terencana, memanfaatkan AI untuk penyusunan variasi materi sesuai profil target audiens, serta menyatukan metrik iklan ke laporan visual Looker Studio.',
    techUsed: ['Meta Ads Manager', 'Google Ads', 'Alur Konten AI', 'Looker Studio', 'Google Analytics'],
    implementationProcess: [
      'Penetapan sasaran kampanye dan segmentasi audiens utama',
      'Penyusunan alur kerja pembuatan materi konten dan kalender publikasi',
      'Penghubungan pelacakan konversi ke halaman tujuan atau formulir',
      'Penyusunan template laporan performa mingguan atau bulanan',
    ],
    deliverables: [
      'Dokumen Ringkas Strategi Pemasaran',
      'Template Kalender Konten',
      'Struktur Pengaturan Kampanye Iklan',
      'Dashboard Laporan Kinerja',
    ],
    results: [
      'Proses perencanaan dan produksi materi konten menjadi lebih teratur setiap bulan',
      'Pemilik bisnis dapat membedakan biaya iklan dan hasil prospek secara transparan',
      'Evaluasi kampanye dilakukan berbasis data pelacakan, bukan perkiraan',
    ],
    imageUrl: VISUAL_ASSETS.caseGrowthOps,
    featured: true,
  },
  {
    id: 'web-dashboard-supporting-impl',
    title: 'Portal Web Operasional & Dashboard Visualisasi Data',
    statusLabel: 'Implementasi Digital Pendukung',
    isAiProject: false,
    category: 'Fondasi Web & Sistem',
    clientContext: 'Pengalaman Implementasi Pendukung: Sistem Web & Pelaporan Internal',
    overview:
      'Pengembangan aplikasi portal web kustom dan dashboard analitik interaktif (dibangun tanpa klaim fitur AI) sebagai fondasi pencatatan operasional dan penyajian data internal yang terpusat.',
    businessChallenge:
      'Pencatatan data operasional dan permohonan dokumen pada lembar kerja terpisah menyulitkan rekapitulasi rutin dan akses informasi oleh tim manajemen.',
    proposedSolution:
      'Membangun antarmuka portal web dengan formulir tervalidasi, pengelolaan hak akses pengguna, serta grafik ringkasan data operasional berbasis web.',
    techUsed: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
    implementationProcess: [
      'Pengumpulan spesifikasi alur formulir dan struktur data operasional',
      'Perancangan antarmuka web responsif untuk desktop maupun ponsel',
      'Pengembangan aplikasi frontend, backend API, dan komponen grafik',
      'Pengujian fungsional dan penyerahan akses penuh kode sumber',
    ],
    deliverables: [
      'Aplikasi Web & Dashboard Interaktif',
      'Kode Sumber Terstruktur (TypeScript)',
      'Panduan Penggunaan Sistem',
    ],
    results: [
      'Pencatatan data operasional terpusat dan lebih rapi dibandingkan lembar kerja terpisah',
      'Tim manajemen dapat membaca ringkasan grafik data secara langsung di peramban',
      'Fondasi sistem digital yang siap diintegrasikan dengan otomatisasi di tahap berikutnya',
    ],
    imageUrl: VISUAL_ASSETS.modernSystemsVisual,
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    stage: 'Penemuan Masalah',
    title: 'Memahami Konteks & Tantangan Bisnis',
    description:
      'Sesi diskusi awal untuk memahami model bisnis, target pasar, hambatan operasional harian, serta tools yang saat ini sudah digunakan.',
    deliverables: ['Ringkasan Kebutuhan Awal', 'Identifikasi Masalah Utama'],
    icon: 'Search',
  },
  {
    number: '02',
    stage: 'Evaluasi Bisnis',
    title: 'Evaluasi Proses Kerja & Kesiapan Teknologi',
    description:
      'Menilai alur kerja yang paling memakan waktu, kerapian data, serta kesiapan tim untuk menentukan area mana yang layak dibantu AI atau otomatisasi.',
    deliverables: ['Catatan Proses Bisnis', 'Pemetaan Peluang AI & Otomatisasi'],
    icon: 'Activity',
  },
  {
    number: '03',
    stage: 'Perancangan Solusi',
    title: 'Perancangan Solusi & Pemilihan Tools',
    description:
      'Merancang arsitektur solusi yang praktis dan bebas vendor, menyusun alur integrasi, serta memilih kombinasi software yang sesuai dengan anggaran bisnis.',
    deliverables: ['Rancangan Arsitektur Solusi', 'Rekomendasi Tools & Estimasi Kebutuhan'],
    icon: 'Layers',
  },
  {
    number: '04',
    stage: 'Proposal & Kesepakatan',
    title: 'Proposal, Ruang Lingkup & Transparansi Biaya',
    description:
      'Menyepakati rincian pekerjaan, hasil kerja, jadwal pengerjaan, pembagian biaya jasa dengan biaya software pihak ketiga, serta kepemilikan akun dan data.',
    deliverables: ['Proposal Ruang Lingkup Kerja', 'Jadwal & Kesepakatan Biaya Transparan'],
    icon: 'FileText',
  },
  {
    number: '05',
    stage: 'Implementasi',
    title: 'Konfigurasi, Integrasi & Pengujian',
    description:
      'Membangun dan mengonfigurasi sistem (mulai dari otomatisasi alur kerja, pengaturan CRM, hingga persiapan kampanye digital) yang diikuti pengujian menyeluruh.',
    deliverables: ['Sistem Terkonfigurasi', 'Hasil Uji Validasi & Dokumentasi'],
    icon: 'Workflow',
  },
  {
    number: '06',
    stage: 'Pelatihan & Serah Terima',
    title: 'Pelatihan Tim & Penyerahan Akses',
    description:
      'Membimbing pemilik bisnis dan tim menggunakan sistem yang telah dibangun, disertai penyerahan panduan operasional serta akses akun penuh.',
    deliverables: ['Sesi Pelatihan Tim', 'Panduan Pengguna & Akses Akun Penuh'],
    icon: 'GraduationCap',
  },
  {
    number: '07',
    stage: 'Pemantauan & Optimasi',
    title: 'Pemantauan & Optimasi Berkelanjutan',
    description:
      'Evaluasi performa sistem, penyesuaian kampanye pemasaran dan iklan, atau pemeliharaan otomatisasi secara berkala bagi klien yang memilih model Layanan Terkelola.',
    deliverables: ['Laporan Evaluasi Berkala', 'Rekomendasi Optimasi Lanjutan'],
    icon: 'RefreshCw',
  },
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'business-first',
    number: '01',
    title: 'Berbasis Kebutuhan Bisnis',
    description:
      'Setiap rekomendasi selalu dimulai dari masalah operasional dan tujuan bisnis Anda, bukan memaksakan teknologi yang tidak relevan.',
    highlight: 'Mulai dari Masalah Bisnis',
    icon: 'Target',
  },
  {
    id: 'practical-implementation',
    number: '02',
    title: 'Implementasi Praktis',
    description:
      'Fokus pada solusi yang langsung dapat dipahami dan dijalankan oleh tim bisnis Anda dalam operasional sehari-hari.',
    highlight: 'Praktis & Siap Pakai',
    icon: 'CheckCircle2',
  },
  {
    id: 'flexible-tech',
    number: '03',
    title: 'Pilihan Teknologi Fleksibel',
    description:
      'Pendekatan bebas keterikatan vendor memastikan pemilihan tools AI, otomatisasi, dan CRM sesuai kebutuhan serta anggaran Anda.',
    highlight: 'Bebas Bias Vendor',
    icon: 'Shuffle',
  },
  {
    id: 'transparent-pricing',
    number: '04',
    title: 'Struktur Biaya Transparan',
    description:
      'Biaya jasa konsultasi, implementasi, dan pengelolaan dipisahkan secara jelas dari biaya langganan software maupun anggaran iklan Anda.',
    highlight: 'Pemisahan Biaya Jelas',
    icon: 'ShieldCheck',
  },
  {
    id: 'structured-delivery',
    number: '05',
    title: 'Pengerjaan Terstruktur',
    description:
      'Tahapan pengerjaan mulai dari penemuan masalah hingga pelatihan dan serah terima terdokumentasi dengan hasil kerja yang jelas.',
    highlight: '7 Tahap Terstruktur',
    icon: 'Layers',
  },
  {
    id: 'ongoing-optimization',
    number: '06',
    title: 'Optimasi Berkelanjutan',
    description:
      'Tersedia opsi Layanan Terkelola berbasis kontrak bagi bisnis yang membutuhkan pendampingan operasional dan optimasi berkelanjutan.',
    highlight: 'Pendampingan Berkelanjutan',
    icon: 'RefreshCw',
  },
];

export const ABOUT_PROFILE = {
  introduction:
    'Gizen Labs adalah mitra solusi AI dan teknologi bisnis yang berfokus membantu pemilik bisnis menerapkan AI, mengelola pemasaran dan iklan, serta mengatur hubungan dengan pelanggan agar bisnis berjalan lebih efektif.',
  mission:
    'Menjembatani kesenjangan antara pesatnya perkembangan teknologi AI dengan realitas kebutuhan operasional bisnis melalui konsultasi yang jujur, implementasi yang praktis, dan pendampingan yang dapat diandalkan.',
  approach:
    'Kami memandang teknologi sebagai alat bantu kerja, bukan tujuan akhir. Sebelum merekomendasikan tools atau membangun otomatisasi, kami memetakan alur kerja aktual bisnis Anda untuk memastikan solusi yang dipilih benar-benar mengurangi beban manual dan mudah dijalankan tim.',
  beliefs: [
    'Teknologi seharusnya menyederhanakan pekerjaan bisnis, bukan menambah kerumitan baru bagi pemilik usaha.',
    'Pemilihan tools AI dan software harus bebas dari bias vendor dan disesuaikan dengan skala serta anggaran bisnis.',
    'Pelanggan berhak memegang kendali dan kepemilikan penuh atas akun software, data pelanggan, serta anggaran iklan mereka sendiri.',
    'Transparansi ruang lingkup dan pemisahan biaya jauh lebih penting daripada janji hasil yang berlebihan.',
  ],
};

export const TARGET_CLIENTS: TargetClientGroup[] = [
  {
    id: 'umkm-local',
    name: 'UMKM & Usaha Lokal',
    segment: 'Utama',
    description:
      'Pemilik usaha yang ingin merapikan pencatatan pelanggan, mengurangi tugas admin manual, dan menjaga konsistensi pemasaran tanpa harus merekrut tim IT penuh waktu.',
    painPoints: [
      'Waktu habis untuk membalas pesan berulang dan merekap pesanan',
      'Belum memiliki pencatatan pelanggan dan tindak lanjut yang rapi',
    ],
    gizenSolution:
      'Konsultasi pemilihan tools hemat biaya, pengaturan CRM sederhana, serta otomatisasi alur kerja dasar.',
    icon: 'Store',
  },
  {
    id: 'online-ecommerce',
    name: 'Bisnis Online & E-Commerce',
    segment: 'Utama',
    description:
      'Bisnis penjualan daring yang membutuhkan integrasi alur pesanan, manajemen kampanye iklan terukur, dan komunikasi pelanggan yang lebih responsif.',
    painPoints: [
      'Kesulitan mengevaluasi efektivitas Meta Ads atau Google Ads dan produksi konten',
      'Prospek dari iklan belum tercatat otomatis ke daftar tindak lanjut',
    ],
    gizenSolution:
      'Operasional Pemasaran Digital terintegrasi dengan pelacakan konversi dan pipeline CRM.',
    icon: 'ShoppingBag',
  },
  {
    id: 'sme',
    name: 'Perusahaan Kecil & Menengah',
    segment: 'Utama',
    description:
      'Perusahaan berkembang dengan beberapa divisi yang membutuhkan sinkronisasi data antar aplikasi, pelaporan otomatis, dan adopsi AI terarah bagi tim.',
    painPoints: [
      'Data penjualan, operasional, dan pelaporan tersebar di banyak file terpisah',
      'Tim membutuhkan panduan jelas dalam memakai AI secara aman dan produktif',
    ],
    gizenSolution:
      'Evaluasi kesiapan AI, integrasi alur kerja lintas aplikasi, serta pelatihan dan pendampingan tim.',
    icon: 'Building2',
  },
  {
    id: 'service-business',
    name: 'Bisnis Jasa & Organisasi',
    segment: 'Utama',
    description:
      'Penyedia jasa profesional, klinik, lembaga pendidikan, atau organisasi yang bergantung pada manajemen prospek, penjadwalan, dan pemrosesan dokumen.',
    painPoints: [
      'Calon klien sering tertunda ditindaklanjuti karena proses administrasi masih manual',
      'Pemrosesan dokumen dan laporan berkala memakan banyak jam kerja staf',
    ],
    gizenSolution:
      'Pengaturan CRM & Sales Pipeline, otomatisasi pemrosesan dokumen, serta sistem komunikasi pelanggan.',
    icon: 'Briefcase',
  },
  {
    id: 'individual-professionals',
    name: 'Individu Profesional (Segmen Sekunder)',
    segment: 'Sekunder',
    description:
      'Profesional, konsultan, maupun pengelola usaha perseorangan yang membutuhkan konsultasi dan pelatihan penggunaan AI untuk meningkatkan produktivitas kerja pribadi.',
    painPoints: [
      'Bingung memanfaatkan AI secara terstruktur di luar sekadar tanya-jawab dasar',
      'Ingin membangun alur kerja riset, dokumentasi, dan komunikasi yang lebih cepat',
    ],
    gizenSolution:
      'Sesi konsultasi produktivitas AI dan pendampingan penyusunan alur kerja AI personal.',
    icon: 'UserCheck',
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    id: 'ai-for-business',
    name: 'AI untuk Bisnis',
    description:
      'Panduan praktis memahami kesiapan bisnis, pemetaan peluang efisiensi, dan keputusan adopsi AI tanpa istilah teknis berlebihan.',
    plannedTopics: [
      'Cara Menilai Proses Bisnis yang Layak Dibantu AI Terlebih Dahulu',
      'Membedakan Kebutuhan Konsultasi AI vs. Langsung Membeli Software',
    ],
    icon: 'Compass',
  },
  {
    id: 'ai-tools-applications',
    name: 'Tools & Aplikasi AI',
    description:
      'Perbandingan objektif penggunaan tools AI populer (ChatGPT, Claude, Gemini) sesuai konteks pekerjaan operasional.',
    plannedTopics: [
      'Kerangka Memilih Tools AI Berdasarkan Jenis Tugas dan Anggaran Usaha',
      'Kebijakan Dasar Keamanan Data Saat Menggunakan Layanan AI Pihak Ketiga',
    ],
    icon: 'BrainCircuit',
  },
  {
    id: 'business-automation',
    name: 'Otomatisasi Bisnis',
    description:
      'Pembahasan alur kerja otomatis untuk mengurangi input manual, merapikan dokumen, dan menghubungkan aplikasi harian.',
    plannedTopics: [
      'Memetakan Alur Kerja Manual Sebelum Membangun Otomatisasi Alur Kerja',
      'Kapan Menggunakan Make, Zapier, atau n8n untuk Integrasi Sistem Bisnis',
    ],
    icon: 'Workflow',
  },
  {
    id: 'digital-marketing',
    name: 'Pemasaran Digital & Iklan',
    description:
      'Strategi pemasaran digital, pemanfaatan AI untuk produksi konten sesuai merek, dan evaluasi kinerja iklan secara transparan.',
    plannedTopics: [
      'Menyusun Kalender Konten Berbantuan AI Tanpa Kehilangan Karakter Bisnis',
      'Cara Membaca Laporan Performa Meta Ads dan Google Ads untuk Pemilik Usaha',
    ],
    icon: 'TrendingUp',
  },
  {
    id: 'crm-customer-management',
    name: 'CRM & Hubungan Pelanggan',
    description:
      'Praktik terbaik menata database pelanggan, membangun sales pipeline, dan mencegah prospek terlewat dengan tindak lanjut otomatis.',
    plannedTopics: [
      'Tanda-Tanda Bisnis Anda Sudah Membutuhkan Sistem CRM Terstruktur',
      'Merancang Tahapan Sales Pipeline Sederhana untuk Bisnis Jasa & UMKM',
    ],
    icon: 'Users',
  },
  {
    id: 'productivity',
    name: 'Produktivitas Kerja',
    description:
      'Metode kerja harian berbantuan AI untuk membantu pemilik bisnis dan profesional mengelola waktu, dokumen, serta rapat lebih efektif.',
    plannedTopics: [
      'Menyusun SOP Ringkas Penggunaan AI untuk Staf Operasional dan Admin',
      'Pemanfaatan AI untuk Ringkasan Dokumen dan Pelaporan Mingguan',
    ],
    icon: 'Clock',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apa saja layanan yang dikerjakan Gizen Labs?',
    answer:
      'Gizen Labs adalah mitra solusi AI dan teknologi bisnis. Kami membantu pemilik bisnis menerapkan AI, membangun otomatisasi alur kerja serta integrasi aplikasi, mengelola pemasaran digital dan iklan, serta mengatur sistem CRM agar hubungan dengan pelanggan berjalan lebih efektif.',
    category: 'Umum',
  },
  {
    id: 'faq-2',
    question: 'Apa yang dimaksud dengan layanan Konsultasi AI?',
    answer:
      'Konsultasi AI adalah layanan pendampingan untuk menganalisis proses bisnis Anda saat ini, mengidentifikasi bagian pekerjaan yang bisa disederhanakan dengan AI atau otomatisasi, memilih tools yang sesuai anggaran, dan menyusun peta jalan implementasi sebelum Anda mengeluarkan biaya untuk membangun sistem.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-3',
    question: 'Apakah Gizen Labs bisa membantu langsung menerapkan AI di bisnis saya?',
    answer:
      'Ya. Melalui skema Implementasi, kami tidak hanya memberikan rekomendasi di atas kertas, tetapi juga membantu mengonfigurasi tools AI, membangun alur otomatisasi, menghubungkan aplikasi yang Anda gunakan, melakukan pengujian, dan melatih tim Anda mengoperasikannya.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-4',
    question: 'Apakah saya harus mengerti teknis atau pemrograman terlebih dahulu?',
    answer:
      'Tidak perlu. Tugas Anda adalah menjelaskan tantangan operasional dan tujuan bisnis yang ingin dicapai. Gizen Labs akan menerjemahkan kebutuhan tersebut ke dalam rancangan sistem dan dokumentasi panduan yang mudah diikuti oleh tim non-teknis.',
    category: 'Umum',
  },
  {
    id: 'faq-5',
    question: 'Apakah Gizen Labs bisa mengelola pemasaran digital dan iklan bisnis saya?',
    answer:
      'Ya. Kami menyediakan layanan Pemasaran Digital & Operasional Iklan yang mencakup strategi pemasaran, penyusunan kalender dan materi konten berbantuan AI, serta pengelolaan dan evaluasi Meta Ads atau Google Ads. Untuk pengelolaan rutin berkelanjutan, layanan ini dijalankan melalui skema Layanan Terkelola sesuai kesepakatan kontrak.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-6',
    question: 'Apakah Gizen Labs membantu pengaturan sistem CRM?',
    answer:
      'Ya. Kami membantu mulai dari konsultasi kebutuhan CRM, pemilihan platform (seperti HubSpot atau Zoho CRM), penataan struktur data pelanggan, penyusunan sales pipeline, hingga otomatisasi pengingat tindak lanjut agar prospek tidak terlewat.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-7',
    question: 'Platform atau tools AI apa saja yang digunakan Gizen Labs?',
    answer:
      'Gizen Labs menggunakan pendekatan bebas vendor, artinya tidak terikat pada satu platform tertentu. Beberapa tools yang dapat dipertimbangkan sesuai kebutuhan antara lain ChatGPT, Claude, Gemini untuk AI; Make, Zapier, n8n untuk otomatisasi; HubSpot atau Zoho CRM untuk CRM; serta Meta Ads, Google Ads, Brevo, Google Analytics, dan Looker Studio untuk pemasaran dan analitik. Penyebutan nama platform tersebut adalah contoh teknologi yang dapat diintegrasikan, bukan klaim kemitraan resmi.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-8',
    question: 'Apakah biaya langganan tools AI dan software dibayar terpisah?',
    answer:
      'Ya. Biaya jasa Gizen Labs (Biaya Konsultasi, Biaya Implementasi, atau Biaya Pengelolaan Berkelanjutan) dipisahkan secara jelas dari biaya berlangganan software pihak ketiga, biaya pemakaian API AI, hosting atau domain, serta anggaran iklan. Dengan pemisahan ini, seluruh biaya dapat diaudit secara transparan tanpa biaya tersembunyi.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-9',
    question: 'Bisakah saya menggunakan akun langganan software milik perusahaan sendiri?',
    answer:
      'Sangat disarankan. Apabila memungkinkan, akun software AI, CRM, platform otomatisasi, maupun akun iklan dibuat atas nama bisnis Anda sendiri sehingga Anda memegang kendali penuh atas langganan, akses, dan data bisnis.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-10',
    question: 'Bagaimana alur proses konsultasi dari awal sampai berjalan?',
    answer:
      'Proses dimulai dari pengisian formulir konsultasi atau diskusi awal untuk memahami tantangan utama bisnis Anda (tahap Penemuan Masalah). Setelah itu, kami melakukan Evaluasi Bisnis dan merancang solusi yang sesuai sebelum menyampaikan proposal ruang lingkup, estimasi biaya, dan jadwal pengerjaan untuk disepakati bersama.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-11',
    question: 'Berapa kisaran biaya kerja sama dengan Gizen Labs?',
    answer:
      'Biaya proyek bergantung pada jenis skema layanan yang dipilih (Konsultasi satu kali, Implementasi berbasis ruang lingkup, atau Layanan Terkelola berbasis kontrak berkelanjutan) serta kompleksitas alur kerja yang diintegrasikan. Karena itu, kami memberikan estimasi biaya setelah memahami kebutuhan Anda pada sesi evaluasi awal.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-12',
    question: 'Apakah tersedia layanan pendampingan dan pemeliharaan berkelanjutan?',
    answer:
      'Ya. Untuk kebutuhan pemeliharaan jangka panjang, pemantauan otomatisasi, pengelolaan CRM harian, atau optimasi kampanye iklan dan pelaporan berkala, kami menyediakan model Layanan Terkelola berbasis kontrak yang terpisah dari konsultasi satu kali.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-13',
    question: 'Siapa yang memegang kepemilikan sistem dan data bisnis?',
    answer:
      'Pelanggan menjadi pemilik akun dan data bisnis mereka sendiri. Seluruh hal terkait kepemilikan akun, akses administrator, penyimpanan data pelanggan, dan penyerahan dokumentasi disepakati secara transparan sejak tahap Proposal & Kesepakatan.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-14',
    question: 'Apakah Gizen Labs melayani bisnis di luar Madiun secara remote?',
    answer:
      'Ya. Meskipun berbasis di Madiun, Jawa Timur, seluruh proses konsultasi, implementasi sistem, pelatihan tim secara daring, dan Layanan Terkelola dapat dijalankan secara remote untuk bisnis di seluruh Indonesia.',
    category: 'Umum',
  },
];

export const INTERESTED_SOLUTION_OPTIONS = [
  'Konsultasi AI',
  'Otomatisasi AI',
  'Pemasaran Digital',
  'Pengelolaan Iklan',
  'Solusi CRM',
  'Beberapa Solusi Sekaligus',
  'Belum Yakin, Ingin Konsultasi Dulu',
] as const;

export const BUSINESS_TYPE_OPTIONS = [
  'UMKM & Usaha Lokal',
  'Bisnis Online & E-Commerce',
  'Perusahaan Kecil & Menengah',
  'Bisnis Jasa Profesional',
  'Organisasi / Lembaga',
  'Individu Profesional',
] as const;
