import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateConsultationStep1,
  validateConsultationForm,
  validateContactForm,
  formatConsultationSummary,
  buildConsultationEmailUrl,
  buildConsultationWhatsAppUrl,
  filterCaseStudies,
  filterFaqs,
} from './consultation';
import { CaseStudyItem, FaqItem } from '../types';

const SAMPLE_CASES: CaseStudyItem[] = [
  {
    id: 'c1',
    title: 'Workflow Automation Concept',
    statusLabel: 'Concept Project',
    isAiProject: true,
    category: 'Workflow Automation',
    clientContext: 'B2B',
    overview: 'Ringkasan sistem',
    businessChallenge: 'Tantangan',
    proposedSolution: 'Solusi',
    techUsed: ['n8n'],
    implementationProcess: ['Tahap 1'],
    deliverables: ['Diagram'],
    results: ['Hasil'],
    imageUrl: '/placeholder',
  },
  {
    id: 'c2',
    title: 'Web Portal',
    statusLabel: 'Supporting Digital Implementation',
    isAiProject: false,
    category: 'Web & System Foundation',
    clientContext: 'SME',
    overview: 'Ringkasan portal',
    businessChallenge: 'Tantangan',
    proposedSolution: 'Solusi',
    techUsed: ['React'],
    implementationProcess: ['Tahap 1'],
    deliverables: ['Aplikasi'],
    results: ['Hasil'],
    imageUrl: '/placeholder',
  },
];

const SAMPLE_FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Apakah Gizen Labs membantu konfigurasi CRM?',
    answer: 'Ya, kami membantu konfigurasi HubSpot atau Zoho CRM dan Sales Pipeline.',
    category: 'Layanan',
  },
  {
    id: 'f2',
    question: 'Apakah biaya tools AI dibayar terpisah?',
    answer: 'Ya, langganan software pihak ketiga dipisahkan dari biaya jasa Gizen Labs.',
    category: 'Biaya',
  },
];

