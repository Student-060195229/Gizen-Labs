import { ServiceItem, PortfolioProject, ProcessStep, WhyUsPillar, Testimonial, FaqItem, StatItem, TargetClientGroup, NavItem } from '../types';

export const COMPANY_DETAILS = {
  name: 'Gizen Labs',
  tagline: 'Pengembangan Website & Aplikasi Web Terstruktur.',
  positioning: 'Gizen Labs adalah studio pengembang perangkat lunak yang berfokus pada pembuatan website profil usaha, landing page, aplikasi web kustom, serta dashboard visualisasi data. Kami membantu bisnis dan organisasi memiliki hadir digital yang rapi, cepat, responsif, dan mudah digunakan.',
  logoDriveLink: 'https://drive.google.com/file/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG/view?usp=drivesdk',
  logoDirectUrl: 'https://lh3.googleusercontent.com/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG',
  whatsappLink: 'https://wa.me/6282337729193?text=Assalamualaikum%20Gizen%20Labs%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20website%20%26%20aplikasi%20web.',
  whatsappDirectLink: 'https://wa.me/6282337729193',
  whatsappDisplay: '082337729193',
  whatsappNumber: '6282337729193',
  phoneDisplay: '082337729193',
  formattedPhone: '+62 823-3772-9193',
  email: 'admin.gizen@gmail.com',
  secondaryEmail: 'admin@gizen.web.id',
  emails: ['admin.gizen@gmail.com', 'admin@gizen.web.id'],
  address: 'Pucanganom, Kebonsari, Madiun, Jawa Timur, Indonesia',
  locationCoordinates: {
    city: 'Madiun',
    province: 'Jawa Timur',
    country: 'Indonesia'
  }
};

