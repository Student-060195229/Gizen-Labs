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
  heroSubcopyId:
    'Kami membantu bisnis menyederhanakan pekerjaan, mengotomatisasi proses, dan berkembang lebih cerdas melalui solusi AI dan teknologi digital.',
  heroSubcopyEn:
    'We help businesses simplify operations, automate workflows, and grow smarter through practical AI and digital solutions.',
  positioning:
    'Gizen Labs membantu bisnis mengidentifikasi peluang penggunaan AI, mengimplementasikan teknologi yang tepat, mengotomatisasi proses kerja, dan mengelola aktivitas digital melalui solusi yang praktis sesuai kebutuhan operasional.',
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
  { label: 'Home', href: '/' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'How We Work', href: '/how-we-work' },
  { label: 'About Us', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
];

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    id: 'manual-work',
    number: '01',
    title: 'Too Much Manual Work',
    description:
      'Pekerjaan administratif, rekap data, pemrosesan dokumen, dan input berulang menghabiskan waktu produktif pemilik bisnis dan tim setiap hari.',
    impact: 'Beban kerja operasional tinggi dan rawan kesalahan pencatatan.',
    recommendedSolution: 'AI Automation & Integration',
    solutionId: 'ai-automation-integration',
  },
  {
    id: 'marketing-time',
    number: '02',
    title: 'Marketing Takes Too Much Time',
    description:
      'Pemilik usaha kesulitan membagi waktu untuk menyusun konten pemasaran, menjaga konsistensi media sosial, sekaligus mengelola kampanye iklan.',
    impact: 'Aktivitas pemasaran terhenti saat operasional bisnis sedang sibuk.',
    recommendedSolution: 'Digital Marketing & Growth Operations',
    solutionId: 'digital-marketing-growth-operations',
  },
  {
    id: 'missed-followups',
    number: '03',
    title: 'Customer Follow-ups Get Missed',
    description:
      'Banyak pertanyaan calon pelanggan masuk dari berbagai kanal, namun tidak terdokumentasi atau terlambat ditindaklanjuti karena belum ada sistem CRM.',
    impact: 'Peluang penjualan hilang sebelum sempat diproses tim.',
    recommendedSolution: 'CRM & Customer Relationship Solutions',
    solutionId: 'crm-customer-relationship-solutions',
  },
  {
    id: 'disorganized-data',
    number: '04',
    title: 'Business Data Is Disorganized',
    description:
      'Data pelanggan, riwayat transaksi, dan laporan penjualan tersebar di berbagai file, chat, dan spreadsheet yang tidak saling terhubung.',
    impact: 'Sulit membaca performa usaha dan mengambil keputusan dengan cepat.',
    recommendedSolution: 'AI Automation & CRM Solutions',
    solutionId: 'crm-customer-relationship-solutions',
  },
  {
    id: 'ai-implementation-gap',
    number: '05',
    title: 'AI Tools Are Difficult to Implement',
    description:
      'Banyak pilihan tools AI di pasar, namun membingungkan untuk memilih yang tepat guna dan sulit mengintegrasikannya ke alur kerja bisnis tanpa tenaga khusus.',
    impact: 'Berlangganan berbagai tools tanpa dampak nyata pada efisiensi kerja.',
    recommendedSolution: 'AI Consulting & Business Strategy',
    solutionId: 'ai-consulting-business-strategy',
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: 'ai-consulting-business-strategy',
    number: '01',
    title: 'AI Consulting & Business Strategy',
    subtitle: 'Understand & Plan',
    shortDescription:
      'Membantu bisnis memahami peluang penggunaan Artificial Intelligence dan menentukan strategi implementasi berdasarkan kebutuhan, proses kerja, dan kapasitas bisnis.',
    fullDescription:
      'Layanan konsultasi strategis untuk pemilik usaha dan tim manajemen yang ingin memanfaatkan AI secara realistis tanpa pemborosan. Kami memetakan alur kerja yang ada, mengevaluasi kesiapan tim serta data, memilih tools yang sesuai anggaran, dan menyusun roadmap penerapan bertahap.',
    customerProblems: [
      'Bingung menentukan tools AI yang benar-benar relevan untuk jenis usaha',
      'Khawatir berinvestasi pada software yang akhirnya tidak terpakai oleh tim',
      'Belum memiliki peta jalan yang jelas untuk mulai mengadopsi AI',
    ],
    solutionApproach:
      'Kami memulai dari audit proses bisnis harian, bukan dari tren teknologi. Rekomendasi disusun berdasarkan prioritas dampak operasional, kemudahan adopsi tim, dan transparansi biaya.',
    capabilities: [
      'AI Readiness Assessment',
      'Business Process Analysis',
      'AI Opportunity Identification',
      'AI Tools Selection',
      'AI Adoption Roadmap',
      'AI Strategy for Business',
      'AI Productivity Consulting',
      'AI Training & Team Enablement',
    ],
    deliverables: [
      'Business Assessment',
      'AI Opportunity Map',
      'Rekomendasi teknologi',
      'Rekomendasi tools',
      'Roadmap implementasi',
      'Estimasi biaya dan tahapan pengerjaan',
    ],
    deliveryModes: ['Consulting'],
    icon: 'Compass',
  },
  {
    id: 'ai-automation-integration',
    number: '02',
    title: 'AI Automation & Integration',
    subtitle: 'Automate & Connect',
    shortDescription:
      'Membantu bisnis mengurangi pekerjaan manual dan meningkatkan efisiensi melalui automasi alur kerja serta integrasi antar aplikasi berbasis AI.',
    fullDescription:
      'Kami merancang dan menghubungkan berbagai aplikasi yang sudah digunakan bisnis Anda (mulai dari email, formulir, spreadsheet, dokumen, hingga sistem internal) dengan dukungan AI untuk pemrosesan data, pelaporan otomatis, dan komunikasi pelanggan yang lebih responsif.',
    customerProblems: [
      'Terlalu banyak pekerjaan input data berulang antar file dan aplikasi',
      'Pembuatan laporan operasional dan rekap dokumen memakan waktu lama',
      'Aplikasi bisnis berjalan terpisah sehingga alur informasi sering terhambat',
    ],
    solutionApproach:
      'Menyusun diagram alur kerja terlebih dahulu, lalu mengonfigurasi automasi menggunakan platform integrasi yang sesuai (seperti Make, Zapier, n8n, atau API kustom) disertai pengujian dan panduan pengguna.',
    capabilities: [
      'Workflow Automation',
      'AI Assistant Implementation',
      'Document Processing Automation',
      'Automated Reporting',
      'Application Integration',
      'Customer Communication Automation',
      'Automated Data Processing',
      'Internal Business Workflow',
    ],
    deliverables: [
      'Workflow Diagram',
      'Automation Configuration',
      'Application Integration',
      'System Documentation',
      'Testing & Validation',
      'User Guide',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    icon: 'Workflow',
  },
  {
    id: 'digital-marketing-growth-operations',
    number: '03',
    title: 'Digital Marketing & Growth Operations',
    subtitle: 'Plan, Execute & Evaluate',
    shortDescription:
      'Membantu bisnis merencanakan, menjalankan, dan mengevaluasi aktivitas pemasaran digital dengan dukungan AI serta sistem operasional yang terstruktur.',
    fullDescription:
      'Solusi menyeluruh bagi pemilik bisnis yang tidak memiliki waktu atau tim khusus untuk mengelola pemasaran digital. Kami memadukan strategi pemasaran terstruktur, produksi materi konten berbantuan AI, pengelolaan iklan berbayar, dan pelaporan kinerja yang transparan.',
    customerProblems: [
      'Tidak memiliki waktu menyusun konten dan mengelola media sosial secara konsisten',
      'Kesulitan mengatur dan mengevaluasi iklan Meta Ads maupun Google Ads',
      'Aktivitas marketing belum terukur dan belum terhubung ke alur penjualan',
    ],
    solutionApproach:
      'Menyusun kalender konten dan struktur kampanye yang selaras dengan target pasar, memanfaatkan AI untuk mempercepat penyusunan materi sesuai panduan merek, lalu mengevaluasi metrik kampanye secara berkala.',
    capabilities: [
      'Digital Marketing Strategy',
      'AI-assisted Content Creation',
      'Social Media Management',
      'Meta Ads Management',
      'Google Ads Management',
      'Marketing Campaign Planning',
      'Marketing Performance Analysis',
      'Marketing Workflow Automation',
    ],
    deliverables: [
      'Marketing Strategy',
      'Content Calendar',
      'Campaign Setup',
      'Content Materials sesuai scope',
      'Advertising Performance Report',
      'Optimization Recommendations',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    commercialNote:
      'Biaya jasa layanan Gizen Labs dipisahkan secara jelas dari advertising budget (biaya iklan Meta Ads / Google Ads) yang dibayarkan langsung oleh pelanggan ke platform iklan.',
    icon: 'TrendingUp',
  },
  {
    id: 'crm-customer-relationship-solutions',
    number: '04',
    title: 'CRM & Customer Relationship Solutions',
    subtitle: 'Organize & Retain',
    shortDescription:
      'Membantu bisnis mengelola calon pelanggan, database pelanggan, komunikasi, proses penjualan, dan tindak lanjut menggunakan CRM serta automasi.',
    fullDescription:
      'Banyak peluang penjualan terlewat hanya karena pencatatan calon pelanggan masih tersebar di chat pribadi atau spreadsheet. Kami membantu memilih, mengonfigurasi, dan mengotomatisasi sistem CRM agar seluruh tim memiliki visibilitas penuh terhadap pipeline penjualan.',
    customerProblems: [
      'Calon pelanggan yang sudah bertanya sering lupa ditindaklanjuti (missed follow-up)',
      'Data pelanggan tidak terorganisasi dan sulit disegmentasi untuk penawaran ulang',
      'Belum ada visibilitas tahapan penjualan (sales pipeline) dari prospek hingga closing',
    ],
    solutionApproach:
      'Merancang struktur data pelanggan dan tahapan pipeline sesuai proses penjualan aktual bisnis Anda, kemudian mengonfigurasi CRM serta automasi pengingat follow-up tanpa membebani tim operasional.',
    capabilities: [
      'CRM Consultation',
      'CRM Setup & Configuration',
      'Customer Database Management',
      'Lead Management',
      'Sales Pipeline Setup',
      'Customer Follow-up Automation',
      'Customer Segmentation',
      'AI-assisted Customer Insights',
    ],
    deliverables: [
      'CRM Configuration',
      'Customer Data Structure',
      'Sales Pipeline',
      'Automation Workflow',
      'Reporting Dashboard jika diperlukan',
      'User Documentation',
    ],
    deliveryModes: ['Consulting', 'Implementation', 'Managed Services'],
    icon: 'Users',
  },
];

export const SUPPORTING_SERVICES: SupportingServiceItem[] = [
  {
    id: 'ai-training-enablement',
    title: 'AI Training & Enablement',
    description:
      'Sesi pelatihan terstruktur untuk membantu pemilik bisnis dan tim menggunakan tools AI secara aman dan produktif dalam pekerjaan harian.',
    whenRelevant: 'Ditawarkan saat tim membutuhkan peningkatan kapabilitas adopsi AI internal.',
    icon: 'GraduationCap',
  },
  {
    id: 'data-processing-reporting',
    title: 'Data Processing & Reporting',
    description:
      'Penataan data operasional dan penyusunan dashboard pelaporan agar manajemen lebih mudah memantau kinerja bisnis.',
    whenRelevant: 'Ditawarkan saat data bisnis perlu dirapikan sebagai fondasi automasi atau CRM.',
    icon: 'BarChart3',
  },
  {
    id: 'ai-personal-productivity',
    title: 'AI Personal Productivity',
    description:
      'Pendampingan individu profesional dalam menyusun alur kerja pribadi berbasis AI untuk riset, penulisan, dan pengelolaan tugas.',
    whenRelevant: 'Relevan bagi konsultan, manajer, atau praktisi independen.',
    icon: 'Sparkles',
  },
  {
    id: 'website-landing-page-development',
    title: 'Website & Landing Page Development',
    description:
      'Pengembangan website profil atau landing page kampanye yang terhubung dengan alur lead capture, formulir, dan CRM.',
    whenRelevant: 'Ditawarkan sebagai fondasi digital pendukung ketika bisnis belum memiliki titik konversi web yang memadai.',
    icon: 'Globe',
  },
  {
    id: 'custom-digital-tools',
    title: 'Custom Digital Tools',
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
    name: 'Consulting',
    subtitle: 'Understand the Problem',
    description:
      'Gizen Labs membantu pemilik bisnis memahami hambatan operasional, mengevaluasi kesiapan teknologi, dan menyusun rekomendasi solusi yang objektif sebelum investasi implementasi.',
    engagementBasis: 'Sesi konsultasi & penyusunan assessment satu kali atau bertahap.',
    examples: [
      'AI Consultation',
      'Business Assessment',
      'Technology Selection',
      'AI Adoption Roadmap',
    ],
    icon: 'Compass',
  },
  {
    id: 'implementation',
    code: 'B',
    name: 'Implementation',
    subtitle: 'Build the Solution',
    description:
      'Gizen Labs mengonfigurasi, mengintegrasikan, dan menerapkan solusi yang telah disepakati hingga siap digunakan oleh tim bisnis Anda lengkap dengan dokumentasi dan pelatihan dasar.',
    engagementBasis: 'Proyek implementasi berbasis ruang lingkup (scope) dan deliverables yang disepakati.',
    examples: [
      'AI Implementation',
      'Workflow Automation',
      'CRM Setup & Pipeline',
      'Marketing System Setup',
      'Third-party Application Integration',
    ],
    icon: 'Layers',
  },
  {
    id: 'managed-services',
    code: 'C',
    name: 'Managed Services',
    subtitle: 'Operate & Optimize',
    description:
      'Berbeda dari konsultasi satu kali, layanan ini merupakan pendampingan berkelanjutan berbasis kontrak untuk mengelola, memantau, dan mengoptimalkan sistem maupun operasional digital Anda.',
    engagementBasis: 'Kontrak pengelolaan operasional berkelanjutan (bulanan/berkala sesuai perjanjian).',
    examples: [
      'CRM Management',
      'Digital Marketing Management',
      'Advertising Optimization',
      'Automation Monitoring',
      'Performance Reporting',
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
      'Model bahasa dan asisten AI yang dapat dievaluasi untuk penulisan, analisis dokumen, ringkasan informasi, dan asisten kerja internal.',
    tools: [
      {
        name: 'ChatGPT',
        role: 'AI Workspace & API',
        description: 'Digunakan untuk asisten produktivitas tim, penyusunan draf konten, serta pemrosesan teks terstruktur.',
      },
      {
        name: 'Claude',
        role: 'Reasoning & Document AI',
        description: 'Pertimbangan kuat untuk analisis dokumen panjang, penyusunan SOP bisnis, dan asisten kerja analitis.',
      },
      {
        name: 'Gemini',
        role: 'Multimodal & Workspace AI',
        description: 'Integrasi fleksibel untuk pengolahan data multimodal, produktivitas dokumen, dan layanan API.',
      },
    ],
  },
  {
    id: 'automation',
    category: 'Workflow Automation',
    icon: 'Workflow',
    summary:
      'Platform penghubung antar aplikasi untuk mengotomatisasi perpindahan data, notifikasi, dan pemicu tugas tanpa ketergantungan manual.',
    tools: [
      {
        name: 'Make',
        role: 'Visual Scenario Builder',
        description: 'Cocok untuk membangun alur kerja multi-langkah dengan visualisasi skenario yang mudah diaudit.',
      },
      {
        name: 'Zapier',
        role: 'App-to-App Connector',
        description: 'Menyediakan ribuan konektor aplikasi SaaS bisnis siap pakai untuk automasi cepat.',
      },
      {
        name: 'n8n',
        role: 'Flexible Workflow Engine',
        description: 'Alternatif workflow automation yang fleksibel untuk skenario integrasi AI dan kontrol data lebih mendalam.',
      },
    ],
  },
  {
    id: 'crm',
    category: 'CRM & Customer Data',
    icon: 'Users',
    summary:
      'Sistem pengelolaan kontak, riwayat komunikasi, dan sales pipeline agar tidak ada prospek yang terlewat.',
    tools: [
      {
        name: 'HubSpot',
        role: 'CRM & Pipeline Platform',
        description: 'Pengelolaan database kontak, pelacakan deal pipeline, dan integrasi formulir pemasaran.',
      },
      {
        name: 'Zoho CRM',
        role: 'Structured Business CRM',
        description: 'Opsi CRM terstruktur untuk pengelolaan prospek, segmentasi pelanggan, dan automasi follow-up.',
      },
    ],
  },
  {
    id: 'marketing',
    category: 'Digital Marketing & Outreach',
    icon: 'Target',
    summary:
      'Kanal akuisisi berbayar dan sistem komunikasi pemasaran terarah yang dapat diintegrasikan dengan pelacakan konversi.',
    tools: [
      {
        name: 'Meta Ads',
        role: 'Social Advertising',
        description: 'Pengelolaan kampanye iklan Facebook & Instagram yang terarah ke formulir prospek atau WhatsApp.',
      },
      {
        name: 'Google Ads',
        role: 'Search & Intent Ads',
        description: 'Kampanye pencarian Google untuk menjangkau calon pelanggan yang aktif mencari solusi bisnis Anda.',
      },
      {
        name: 'Brevo',
        role: 'Email & Campaign Automation',
        description: 'Pengiriman email pemasaran tersegmentasi dan automasi tindak lanjut komunikasi pelanggan.',
      },
    ],
  },
  {
    id: 'analytics',
    category: 'Analytics & Reporting',
    icon: 'BarChart3',
    summary:
      'Perangkat pemantauan trafik, atribusi pemasaran, dan penyajian laporan kinerja bisnis yang mudah dibaca.',
    tools: [
      {
        name: 'Google Analytics',
        role: 'Web & Funnel Tracking',
        description: 'Mengukur sumber kunjungan, perilaku pengguna, serta konversi dari kampanye pemasaran.',
      },
      {
        name: 'Looker Studio',
        role: 'Executive Reporting',
        description: 'Menyatukan data pemasaran dan operasional ke dalam laporan visual yang ringkas bagi pemilik bisnis.',
      },
    ],
  },
];

export const THIRD_PARTY_COST_POLICY: TransparencyCostItem[] = [
  {
    id: 'service-fee',
    label: 'Professional Service Fee',
    paidTo: 'Gizen Labs',
    description: 'Biaya jasa konsultasi, analisis proses bisnis, perancangan strategi, dan penyusunan roadmap.',
  },
  {
    id: 'implementation-fee',
    label: 'Implementation Fee',
    paidTo: 'Gizen Labs',
    description: 'Biaya pengerjaan teknis untuk konfigurasi CRM, pembangunan alur automasi, integrasi API, dan dokumentasi.',
  },
  {
    id: 'ongoing-management-fee',
    label: 'Ongoing Management Fee',
    paidTo: 'Gizen Labs (Opsional / Kontrak)',
    description: 'Biaya pengelolaan berkelanjutan untuk Managed Services seperti operasional iklan, pemantauan automasi, dan manajemen CRM.',
  },
  {
    id: 'third-party-subscription',
    label: 'Third-Party Subscription Cost',
    paidTo: 'Vendor Software (Akun Pelanggan)',
    description: 'Biaya berlangganan platform pihak ketiga seperti langganan AI, CRM, atau platform automasi dibayarkan sesuai paket vendor pilihan Anda.',
  },
  {
    id: 'api-usage',
    label: 'API Usage Cost',
    paidTo: 'Penyedia API AI',
    description: 'Biaya pemakaian token/API AI yang bergantung pada volume penggunaan operasional bisnis Anda secara aktual.',
  },
  {
    id: 'ad-budget-hosting',
    label: 'Advertising Budget, Hosting & Domain',
    paidTo: 'Platform Iklan / Provider',
    description: 'Anggaran iklan (Meta Ads / Google Ads) serta biaya domain atau hosting tetap terpisah dan dimiliki atas nama akun bisnis Anda.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'ai-lead-routing-automation-concept',
    title: 'Alur Otomatisasi Kualifikasi Prospek & Pencatatan CRM',
    statusLabel: 'Concept Project',
    isAiProject: true,
    category: 'AI Automation',
    clientContext: 'Model Arsitektur untuk Bisnis Jasa & UMKM B2B/B2C',
    overview:
      'Rancangan sistem terintegrasi yang menghubungkan formulir masuk dari website atau kanal pesan ke penyaringan awal berbantuan AI, pencatatan otomatis ke CRM, dan notifikasi tindak lanjut ke tim penjualan.',
    businessChallenge:
      'Pertanyaan calon pelanggan sering menumpuk di chat tanpa ringkasan kebutuhan, sehingga tim lambat merespons prospek yang siap bertransaksi.',
    proposedSolution:
      'Menghubungkan form masuk dengan skenario workflow automation untuk merangkum kebutuhan prospek menggunakan AI, mengategorikan urgensi, membuat kontak di CRM, dan menjadwalkan pengingat follow-up.',
    techUsed: ['Make / n8n', 'AI Text Classification API', 'HubSpot / Zoho CRM', 'Webhook'],
    implementationProcess: [
      'Pemetaan sumber masuk prospek dan format data kebutuhan pelanggan',
      'Penyusunan prompt klasifikasi dan struktur field CRM',
      'Konfigurasi skenario automasi dan pengujian alur kegagalan (error handling)',
      'Penyusunan dokumentasi dan panduan pemantauan untuk tim',
    ],
    deliverables: [
      'Workflow Architecture Diagram',
      'Skenario Automasi Terkonfigurasi',
      'Struktur Pipeline & Field CRM',
      'Panduan Operasional & Testing Log',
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
    title: 'Sistem Pipeline Penjualan & Otomatisasi Follow-Up Pelanggan',
    statusLabel: 'Product Demonstration',
    isAiProject: true,
    category: 'CRM & Sales Pipeline',
    clientContext: 'Demonstrasi Solusi untuk Bisnis Online & Usaha Lokal Berkembang',
    overview:
      'Demonstrasi konfigurasi CRM yang memusatkan database pelanggan, membagi tahapan penjualan secara visual, dan memicu pesan pengingat terjadwal ketika prospek belum merespons penawaran.',
    businessChallenge:
      'Data pelanggan tersebar di banyak lembar kerja terpisah dan riwayat komunikasi tidak tercatat saat staf berganti atau sedang sibuk.',
    proposedSolution:
      'Merancang struktur data pelanggan terpusat dengan tahapan pipeline (Baru, Diskusi, Penawaran, Disepakati) serta automasi pengingat tindak lanjut berbasis status.',
    techUsed: ['CRM Platform', 'Automation Workflow', 'AI Summary Prompts', 'Brevo / Email'],
    implementationProcess: [
      'Audit tahapan penjualan dan kategori pelanggan yang dibutuhkan',
      'Standardisasi kolom data kontak dan riwayat interaksi',
      'Konfigurasi tahapan pipeline dan pemicu pengingat otomatis',
      'Simulasi alur transaksi dari prospek masuk hingga pasca-layanan',
    ],
    deliverables: [
      'Customer Data Structure Schema',
      'Konfigurasi Sales Pipeline',
      'Template Pesan & Alur Follow-up',
      'Dokumentasi Pengguna untuk Tim Sales',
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
    title: 'Operasional Pemasaran Digital & Pelaporan Kinerja Terpadu',
    statusLabel: 'Product Demonstration',
    isAiProject: true,
    category: 'Digital Marketing Ops',
    clientContext: 'Demonstrasi Sistem untuk Usaha Ritel & Layanan Jasa',
    overview:
      'Kerangka kerja operasional pemasaran yang menggabungkan kalender konten berbantuan AI, struktur kampanye iklan Meta/Google Ads, dan dashboard laporan berkala untuk evaluasi anggaran iklan.',
    businessChallenge:
      'Pemilik usaha menjalankan iklan tanpa jadwal konten yang terstruktur dan kesulitan membaca efektivitas biaya iklan terhadap jumlah prospek yang masuk.',
    proposedSolution:
      'Menyusun kalender konten terencana, memanfaatkan AI untuk penyusunan variasi materi sesuai profil target audiens, serta menyatukan metrik iklan ke laporan visual Looker Studio.',
    techUsed: ['Meta Ads Manager', 'Google Ads', 'AI Content Workflow', 'Looker Studio', 'Google Analytics'],
    implementationProcess: [
      'Penetapan sasaran kampanye dan segmentasi audiens utama',
      'Penyusunan workflow pembuatan materi konten dan kalender publikasi',
      'Penghubungan pelacakan konversi ke halaman tujuan atau formulir',
      'Penyusunan template laporan performa mingguan/bulanan',
    ],
    deliverables: [
      'Marketing Strategy Brief',
      'Content Calendar Template',
      'Struktur Setup Kampanye Iklan',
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
    statusLabel: 'Supporting Digital Implementation',
    isAiProject: false,
    category: 'Web & System Foundation',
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
      'Fondasi sistem digital yang siap diintegrasikan dengan automasi di tahap berikutnya',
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
      'Sesi diskusi awal untuk memahami model bisnis, target pasar, hambatan operasional harian, serta tools yang saat ini sudah digunakan.',
    deliverables: ['Ringkasan Kebutuhan Awal', 'Identifikasi Masalah Utama'],
    icon: 'Search',
  },
  {
    number: '02',
    stage: 'Business Assessment',
    title: 'Evaluasi Proses Kerja & Kesiapan Teknologi',
    description:
      'Menilai alur kerja yang paling memakan waktu, kerapian data, serta kesiapan tim untuk menentukan area mana yang layak dibantu AI atau automasi.',
    deliverables: ['Business Process Notes', 'Pemetaan Peluang AI & Automasi'],
    icon: 'Activity',
  },
  {
    number: '03',
    stage: 'Solution Design',
    title: 'Perancangan Solusi & Pemilihan Tools',
    description:
      'Merancang arsitektur solusi yang praktis (tool-agnostic), menyusun alur integrasi, dan memilih kombinasi software yang sesuai dengan anggaran bisnis.',
    deliverables: ['Rancangan Arsitektur Solusi', 'Rekomendasi Tools & Estimasi Kebutuhan'],
    icon: 'Layers',
  },
  {
    number: '04',
    stage: 'Proposal & Agreement',
    title: 'Proposal, Ruang Lingkup & Transparansi Biaya',
    description:
      'Menyepakati rincian pekerjaan, deliverables, jadwal pengerjaan, pembagian biaya jasa dengan biaya software pihak ketiga, serta kepemilikan akun/data.',
    deliverables: ['Proposal Ruang Lingkup Kerja', 'Jadwal & Kesepakatan Biaya Transparan'],
    icon: 'FileText',
  },
  {
    number: '05',
    stage: 'Implementation',
    title: 'Konfigurasi, Integrasi & Pengujian',
    description:
      'Membangun dan mengonfigurasi sistem (mulai dari automasi workflow, setup CRM, hingga persiapan kampanye digital) yang diikuti pengujian menyeluruh.',
    deliverables: ['Sistem Terkonfigurasi', 'Hasil Uji Validasi & Dokumentasi'],
    icon: 'Workflow',
  },
  {
    number: '06',
    stage: 'Training & Handover',
    title: 'Pelatihan Tim & Penyerahan Akses',
    description:
      'Membimbing pemilik bisnis dan tim menggunakan sistem yang telah dibangun, disertai penyerahan panduan operasional serta akses akun penuh.',
    deliverables: ['Sesi Pelatihan Tim', 'User Guide & Akses Akun Penuh'],
    icon: 'GraduationCap',
  },
  {
    number: '07',
    stage: 'Monitoring & Optimization',
    title: 'Pemantauan & Optimasi Berkelanjutan',
    description:
      'Evaluasi performa sistem, penyesuaian kampanye pemasaran, atau pemeliharaan automasi secara berkala bagi klien yang memilih model Managed Services.',
    deliverables: ['Laporan Evaluasi Berkala', 'Rekomendasi Optimasi Lanjutan'],
    icon: 'RefreshCw',
  },
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'business-first',
    number: '01',
    title: 'Business-First Approach',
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
    title: 'Flexible Technology Selection',
    description:
      'Pendekatan tool-agnostic memastikan pemilihan tools AI, automasi, dan CRM bebas dari keterikatan satu vendor.',
    highlight: 'Tool-Agnostic',
    icon: 'Shuffle',
  },
  {
    id: 'transparent-pricing',
    number: '04',
    title: 'Transparent Pricing',
    description:
      'Biaya jasa konsultasi, implementasi, dan pengelolaan dipisahkan secara jelas dari biaya langganan software maupun anggaran iklan Anda.',
    highlight: 'Pemisahan Biaya Jelas',
    icon: 'ShieldCheck',
  },
  {
    id: 'structured-delivery',
    number: '05',
    title: 'Structured Delivery',
    description:
      'Tahapan pengerjaan mulai dari Discovery hingga Training & Handover terdokumentasi dengan deliverables yang terukur.',
    highlight: '7 Tahap Terstruktur',
    icon: 'Layers',
  },
  {
    id: 'ongoing-optimization',
    number: '06',
    title: 'Ongoing Optimization',
    description:
      'Tersedia opsi Managed Services berbasis kontrak bagi bisnis yang membutuhkan pendampingan operasional dan optimasi berkelanjutan.',
    highlight: 'Pendampingan Berkelanjutan',
    icon: 'RefreshCw',
  },
];

export const ABOUT_PROFILE = {
  introduction:
    'Gizen Labs adalah mitra solusi AI dan teknologi bisnis (AI & Business Solutions Partner) yang berfokus membantu pemilik bisnis menyederhanakan pekerjaan, menghubungkan sistem kerja, dan membangun operasional digital yang lebih teratur.',
  mission:
    'Menjembatani kesenjangan antara pesatnya perkembangan teknologi AI dengan realitas kebutuhan operasional bisnis melalui konsultasi yang jujur, implementasi yang praktis, dan pendampingan yang dapat diandalkan.',
  approach:
    'Kami memandang teknologi sebagai alat bantu kerja, bukan tujuan akhir. Sebelum merekomendasikan tools atau membangun automasi, kami memetakan alur kerja aktual bisnis Anda untuk memastikan solusi yang dipilih benar-benar mengurangi beban manual dan mudah dijalankan tim.',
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
    segment: 'Primary',
    description:
      'Pemilik usaha yang ingin merapikan pencatatan pelanggan, mengurangi tugas admin manual, dan menjaga konsistensi pemasaran tanpa harus merekrut tim IT penuh waktu.',
    painPoints: [
      'Waktu habis untuk membalas pesan berulang dan merekap pesanan',
      'Belum memiliki pencatatan pelanggan dan follow-up yang rapi',
    ],
    gizenSolution:
      'Konsultasi pemilihan tools hemat biaya, setup CRM sederhana, serta automasi alur kerja dasar.',
    icon: 'Store',
  },
  {
    id: 'online-ecommerce',
    name: 'Online Business & E-Commerce',
    segment: 'Primary',
    description:
      'Bisnis penjualan daring yang membutuhkan integrasi alur pesanan, manajemen kampanye iklan terukur, dan komunikasi pelanggan yang lebih responsif.',
    painPoints: [
      'Kesulitan mengevaluasi efektivitas Meta Ads / Google Ads dan produksi konten',
      'Prospek dari iklan belum tercatat otomatis ke daftar tindak lanjut',
    ],
    gizenSolution:
      'Digital Marketing & Growth Operations terintegrasi dengan pelacakan konversi dan CRM pipeline.',
    icon: 'ShoppingBag',
  },
  {
    id: 'sme',
    name: 'Perusahaan Kecil & Menengah',
    segment: 'Primary',
    description:
      'Perusahaan berkembang dengan beberapa divisi yang membutuhkan sinkronisasi data antar aplikasi, pelaporan otomatis, dan adopsi AI terarah bagi tim.',
    painPoints: [
      'Data penjualan, operasional, dan pelaporan tersebar di banyak file terpisah',
      'Tim membutuhkan panduan jelas dalam memakai AI secara aman dan produktif',
    ],
    gizenSolution:
      'AI Readiness Assessment, integrasi workflow lintas aplikasi, serta pelatihan dan enablement tim.',
    icon: 'Building2',
  },
  {
    id: 'service-business',
    name: 'Bisnis Jasa & Organisasi',
    segment: 'Primary',
    description:
      'Penyedia jasa profesional, klinik, lembaga pendidikan, atau organisasi yang bergantung pada manajemen prospek, penjadwalan, dan pemrosesan dokumen.',
    painPoints: [
      'Calon klien sering tertunda ditindaklanjuti karena proses administrasi masih manual',
      'Pemrosesan dokumen dan laporan berkala memakan banyak jam kerja staf',
    ],
    gizenSolution:
      'CRM & Sales Pipeline setup, automasi pemrosesan dokumen, serta sistem komunikasi pelanggan.',
    icon: 'Briefcase',
  },
  {
    id: 'individual-professionals',
    name: 'Individu Profesional (Target Sekunder)',
    segment: 'Secondary',
    description:
      'Profesional, konsultan, maupun pengelola usaha perseorangan yang membutuhkan konsultasi dan pelatihan penggunaan AI untuk meningkatkan produktivitas kerja pribadi.',
    painPoints: [
      'Bingung memanfaatkan AI secara terstruktur di luar sekadar tanya-jawab dasar',
      'Ingin membangun alur kerja riset, dokumentasi, dan komunikasi yang lebih cepat',
    ],
    gizenSolution:
      'Sesi AI Productivity Consulting dan pendampingan penyusunan alur kerja AI personal.',
    icon: 'UserCheck',
  },
];

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    id: 'ai-for-business',
    name: 'AI for Business',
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
    name: 'AI Tools & Applications',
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
    name: 'Business Automation',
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
    name: 'Digital Marketing',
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
    name: 'CRM & Customer Management',
    description:
      'Praktik terbaik menata database pelanggan, membangun sales pipeline, dan mencegah prospek terlewat dengan follow-up otomatis.',
    plannedTopics: [
      'Tanda-Tanda Bisnis Anda Sudah Membutuhkan Sistem CRM Terstruktur',
      'Merancang Tahapan Sales Pipeline Sederhana untuk Bisnis Jasa & UMKM',
    ],
    icon: 'Users',
  },
  {
    id: 'productivity',
    name: 'Productivity',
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
    question: 'What does Gizen Labs do?',
    answer:
      'Gizen Labs adalah AI & Business Solutions Partner. Kami membantu pemilik bisnis memahami peluang penggunaan AI, menentukan tools yang tepat, membangun automasi alur kerja serta integrasi aplikasi, mengelola operasional pemasaran digital, dan menata sistem CRM untuk pengelolaan pelanggan.',
    category: 'Umum',
  },
  {
    id: 'faq-2',
    question: 'What is AI consulting?',
    answer:
      'AI consulting adalah layanan pendampingan untuk menganalisis proses bisnis Anda saat ini, mengidentifikasi bagian pekerjaan yang bisa disederhanakan dengan AI atau automasi, memilih tools yang sesuai anggaran, dan menyusun roadmap implementasi sebelum Anda mengeluarkan biaya untuk membangun sistem.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-3',
    question: 'Can Gizen help implement AI in my business?',
    answer:
      'Ya. Melalui model delivery Implementation, kami tidak hanya memberikan rekomendasi di atas kertas, tetapi juga membantu mengonfigurasi tools AI, membangun alur automasi, menghubungkan aplikasi yang Anda gunakan, melakukan pengujian, dan melatih tim Anda mengoperasikannya.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-4',
    question: 'Do I need technical knowledge?',
    answer:
      'Tidak perlu. Tugas Anda adalah menjelaskan tantangan operasional dan tujuan bisnis yang ingin dicapai. Gizen Labs akan menerjemahkan kebutuhan tersebut ke dalam rancangan sistem dan dokumentasi panduan yang mudah diikuti oleh tim non-teknis.',
    category: 'Umum',
  },
  {
    id: 'faq-5',
    question: 'Can Gizen manage my digital marketing?',
    answer:
      'Ya. Kami menyediakan layanan Digital Marketing & Growth Operations yang mencakup strategi pemasaran, penyusunan kalender dan materi konten berbantuan AI, serta pengelolaan dan evaluasi Meta Ads atau Google Ads. Untuk pengelolaan rutin berkelanjutan, layanan ini dijalankan melalui skema Managed Services sesuai kesepakatan kontrak.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-6',
    question: 'Can Gizen help set up a CRM?',
    answer:
      'Ya. Kami membantu mulai dari konsultasi kebutuhan CRM, pemilihan platform (seperti HubSpot atau Zoho CRM), penataan struktur data pelanggan, penyusunan sales pipeline, hingga automasi pengingat follow-up agar prospek tidak terlewat.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'faq-7',
    question: 'Which AI tools does Gizen use?',
    answer:
      'Gizen Labs menggunakan pendekatan tool-agnostic, artinya tidak terikat pada satu vendor tertentu. Beberapa tools yang dapat dipertimbangkan sesuai kebutuhan antara lain ChatGPT, Claude, Gemini untuk AI; Make, Zapier, n8n untuk automasi; HubSpot atau Zoho CRM untuk CRM; serta Meta Ads, Google Ads, Brevo, Google Analytics, dan Looker Studio untuk pemasaran dan analitik. Penyebutan nama platform tersebut adalah contoh teknologi yang dapat diintegrasikan, bukan klaim kemitraan resmi.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-8',
    question: 'Do I need to pay separately for AI tools?',
    answer:
      'Ya. Biaya jasa Gizen Labs (Consulting Fee, Implementation Fee, atau Ongoing Management Fee) dipisahkan secara jelas dari biaya berlangganan software pihak ketiga, biaya pemakaian API AI, hosting/domain, serta budget iklan (advertising budget). Dengan pemisahan ini, seluruh biaya dapat diaudit secara transparan tanpa biaya tersembunyi.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-9',
    question: 'Can I use my own software subscription?',
    answer:
      'Sangat disarankan. Apabila memungkinkan, akun software AI, CRM, platform automasi, maupun akun iklan dibuat atas nama bisnis Anda sendiri sehingga Anda memegang kendali penuh atas langganan, akses, dan data bisnis.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-10',
    question: 'How does the consultation process work?',
    answer:
      'Proses dimulai dari pengisian formulir konsultasi atau diskusi awal untuk memahami tantangan utama bisnis Anda (tahap Discovery). Setelah itu, kami melakukan Business Assessment dan merancang solusi yang sesuai sebelum menyampaikan proposal ruang lingkup, estimasi biaya, dan jadwal pengerjaan untuk disepakati bersama.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-11',
    question: 'How much does a project cost?',
    answer:
      'Biaya proyek bergantung pada jenis model layanan yang dipilih (Consulting satu kali, Implementation berbasis ruang lingkup, atau Managed Services berbasis kontrak berkelanjutan) serta kompleksitas alur kerja yang diintegrasikan. Karena itu, kami memberikan estimasi biaya setelah memahami kebutuhan Anda pada sesi assessment awal.',
    category: 'Tools & Biaya',
  },
  {
    id: 'faq-12',
    question: 'Does Gizen provide ongoing support?',
    answer:
      'Ya. Untuk kebutuhan pemeliharaan jangka panjang, pemantauan automasi, pengelolaan CRM harian, atau optimasi kampanye iklan dan pelaporan berkala, kami menyediakan model layanan Managed Services berbasis kontrak yang terpisah dari konsultasi satu kali.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-13',
    question: 'Who owns the systems and data?',
    answer:
      'Pelanggan menjadi pemilik akun dan data bisnis mereka sendiri. Seluruh hal terkait kepemilikan akun, akses administrator, penyimpanan data pelanggan, dan penyerahan dokumentasi disepakati secara transparan sejak tahap Proposal & Agreement.',
    category: 'Proses & Kepemilikan',
  },
  {
    id: 'faq-14',
    question: 'Can Gizen work remotely with businesses outside Madiun?',
    answer:
      'Ya. Meskipun berbasis di Madiun, Jawa Timur, seluruh proses konsultasi, implementasi sistem, pelatihan tim secara daring, dan Managed Services dapat dijalankan secara remote untuk bisnis di seluruh Indonesia.',
    category: 'Umum',
  },
];

export const INTERESTED_SOLUTION_OPTIONS = [
  'AI Consulting',
  'AI Automation',
  'Digital Marketing',
  'Advertising Management',
  'CRM Solutions',
  'Multiple Solutions',
  'Not Sure Yet',
] as const;

export const BUSINESS_TYPE_OPTIONS = [
  'UMKM & Usaha Lokal',
  'Online Business & E-Commerce',
  'Perusahaan Kecil & Menengah',
  'Bisnis Jasa Profesional',
  'Organisasi / Lembaga',
  'Individu Profesional',
] as const;
