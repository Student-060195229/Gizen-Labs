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

export const COMPANY_DETAILS = {
  name: 'Gizen Labs',
  category: 'AI & Business Solutions Partner',
  tagline: 'Make AI Work for Your Business.',
  heroSubcopy:
    'Kami membantu pemilik bisnis membangun website dan aplikasi web, menyesuaikan skill serta asisten AI untuk tim, menyiapkan desain iklan dan materi promosi, hingga merapikan alur kerja dan data pelanggan.',
  positioning:
    'Mitra solusi digital untuk pembuatan website, kustomisasi skill & asisten AI, desain iklan & materi promosi, otomatisasi alur kerja, serta sistem CRM bagi pemilik usaha.',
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
  serviceHours: 'Senin - Sabtu, 08:00 - 20:00 WIB',
  remoteNote:
    'Melayani konsultasi dan implementasi secara remote untuk bisnis di seluruh Indonesia.',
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
  { label: 'Kontak', href: '/contact' },
];

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    id: 'manual-work',
    number: '01',
    title: 'Tugas Administrasi & Input Data Berulang',
    description:
      'Rekap data, pemrosesan dokumen, dan input manual antar spreadsheet menghabiskan waktu produktif pemilik bisnis dan tim setiap hari.',
    impact: 'Beban Business Operations tinggi dan rawan kesalahan pencatatan.',
    recommendedSolution: 'Workflow Automation & AI Integration',
    solutionId: 'ai-automation-integration',
  },
  {
    id: 'marketing-time',
    number: '02',
    title: 'Desain Iklan & Materi Promosi Tidak Konsisten',
    description:
      'Tim kewalahan menyiapkan visual iklan, banner promosi, dan template konten yang rapi serta seragam saat jadwal operasional sedang padat.',
    impact: 'Tampilan brand kurang meyakinkan dan materi promosi sering terlambat terbit.',
    recommendedSolution: 'Desain Iklan & Materi Promosi',
    solutionId: 'ad-design-promotional-materials',
  },
  {
    id: 'missed-followups',
    number: '03',
    title: 'Prospek & Lead Follow-Up Sering Terlewat',
    description:
      'Banyak pertanyaan calon pelanggan masuk dari berbagai kanal, tetapi tidak terdokumentasi atau terlambat ditindaklanjuti karena belum memiliki sistem CRM.',
    impact: 'Peluang penjualan hilang sebelum sempat diproses tim.',
    recommendedSolution: 'CRM & Lead Management',
    solutionId: 'crm-customer-relationship-solutions',
  },
  {
    id: 'disorganized-data',
    number: '04',
    title: 'Website Belum Maksimal Menghasilkan Prospek',
    description:
      'Calon pelanggan kesulitan memahami layanan atau menghubungi bisnis Anda karena website belum tersedia, lambat, atau tidak terhubung ke formulir dan WhatsApp/CRM.',
    impact: 'Kepercayaan calon pelanggan berkurang dan peluang konversi online terlewat.',
    recommendedSolution: 'Pembuatan Website & Aplikasi Web',
    solutionId: 'website-web-app-development',
  },
  {
    id: 'ai-implementation-gap',
    number: '05',
    title: 'Hasil AI Masih Generik & Belum Sesuai SOP',
    description:
      'Banyak pilihan tools AI tersedia, namun hasil keluaran masih terasa umum dan belum mengikuti SOP, gaya bahasa brand, atau alur kerja tim sehari-hari.',
    impact: 'Berlangganan berbagai tools AI tanpa instruksi khusus yang membantu operasional.',
    recommendedSolution: 'Kustomisasi Skill & Asisten AI',
    solutionId: 'ai-skill-customization',
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'website-web-app-development',
    number: '01',
    title: 'Pembuatan Website & Aplikasi Web',
    subtitle: 'Build & Convert',
    shortDescription:
      'Website bisnis, landing page promosi, hingga aplikasi web kustom yang cepat dibuka di ponsel dan langsung terhubung ke WhatsApp, formulir, maupun CRM.',
    fullDescription:
      'Layanan pembuatan website menyeluruh mulai dari company profile profesional, landing page untuk kampanye iklan, katalog produk/layanan, hingga aplikasi web atau dashboard internal kustom. Dirancang dengan tampilan modern, ringan di ponsel, ramah mesin pencari, dan mudah dihubungkan dengan sistem pemasaran maupun CRM Anda.',
    customerProblems: [
      'Belum memiliki website profesional yang meyakinkan calon pelanggan',
      'Website lama lambat, kurang rapi di ponsel, atau sulit menghasilkan prospek',
      'Membutuhkan aplikasi web khusus atau dashboard internal sesuai alur kerja unik bisnis',
    ],
    solutionApproach:
      'Memetakan tujuan konversi dan alur pengguna terlebih dahulu, merancang antarmuka yang bersih dan mudah dipahami, lalu membangun website atau aplikasi web yang terintegrasi langsung dengan jalur kontak WhatsApp, formulir prospek, maupun sistem CRM.',
    capabilities: [
      'Website Bisnis & Company Profile',
      'Landing Page Kampanye Iklan',
      'Aplikasi Web & Portal Internal Kustom',
      'Dashboard Visualisasi Data Web',
      'Desain Responsif Desktop & Seluler',
      'Fondasi Technical SEO & Performa Cepat',
      'Integrasi Formulir, WhatsApp & CRM',
      'Pemeliharaan & Pengembangan Berkala',
    ],
    deliverables: [
      'Website / Aplikasi Web Aktif & Responsif',
      'Integrasi Formulir Prospek & Tombol WhatsApp',
      'Konfigurasi Dasar SEO & Metadata',
      'Akses Penuh Kode Sumber & Admin',
      'Panduan Pengelolaan Konten Sederhana',
      'Pengujian Lintas Perangkat & Peramban',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    commercialNote:
      'Biaya jasa pembuatan website dipisahkan secara transparan dari biaya domain, hosting, maupun layanan pihak ketiga yang terdaftar atas nama akun bisnis Anda.',
    icon: 'Globe',
  },
  {
    id: 'ai-skill-customization',
    number: '02',
    title: 'Kustomisasi Skill & Asisten AI',
    subtitle: 'Tailor & Empower',
    shortDescription:
      'Asisten AI dan kumpulan instruksi khusus sesuai SOP serta gaya bahasa brand Anda agar tim tidak perlu mengedit ulang hasil AI yang terlalu umum.',
    fullDescription:
      'Alih-alih menggunakan AI dengan hasil generik yang harus terus diedit ulang, kami mengustomisasi skill dan asisten AI sesuai peran di dalam tim Anda: mulai dari asisten admin & CS, penyusun penawaran, perangkum dokumen internal, hingga asisten konten pemasaran yang konsisten dengan karakter brand.',
    customerProblems: [
      'Jawaban atau konten dari AI terasa umum, kaku, dan tidak sesuai nada bahasa bisnis',
      'Tim harus mengetik ulang konteks bisnis setiap kali menggunakan ChatGPT, Claude, atau Gemini',
      'Belum ada panduan atau asisten AI khusus untuk mempercepat tugas berulang per divisi',
    ],
    solutionApproach:
      'Mempelajari dokumen SOP, contoh komunikasi terbaik, dan kebutuhan tugas tim Anda, lalu membangun kumpulan instruksi khusus, basis pengetahuan ringkas, dan asisten AI siap pakai lengkap dengan pengujian skenario nyata.',
    capabilities: [
      'Custom GPT / Asisten AI Khusus Tim',
      'Perancangan System Prompt & Instruksi SOP',
      'Pustaka Skill & Template Alur Kerja AI',
      'Kustomisasi Nada Bahasa & Brand Voice',
      'Asisten Ringkasan Dokumen & Laporan',
      'Asisten Draf CS, Penawaran & Admin',
      'Pengujian Akurasi & Guardrails Keamanan',
      'Workshop Praktis Penggunaan untuk Tim',
    ],
    deliverables: [
      'Asisten AI / Konfigurasi Skill Siap Pakai',
      'Dokumen System Prompt & Guardrails',
      'Pustaka Template Instruksi per Peran Tim',
      'Contoh Uji Coba Skenario Bisnis Nyata',
      'Panduan Penggunaan Ramah Non-Teknis',
      'Sesi Serah Terima & Pelatihan Singkat Tim',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    commercialNote:
      'Biaya jasa kustomisasi skill & asisten AI terpisah dari biaya langganan akun AI atau pemakaian token API (misalnya ChatGPT, Claude, atau Gemini) milik perusahaan Anda.',
    icon: 'Sparkles',
  },
  {
    id: 'ai-consulting-business-strategy',
    number: '03',
    title: 'AI Consulting & Business Strategy',
    subtitle: 'Understand & Plan',
    shortDescription:
      'Pemetaan proses kerja, pemilihan tools AI sesuai anggaran, dan rencana penerapan bertahap sebelum Anda mengeluarkan biaya pengembangan sistem.',
    fullDescription:
      'Layanan AI Consulting dan Business Strategy bagi pemilik usaha yang ingin mengadopsi teknologi secara terarah tanpa pemborosan. Kami memetakan alur kerja yang berjalan, mengevaluasi kesiapan tim dan data, merekomendasikan tools yang sesuai anggaran, serta menyusun peta jalan penerapan bertahap.',
    customerProblems: [
      'Bingung menentukan tools AI yang benar-benar relevan untuk jenis usaha',
      'Khawatir berinvestasi pada software yang akhirnya tidak terpakai oleh tim',
      'Belum memiliki peta jalan yang jelas untuk mulai menerapkan AI secara terukur',
    ],
    solutionApproach:
      'Kami memulai dari audit Business Operations harian, bukan dari tren teknologi sesaat. Rekomendasi disusun berdasarkan prioritas dampak kerja, kemudahan adopsi tim, dan keterbukaan biaya.',
    capabilities: [
      'AI Readiness Assessment (Evaluasi Kesiapan AI)',
      'Business Operations Audit',
      'AI Opportunity Mapping',
      'AI Tools Selection & Budgeting',
      'Phased AI Adoption Roadmap',
      'Business Strategy Alignment',
      'Team Productivity Advisory',
      'AI Training & Enablement',
    ],
    deliverables: [
      'Business Assessment Report',
      'AI Opportunity Map',
      'Technology Architecture Recommendation',
      'Vendor-Neutral Tools Selection',
      'Phased Implementation Roadmap',
      'Scope & Cost Estimation',
    ],
    deliveryModes: ['Consulting'],
    icon: 'Compass',
  },
  {
    id: 'ai-automation-integration',
    number: '04',
    title: 'Workflow Automation & AI Integration',
    subtitle: 'Automate & Connect',
    shortDescription:
      'Menghubungkan formulir, email, spreadsheet, dan dokumen agar input data, rekap laporan, serta notifikasi berjalan otomatis.',
    fullDescription:
      'Kami merancang dan menghubungkan berbagai aplikasi yang sudah digunakan bisnis Anda, seperti email, formulir, spreadsheet, dokumen, hingga sistem internal, dengan dukungan AI Integration untuk pengolahan data, pelaporan otomatis, dan komunikasi pelanggan yang lebih responsif.',
    customerProblems: [
      'Terlalu banyak pekerjaan input data berulang antar file dan aplikasi',
      'Pembuatan laporan operasional dan rekap dokumen memakan waktu lama',
      'Aplikasi bisnis berjalan terpisah sehingga alur informasi sering terhambat',
    ],
    solutionApproach:
      'Menyusun rancangan alur kerja terlebih dahulu, lalu mengonfigurasi Workflow Automation menggunakan platform seperti Make, Zapier, n8n, atau API khusus disertai pengujian dan panduan tim.',
    capabilities: [
      'Daily Workflow Automation',
      'AI Work Assistant Integration',
      'Automated Document Processing',
      'Automated Business Reporting',
      'Cross-App System Integration',
      'Customer Communication Automation',
      'Structured Data Processing',
      'Internal Operations Workflow',
    ],
    deliverables: [
      'Workflow Architecture Diagram',
      'Configured Automation Scenarios',
      'Active System & API Integration',
      'Technical System Documentation',
      'Validation & Testing Report',
      'Team Operational Guide',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    icon: 'Workflow',
  },
  {
    id: 'ad-design-promotional-materials',
    number: '05',
    title: 'Desain Iklan & Materi Promosi',
    subtitle: 'Visual Assets',
    shortDescription:
      'Desain visual iklan, banner promosi, carousel, dan template media sosial siap pakai agar tampilan brand konsisten di setiap kanal promosi.',
    fullDescription:
      'Layanan produksi desain visual iklan dan materi promosi bagi pemilik usaha yang ingin tampil profesional tanpa repot mendesain sendiri atau merekrut desainer penuh waktu. Kami menyiapkan materi visual iklan siap pasang, poster promo, carousel edukasi, deck penawaran, serta kalender konten visual yang mengikuti identitas merek Anda. Layanan ini berfokus pada pembuatan aset visual, bukan pengelolaan akun atau anggaran kampanye iklan.',
    customerProblems: [
      'Visual iklan dan poster promosi terlihat seadanya sehingga kurang menarik perhatian calon pembeli',
      'Tidak ada template desain seragam yang memudahkan tim menjaga kerapian tampilan brand',
      'Kehabisan waktu untuk menyiapkan materi visual promo baru setiap minggu atau bulan',
    ],
    solutionApproach:
      'Menyusun panduan visual ringkas dan arah pesan promosi terlebih dahulu, lalu memproduksi aset desain siap pakai dalam berbagai ukuran kanal (Feed, Story, Banner Web, maupun dokumen penawaran) lengkap dengan file sumber yang mudah diperbarui.',
    capabilities: [
      'Desain Visual Iklan (Feed & Story)',
      'Banner Promosi & Hero Landing Page',
      'Template Carousel & Konten Sosial',
      'Poster Promo, Katalog & Flyer Digital',
      'Slide Presentasi & Company Profile PDF',
      'Arah Pesan & Copywriting Singkat Visual',
      'Kalender Konten Visual Terjadwal',
      'File Sumber Editable (Canva / Figma)',
    ],
    deliverables: [
      'Paket Aset Visual Iklan Siap Pakai',
      'Variasi Ukuran untuk Berbagai Kanal',
      'Template Desain Editable (Canva / Figma)',
      'Panduan Ringkas Warna, Font & Layout',
      'Kalender Konten Visual (Sesuai Scope)',
      'File Ekspor Resolusi Tinggi (PNG / JPG / PDF)',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    commercialNote:
      'Biaya jasa desain dipisahkan dari langganan tools desain/AI (seperti Canva Pro atau Figma), pembelian aset stok/font berbayar, maupun anggaran iklan mandiri bila Anda menjalankan kampanye sendiri.',
    icon: 'Palette',
  },
  {
    id: 'crm-customer-relationship-solutions',
    number: '06',
    title: 'CRM & Lead Management',
    subtitle: 'Customer Pipeline',
    shortDescription:
      'Satu tempat rapi untuk mencatat prospek, memantau tahapan penjualan, dan menjadwalkan pengingat tindak lanjut agar calon pembeli tidak terlewat.',
    fullDescription:
      'Banyak peluang penjualan hilang karena pencatatan calon pelanggan masih tersebar di chat pribadi atau spreadsheet. Kami membantu memilih, mengonfigurasi, dan menghubungkan sistem Customer Relationship Management (CRM) agar Lead Management, Sales Pipeline, dan komunikasi tindak lanjut berjalan lebih rapi.',
    customerProblems: [
      'Calon pelanggan yang sudah bertanya sering lupa ditindaklanjuti oleh tim',
      'Database pelanggan tidak tertata dan sulit dipilah untuk penawaran ulang',
      'Belum ada gambaran jelas mengenai tahapan penjualan dari prospek masuk hingga transaksi',
    ],
    solutionApproach:
      'Merancang struktur data pelanggan dan tahapan Sales Pipeline (alur tahapan proses penjualan dari prospek hingga transaksi) sesuai alur kerja bisnis Anda, lalu mengonfigurasi CRM serta pengingat tindak lanjut otomatis.',
    capabilities: [
      'CRM Platform Advisory & Selection',
      'CRM Setup & Configuration',
      'Customer Database Management',
      'Lead Management System',
      'Sales Pipeline Design',
      'Automated Follow-Up Sequences',
      'Customer Segmentation',
      'AI-Assisted Customer Summary',
    ],
    deliverables: [
      'Active CRM System Configuration',
      'Customer Data & Field Structure',
      'Ready-to-Use Sales Pipeline Stages',
      'Automated Follow-Up Workflow',
      'Performance Analytics Dashboard',
      'Team CRM Usage Guide',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    icon: 'Users',
  },
];

export const SUPPORTING_SERVICES: SupportingServiceItem[] = [
  {
    id: 'ai-training-enablement',
    title: 'AI Training & Team Enablement',
    description:
      'Sesi pelatihan terstruktur untuk membantu pemilik bisnis dan tim menggunakan tools AI secara aman dan produktif dalam pekerjaan harian.',
    whenRelevant:
      'Relevan ketika tim internal membutuhkan pendampingan praktik langsung di luar kustomisasi skill.',
    icon: 'GraduationCap',
  },
  {
    id: 'data-processing-reporting',
    title: 'Data Processing & Performance Analytics',
    description:
      'Penataan data operasional dan penyusunan dashboard Performance Analytics (analitik kinerja bisnis berbasis data) agar manajemen lebih mudah memantau hasil.',
    whenRelevant:
      'Relevan ketika data bisnis perlu dirapikan sebagai dasar otomatisasi atau pelaporan berkala.',
    icon: 'BarChart3',
  },
  {
    id: 'ai-personal-productivity',
    title: 'Personal AI Productivity',
    description:
      'Pendampingan individu profesional dalam menyusun alur kerja pribadi berbasis AI untuk riset, penulisan, dan pengelolaan tugas.',
    whenRelevant: 'Relevan bagi konsultan, manajer, atau praktisi independen.',
    icon: 'Sparkles',
  },
];

export const DELIVERY_MODELS: DeliveryModel[] = [
  {
    id: 'consulting',
    code: 'A',
    name: 'Consulting',
    subtitle: 'Diagnose & Strategize',
    description:
      'Gizen Labs membantu pemilik bisnis memahami hambatan Business Operations, mengevaluasi kesiapan teknologi, dan menyusun rekomendasi solusi yang objektif sebelum investasi implementasi.',
    engagementBasis: 'Sesi konsultasi dan penyusunan evaluasi satu kali atau bertahap.',
    examples: [
      'AI Consulting & Business Strategy',
      'Business Operations Assessment',
      'Vendor-Neutral Tools Selection',
      'AI Adoption Roadmap',
    ],
    icon: 'Compass',
  },
  {
    id: 'implementation',
    code: 'B',
    name: 'Implementation',
    subtitle: 'Build & Connect Systems',
    description:
      'Gizen Labs mengonfigurasi, mengintegrasikan, dan menerapkan solusi yang disepakati hingga siap digunakan oleh tim bisnis Anda lengkap dengan dokumentasi dan pelatihan dasar.',
    engagementBasis: 'Pekerjaan berbasis ruang lingkup (scope) dan hasil kerja yang disepakati.',
    examples: [
      'Workflow Automation & AI Integration',
      'CRM & Sales Pipeline Setup',
      'Pembuatan Website & Landing Page',
      'Desain Iklan & Paket Template Promosi',
    ],
    icon: 'Layers',
  },
  {
    id: 'managed-services',
    code: 'C',
    name: 'Managed Services',
    subtitle: 'Operate & Optimize Continuously',
    description:
      'Berbeda dari konsultasi satu kali, layanan ini merupakan pendampingan rutin berbasis kontrak untuk pemeliharaan website, pembaruan asisten AI, produksi materi promosi bulanan, maupun pemantauan otomatisasi.',
    engagementBasis: 'Kontrak pengelolaan rutin per bulan sesuai perjanjian.',
    examples: [
      'Ongoing CRM Operations',
      'Produksi Materi Promosi & Kalender Konten',
      'Pemeliharaan Website & Aplikasi Web',
      'Automation Monitoring & Maintenance',
      'Periodic Performance Analytics',
    ],
    icon: 'RefreshCw',
  },
];

export const TECH_ECOSYSTEM_CATEGORIES: TechCategory[] = [
  {
    id: 'ai',
    category: 'AI Platforms & Models',
    icon: 'BrainCircuit',
    summary:
      'Platform model bahasa dan asisten AI yang dapat dievaluasi untuk penulisan, analisis dokumen, ringkasan informasi, dan dukungan tugas tim.',
    tools: [
      {
        name: 'ChatGPT',
        role: 'Workspace & API AI',
        description:
          'Digunakan untuk asisten produktivitas tim, penyusunan draf konten, serta pemrosesan teks terstruktur.',
      },
      {
        name: 'Claude',
        role: 'Document & Analytical AI',
        description:
          'Pilihan kuat untuk analisis dokumen panjang, penyusunan SOP bisnis, dan asisten kerja analitis.',
      },
      {
        name: 'Gemini',
        role: 'Multimodal & Workspace AI',
        description:
          'Integrasi fleksibel untuk pengolahan data multimodal, produktivitas dokumen, dan layanan API.',
      },
    ],
  },
  {
    id: 'automation',
    category: 'Workflow Automation',
    icon: 'Workflow',
    summary:
      'Platform penghubung antar aplikasi untuk mengotomatisasi perpindahan data, notifikasi, dan pemicu tugas tanpa input manual berulang.',
    tools: [
      {
        name: 'Make',
        role: 'Visual Scenario Builder',
        description:
          'Cocok untuk membangun alur kerja multi-langkah dengan visualisasi skenario yang mudah ditinjau.',
      },
      {
        name: 'Zapier',
        role: 'SaaS App Connector',
        description:
          'Menyediakan ribuan konektor aplikasi SaaS bisnis siap pakai untuk integrasi yang cepat.',
      },
      {
        name: 'n8n',
        role: 'Flexible Workflow Engine',
        description:
          'Alternatif otomatisasi alur kerja yang fleksibel untuk skenario AI Integration dan kendali data lebih mendalam.',
      },
    ],
  },
  {
    id: 'crm',
    category: 'CRM & Lead Management',
    icon: 'Users',
    summary:
      'Sistem pengelolaan kontak, riwayat komunikasi, dan Sales Pipeline agar tidak ada calon pelanggan yang terlewat.',
    tools: [
      {
        name: 'HubSpot',
        role: 'CRM & Pipeline Platform',
        description:
          'Pengelolaan database kontak, pelacakan alur penjualan, dan integrasi formulir pemasaran.',
      },
      {
        name: 'Zoho CRM',
        role: 'Structured Business CRM',
        description:
          'Opsi CRM terstruktur untuk Lead Management, segmentasi pelanggan, dan otomatisasi tindak lanjut.',
      },
    ],
  },
  {
    id: 'design-assets',
    category: 'Design & Promo Assets',
    icon: 'Palette',
    summary:
      'Perangkat desain visual dan kolaborasi yang umum digunakan untuk memproduksi materi iklan, template sosial, serta dokumen promosi yang mudah diperbarui tim klien.',
    tools: [
      {
        name: 'Figma',
        role: 'UI & Ad Layout System',
        description:
          'Merancang antarmuka website, sistem desain iklan, serta komponen visual promosi yang rapi dan konsisten.',
      },
      {
        name: 'Canva',
        role: 'Editable Promo Templates',
        description:
          'Menyiapkan template poster, feed, story, dan carousel yang mudah diubah sendiri oleh tim non-desainer.',
      },
      {
        name: 'AI Visual Workflow',
        role: 'Concept & Asset Exploration',
        description:
          'Mempercepat eksplorasi konsep visual, variasi latar belakang, dan draf pesan promosi sebelum proses finalisasi.',
      },
    ],
  },
  {
    id: 'analytics',
    category: 'Performance Analytics',
    icon: 'BarChart3',
    summary:
      'Perangkat pemantauan trafik, atribusi pemasaran, dan penyajian laporan kinerja bisnis yang mudah dibaca oleh pemilik usaha.',
    tools: [
      {
        name: 'Google Analytics',
        role: 'Web & Conversion Tracking',
        description:
          'Mengukur sumber kunjungan, perilaku pengguna, serta konversi dari kampanye pemasaran.',
      },
      {
        name: 'Looker Studio',
        role: 'Executive Reporting Dashboard',
        description:
          'Menyatukan data pemasaran dan operasional ke dalam laporan visual yang ringkas bagi pemilik bisnis.',
      },
    ],
  },
];

export const THIRD_PARTY_COST_POLICY: TransparencyCostItem[] = [
  {
    id: 'service-fee',
    label: 'Consulting Fee',
    paidTo: 'Gizen Labs',
    description:
      'Biaya jasa AI Consulting, analisis proses bisnis, perancangan Business Strategy, dan penyusunan peta jalan implementasi.',
  },
  {
    id: 'implementation-fee',
    label: 'Implementation Fee',
    paidTo: 'Gizen Labs',
    description:
      'Biaya pengerjaan teknis untuk konfigurasi CRM, pembangunan Workflow Automation, AI Integration, dan dokumentasi sistem.',
  },
  {
    id: 'ongoing-management-fee',
    label: 'Ongoing Management Fee',
    paidTo: 'Gizen Labs (Kontrak Managed Services)',
    description:
      'Biaya pendampingan rutin untuk produksi materi promosi bulanan, pemeliharaan website/asisten AI, pemantauan otomatisasi, dan operasional CRM.',
  },
  {
    id: 'third-party-subscription',
    label: 'Third-Party Software Subscription',
    paidTo: 'Vendor Software (Akun Pelanggan)',
    description:
      'Biaya berlangganan platform pihak ketiga seperti langganan tools AI, CRM, Canva/Figma, atau platform otomatisasi dibayarkan sesuai paket vendor pilihan Anda.',
  },
  {
    id: 'api-usage',
    label: 'AI API & Token Usage',
    paidTo: 'Penyedia API AI',
    description:
      'Biaya pemakaian API AI yang bergantung langsung pada volume pemrosesan data operasional bisnis Anda.',
  },
  {
    id: 'ad-budget-hosting',
    label: 'Hosting, Domain, Aset Stok & Iklan Mandiri',
    paidTo: 'Penyedia Layanan / Platform Terkait',
    description:
      'Biaya domain, hosting, lisensi font/foto stok berbayar, serta anggaran iklan mandiri (bila Anda menjalankan iklan sendiri) tetap terpisah atas nama akun bisnis Anda.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'nara-home-living-website',
    title: 'Pembuatan Website Bisnis',
    statusLabel: 'Real Portfolio',
    isAiProject: false,
    category: 'Website Bisnis',
    demoTypeLabel: 'Demo Website',
    demoFilterKey: 'Website & Aplikasi Web',
    clientContext: 'Demo Website Bisnis · Desain & Struktur Katalog',
    overview:
      'Layanan pembuatan website bisnis dan landing page yang dirancang rapi, cepat diakses di ponsel maupun desktop, serta disusun dengan struktur navigasi yang memudahkan pengunjung memahami layanan, menelusuri katalog, hingga menghubungi tim melalui formulir atau WhatsApp. Cakupannya meliputi perencanaan struktur halaman, penataan tampilan sesuai identitas merek, penyusunan alur informasi dan tombol aksi yang jelas, hingga fondasi teknis yang mudah dikelola untuk mendukung operasional usaha sehari-hari.',
    businessChallenge:
      'Bisnis ritel furnitur dan interior membutuhkan tampilan depan website yang tenang, rapi, dan langsung membantu pengunjung menelusuri koleksi, halaman informasi merek, jurnal, FAQ, serta kontak tanpa navigasi yang membingungkan.',
    proposedSolution:
      'Menyusun halaman depan bernuansa hangat dengan kartu hero utama ("Make Space Feel Like Home."), menu navigasi atas lengkap (Shop, Collections, About, Journal, FAQ, Contact), pintasan pencarian, wishlist, akun, keranjang belanja, serta dua tombol ajakan utama menuju koleksi dan produk unggulan.',
    techUsed: [
      'Website Bisnis',
      'Desain Antarmuka Web',
      'Struktur Katalog & Navigasi',
      'Tata Letak Responsif',
    ],
    implementationProcess: [
      'Penyusunan struktur navigasi etalase agar kategori produk dan informasi merek mudah ditemukan',
      'Perancangan komposisi hero editorial dengan kartu pesan utama dan tombol arah koleksi',
      'Penataan elemen pintasan pengguna meliputi pencarian, daftar simpan, akun, dan keranjang',
      'Penyesuaian tata letak, kontras teks, dan hierarki visual agar siap ditinjau di berbagai ukuran layar',
    ],
    deliverables: [
      'Tampilan Halaman Depan Website Bisnis',
      'Navigasi Etalase (Home, Shop, Collections, About, Journal, FAQ, Contact)',
      'Bagian Hero & Tombol Aksi Explore Collection / Shop Best Sellers',
      'Komponen Pintasan Pencarian, Wishlist, Akun & Keranjang',
    ],
    results: [
      'Menyajikan tampilan website bisnis dengan identitas visual hangat dan rapi tanpa elemen yang mengganggu',
      'Memperjelas jalur pengunjung menuju katalog koleksi dan halaman informasi penting sejak layar pertama',
      'Struktur antarmuka dapat dibuka dan ditinjau langsung melalui pratinjau proyek ini',
    ],
    imageUrl: '/assets/aistudio/download_d9bc8c2b.png',
    featured: true,
  },
  {
    id: 'ai-assistant-skill-customization',
    title: 'Kustomisasi Skill & Asisten AI Operasional',
    statusLabel: 'Concept Project',
    isAiProject: true,
    category: 'AI Consulting',
    demoFilterKey: 'Asisten AI',
    clientContext: 'Model Asisten AI untuk Tim Layanan, Admin & Operasional',
    overview:
      'Layanan perancangan dan kustomisasi asisten AI internal yang disesuaikan dengan SOP tertulis, daftar FAQ produk, dan gaya komunikasi bisnis Anda. Cakupannya meliputi penyusunan instruksi kerja (prompt & skill) khusus, penataan basis pengetahuan yang jelas, pengujian skenario pertanyaan harian, serta panduan tinjauan manusia sebelum jawaban dikirim agar tim dapat menyusun draf balasan, merangkum dokumen, dan menjaga kualitas komunikasi secara konsisten.',
    businessChallenge:
      'Jawaban tim admin terhadap pertanyaan pelanggan sering tidak seragam, sementara penyusunan ringkasan dokumen rutin atau draf komunikasi memakan waktu setiap hari.',
    proposedSolution:
      'Menyusun instruksi kerja (prompt & skill) khusus berbasis basis pengetahuan bisnis, batasan topik yang jelas, serta alur tinjauan manusia sebelum jawaban dikirim ke pelanggan.',
    techUsed: ['Custom Instructions / Skill', 'ChatGPT / Claude / Gemini', 'Knowledge Base SOP', 'Prompt Library'],
    implementationProcess: [
      'Pengumpulan dokumen SOP, daftar pertanyaan umum, dan contoh gaya bahasa perusahaan',
      'Perancangan struktur instruksi asisten AI, batasan jawaban, dan format keluaran',
      'Pengujian skenario pertanyaan harian untuk memastikan akurasi dan konsistensi draf',
      'Penyerahan pustaka prompt, panduan penggunaan, dan sesi pelatihan singkat untuk tim',
    ],
    deliverables: [
      'Dokumen Instruksi & Kustomisasi Skill AI',
      'Ringkasan Basis Pengetahuan SOP & FAQ',
      'Pustaka Template Prompt Operasional',
      'Panduan Penggunaan & Batasan Tinjauan Tim',
    ],
    results: [
      'Draf balasan pelanggan dan ringkasan catatan kerja menjadi lebih seragam sesuai panduan usaha',
      'Mengurangi pengulangan penyusunan teks rutin dari nol oleh tim admin maupun pemilik bisnis',
      'Menjaga kendali manusia pada informasi harga, jadwal, dan keputusan akhir sebelum dikirim',
    ],
    imageUrl: '/images/demo-ai-assistant.jpg',
    featured: false,
  },
  {
    id: 'ai-lead-routing-automation-concept',
    title: 'Alur Kualifikasi Prospek & Pencatatan CRM Otomatis',
    statusLabel: 'Concept Project',
    isAiProject: true,
    category: 'Workflow Automation',
    demoFilterKey: 'Otomasi',
    clientContext: 'Model Arsitektur untuk Bisnis Jasa & UMKM B2B/B2C',
    overview:
      'Rancangan sistem terintegrasi yang menghubungkan formulir masuk dari website atau kanal pesan ke penyaringan awal berbantuan AI, pencatatan otomatis ke CRM, dan notifikasi tindak lanjut ke tim penjualan.',
    businessChallenge:
      'Pertanyaan calon pelanggan sering menumpuk di chat tanpa ringkasan kebutuhan, sehingga tim lambat merespons prospek yang siap bertransaksi.',
    proposedSolution:
      'Menghubungkan formulir masuk dengan skenario Workflow Automation untuk merangkum kebutuhan prospek menggunakan AI, mengategorikan tingkat urgensi, membuat kontak di CRM, dan menjadwalkan pengingat tindak lanjut.',
    techUsed: ['Make / n8n', 'AI Text Classification API', 'HubSpot / Zoho CRM', 'Webhook'],
    implementationProcess: [
      'Pemetaan sumber masuk prospek dan format data kebutuhan pelanggan',
      'Penyusunan instruksi klasifikasi AI dan struktur kolom CRM',
      'Konfigurasi skenario Workflow Automation serta pengujian penanganan kendala',
      'Penyusunan dokumentasi dan panduan pemantauan untuk tim',
    ],
    deliverables: [
      'Workflow Architecture Diagram',
      'Configured Automation Scenario',
      'CRM Pipeline & Field Structure',
      'Operational Guide & Test Notes',
    ],
    results: [
      'Menghilangkan proses salin-tempel manual data calon pelanggan dari form ke daftar prospek',
      'Menstandarkan ringkasan kebutuhan awal sebelum tim menghubungi calon klien',
      'Memberikan visibilitas status tindak lanjut dalam satu Sales Pipeline terstruktur',
    ],
    imageUrl: '/images/demo-lead-routing.jpg',
    featured: true,
  },
  {
    id: 'crm-sales-pipeline-demo',
    title: 'Sistem Pipeline Penjualan CRM & Pengingat Tindak Lanjut',
    statusLabel: 'Solution Demonstration',
    isAiProject: true,
    category: 'CRM & Sales Pipeline',
    demoFilterKey: 'CRM & Pengelolaan Prospek',
    clientContext: 'Demonstrasi Solusi untuk Bisnis Online & Usaha Lokal Berkembang',
    overview:
      'Demonstrasi konfigurasi Customer Relationship Management (CRM) yang memusatkan database pelanggan, membagi tahapan penjualan secara visual, dan memicu pesan pengingat terjadwal ketika prospek belum merespons penawaran.',
    businessChallenge:
      'Data pelanggan tersebar di banyak lembar kerja terpisah dan riwayat komunikasi tidak tercatat saat staf berganti atau sedang sibuk.',
    proposedSolution:
      'Merancang struktur database pelanggan terpusat dengan tahapan Sales Pipeline (Baru, Diskusi, Penawaran, Disepakati) serta otomatisasi pengingat tindak lanjut berbasis status.',
    techUsed: ['CRM Platform', 'Workflow Automation', 'AI Summary', 'Brevo / Email'],
    implementationProcess: [
      'Audit tahapan penjualan dan kategori pelanggan yang dibutuhkan',
      'Standardisasi kolom data kontak dan riwayat interaksi',
      'Konfigurasi tahapan Sales Pipeline dan pemicu pengingat otomatis',
      'Simulasi alur transaksi dari Lead Management hingga pasca-layanan',
    ],
    deliverables: [
      'Customer Database Schema',
      'Sales Pipeline Configuration',
      'Follow-Up Templates & Workflow',
      'Sales Team CRM Playbook',
    ],
    results: [
      'Seluruh riwayat prospek terdokumentasi terpusat dan mudah ditelusuri tim',
      'Mengurangi risiko calon pelanggan terlewat pada tahap penawaran aktif',
      'Memudahkan pemilik bisnis meninjau status penjualan harian tanpa rekap manual',
    ],
    imageUrl: '/images/demo-crm-analytics.jpg',
    featured: true,
  },
  {
    id: 'growth-ops-reporting-demo',
    title: 'Sistem Visual Iklan & Kalender Konten Promosi',
    statusLabel: 'Solution Demonstration',
    isAiProject: true,
    category: 'Desain Iklan & Materi Promosi',
    demoFilterKey: 'Desain Promosi',
    clientContext: 'Demonstrasi Sistem untuk Usaha Ritel & Layanan Jasa',
    overview:
      'Paket sistem desain visual iklan, template media sosial editable, dan kalender konten visual bulanan untuk menjaga konsistensi tampilan promosi tanpa mengelola akun atau anggaran iklan klien.',
    businessChallenge:
      'Tim usaha sering kehabisan waktu membuat materi promo baru sehingga tampilan iklan terlihat berbeda-beda dan jadwal publikasi terhenti.',
    proposedSolution:
      'Menyusun panduan warna, tipografi, dan layout utama di Figma/Canva, lalu memproduksi variasi desain iklan siap pakai serta kalender konten visual yang mudah diulang oleh tim internal.',
    techUsed: ['Figma', 'Canva', 'AI Visual Workflow', 'Brand Style Guide'],
    implementationProcess: [
      'Identifikasi pesan promosi utama dan format ukuran kanal yang dibutuhkan',
      'Penyusunan sistem layout, warna, dan tipografi sesuai identitas merek',
      'Produksi paket aset visual iklan dan template editable',
      'Penyusunan kalender konten visual beserta panduan pemakaian singkat',
    ],
    deliverables: [
      'Paket Aset Visual Iklan Siap Pakai',
      'Template Desain Editable (Canva / Figma)',
      'Kalender Konten Visual Bulanan',
      'Panduan Ringkas Identitas Visual',
    ],
    results: [
      'Seluruh materi iklan dan postingan promosi memiliki tampilan merek yang seragam',
      'Tim internal dapat mengganti teks dan foto promo sendiri dalam hitungan menit',
      'Produksi visual bulanan lebih terjadwal tanpa tergesa-gesa menjelang promo',
    ],
    imageUrl: '/images/demo-ad-design.jpg',
    featured: true,
  },
  {
    id: 'web-dashboard-supporting-impl',
    title: 'Portal Web Operasional & Dashboard Ringkasan Data',
    statusLabel: 'Supporting Digital Implementation',
    isAiProject: false,
    category: 'Web & System Foundation',
    demoFilterKey: 'Website & Aplikasi Web',
    clientContext: 'Implementasi Aplikasi Web & Dashboard Internal',
    overview:
      'Pengembangan aplikasi portal web khusus dan dashboard analitik interaktif (dibangun tanpa klaim fitur AI) sebagai fondasi pencatatan operasional serta penyajian data internal yang terpusat.',
    businessChallenge:
      'Pencatatan data operasional dan permohonan dokumen pada lembar kerja terpisah menyulitkan rekapitulasi rutin serta akses informasi oleh tim manajemen.',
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
      'Web Application & Interactive Dashboard',
      'Structured Source Code (TypeScript)',
      'System Usage Documentation',
    ],
    results: [
      'Pencatatan data operasional terpusat dan lebih rapi dibandingkan lembar kerja terpisah',
      'Tim manajemen dapat membaca ringkasan grafik data secara langsung di peramban',
      'Fondasi sistem digital yang siap dihubungkan dengan Workflow Automation pada tahap berikutnya',
    ],
    imageUrl: '/images/demo-web-portal.jpg',
    featured: true,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    stage: 'Discovery',
    title: 'Memahami Konteks & Tantangan Bisnis',
    description:
      'Sesi diskusi awal untuk memahami model bisnis, target pasar, hambatan Business Operations harian, serta tools yang saat ini sudah digunakan.',
    deliverables: ['Initial Requirements Brief', 'Key Problem Mapping'],
    icon: 'Search',
  },
  {
    number: '02',
    stage: 'Business Assessment',
    title: 'Evaluasi Proses Kerja & Kesiapan Teknologi',
    description:
      'Menilai alur kerja yang paling menyita waktu, kerapian data, serta kesiapan tim untuk menentukan area mana yang layak dibantu AI atau Workflow Automation.',
    deliverables: ['Business Operations Notes', 'AI & Automation Opportunity Map'],
    icon: 'Activity',
  },
  {
    number: '03',
    stage: 'Solution Design',
    title: 'Perancangan Solusi & Pemilihan Tools',
    description:
      'Merancang arsitektur solusi yang praktis dan bebas keterikatan vendor, menyusun alur integrasi, serta memilih kombinasi software yang sesuai dengan anggaran bisnis.',
    deliverables: ['Solution Architecture Blueprint', 'Tools & Budget Recommendation'],
    icon: 'Layers',
  },
  {
    number: '04',
    stage: 'Proposal & Agreement',
    title: 'Proposal, Ruang Lingkup & Transparansi Biaya',
    description:
      'Menyepakati rincian pekerjaan, Hasil Kerja, jadwal pengerjaan, pemisahan biaya jasa dari biaya software pihak ketiga, serta kepemilikan akun dan data.',
    deliverables: ['Scope of Work Proposal', 'Transparent Fee & Timeline Agreement'],
    icon: 'FileText',
  },
  {
    number: '05',
    stage: 'Implementation',
    title: 'Konfigurasi, Integrasi & Pengujian',
    description:
      'Membangun dan mengonfigurasi sistem, mulai dari website, asisten AI, Workflow Automation, CRM, hingga produksi aset desain iklan dan materi promosi, disertai pengujian menyeluruh.',
    deliverables: ['Configured Business System', 'Validation Test & Documentation'],
    icon: 'Workflow',
  },
  {
    number: '06',
    stage: 'Training & Handover',
    title: 'Pelatihan Tim & Penyerahan Akses',
    description:
      'Membimbing pemilik bisnis dan tim menggunakan sistem atau template yang telah dibangun, disertai penyerahan panduan operasional serta akses akun penuh.',
    deliverables: ['Team Training Session', 'User Guide & Full Account Access'],
    icon: 'GraduationCap',
  },
  {
    number: '07',
    stage: 'Monitoring & Optimization',
    title: 'Pemantauan & Pembaruan Rutin',
    description:
      'Pemeliharaan website, penyesuaian asisten AI, produksi materi promosi baru, atau evaluasi otomatisasi secara berkala bagi klien yang memilih model Managed Services.',
    deliverables: ['Periodic Performance Report', 'Continuous Optimization Plan'],
    icon: 'RefreshCw',
  },
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'business-first',
    number: '01',
    title: 'Business-First Thinking',
    description:
      'Setiap rekomendasi selalu dimulai dari masalah operasional dan tujuan bisnis Anda, bukan memaksakan teknologi yang tidak relevan.',
    highlight: 'Mulai dari Masalah Bisnis',
    icon: 'Target',
  },
  {
    id: 'practical-implementation',
    number: '02',
    title: 'Practical Implementation',
    description:
      'Fokus pada solusi yang langsung dapat dipahami dan dijalankan oleh tim bisnis Anda dalam operasional sehari-hari.',
    highlight: 'Praktis & Siap Pakai',
    icon: 'CheckCircle2',
  },
  {
    id: 'flexible-tech',
    number: '03',
    title: 'Vendor-Neutral Architecture',
    description:
      'Pendekatan bebas keterikatan vendor memastikan pemilihan tools AI, Workflow Automation, dan CRM sesuai kebutuhan serta anggaran Anda.',
    highlight: 'Bebas Bias Vendor',
    icon: 'Shuffle',
  },
  {
    id: 'transparent-pricing',
    number: '04',
    title: 'Transparent Fee Structure',
    description:
      'Consulting Fee, Implementation Fee, dan Ongoing Management Fee dipisahkan secara jelas dari biaya langganan software, hosting/domain, aset stok berbayar, maupun anggaran iklan mandiri Anda.',
    highlight: 'Pemisahan Biaya Jelas',
    icon: 'ShieldCheck',
  },
  {
    id: 'structured-delivery',
    number: '05',
    title: 'Structured 7-Stage Delivery',
    description:
      'Tahapan pengerjaan mulai dari Discovery hingga Training & Handover terdokumentasi dengan Hasil Kerja yang jelas dan terukur.',
    highlight: '7 Tahap Terstruktur',
    icon: 'Layers',
  },
  {
    id: 'ongoing-optimization',
    number: '06',
    title: 'Continuous Optimization',
    description:
      'Tersedia opsi Managed Services berbasis kontrak bagi bisnis yang membutuhkan pendampingan operasional dan optimasi berkelanjutan.',
    highlight: 'Pendampingan Berkelanjutan',
    icon: 'RefreshCw',
  },
];

export const ABOUT_PROFILE = {
  introduction:
    'Gizen Labs membantu pemilik bisnis membangun website dan aplikasi web, menyesuaikan skill serta asisten AI untuk tim, menyiapkan desain iklan dan materi promosi, hingga merapikan alur kerja dan data pelanggan.',
  mission:
    'Menjembatani kesenjangan antara pesatnya perkembangan teknologi AI dengan realitas kebutuhan Business Operations melalui konsultasi yang jujur, implementasi yang praktis, dan pendampingan yang dapat diandalkan.',
  approach:
    'Kami memandang teknologi sebagai alat bantu kerja, bukan tujuan akhir. Sebelum merekomendasikan tools atau membangun Workflow Automation, kami memetakan alur kerja aktual bisnis Anda untuk memastikan solusi yang dipilih benar-benar mengurangi beban manual dan mudah dijalankan tim.',
  beliefs: [
    'Teknologi seharusnya menyederhanakan Business Operations, bukan menambah kerumitan baru bagi pemilik usaha.',
    'Pemilihan tools AI dan software harus bebas dari bias vendor dan disesuaikan dengan skala serta anggaran bisnis.',
    'Pelanggan berhak memegang kendali dan kepemilikan penuh atas akun software, website, file desain, dan database pelanggan mereka sendiri.',
    'Kejelasan ruang lingkup dan pemisahan biaya jauh lebih penting daripada janji hasil instan yang berlebihan.',
  ],
};

export const TARGET_CLIENTS: TargetClientGroup[] = [
  {
    id: 'umkm-local',
    name: 'UMKM & Local Businesses',
    segment: 'Utama',
    description:
      'Pemilik usaha yang ingin memiliki website rapi, menyiapkan materi promosi yang konsisten, merapikan pencatatan pelanggan, dan mengurangi tugas admin manual tanpa merekrut tim IT atau desainer penuh waktu.',
    painPoints: [
      'Waktu habis untuk membalas pesan berulang dan merekap pesanan',
      'Belum memiliki pencatatan pelanggan dan sistem tindak lanjut yang rapi',
    ],
    gizenSolution:
      'Pembuatan Website & Aplikasi Web, Desain Iklan & Materi Promosi, konfigurasi CRM dasar, serta Workflow Automation sederhana.',
    icon: 'Store',
  },
  {
    id: 'online-ecommerce',
    name: 'Online Business & E-Commerce',
    segment: 'Utama',
    description:
      'Bisnis penjualan daring yang membutuhkan landing page promo, visual iklan dan katalog yang rapi, serta tindak lanjut pelanggan yang lebih cepat.',
    painPoints: [
      'Kesulitan menjaga konsistensi visual promo dan jadwal konten bulanan',
      'Prospek dari halaman promosi belum tercatat otomatis ke daftar tindak lanjut',
    ],
    gizenSolution:
      'Desain Iklan & Materi Promosi beserta kalender konten visual yang terhubung dengan landing page dan Sales Pipeline CRM.',
    icon: 'ShoppingBag',
  },
  {
    id: 'sme',
    name: 'Small & Medium Enterprises (SME)',
    segment: 'Utama',
    description:
      'Perusahaan berkembang dengan beberapa divisi yang membutuhkan sinkronisasi data antar aplikasi, pelaporan otomatis, dan adopsi AI terarah bagi tim.',
    painPoints: [
      'Data penjualan, operasional, dan laporan tersebar di banyak file terpisah',
      'Tim membutuhkan panduan jelas dalam memakai AI secara aman dan produktif',
    ],
    gizenSolution:
      'AI Readiness Assessment, AI Integration lintas aplikasi, serta pelatihan dan pendampingan tim.',
    icon: 'Building2',
  },
  {
    id: 'service-business',
    name: 'Service Businesses & Organizations',
    segment: 'Utama',
    description:
      'Penyedia jasa profesional, klinik, lembaga pendidikan, atau organisasi yang bergantung pada Lead Management, penjadwalan, dan pemrosesan dokumen.',
    painPoints: [
      'Calon klien sering tertunda ditindaklanjuti karena proses administrasi masih manual',
      'Pemrosesan dokumen dan laporan berkala menyita banyak jam kerja staf',
    ],
    gizenSolution:
      'Pengaturan CRM & Sales Pipeline, otomatisasi pemrosesan dokumen, serta alur komunikasi pelanggan terstruktur.',
    icon: 'Briefcase',
  },
  {
    id: 'individual-professionals',
    name: 'Individual Professionals (Secondary Segment)',
    segment: 'Sekunder',
    description:
      'Profesional, konsultan, maupun pengelola usaha perseorangan yang membutuhkan konsultasi dan pelatihan penggunaan AI untuk meningkatkan produktivitas kerja pribadi.',
    painPoints: [
      'Bingung memanfaatkan AI secara terstruktur di luar sekadar tanya-jawab dasar',
      'Ingin membangun alur kerja riset, dokumentasi, dan komunikasi yang lebih cepat',
    ],
    gizenSolution:
      'Sesi konsultasi Personal AI Productivity dan pendampingan penyusunan alur kerja AI harian.',
    icon: 'UserCheck',
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    id: 'ai-for-business',
    name: 'AI Consulting & Business Strategy',
    description:
      'Panduan praktis memahami kesiapan bisnis, pemetaan peluang efisiensi, dan keputusan adopsi AI tanpa istilah teknis berlebihan.',
    plannedTopics: [
      'Cara Menilai Proses Bisnis yang Layak Dibantu AI Terlebih Dahulu',
      'Membedakan Kebutuhan AI Consulting vs. Langsung Membeli Software',
    ],
    icon: 'Compass',
  },
  {
    id: 'ai-tools-applications',
    name: 'AI Tools & Practical Applications',
    description:
      'Perbandingan objektif penggunaan platform AI populer (ChatGPT, Claude, Gemini) sesuai konteks pekerjaan operasional.',
    plannedTopics: [
      'Kerangka Memilih Tools AI Berdasarkan Jenis Tugas dan Anggaran Usaha',
      'Kebijakan Dasar Keamanan Data Saat Menggunakan Layanan AI Pihak Ketiga',
    ],
    icon: 'BrainCircuit',
  },
  {
    id: 'business-automation',
    name: 'Workflow Automation & AI Integration',
    description:
      'Pembahasan alur kerja otomatis untuk mengurangi input manual, merapikan dokumen, dan menghubungkan aplikasi harian.',
    plannedTopics: [
      'Memetakan Alur Kerja Manual Sebelum Membangun Workflow Automation',
      'Kapan Menggunakan Make, Zapier, atau n8n untuk Integrasi Sistem Bisnis',
    ],
    icon: 'Workflow',
  },
  {
    id: 'ad-design-promotional-materials',
    name: 'Desain Iklan & Materi Promosi',
    description:
      'Panduan praktis merancang visual iklan, template konten media sosial, dan kalender promosi agar identitas merek tetap konsisten.',
    plannedTopics: [
      'Menyusun Struktur Visual Iklan yang Jelas untuk Bisnis Lokal & UMKM',
      'Membuat Kalender Konten dan Template Editable agar Tim Hemat Waktu',
    ],
    icon: 'Palette',
  },
  {
    id: 'crm-customer-management',
    name: 'CRM & Lead Management',
    description:
      'Praktik terbaik menata database pelanggan, membangun Sales Pipeline, dan mencegah prospek terlewat dengan tindak lanjut otomatis.',
    plannedTopics: [
      'Tanda-Tanda Bisnis Anda Sudah Membutuhkan Sistem CRM Terstruktur',
      'Merancang Tahapan Sales Pipeline Sederhana untuk Bisnis Jasa & UMKM',
    ],
    icon: 'Users',
  },
  {
    id: 'productivity',
    name: 'Business Operations & Productivity',
    description:
      'Metode kerja harian berbantuan AI untuk membantu pemilik bisnis dan profesional mengelola waktu, dokumen, serta laporan lebih efektif.',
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
    question: 'Apa saja layanan utama yang disediakan Gizen Labs?',
    answer:
      'Gizen Labs berfokus pada enam solusi utama: Pembuatan Website & Aplikasi Web, Kustomisasi Skill & Asisten AI, AI Consulting & Business Strategy, Workflow Automation & AI Integration, Desain Iklan & Materi Promosi, serta CRM & Lead Management.',
    category: 'Layanan',
  },
  {
    id: 'faq-2',
    question: 'Apa yang dimaksud dengan layanan AI Consulting & Business Strategy?',
    answer:
      'AI Consulting adalah layanan pendampingan untuk menganalisis proses operasional Anda saat ini, menemukan pekerjaan yang dapat disederhanakan dengan AI atau otomasi alur kerja, memilih aplikasi yang sesuai anggaran, dan menyusun rencana penerapan sebelum Anda mengeluarkan biaya pengembangan sistem.',
    category: 'Layanan',
  },
  {
    id: 'faq-3',
    question: 'Apakah Gizen Labs juga membantu tahap implementasi secara langsung?',
    answer:
      'Ya. Melalui tahap Implementasi, kami tidak hanya memberikan saran strategi, tetapi juga mengonfigurasi tools AI, membangun otomasi alur kerja, menghubungkan aplikasi yang Anda gunakan, menjalankan pengujian, dan membimbing tim Anda mengoperasikannya.',
    category: 'Proses Kerja',
  },
  {
    id: 'faq-4',
    question: 'Apakah saya harus memahami pemrograman atau teknis terlebih dahulu?',
    answer:
      'Tidak perlu. Anda cukup menjelaskan hambatan operasional dan target bisnis yang ingin dicapai. Gizen Labs menerjemahkan kebutuhan tersebut menjadi rancangan sistem dan panduan operasional yang mudah diikuti oleh tim non-teknis.',
    category: 'Konsultasi',
  },
  {
    id: 'faq-5',
    question: 'Apa saja yang termasuk dalam layanan Desain Iklan & Materi Promosi?',
    answer:
      'Layanan ini mencakup pembuatan aset visual iklan (Feed, Story, Banner Web), poster promo, template carousel editable (Canva atau Figma), slide penawaran, serta kalender konten visual. Fokus kami adalah produksi materi desain, bukan pengelolaan akun atau anggaran kampanye iklan.',
    category: 'Layanan',
  },
  {
    id: 'faq-6',
    question: 'Bagaimana peran Gizen Labs dalam penataan sistem CRM & Lead Management?',
    answer:
      'Kami membantu mulai dari pemilihan platform CRM (seperti HubSpot atau Zoho CRM), penataan database pelanggan, perancangan alur tindak lanjut prospek dan tahapan penjualan, hingga otomatisasi pengingat agar tidak ada calon pelanggan yang terlewat.',
    category: 'Layanan',
  },
  {
    id: 'faq-15',
    question: 'Jenis website apa saja yang dapat dibuat melalui layanan Pembuatan Website & Aplikasi Web?',
    answer:
      'Kami membangun website bisnis atau profil perusahaan, landing page promosi untuk kampanye iklan, katalog layanan, hingga aplikasi web maupun dashboard internal kustom yang dapat dihubungkan langsung ke WhatsApp, formulir prospek, dan CRM. Biaya domain serta hosting dipisahkan secara transparan atas nama akun bisnis Anda.',
    category: 'Layanan',
  },
  {
    id: 'faq-16',
    question: 'Apa yang dimaksud dengan Kustomisasi Skill & Asisten AI untuk bisnis?',
    answer:
      'Layanan ini menyesuaikan instruksi khusus, aturan bahasa brand, SOP, dan template alur kerja pada tools AI (seperti ChatGPT, Claude, atau Gemini) agar hasilnya relevan untuk tim Anda. Contohnya asisten balasan CS/admin, penyusun draf penawaran, perangkum dokumen internal, atau asisten konten pemasaran.',
    category: 'Layanan',
  },
  {
    id: 'faq-8',
    question: 'Apakah biaya langganan software AI dan platform pihak ketiga dibayar terpisah?',
    answer:
      'Ya. Biaya jasa konsultasi, implementasi, maupun pendampingan dari Gizen Labs selalu dipisahkan secara jelas dari biaya langganan software pihak ketiga (termasuk tools desain/AI), biaya pemakaian API AI, hosting atau domain, aset stok berbayar, serta anggaran iklan mandiri.',
    category: 'Biaya',
  },
  {
    id: 'faq-11',
    question: 'Bagaimana penentuan biaya kerja sama dengan Gizen Labs?',
    answer:
      'Biaya jasa bergantung pada skema kerja sama yang dipilih (Konsultasi satu kali, Implementasi berbasis ruang lingkup kerja, atau Pendampingan rutin berbasis kontrak) serta kompleksitas alur kerja yang diintegrasikan. Estimasi biaya disampaikan secara terbuka setelah evaluasi awal.',
    category: 'Biaya',
  },
  {
    id: 'faq-10',
    question: 'Bagaimana alur proses kerja dari awal hingga sistem berjalan?',
    answer:
      'Proses dimulai dari Konsultasi untuk memahami tantangan utama bisnis Anda, dilanjutkan dengan evaluasi proses kerja, perancangan solusi, dan kesepakatan ruang lingkup biaya. Setelah disepakati, kami menjalankan tahap Implementasi, pengujian, pelatihan tim, serta serah terima akses penuh.',
    category: 'Proses Kerja',
  },
  {
    id: 'faq-13',
    question: 'Siapa yang memegang kepemilikan sistem, akun, dan database bisnis?',
    answer:
      'Pelanggan merupakan pemilik sah atas akun platform, database pelanggan, serta konfigurasi sistem bisnisnya. Seluruh ketentuan mengenai kepemilikan akun dan serah terima akses disepakati secara tertulis sejak awal kerja sama.',
    category: 'Proses Kerja',
  },
  {
    id: 'faq-14',
    question: 'Apakah Gizen Labs melayani konsultasi di luar Madiun secara remote?',
    answer:
      'Ya. Meskipun berbasis di Madiun, Jawa Timur, seluruh proses konsultasi, implementasi, pelatihan tim secara daring, hingga pendampingan berkala dapat dijalankan secara remote untuk bisnis di seluruh Indonesia.',
    category: 'Konsultasi',
  },
  {
    id: 'faq-17',
    question: 'Apakah seluruh studi kasus di Gizen Labs merupakan proyek klien nyata?',
    answer:
      'Setiap proyek diberi keterangan yang jujur sesuai sifat pengerjaannya. Contoh Pembuatan Website Bisnis ditampilkan sebagai Demo Website menggunakan tangkapan layar antarmuka tanpa klaim angka penjualan atau nama klien fiktif. Proyek Konsep, Demonstrasi Solusi, dan Implementasi Web Pendukung menggunakan data simulasi atau arsitektur referensi agar Anda dapat meninjau pendekatan kerja kami sebelum berkonsultasi.',
    category: 'Studi Kasus',
  },
  {
    id: 'faq-18',
    question: 'Bagaimana cara melihat preview lebih besar dari contoh Pembuatan Website Bisnis?',
    answer:
      'Buka halaman Studi Kasus lalu tekan tombol "Lihat Preview" pada kartu Pembuatan Website Bisnis. Pratinjau akan terbuka dalam jendela yang lebih besar dengan rasio tampilan asli beserta ringkasan struktur dan alur kerjanya.',
    category: 'Studi Kasus',
  },
  {
    id: 'faq-7',
    question: 'Aplikasi atau platform pihak ketiga apa saja yang dapat digunakan?',
    answer:
      'Gizen Labs tidak terikat pada satu merek software tertentu. Contoh platform yang dapat dievaluasi antara lain ChatGPT, Claude, dan Gemini untuk AI; Make, Zapier, dan n8n untuk otomasi alur kerja; HubSpot dan Zoho CRM untuk CRM; Figma dan Canva untuk desain promosi; serta Google Analytics dan Looker Studio untuk pelaporan. Penyebutan platform tersebut merupakan contoh teknologi, bukan klaim kemitraan resmi.',
    category: 'Aplikasi Pihak Ketiga',
  },
  {
    id: 'faq-9',
    question: 'Bisakah saya menggunakan akun langganan aplikasi milik perusahaan sendiri?',
    answer:
      'Sangat disarankan. Apabila memungkinkan, akun AI, CRM, platform otomasi, domain, maupun tools desain dibuat atas nama bisnis Anda sendiri sehingga perusahaan Anda memegang kendali penuh atas akses, file, dan data pelanggan.',
    category: 'Aplikasi Pihak Ketiga',
  },
  {
    id: 'faq-12',
    question: 'Apakah tersedia layanan pemeliharaan dan pendampingan jangka panjang?',
    answer:
      'Ya. Untuk kebutuhan pemeliharaan website, pembaruan asisten AI, pemantauan otomasi, pengelolaan CRM harian, atau produksi materi promosi dan kalender konten visual bulanan, tersedia skema Pendampingan (Managed Services) berbasis kontrak yang terpisah dari konsultasi satu kali.',
    category: 'Pemeliharaan',
  },
];

export const INTERESTED_SOLUTION_OPTIONS = [
  'Pembuatan Website & Aplikasi Web',
  'Kustomisasi Skill & Asisten AI',
  'AI Consulting & Business Strategy',
  'Workflow Automation & AI Integration',
  'Desain Iklan & Materi Promosi',
  'CRM & Lead Management',
  'Multiple Solutions',
  'Belum Yakin, Ingin Konsultasi Dulu',
] as const;

export const BUSINESS_TYPE_OPTIONS = [
  'UMKM & Local Businesses',
  'Online Business & E-Commerce',
  'Small & Medium Enterprises (SME)',
  'Service Businesses & Organizations',
  'Individual Professionals',
] as const;