test('validateConsultationForm rejects empty required fields', () => {
  const result = validateConsultationForm({
    fullName: '',
    businessName: '',
    businessType: 'UMKM & Local Businesses',
    email: 'invalid-email',
    whatsapp: '123',
    mainChallenge: '',
    interestedSolution: 'AI Consulting & Business Strategy',
    currentTools: '',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: 'Fleksibel',
    additionalInfo: '',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.businessName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.whatsapp);
  assert.ok(result.errors.mainChallenge);
});

test('validateConsultationForm passes with complete valid input', () => {
  const result = validateConsultationForm({
    fullName: 'Rina Kusuma',
    businessName: 'Kusuma Retail',
    businessType: 'Online Business & E-Commerce',
    email: 'rina@kusumaretail.id',
    whatsapp: '081234567890',
    mainChallenge: 'Banyak calon pembeli tidak tertindaklanjuti karena data masih di chat.',
    interestedSolution: 'Customer Relationship Management (CRM)',
    currentTools: 'WhatsApp Business, Google Sheets',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: '1-2 Bulan',
    additionalInfo: 'Ingin mulai dengan 2 staf admin.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateContactForm validates email and message presence', () => {
  const invalid = validateContactForm({
    fullName: 'Andi',
    businessName: 'Andi Jaya',
    email: 'bad',
    whatsapp: '0812345678',
    interestedSolution: 'Workflow Automation & AI Integration',
    message: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('formatConsultationSummary and dispatch URLs include key business fields', () => {
  const sample = {
    fullName: 'Hendra Wijaya',
    businessName: 'CV Maju Sejahtera',
    businessType: 'Small & Medium Enterprises (SME)',
    email: 'hendra@majusejahtera.co.id',
    whatsapp: '082112345678',
    mainChallenge: 'Laporan operasional mingguan masih direkap manual.',
    interestedSolution: 'Workflow Automation & AI Integration',
    currentTools: 'Excel, Gmail',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: '2-4 Minggu',
    additionalInfo: '',
  };

  const summary = formatConsultationSummary(sample);
  assert.match(summary, /Nama Lengkap: Hendra Wijaya/);
  assert.match(summary, /Nama Bisnis: CV Maju Sejahtera/);
  assert.match(summary, /Solusi Diminati: Workflow Automation & AI Integration/);

  const mailUrl = buildConsultationEmailUrl(sample);
  assert.ok(mailUrl.startsWith('mailto:admin.gizen@gmail.com?subject='));
  assert.match(decodeURIComponent(mailUrl), /\[Jadwalkan Konsultasi\]/);

  const waUrl = buildConsultationWhatsAppUrl(sample);
  assert.ok(waUrl.startsWith('https://wa.me/6282337729193?text='));
  assert.match(decodeURIComponent(waUrl), /Assalamualaikum Gizen Labs/);
});

test('filterCaseStudies preserves conceptual vs supporting labels and filters accurately', () => {
  const all = filterCaseStudies(SAMPLE_CASES, 'Semua');
  assert.equal(all.length, 2);

  const aiOnly = filterCaseStudies(SAMPLE_CASES, 'Workflow Automation');
  assert.equal(aiOnly.length, 1);
  assert.equal(aiOnly[0].statusLabel, 'Concept Project');
});

test('filterFaqs matches category and search keywords case-insensitively', () => {
  const crmFaqs = filterFaqs(SAMPLE_FAQS, 'Semua', 'CRM');
  assert.equal(crmFaqs.length, 1);

  const byCategory = filterFaqs(SAMPLE_FAQS, 'Biaya', '');
  assert.equal(byCategory.length, 1);

  const emptySearch = filterFaqs(SAMPLE_FAQS, 'All', 'zzzz-nonexistent-term');
  assert.equal(emptySearch.length, 0);
});

test('validateConsultationStep1 validates only initial fields and blocks advancing when invalid', () => {
  const invalid = validateConsultationStep1({
    fullName: '',
    businessName: 'Usaha Maju',
    email: 'bukan-email',
    whatsapp: '0812',
    mainChallenge: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.equal(invalid.errors.businessName, undefined);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.whatsapp);
  assert.ok(invalid.errors.mainChallenge);

  const valid = validateConsultationStep1({
    fullName: 'Dewi Kartika',
    businessName: 'Kartika Living',
    email: 'dewi@kartikaliving.id',
    whatsapp: '081234567890',
    mainChallenge: 'Membutuhkan website katalog responsif.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('filterCaseStudies supports Studi Kasus category demoFilterKey labels', () => {
  const items: CaseStudyItem[] = [
    { ...SAMPLE_CASES[0], demoFilterKey: 'Otomasi' },
    { ...SAMPLE_CASES[1], demoFilterKey: 'Website & Aplikasi Web' },
  ];
  assert.equal(filterCaseStudies(items, 'Otomasi').length, 1);
  assert.equal(filterCaseStudies(items, 'Website & Aplikasi Web').length, 1);
  assert.equal(filterCaseStudies(items, 'Asisten AI').length, 0);
});

test('consultation summary handles Pembuatan Website & Aplikasi Web and Kustomisasi Skill & Asisten AI', () => {
  const websiteSummary = formatConsultationSummary({
    fullName: 'Dina Larasati',
    businessName: 'Larasati Studio',
    businessType: 'UMKM & Local Businesses',
    email: 'dina@larasatistudio.id',
    whatsapp: '081345678901',
    mainChallenge: 'Belum memiliki website bisnis yang rapi dan terhubung ke WhatsApp.',
    interestedSolution: 'Pembuatan Website & Aplikasi Web',
    currentTools: 'Instagram, WhatsApp',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: 'Terjadwal (2-4 Minggu)',
    additionalInfo: '',
  });
  assert.match(websiteSummary, /Solusi Diminati: Pembuatan Website & Aplikasi Web/);

  const aiSkillSummary = formatConsultationSummary({
    fullName: 'Budi Santoso',
    businessName: 'PT Karya Digital',
    businessType: 'Small & Medium Enterprises (SME)',
    email: 'budi@karyadigital.id',
    whatsapp: '081298765432',
    mainChallenge: 'Hasil AI masih generik dan belum sesuai SOP CS internal.',
    interestedSolution: 'Kustomisasi Skill & Asisten AI',
    currentTools: 'ChatGPT, Claude',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: 'Segera (1-2 Minggu)',
    additionalInfo: '',
  });
  assert.match(aiSkillSummary, /Solusi Diminati: Kustomisasi Skill & Asisten AI/);
});

test('consultation summary and filterCaseStudies handle Desain Iklan & Materi Promosi and CRM & Lead Management', () => {
  const adDesignSummary = formatConsultationSummary({
    fullName: 'Siti Aminah',
    businessName: 'Aminah Bakery',
    businessType: 'UMKM & Local Businesses',
    email: 'siti@aminahbakery.id',
    whatsapp: '081234001122',
    mainChallenge: 'Butuh paket desain visual iklan dan template promo bulanan.',
    interestedSolution: 'Desain Iklan & Materi Promosi',
    currentTools: 'Canva, Instagram',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: 'Segera (1-2 Minggu)',
    additionalInfo: '',
  });
  assert.match(adDesignSummary, /Solusi Diminati: Desain Iklan & Materi Promosi/);

  const crmSummary = formatConsultationSummary({
    fullName: 'Raka Pratama',
    businessName: 'Pratama Jasa',
    businessType: 'Service Businesses & Organizations',
    email: 'raka@pratamajasa.id',
    whatsapp: '081255667788',
    mainChallenge: 'Banyak chat prospek terlewat tanpa tindak lanjut.',
    interestedSolution: 'CRM & Lead Management',
    currentTools: 'WhatsApp Business, Excel',
    estimatedBudget: 'Menyesuaikan Hasil Business Assessment',
    expectedTimeline: 'Terjadwal (2-4 Minggu)',
    additionalInfo: '',
  });
  assert.match(crmSummary, /Solusi Diminati: CRM & Lead Management/);

  const designCases = filterCaseStudies(
    [
      ...SAMPLE_CASES,
      {
        ...SAMPLE_CASES[0],
        id: 'c3',
        title: 'Ad Visual System',
        category: 'Desain Iklan & Materi Promosi',
      },
    ],
    'Desain Iklan & Materi Promosi'
  );
  assert.equal(designCases.length, 1);
  assert.equal(designCases[0].category, 'Desain Iklan & Materi Promosi');
});

