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
  category: 'AI & Business Solutions Partner',
  tagline: 'Make AI Work for Your Business.',
  heroSubcopy:
    'Kami membantu pemilik bisnis membangun website profesional, mengustomisasi skill & asisten AI sesuai kebutuhan tim, serta mengelola otomatisasi, pemasaran, dan hubungan pelanggan agar bisnis berjalan lebih efektif.',
  positioning:
    'Kami membantu pemilik bisnis membangun website profesional, mengustomisasi skill & asisten AI sesuai kebutuhan tim, serta mengelola otomatisasi, pemasaran, dan hubungan pelanggan agar bisnis berjalan lebih efektif.',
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
  serviceHours: 'Senin - Sabtu · 08:00 - 20:00 WIB',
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
    title: 'Manual & Repetitive Tasks',
    description:
      'Pekerjaan administratif, rekap data, pemrosesan dokumen, dan input berulang menghabiskan waktu produktif pemilik bisnis dan tim setiap hari.',
    impact: 'Beban Business Operations tinggi dan rawan kesalahan pencatatan.',
    recommendedSolution: 'Workflow Automation & AI Integration',
    solutionId: 'ai-automation-integration',
  },
  {
    id: 'marketing-time',
    number: '02',
    title: 'Time-Consuming Marketing Operations',
    description:
      'Pemilik usaha kesulitan membagi waktu untuk menyusun konten pemasaran, menjaga konsistensi media sosial, sekaligus menjalankan kampanye iklan.',
    impact: 'Aktivitas pemasaran sering terhenti saat operasional bisnis sedang sibuk.',
    recommendedSolution: 'Digital Marketing & Advertising Management',
    solutionId: 'digital-marketing-growth-operations',
  },
  {
    id: 'missed-followups',
    number: '03',
    title: 'Missed Lead Follow-Ups',
    description:
      'Banyak pertanyaan calon pelanggan masuk dari berbagai kanal, tetapi tidak terdokumentasi atau terlambat ditindaklanjuti karena belum memiliki sistem CRM (sistem pengelolaan data dan hubungan pelanggan).',
    impact: 'Peluang penjualan hilang sebelum sempat diproses tim.',
    recommendedSolution: 'Customer Relationship Management (CRM) Solutions',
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
    title: 'AI Adoption Gap & Generic Results',
    description:
      'Banyak pilihan tools AI tersedia, namun hasil keluaran masih terasa umum dan belum sesuai SOP, gaya bahasa brand, atau alur kerja tim sehari-hari.',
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
      'Membangun website bisnis, landing page promosi, hingga aplikasi web kustom yang cepat, responsif, SEO-friendly, dan terhubung ke WhatsApp, formulir, maupun CRM.',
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
      'Merancang dan menyesuaikan skill, instruksi khusus (system prompt), alur kerja AI, dan asisten AI agar bekerja selaras dengan SOP serta gaya komunikasi bisnis Anda.',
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
      'Membantu pemilik bisnis memahami peluang penerapan AI dan menyusun Business Strategy yang realistis berdasarkan proses kerja serta kapasitas usaha.',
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
      'Mengurangi pekerjaan manual dengan membangun Workflow Automation (otomatisasi alur kerja rutin) dan AI Integration antar aplikasi bisnis Anda.',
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
    id: 'digital-marketing-growth-operations',
    number: '05',
    title: 'Digital Marketing & Advertising Management',
    subtitle: 'Plan, Execute & Analyze',
    shortDescription:
      'Merencanakan, menjalankan, dan mengevaluasi Digital Marketing, Advertising Management, serta Customer Acquisition secara terstruktur dan terukur.',
    fullDescription:
      'Solusi terpadu bagi pemilik bisnis yang tidak memiliki waktu atau tim khusus untuk mengelola Digital Marketing dan iklan berbayar. Kami menggabungkan strategi pemasaran, penyusunan materi konten berbantuan AI sesuai karakter merek, Advertising Management pada Meta Ads dan Google Ads, serta Performance Analytics yang transparan.',
    customerProblems: [
      'Tidak memiliki waktu menyusun konten dan mengelola media sosial secara konsisten',
      'Kesulitan mengatur kampanye Meta Ads dan Google Ads agar efektif menghasilkan prospek',
      'Aktivitas pemasaran belum memiliki Performance Analytics yang jelas menuju penjualan',
    ],
    solutionApproach:
      'Menyusun kalender konten dan struktur kampanye yang selaras dengan sasaran Customer Acquisition (perolehan calon pelanggan baru), memanfaatkan AI untuk mempercepat persiapan materi, lalu mengevaluasi metrik performa secara berkala.',
    capabilities: [
      'Digital Marketing Strategy',
      'AI-Assisted Content Production',
      'Social Media Operations',
      'Meta Ads Advertising Management',
      'Google Ads Advertising Management',
      'Customer Acquisition Campaign Setup',
      'Performance Analytics & Reporting',
      'Marketing Workflow Automation',
    ],
    deliverables: [
      'Digital Marketing Strategy Brief',
      'Scheduled Content Calendar',
      'Ad Account & Campaign Structure',
      'Campaign Assets Within Scope',
      'Periodic Performance Analytics Report',
      'Campaign Optimization Recommendations',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    commercialNote:
      'Biaya jasa Gizen Labs dipisahkan secara jelas dari anggaran iklan (biaya iklan Meta Ads / Google Ads) yang dibayarkan langsung oleh pelanggan ke platform iklan terkait.',
    icon: 'TrendingUp',
  },
  {
    id: 'crm-customer-relationship-solutions',
    number: '06',
    title: 'Customer Relationship Management (CRM) Solutions',
    subtitle: 'Organize & Retain',
    shortDescription:
      'Menata database pelanggan, mengelola Lead Management, dan membangun Sales Pipeline yang rapi melalui sistem CRM dan otomatisasi tindak lanjut.',
    fullDescription:
      'Banyak peluang penjualan hilang karena pencatatan calon pelanggan masih tersebar di chat pribadi atau spreadsheet. Kami membantu memilih, mengonfigurasi, dan menghubungkan sistem Customer Relationship Management (CRM) (sistem terpusat untuk mengelola data dan interaksi pelanggan) agar Lead Management, Sales Pipeline, dan komunikasi tindak lanjut berjalan lebih efektif.',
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
      'Digital Marketing & Ads Foundation',
      'Cross-App System Integration',
    ],
    icon: 'Layers',
  },
  {
    id: 'managed-services',
    code: 'C',
    name: 'Managed Services',
    subtitle: 'Operate & Optimize Continuously',
    description:
      'Berbeda dari konsultasi satu kali, layanan ini merupakan pendampingan berkelanjutan berbasis kontrak untuk mengelola, memantau, dan mengoptimalkan sistem maupun operasional digital Anda.',
    engagementBasis: 'Kontrak pengelolaan berkelanjutan secara berkala sesuai perjanjian.',
    examples: [
      'Ongoing CRM Operations',
      'Digital Marketing Management',
      'Advertising Management & Optimization',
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
    id: 'marketing',
    category: 'Digital Marketing & Ads',
    icon: 'Target',
    summary:
      'Kanal Customer Acquisition berbayar dan sistem komunikasi pemasaran terarah yang terhubung dengan pelacakan konversi.',
    tools: [
      {
        name: 'Meta Ads',
        role: 'Social Media Advertising',
        description:
          'Pengelolaan kampanye iklan Facebook dan Instagram yang terarah ke formulir prospek atau WhatsApp.',
      },
      {
        name: 'Google Ads',
        role: 'Search Advertising',
        description:
          'Kampanye pencarian Google untuk menjangkau calon pelanggan yang aktif mencari solusi bisnis Anda.',
      },
      {
        name: 'Brevo',
        role: 'Email Automation',
        description:
          'Pengiriman email pemasaran tersegmentasi dan otomatisasi tindak lanjut komunikasi pelanggan.',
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
      'Biaya pengelolaan berkelanjutan untuk Managed Services seperti Advertising Management, pemantauan otomatisasi, dan operasional CRM.',
  },
  {
    id: 'third-party-subscription',
    label: 'Third-Party Software Subscription',
    paidTo: 'Vendor Software (Akun Pelanggan)',
    description:
      'Biaya berlangganan platform pihak ketiga seperti langganan tools AI, CRM, atau platform otomatisasi dibayarkan sesuai paket vendor pilihan Anda.',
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
    label: 'Advertising Budget, Hosting & Domain',
    paidTo: 'Platform Iklan / Penyedia Layanan',
    description:
      'Anggaran iklan Meta Ads atau Google Ads serta biaya domain dan hosting tetap terpisah dan dimiliki atas nama akun bisnis Anda.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'ai-lead-routing-automation-concept',
    title: 'Automated Lead Qualification & CRM Routing Workflow',
    statusLabel: 'Concept Project',
    isAiProject: true,
    category: 'Workflow Automation',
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
    imageUrl: VISUAL_ASSETS.caseAiAutomation,
    featured: true,
  },
  {
    id: 'crm-sales-pipeline-demo',
    title: 'CRM Sales Pipeline & Automated Follow-Up System',
    statusLabel: 'Solution Demonstration',
    isAiProject: true,
    category: 'CRM & Sales Pipeline',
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
    imageUrl: VISUAL_ASSETS.caseCrmPipeline,
    featured: true,
  },
  {
    id: 'growth-ops-reporting-demo',
    title: 'Digital Marketing Operations & Performance Analytics Dashboard',
    statusLabel: 'Solution Demonstration',
    isAiProject: true,
    category: 'Digital Marketing',
    clientContext: 'Demonstrasi Sistem untuk Usaha Ritel & Layanan Jasa',
    overview:
      'Kerangka kerja Digital Marketing yang menggabungkan kalender konten berbantuan AI, struktur kampanye Meta Ads dan Google Ads, serta dashboard Performance Analytics untuk mengevaluasi anggaran iklan.',
    businessChallenge:
      'Pemilik usaha menjalankan iklan tanpa jadwal konten yang terstruktur dan kesulitan membaca efektivitas biaya iklan terhadap jumlah prospek yang masuk.',
    proposedSolution:
      'Menyusun kalender konten terencana, memanfaatkan AI untuk penyusunan variasi materi sesuai profil target audiens, serta menyatukan metrik iklan ke laporan visual Looker Studio.',
    techUsed: ['Meta Ads Manager', 'Google Ads', 'AI Content Workflow', 'Looker Studio', 'Google Analytics'],
    implementationProcess: [
      'Penetapan sasaran Customer Acquisition dan segmentasi audiens utama',
      'Penyusunan alur kerja pembuatan materi konten dan kalender publikasi',
      'Penghubungan pelacakan konversi ke halaman tujuan atau formulir',
      'Penyusunan template laporan Performance Analytics mingguan atau bulanan',
    ],
    deliverables: [
      'Digital Marketing Strategy Brief',
      'Content Calendar Template',
      'Campaign Structure Setup',
      'Performance Analytics Dashboard',
    ],
    results: [
      'Proses perencanaan dan produksi materi konten menjadi lebih teratur setiap bulan',
      'Pemilik bisnis dapat membandingkan biaya iklan dan hasil prospek secara transparan',
      'Evaluasi kampanye dilakukan berbasis data pelacakan, bukan sekadar perkiraan',
    ],
    imageUrl: VISUAL_ASSETS.caseGrowthOps,
    featured: true,
  },
  {
    id: 'web-dashboard-supporting-impl',
    title: 'Operational Web Portal & Data Visualization Dashboard',
    statusLabel: 'Supporting Digital Implementation',
    isAiProject: false,
    category: 'Web & System Foundation',
    clientContext: 'Pengalaman Implementasi Pendukung: Sistem Web & Pelaporan Internal',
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
    imageUrl: VISUAL_ASSETS.modernSystemsVisual,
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
      'Membangun dan mengonfigurasi sistem, mulai dari Workflow Automation, pengaturan CRM, hingga persiapan kampanye Digital Marketing, yang diikuti pengujian menyeluruh.',
    deliverables: ['Configured Business System', 'Validation Test & Documentation'],
    icon: 'Workflow',
  },
  {
    number: '06',
    stage: 'Training & Handover',
    title: 'Pelatihan Tim & Penyerahan Akses',
    description:
      'Membimbing pemilik bisnis dan tim menggunakan sistem yang telah dibangun, disertai penyerahan panduan operasional serta akses akun penuh.',
    deliverables: ['Team Training Session', 'User Guide & Full Account Access'],
    icon: 'GraduationCap',
  },
  {
    number: '07',
    stage: 'Monitoring & Optimization',
    title: 'Pemantauan & Optimasi Berkelanjutan',
    description:
      'Evaluasi Performance Analytics, penyesuaian kampanye pemasaran dan iklan, atau pemeliharaan otomatisasi secara berkala bagi klien yang memilih model Managed Services.',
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
      'Consulting Fee, Implementation Fee, dan Ongoing Management Fee dipisahkan secara jelas dari biaya langganan software maupun anggaran iklan Anda.',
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
    'Gizen Labs adalah mitra solusi AI dan teknologi bisnis yang berfokus membantu pemilik bisnis menerapkan AI, mengelola pemasaran dan iklan, serta mengatur hubungan dengan pelanggan agar bisnis berjalan lebih efektif.',
  mission:
    'Menjembatani kesenjangan antara pesatnya perkembangan teknologi AI dengan realitas kebutuhan Business Operations melalui konsultasi yang jujur, implementasi yang praktis, dan pendampingan yang dapat diandalkan.',
  approach:
    'Kami memandang teknologi sebagai alat bantu kerja, bukan tujuan akhir. Sebelum merekomendasikan tools atau membangun Workflow Automation, kami memetakan alur kerja aktual bisnis Anda untuk memastikan solusi yang dipilih benar-benar mengurangi beban manual dan mudah dijalankan tim.',
  beliefs: [
    'Teknologi seharusnya menyederhanakan Business Operations, bukan menambah kerumitan baru bagi pemilik usaha.',
    'Pemilihan tools AI dan software harus bebas dari bias vendor dan disesuaikan dengan skala serta anggaran bisnis.',
    'Pelanggan berhak memegang kendali dan kepemilikan penuh atas akun software, database pelanggan, serta anggaran iklan mereka sendiri.',
    'Kejelasan ruang lingkup dan pemisahan biaya jauh lebih penting daripada janji hasil instan yang berlebihan.',
  ],
};

export const TARGET_CLIENTS: TargetClientGroup[] = [
  {
    id: 'umkm-local',
    name: 'UMKM & Local Businesses',
    segment: 'Utama',
    description:
      'Pemilik usaha yang ingin merapikan pencatatan pelanggan, mengurangi tugas admin manual, dan menjaga konsistensi Digital Marketing tanpa harus merekrut tim IT penuh waktu.',
    painPoints: [
      'Waktu habis untuk membalas pesan berulang dan merekap pesanan',
      'Belum memiliki pencatatan pelanggan dan sistem tindak lanjut yang rapi',
    ],
    gizenSolution:
      'AI Consulting untuk memilih tools hemat biaya, konfigurasi CRM dasar, serta Workflow Automation sederhana.',
    icon: 'Store',
  },
  {
    id: 'online-ecommerce',
    name: 'Online Business & E-Commerce',
    segment: 'Utama',
    description:
      'Bisnis penjualan daring yang membutuhkan integrasi alur pesanan, Advertising Management yang terukur, serta komunikasi pelanggan yang lebih responsif.',
    painPoints: [
      'Kesulitan membaca efektivitas Meta Ads atau Google Ads serta menjaga jadwal konten',
      'Prospek dari iklan belum tercatat otomatis ke daftar tindak lanjut',
    ],
    gizenSolution:
      'Digital Marketing dan Advertising Management yang terintegrasi dengan Performance Analytics serta Sales Pipeline CRM.',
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
    id: 'digital-marketing',
    name: 'Digital Marketing & Advertising Management',
    description:
      'Strategi pemasaran digital, pemanfaatan AI untuk produksi konten sesuai merek, dan evaluasi iklan berbasis Performance Analytics.',
    plannedTopics: [
      'Menyusun Kalender Konten Berbantuan AI Tanpa Kehilangan Karakter Bisnis',
      'Cara Membaca Laporan Meta Ads dan Google Ads untuk Pemilik Usaha',
    ],
    icon: 'TrendingUp',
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
      'Gizen Labs berfokus pada enam solusi utama: Pembuatan Website & Aplikasi Web, Kustomisasi Skill & Asisten AI, AI Consulting & Business Strategy, Workflow Automation & AI Integration, Digital Marketing & Advertising Management, serta Customer Relationship Management (CRM) Solutions untuk membantu bisnis bekerja lebih efektif.',
    category: 'Umum',
  },
  {
    id: 'faq-2',
    question: 'Apa yang dimaksud dengan layanan AI Consulting & Business Strategy?',
    answer:
      'AI Consulting adalah layanan pendampingan untuk menganalisis proses Business Operations Anda saat ini, menemukan pekerjaan yang dapat disederhanakan dengan AI atau Workflow Automation, memilih tools yang sesuai anggaran, dan menyusun peta jalan implementasi sebelum Anda mengeluarkan biaya untuk membangun sistem.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-3',
    question: 'Apakah Gizen Labs juga membantu tahap Implementation secara langsung?',
    answer:
      'Ya. Melalui skema Implementation, kami tidak hanya memberikan saran strategi, tetapi juga mengonfigurasi tools AI, membangun Workflow Automation, melakukan AI Integration antar aplikasi yang Anda gunakan, menjalankan pengujian, dan melatih tim Anda mengoperasikannya.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-4',
    question: 'Apakah saya harus memahami pemrograman atau teknis terlebih dahulu?',
    answer:
      'Tidak perlu. Anda cukup menjelaskan hambatan operasional dan target bisnis yang ingin dicapai. Gizen Labs menerjemahkan kebutuhan tersebut menjadi rancangan sistem dan panduan operasional yang mudah diikuti oleh tim non-teknis.',
    category: 'Umum',
  },
  {
    id: 'faq-5',
    question: 'Apakah Gizen Labs bisa menangani Digital Marketing dan Advertising Management?',
    answer:
      'Ya. Kami menyediakan layanan Digital Marketing & Advertising Management yang mencakup penyusunan strategi, pembuatan kalender serta materi konten berbantuan AI, pengelolaan Meta Ads dan Google Ads untuk mendukung Customer Acquisition, serta laporan Performance Analytics berkala melalui skema Managed Services.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-6',
    question: 'Bagaimana peran Gizen Labs dalam penataan sistem Customer Relationship Management (CRM)?',
    answer:
      'Kami membantu mulai dari pemilihan platform CRM (seperti HubSpot atau Zoho CRM), penataan database pelanggan, perancangan Lead Management dan tahapan Sales Pipeline, hingga otomatisasi pengingat tindak lanjut agar tidak ada prospek yang terlewat.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-7',
    question: 'Platform atau tools AI apa saja yang dapat digunakan?',
    answer:
      'Gizen Labs menggunakan pendekatan bebas keterikatan vendor sehingga tidak terikat pada satu merek software tertentu. Beberapa contoh platform yang dapat dievaluasi antara lain ChatGPT, Claude, dan Gemini untuk AI; Make, Zapier, dan n8n untuk Workflow Automation; HubSpot dan Zoho CRM untuk CRM; serta Meta Ads, Google Ads, Brevo, Google Analytics, dan Looker Studio untuk Digital Marketing dan Performance Analytics. Penyebutan platform tersebut merupakan contoh teknologi, bukan klaim kemitraan resmi.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-8',
    question: 'Apakah biaya langganan software AI dan platform pihak ketiga dibayar terpisah?',
    answer:
      'Ya. Consulting Fee, Implementation Fee, maupun Ongoing Management Fee dari Gizen Labs selalu dipisahkan secara jelas dari biaya langganan software pihak ketiga, biaya pemakaian API AI, biaya hosting atau domain, serta anggaran iklan. Dengan pemisahan ini, seluruh komponen biaya dapat Anda tinjau secara transparan.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-9',
    question: 'Bisakah saya menggunakan akun langganan software milik perusahaan sendiri?',
    answer:
      'Sangat disarankan. Apabila memungkinkan, akun AI, CRM, platform Workflow Automation, maupun akun iklan dibuat atas nama bisnis Anda sendiri sehingga perusahaan Anda memegang kendali penuh atas akses dan data pelanggan.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-10',
    question: 'Bagaimana alur proses konsultasi dari awal hingga sistem berjalan?',
    answer:
      'Proses dimulai dari pengisian formulir atau diskusi awal pada tahap Discovery untuk memahami tantangan utama bisnis Anda. Setelah itu kami melakukan Business Assessment dan Solution Design sebelum menyampaikan Proposal & Agreement berisi rincian Hasil Kerja, jadwal pengerjaan, dan pemisahan biaya untuk disepakati bersama.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-11',
    question: 'Bagaimana penentuan biaya kerja sama dengan Gizen Labs?',
    answer:
      'Biaya jasa bergantung pada skema kerja sama yang dipilih (Consulting satu kali, Implementation berbasis ruang lingkup kerja, atau Managed Services berbasis kontrak berkelanjutan) serta kompleksitas alur kerja yang diintegrasikan. Estimasi biaya disampaikan secara terbuka setelah kami memahami kebutuhan Anda pada sesi evaluasi awal.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-12',
    question: 'Apakah tersedia layanan pendampingan jangka panjang melalui Managed Services?',
    answer:
      'Ya. Untuk kebutuhan pemeliharaan jangka panjang, pemantauan Workflow Automation, pengelolaan CRM harian, atau optimasi Advertising Management dan laporan Performance Analytics berkala, tersedia skema Managed Services berbasis kontrak yang terpisah dari konsultasi satu kali.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-13',
    question: 'Siapa yang memegang kepemilikan sistem, akun, dan database bisnis?',
    answer:
      'Pelanggan merupakan pemilik sah atas akun platform, database pelanggan, serta konfigurasi sistem bisnisnya. Seluruh ketentuan mengenai kepemilikan akun dan serah terima akses disepakati secara tertulis sejak tahap Proposal & Agreement hingga Training & Handover.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-14',
    question: 'Apakah Gizen Labs melayani bisnis di luar Madiun secara remote?',
    answer:
      'Ya. Meskipun berbasis di Madiun, Jawa Timur, seluruh proses AI Consulting, Implementation, pelatihan tim secara daring, hingga Managed Services dapat dijalankan secara remote untuk bisnis di seluruh Indonesia.',
    category: 'Umum',
  },
  {
    id: 'faq-15',
    question: 'Jenis website apa saja yang dapat dibuat melalui layanan Pembuatan Website & Aplikasi Web?',
    answer:
      'Kami membangun website bisnis atau company profile, landing page promosi untuk kampanye iklan, katalog layanan, hingga aplikasi web maupun dashboard internal kustom yang dapat dihubungkan langsung ke WhatsApp, formulir prospek, dan CRM. Biaya domain serta hosting dipisahkan secara transparan atas nama akun bisnis Anda.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-16',
    question: 'Apa yang dimaksud dengan Kustomisasi Skill & Asisten AI untuk bisnis?',
    answer:
      'Layanan ini menyesuaikan instruksi khusus, aturan bahasa brand, SOP, dan template alur kerja pada tools AI (seperti ChatGPT, Claude, atau Gemini) agar hasilnya relevan untuk tim Anda. Contohnya asisten balasan CS/admin, penyusun draf penawaran, perangkum dokumen internal, atau asisten konten pemasaran yang langsung bisa dipakai tim non-teknis.',
    category: 'Solusi & Layanan',
  },
];

export const INTERESTED_SOLUTION_OPTIONS = [
  'Pembuatan Website & Aplikasi Web',
  'Kustomisasi Skill & Asisten AI',
  'AI Consulting & Business Strategy',
  'Workflow Automation & AI Integration',
  'Digital Marketing & Advertising Management',
  'Customer Relationship Management (CRM)',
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