export const getWhatsAppUrl = (text?: string): string => {
  const number = '6282337729193';
  if (!text) {
    const defaultMsg = 'Assalamualaikum Gizen Labs, saya ingin berkonsultasi mengenai layanan website & aplikasi web.';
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
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Layanan', href: '/services' },
  { label: 'Portofolio', href: '/portfolio' },
  { label: 'Proses Kerja', href: '/process' },
  { label: 'Keunggulan', href: '/why-us' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Kontak', href: '/contact' }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortDescription: 'Pembuatan website profil perusahaan, landing page produk, dan website usaha yang cepat, responsif, dan rapi.',
    fullDescription: 'Kami merancang dan mengembangkan website profil usaha serta landing page yang terstruktur dengan baik. Setiap website dibangun menggunakan kode modern (React/Next.js/Tailwind CSS) untuk memastikan tampilan profesional, kecepatan akses yang baik, dan kemudahan navigasi di HP maupun komputer.',
    icon: 'Globe',
    capabilities: [
      'Website Profil Perusahaan & Usaha',
      'Landing Page Produk & Solusi',
      'Tampilan Responsif HP & Desktop',
      'Integrasi Tombol WhatsApp & Formulir Kontak',
      'Struktur Halaman SEO Friendly'
    ],
    keyBenefits: [
      'Meningkatkan kepercayaan dan kredibilitas profesional usaha Anda',
      'Tampilan optimal di semua perangkat pengguna',
      'Kemudahan akses informasi langsung bagi calon klien'
    ],
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Vite'],
    metrics: 'Responsif & Cepat'
  },
  {
    id: 'web-app-development',
    title: 'Web Application Development',
    shortDescription: 'Pengembangan aplikasi web kustom sesuai alur kerja operasional dan kebutuhan spesifik bisnis Anda.',
    fullDescription: 'Kami membangun aplikasi berbasis web kustom seperti portal klien, sistem manajemen dokumen, dan alat alur kerja internal. Aplikasi dikembangkan dengan arsitektur tipe teratur (TypeScript) dan antarmuka terintegrasi yang memudahkan pengolahan data.',
    icon: 'Code2',
    capabilities: [
      'Portal Klien & Layanan Mandiri',
      'Aplikasi Manajemen Dokumen & Form',
      'Sistem Alur Kerja Internal Kustom',
      'Pengelolaan Hak Akses Pengguna',
      'Integrasi REST API & Backend'
    ],
    keyBenefits: [
      'Mempermudah proses pencatatan dan alur kerja harian',
      'Akses sistem yang aman melalui peramban web',
      'Kode bersih yang mudah dikembangkan di masa depan'
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL'],
    metrics: 'Kode Terstruktur'
  },
  {
    id: 'dashboard-data-visualization',
    title: 'Dashboard & Data Visualization',
    shortDescription: 'Pembuatan dashboard visualisasi data dan grafik interaktif untuk membantu pemantauan operasional.',
    fullDescription: 'Kami merancang dashboard interaktif yang menampilkan grafik dan ringkasan data operasional secara jelas. Menggunakan pustaka grafik seperti Recharts dan D3.js, data bisnis yang rumit disajikan secara intuitif.',
    icon: 'LineChart',
    capabilities: [
      'Dashboard Laporan & Ringkasan Data',
      'Grafik Interaktif (Line, Bar, Pie Chart)',
      'Penyaringan Data Berdasarkan Tanggal & Kategori',
      'Tampilan Ringkas untuk Manajemen',
      'Export Laporan Data (CSV/PDF)'
    ],
    keyBenefits: [
      'Mempermudah pemantauan indikator kinerja operasional',
      'Penyajian data yang rapi dan mudah dipahami',
      'Membantu evaluasi performa bisnis berbasis data'
    ],
    techStack: ['React', 'TypeScript', 'Recharts', 'D3.js', 'Tailwind CSS'],
    metrics: 'Grafik Interaktif'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Web Design',
    shortDescription: 'Perancangan antarmuka dan tata letak aplikasi web yang fokus pada kemudahan penggunaan dan kerapian visual.',
    fullDescription: 'Desain antarmuka web yang baik adalah kunci kenyamanan pengguna. Kami merancang wireframe, tata letak visual, serta sistem komponen UI yang konsisten dan konsisten dengan identitas brand Anda.',
    icon: 'Layout',
    capabilities: [
      'Desain Wireframe & Prototype Antarmuka',
      'Penyusunan Sistem Komponen UI',
      'Tata Letak Responsif Multi-Layar',
      'Hirarki Visual & Tipografi Rapi',
      'Uji Kemudahan Navigasi Pengguna'
    ],
    keyBenefits: [
      'Antarmuka yang intuitif dan mudah dipelajari pengguna',
      'Kerapian visual yang memperkuat identitas merek',
      'Penyelarasan desain yang matang sebelum tahap pengkodean'
    ],
    techStack: ['Figma', 'Tailwind CSS', 'Framer Motion', 'Design Systems'],
    metrics: 'Intuitif & Rapi'
  },
  {
    id: 'digital-branding-content-design',
    title: 'Digital Branding & Content Design',
    shortDescription: 'Perancangan identitas visual merek, palet warna, serta desain aset konten digital untuk memperkuat kehadiran online bisnis Anda.',
    fullDescription: 'Kami membantu menyusun dan merancang identitas visual merek yang konsisten di ranah digital. Layanan mencakup perancangan elemen identitas merek (logo digital, palet warna, panduan tipografi) serta pembuatan aset desain konten visual (banner web, materi promosi produk, dan tata letak materi digital).',
    icon: 'Sparkles',
    capabilities: [
      'Desain Identitas Visual Merek (Brand Identity)',
      'Penyusunan Palet Warna & Panduan Tipografi',
      'Desain Aset Visual & Banner Digital',
      'Desain Materi Konten & Penawaran Produk',
      'Penyelarasan Tampilan Merek di Media Web'
    ],
    keyBenefits: [
      'Menampilkan identitas bisnis yang profesional dan konsisten',
      'Memudahkan penyampaian informasi produk melalui aset visual yang rapi',
      'Aset desain siap pakai untuk website dan materi promosi digital'
    ],
    techStack: ['Figma', 'Vector Design', 'Brand Guidelines', 'Digital Assets'],
    metrics: 'Identitas Visual Rapi'
  },
  {
    id: 'seo-search-engine-optimization',
    title: 'SEO (Search Engine Optimization)',
    shortDescription: 'Optimasi mesin pencari untuk meningkatkan peringkat, visibilitas organik, dan lalu lintas calon pembeli berkualitas ke website Anda.',
    fullDescription: 'Layanan optimasi mesin pencari (SEO) komprehensif yang dirancang untuk meningkatkan posisi website Anda di mesin pencari Google. Kami membantu riset kata kunci, perbaikan SEO On-Page & Teknis, optimasi kecepatan muat (Core Web Vitals), struktur schema markup, serta penyusunan strategi konten agar website Anda lebih mudah ditemukan oleh calon pelanggan potensial.',
    icon: 'Search',
    capabilities: [
      'Audit SEO Teknis & On-Page Website',
      'Riset Kata Kunci (Keyword Research) & Industri',
      'Optimasi Meta Tag, Heading & Schema Markup',
      'Optimasi Kecepatan Muat (Core Web Vitals)',
      'Strategi Konten & Penulisan SEO Friendly',
      'Laporan Performa Analytics & Peringkat Google'
    ],
    keyBenefits: [
      'Meningkatkan visibilitas dan trafik calon pembeli organik secara berkelanjutan',
      'Memperkuat kredibilitas website di halaman pertama mesin pencari Google',
      'Efisiensi biaya pemasaran jangka panjang tanpa bergantung sepenuhnya pada iklan berbayar'
    ],
    techStack: ['Google Search Console', 'Google Analytics', 'SEO Technical Audit', 'Schema Markup', 'Core Web Vitals'],
    metrics: 'Organik & Terukur'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'company-profile-website',
    title: 'Platform Website Profil Perusahaan',
    client: 'Profil Usaha & Perusahaan',
    clientType: 'Small & Medium Business',
    category: 'Software Engineering',
    description: 'Pengembangan website profil perusahaan responsif dan cepat menggunakan React dan Tailwind CSS untuk menyajikan informasi layanan dan identitas bisnis secara profesional.',
    challenge: 'Usaha membutuhkan media profil web yang rapi, memuat dengan cepat di perangkat seluler, serta mudah dihubungi oleh calon mitra kerja.',
    solution: 'Merancang tata letak web modern dengan struktur informasi terorganisasi, optimasi gambar, dan integrasi tombol konsultasi WhatsApp langsung.',
    results: [
      'Tampilan profil usaha yang rapi dan dapat diakses fleksibel di HP maupun PC',
      'Navigasi informasi layanan yang jelas bagi pengunjung',
      'Kemudahan komunikasi langsung via tautan WhatsApp'
    ],
    metricsHighlight: 'Tampilan Responsif',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'dashboard-system',
    title: 'Dashboard Visualisasi Data & Laporan Interaktif',
    client: 'Sistem Laporan Internal',
    clientType: 'Small & Medium Business',
    category: 'Business Intelligence',
    description: 'Aplikasi dashboard analitik berbasis web untuk memantau ringkasan data operasional dan grafik kinerja menggunakan Recharts dan React.',
    challenge: 'Proses pemantauan data secara manual menyulitkan pembuatan rekapitulasi ringkas bagi tim manajerial.',
    solution: 'Membangun dashboard visual dengan komponen grafik interaktif, kartu indikator utama, dan penyaringan periode data.',
    results: [
      'Penyajian data operasional secara terstruktur dan rinci dalam satu halaman',
      'Kemudahan membaca tren data melalui grafik visual',
      'Akses cepat terhadap laporan berkala'
    ],
    metricsHighlight: 'Grafik Interaktif',
    techStack: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'web-application',
    title: 'Aplikasi Web Portal Klien & Pengelolaan Form',
    client: 'Portal Layanan Web',
    clientType: 'Small & Medium Business',
    category: 'Software Engineering',
    description: 'Aplikasi web kustom untuk pengelolaan dokumen, formulir permohonan digital, dan pencatatan status pengajuan.',
    challenge: 'Penerimaan dokumen fisik atau pengajuan manual menimbulkan penumpukan berkas dan keterlambatan pencatatan.',
    solution: 'Mengembangkan portal web berbasis formulir digital dengan validasi isian, ringkasan status pengajuan, dan cetak dokumen PDF.',
    results: [
      'Digitalisasi pengajuan dokumen menjadi lebih cepat dan rapi',
      'Pencatatan status yang transparan bagi pengguna',
      'Pengurangan kesalahan pengisian data secara manual'
    ],
    metricsHighlight: 'Digitalisasi Form',
    techStack: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL'],
    imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'business-information-system',
    title: 'Sistem Informasi Web Pencatatan Stok & Operasional',
    client: 'Sistem Operasional Internal',
    clientType: 'Organization',
    category: 'Software Engineering',
    description: 'Sistem informasi berbasis web untuk mencatat inventaris barang, riwayat masuk-keluar, dan daftar pemesanan internal.',
    challenge: 'Pencatatan persediaan pada lembar kerja terpisah sering menyebabkan ketidaksesuaian data jumlah barang.',
    solution: 'Membuat sistem aplikasi web terpusat dengan riwayat aktivitas, status stok, dan pencarian cepat berbasis kategori.',
    results: [
      'Data persediaan barang tercatat secara terpusat dalam satu database',
      'Proses pencarian dan pencatatan barang menjadi lebih teratur',
      'Akses multi-pengguna dengan hak akses yang teratur'
    ],
    metricsHighlight: 'Terpusat & Rapi',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    featured: true
  },
  {
    id: 'landing-page',
    title: 'Landing Page Produk & Penawaran Digital',
    client: 'Landing Page Produk',
    clientType: 'Startup',
    category: 'UI/UX & Product Design',
    description: 'Halaman landing page produk modern dengan tombol konsultasi cepat, daftar keunggulan produk, dan animasi antarmuka yang halus.',
    challenge: 'Membutuhkan halaman khusus promosi produk yang fokus pada keunggulan utama dan kontak pemesanan.',
    solution: 'Merancang landing page berdaya muat cepat dengan komponen penawaran interaktif dan integrasi formulir kontak.',
    results: [
      'Halaman penawaran produk yang fokus dan informatif',
      'Meningkatkan respon pemesanan langsung via WhatsApp',
      'Kecepatan muat halaman yang optimal'
    ],
    metricsHighlight: 'Ringkas & Fokus',
    techStack: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'ui-ux-design-concept',
    title: 'Desain Sistem Antarmuka & Layout Web Portal',
    client: 'Desain Antarmuka Web',
    clientType: 'Organization',
    category: 'UI/UX & Product Design',
    description: 'Perancangan sistem antarmuka web, palet warna, tipografi, dan tata letak komponen UI untuk aplikasi portal.',
    challenge: 'Diperlukan acuan desain antarmuka yang konsisten agar pengembangan aplikasi berjalan terarah.',
    solution: 'Menyusun komponen UI reusable di Figma dan mengimplementasikannya ke dalam komponen React bertipe ketat.',
    results: [
      'Kerapian dan konsistensi visual di seluruh halaman web',
      'Proses pengembangan kode UI menjadi lebih cepat dan efisien',
      'Pengalaman navigasi pengguna yang nyaman'
    ],
    metricsHighlight: 'Sistem UI Rapi',
    techStack: ['Figma', 'React', 'Tailwind CSS', 'TypeScript'],
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80'
  }
];

export const TARGET_CLIENTS: TargetClientGroup[] = [
  {
    id: 'small-business',
    name: 'Usaha Kecil & Menengah (UMKM)',
    description: 'Pemilik usaha yang ingin membangun profil usaha profesional di internet, menyajikan produk/jasa secara rapi, dan mempermudah calon pembeli menghubungi via WhatsApp.',
    painPoints: ['Belum memiliki website profil resmi', 'Informasi produk tersebar di berbagai media sosial', 'Keinginan mempermudah calon pembeli menghubungi tim penjelas'],
    gizenSolution: 'Pembuatan website profil usaha dan landing page responsif berdaya muat cepat dengan integrasi kontak WhatsApp langsung.',
    icon: 'Store'
  },
  {
    id: 'medium-business',
    name: 'Perusahaan & Lembaga',
    description: 'Perusahaan yang membutuhkan aplikasi web kustom untuk pencatatan operasional internal, portal manajemen data, dan dashboard laporan.',
    painPoints: ['Pencatatan data internal yang masih terpisah-pisah', 'Kesulitan memantau ringkasan laporan harian/bulanan', 'Butuh sistem yang aman dan rapi'],
    gizenSolution: 'Pengembangan aplikasi web kustom, sistem informasi pencatatan data, dan dashboard analitik interaktif.',
    icon: 'Building'
  },
  {
    id: 'startups',
    name: 'Startup & Usaha Digital',
    description: 'Inisiator produk digital yang memerlukan pembuatan produk web tahap awal (MVP) dengan arsitektur kode bersih dan desain responsif.',
    painPoints: ['Membutuhkan realisasi aplikasi web secara bertahap', 'Fokus pada kerapian antarmuka pengguna', 'Diperlukan kode yang dapat dikembangkan lanjut'],
    gizenSolution: 'Pengembangan web app MVP siap rilis menggunakan React, TypeScript, Node.js, dan Tailwind CSS.',
    icon: 'Rocket'
  },
  {
    id: 'educational',
    name: 'Lembaga Pendidikan & Komunitas',
    description: 'Sekolah, lembaga pelatihan, atau komunitas yang memerlukan portal informasi web untuk menyampaikan program dan pengumuman.',
    painPoints: ['Penyampaian informasi program yang masih serba manual', 'Halaman profil lama yang kurang responsif di HP', 'Butuh media publikasi yang terstruktur'],
    gizenSolution: 'Pembuatan portal web informasi yang responsif, mudah dibaca di HP, dan terorganisasi dengan baik.',
    icon: 'GraduationCap'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    stage: 'Diskusi Kebutuhan',
    title: 'Analisis & Pengumpulan Informasi Proyek',
    description: 'Kami mendengarkan kebutuhan bisnis Anda, mendata daftar halaman dan fitur yang diperlukan, serta menyusun ringkasan lingkup kerja secara jelas.',
    deliverables: ['Ringkasan Lingkup Proyek', 'Estimasi Waktu Pengerjaan', 'Penawaran Biaya Transparan'],
    icon: 'Search'
  },
  {
    number: '02',
    stage: 'Perancangan Antarmuka',
    title: 'Penyusunan Tata Letak & Desain Web',
    description: 'Menyusun alur halaman, struktur navigasi, dan tata letak visual agar mudah dibaca dan nyaman digunakan oleh pengunjung.',
    deliverables: ['Rancangan Tata Letak Halaman', 'Sistem Warna & Tipografi', 'Pratinjau Alur Navigasi'],
    icon: 'Layout'
  },
  {
    number: '03',
    stage: 'Pengembangan Kode',
    title: 'Penulisan Kode Terstruktur & Modern',
    description: 'Mengembangkan aplikasi atau website menggunakan React, TypeScript, Node.js, dan Tailwind CSS dengan standar penulisan kode yang rapi.',
    deliverables: ['Kode Sumber Ber-tipe Ketat', 'Pratinjau Progres Berkala', 'Integrasi Fungsi & Form'],
    icon: 'Code2'
  },
  {
    number: '04',
    stage: 'Pengujian & Penyesuaian',
    title: 'Uji Tampilan & Kecepatan Muat',
    description: 'Memastikan tampilan website berjalan baik di layar smartphone, tablet, maupun komputer serta memastikan fungsi tombol berjalan lancar.',
    deliverables: ['Uji Responsif Multi-Layar', 'Pemeriksaan Kecepatan Muat', 'Uji Fungsi Form & WhatsApp'],
    icon: 'ShieldCheck'
  },
  {
    number: '05',
    stage: 'Peluncuran & Penyerahan',
    title: 'Penerapan Server & Penyerahan Kode',
    description: 'Menerbitkan website ke server/hosting (seperti Vercel), menyerahkan penuh kode sumber, serta memberikan panduan penggunaan ringkas.',
    deliverables: ['Website Rilis Live', 'Penyerahan Kode Sumber Penuh', 'Panduan & Dukungan Purna Jual'],
    icon: 'CheckCircle'
  }
];

export const WHY_US_PILLARS: WhyUsPillar[] = [
  {
    id: 'clean-code-quality',
    title: 'Standar Kode Terstruktur',
    description: 'Kami menulis kode menggunakan TypeScript dan React yang rapi, teratur, dan mudah dipahami, memudahkan pemeliharaan sistem di masa mendatang.',
    highlight: 'Arsitektur Rapi',
    icon: 'Code'
  },
  {
    id: 'full-ownership',
    title: 'Kepemilikan Kode Penuh',
    description: 'Anda memegang kepemilikan penuh atas kode sumber, aset visual, dan data aplikasi tanpa ikatan vendor atau biaya tersembunyi.',
    highlight: 'Milik Anda Penuh',
    icon: 'Unlock'
  },
  {
    id: 'responsive-design',
    title: 'Tampilan Responsif Multi-Layar',
    description: 'Seluruh halaman dirancang fleksibel agar nyaman dibuka dari smartphone, tablet, maupun layar desktop komputer.',
    highlight: 'Nyaman di HP & PC',
    icon: 'Sparkles'
  },
  {
    id: 'transparent-communication',
    title: 'Komunikasi Langsung & Jelas',
    description: 'Konsultasi dan koordinasi pengerjaan dilakukan secara transparan melalui WhatsApp dengan penyampaian progres berkala.',
    highlight: 'Respon Cepat',
    icon: 'MessageSquare'
  },
  {
    id: 'honest-pragmatic',
    title: 'Pragmatis & Sesuai Kebutuhan',
    description: 'Kami merekomendasikan solusi teknis yang tepat guna dan realistis sesuai tujuan usaha Anda tanpa menambahkan kerumitan yang tidak perlu.',
    highlight: 'Tepat Guna',
    icon: 'Target'
  },
  {
    id: 'post-launch-support',
    title: 'Dukungan Purna Jual',
    description: 'Kami memberikan bantuan penyesuaian awal dan jaminan perbaikan kendala teknis setelah peluncuran aplikasi.',
    highlight: 'Dukungan Teknis',
    icon: 'HeartHandshake'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'principle-1',
    quote: 'Komitmen utama Gizen Labs adalah menghadirkan website dan aplikasi web berkinerja baik, responsif di semua perangkat, serta mudah dioperasikan oleh pemilik usaha.',
    author: 'Tim Pengembang Gizen Labs',
    role: 'Pengembangan Perangkat Lunak',
    organization: 'Gizen Labs',
    clientCategory: 'SMB',
    avatar: 'https://lh3.googleusercontent.com/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG',
    rating: 5,
    impactMetric: 'Komitmen Kualitas'
  },
  {
    id: 'principle-2',
    quote: 'Seluruh kode sumber dan sistem yang dikembangkan diserahterimakan secara transparan tanpa keterikatan vendor, sehingga klien memiliki kontrol penuh atas aset digital mereka.',
    author: 'Standar Layanan Gizen',
    role: 'Penyerahan Sistem',
    organization: 'Gizen Labs',
    clientCategory: 'SMB',
    avatar: 'https://lh3.googleusercontent.com/d/1n_R6qjNqNMWinEGBH9fYSFAYUpK4SJuG',
    rating: 5,
    impactMetric: 'Hak Milik Penuh'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apa itu Gizen Labs?',
    answer: 'Gizen Labs adalah perusahaan teknologi yang membantu individu, UMKM, startup, dan perusahaan membangun solusi digital yang modern, efektif, dan sesuai kebutuhan. Kami berfokus pada pengembangan website, sistem berbasis web, dashboard, serta integrasi teknologi AI untuk mendukung pertumbuhan bisnis.',
    category: 'General'
  },
  {
    id: 'faq-2',
    question: 'Layanan apa saja yang ditawarkan Gizen Labs?',
    answer: 'Kami menyediakan berbagai layanan digital, antara lain:\n• Website Perusahaan\n• Landing Page\n• Website Portofolio\n• Sistem Berbasis Web\n• Dashboard Bisnis\n• Integrasi AI\n• Pengembangan Solusi Digital Kustom\n• Konsultasi Teknologi',
    category: 'General'
  },
  {
    id: 'faq-3',
    question: 'Siapa yang dapat menggunakan layanan Gizen Labs?',
    answer: 'Layanan kami terbuka untuk UMKM, startup, perusahaan, lembaga pendidikan, organisasi, maupun individu yang ingin memanfaatkan teknologi untuk mengembangkan usahanya.',
    category: 'General'
  },
  {
    id: 'faq-4',
    question: 'Apakah saya harus memahami teknologi sebelum memulai proyek?',
    answer: 'Tidak. Anda cukup menjelaskan tujuan atau kebutuhan bisnis yang ingin dicapai. Tim Gizen Labs akan membantu menerjemahkannya menjadi solusi digital yang sesuai.',
    category: 'Consulting'
  },
  {
    id: 'faq-5',
    question: 'Bagaimana proses kerja di Gizen Labs?',
    answer: 'Kami memulai dengan memahami kebutuhan Anda, kemudian menyusun solusi yang sesuai. Setelah ruang lingkup proyek disepakati, kami melanjutkan ke tahap perancangan, pengembangan, pengujian, hingga peluncuran. Selama proses berlangsung, Anda akan mendapatkan informasi mengenai perkembangan proyek.',
    category: 'Process'
  },
  {
    id: 'faq-6',
    question: 'Berapa biaya pembuatan website atau sistem?',
    answer: 'Biaya bergantung pada ruang lingkup proyek, fitur yang dibutuhkan, dan tingkat kompleksitas pengembangan. Setelah memahami kebutuhan Anda, kami akan memberikan penawaran yang jelas dan transparan.',
    category: 'Process'
  },
  {
    id: 'faq-7',
    question: 'Berapa lama proses pengerjaan proyek?',
    answer: 'Setiap proyek memiliki kebutuhan yang berbeda. Estimasi waktu akan diberikan setelah kami memahami kebutuhan dan ruang lingkup pekerjaan.',
    category: 'Process'
  },
  {
    id: 'faq-8',
    question: 'Apakah saya dapat meminta revisi?',
    answer: 'Ya. Revisi dapat dilakukan sesuai kesepakatan yang telah ditentukan pada awal proyek agar hasil akhir sesuai dengan kebutuhan Anda.',
    category: 'Process'
  },
  {
    id: 'faq-9',
    question: 'Apakah website yang dibuat dapat dibuka di smartphone?',
    answer: 'Ya. Semua website yang kami kembangkan dirancang responsif sehingga dapat digunakan dengan nyaman di komputer, tablet, maupun smartphone.',
    category: 'Engineering'
  },
  {
    id: 'faq-10',
    question: 'Apakah website sudah ramah mesin pencari (SEO)?',
    answer: 'Kami menerapkan praktik dasar SEO, seperti struktur halaman yang baik, metadata yang sesuai, performa yang optimal, serta desain yang mendukung kemudahan indeks oleh mesin pencari.',
    category: 'Engineering'
  },
  {
    id: 'faq-11',
    question: 'Apakah saya akan mendapatkan akses penuh setelah proyek selesai?',
    answer: 'Ya. Setelah proyek selesai sesuai kesepakatan, Anda akan memperoleh akses yang diperlukan untuk mengelola website atau sistem yang telah dikembangkan.',
    category: 'Engineering'
  },
  {
    id: 'faq-12',
    question: 'Apakah Gizen Labs membantu domain dan hosting?',
    answer: 'Ya. Kami dapat membantu proses pemilihan, pembelian, konfigurasi, maupun migrasi domain dan hosting sesuai kebutuhan proyek.',
    category: 'Engineering'
  },
  {
    id: 'faq-13',
    question: 'Apakah website atau sistem dapat dikembangkan di masa depan?',
    answer: 'Tentu. Kami berusaha membangun solusi yang fleksibel sehingga fitur maupun fungsi baru dapat ditambahkan seiring berkembangnya kebutuhan bisnis Anda.',
    category: 'Engineering'
  },
  {
    id: 'faq-14',
    question: 'Apakah Gizen Labs dapat mengintegrasikan teknologi AI?',
    answer: 'Ya. Kami dapat membantu mengintegrasikan berbagai solusi AI sesuai kebutuhan, seperti chatbot, pencarian cerdas, analisis dokumen, maupun fitur AI lainnya yang relevan dengan proses bisnis Anda.',
    category: 'Engineering'
  },
  {
    id: 'faq-15',
    question: 'Apakah Gizen Labs melayani klien di luar kota?',
    answer: 'Ya. Sebagian besar proses pengerjaan dapat dilakukan secara online sehingga kami dapat bekerja sama dengan klien dari berbagai daerah.',
    category: 'General'
  },
  {
    id: 'faq-16',
    question: 'Bagaimana Gizen Labs menjaga keamanan data klien?',
    answer: 'Kami berkomitmen menjaga kerahasiaan data dan informasi klien. Data hanya digunakan untuk keperluan proyek dan dikelola secara profesional sesuai ruang lingkup pekerjaan.',
    category: 'Consulting'
  },
  {
    id: 'faq-17',
    question: 'Bagaimana jika saya belum memiliki gambaran solusi yang dibutuhkan?',
    answer: 'Tidak masalah. Kami akan membantu memahami kebutuhan Anda melalui proses diskusi dan memberikan rekomendasi solusi yang paling sesuai dengan tujuan bisnis.',
    category: 'Consulting'
  },
  {
    id: 'faq-18',
    question: 'Bagaimana cara memulai proyek bersama Gizen Labs?',
    answer: 'Anda dapat menghubungi kami melalui WhatsApp, email, atau formulir kontak di website. Ceritakan kebutuhan Anda, dan kami akan membantu menyusun solusi yang tepat serta memberikan penawaran sesuai ruang lingkup proyek.',
    category: 'Process'
  }
];

export const COMPANY_STATS: StatItem[] = [
  {
    label: 'React & TypeScript',
    value: 0,
    suffix: '',
    description: 'Standar penulisan kode terstruktur dan ber-tipe ketat',
    icon: 'CheckCircle'
  },
  {
    label: 'Tampilan Responsif',
    value: 0,
    suffix: '',
    description: 'Dioptimalkan untuk akses dari ponsel seluler & komputer',
    icon: 'Zap'
  },
  {
    label: 'Kepemilikan Kode',
    value: 0,
    suffix: '',
    description: 'Penyerahan penuh hak milik kode sumber kepada klien',
    icon: 'ShieldCheck'
  },
  {
    label: 'Konsultasi WhatsApp',
    value: 0,
    suffix: '',
    description: 'Komunikasi langsung dan transparan selama pengerjaan',
    icon: 'HeartHandshake'
  }
];

export const TECH_STACK_CATEGORIES = [
  {
    id: 'frontend',
    category: 'Teknologi Frontend & Web',
    icon: 'Layout',
    technologies: [
      { name: 'TypeScript', desc: 'Penulisan kode ber-tipe ketat & mengurangi galat', tag: 'Bahasa Utama' },
      { name: 'React & Next.js', desc: 'Framework UI modern untuk aplikasi web cepat', tag: 'UI Framework' },
      { name: 'Tailwind CSS', desc: 'Pustaka styling fleksibel untuk tampilan responsif', tag: 'Styling Engine' },
      { name: 'Vite', desc: 'Peralatan kompilasi dan build web berkecepatan tinggi', tag: 'Build Tool' },
      { name: 'Framer Motion', desc: 'Animasi antarmuka dan transisi halaman yang halus', tag: 'Animation' }
    ]
  },
  {
    id: 'backend',
    category: 'Backend & Layanan API',
    icon: 'Server',
    technologies: [
      { name: 'Node.js & Express', desc: 'Lingkungan runtime backend & penanganan REST API', tag: 'Server Runtime' },
      { name: 'REST & JSON APIs', desc: 'Protokol pertukaran data yang terstruktur', tag: 'API Layer' },
      { name: 'PostgreSQL', desc: 'Database relasional untuk penyimpanan data terstruktur', tag: 'Database' }
    ]
  },
  {
    id: 'visuals',
    category: 'Visualisasi Data & Desain',
    icon: 'Database',
    technologies: [
      { name: 'Recharts', desc: 'Komponen grafik interaktif untuk dashboard web', tag: 'Charts' },
      { name: 'D3.js', desc: 'Pustaka manipulasi data visual & pemetaan statistik', tag: 'Visualization' },
      { name: 'Figma', desc: 'Peralatan perancangan wireframe & antarmuka UI/UX', tag: 'Design Tool' }
    ]
  },
  {
    id: 'deployment',
    category: 'Penerapan & Hosting',
    icon: 'ShieldCheck',
    technologies: [
      { name: 'Vercel / Cloud', desc: 'Platform penyedia hosting aplikasi web modern', tag: 'Hosting' },
      { name: 'Git & GitHub', desc: 'Pengelolaan versi kode & repositori terpusat', tag: 'Version Control' },
      { name: 'Docker', desc: 'Wadah lingkungan aplikasi terisolasi', tag: 'Container' }
    ]
  }
];
