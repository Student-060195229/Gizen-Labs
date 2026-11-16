import test from 'node:test';
import assert from 'node:assert/strict';
import {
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
    title: 'Konsep Otomatisasi AI',
    statusLabel: 'Proyek Konsep',
    isAiProject: true,
    category: 'Otomatisasi AI',
    clientContext: 'B2B',
    overview: 'Overview',
    businessChallenge: 'Challenge',
    proposedSolution: 'Solution',
    techUsed: ['n8n'],
    implementationProcess: ['Step 1'],
    deliverables: ['Diagram'],
    results: ['Result'],
    imageUrl: '/placeholder',
  },
  {
    id: 'c2',
    title: 'Portal Web',
    statusLabel: 'Implementasi Digital Pendukung',
    isAiProject: false,
    category: 'Fondasi Web & Sistem',
    clientContext: 'SMB',
    overview: 'Overview',
    businessChallenge: 'Challenge',
    proposedSolution: 'Solution',
    techUsed: ['React'],
    implementationProcess: ['Step 1'],
    deliverables: ['App'],
    results: ['Result'],
    imageUrl: '/placeholder',
  },
];

const SAMPLE_FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Can Gizen help set up a CRM?',
    answer: 'Yes, we configure HubSpot or Zoho CRM and sales pipelines.',
    category: 'Solusi & Layanan',
  },
  {
    id: 'f2',
    question: 'Do I need to pay separately for AI tools?',
    answer: 'Yes, third-party subscriptions are separate from Gizen service fees.',
    category: 'Tools & Biaya',
  },
];

test('validateConsultationForm rejects empty required fields', () => {
  const result = validateConsultationForm({
    fullName: '',
    businessName: '',
    businessType: 'UMKM & Usaha Lokal',
    email: 'invalid-email',
    whatsapp: '123',
    mainChallenge: '',
    interestedSolution: 'AI Consulting',
    currentTools: '',
    estimatedBudget: 'Menyesuaikan Hasil Assessment',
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
    interestedSolution: 'CRM Solutions',
    currentTools: 'WhatsApp Business, Google Sheets',
    estimatedBudget: 'Menyesuaikan Hasil Assessment',
    expectedTimeline: '1–2 Bulan',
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
    interestedSolution: 'AI Automation',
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
    businessType: 'Perusahaan Kecil & Menengah',
    email: 'hendra@majusejahtera.co.id',
    whatsapp: '082112345678',
    mainChallenge: 'Laporan operasional mingguan masih direkap manual.',
    interestedSolution: 'AI Automation',
    currentTools: 'Excel, Gmail',
    estimatedBudget: 'Perlu Assessment Awal',
    expectedTimeline: '2–4 Minggu',
    additionalInfo: '',
  };

  const summary = formatConsultationSummary(sample);
  assert.match(summary, /Nama Lengkap: Hendra Wijaya/);
  assert.match(summary, /Nama Bisnis: CV Maju Sejahtera/);
  assert.match(summary, /Solusi yang Diminati: AI Automation/);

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

  const aiOnly = filterCaseStudies(SAMPLE_CASES, 'Otomatisasi AI');
  assert.equal(aiOnly.length, 1);
  assert.equal(aiOnly[0].statusLabel, 'Proyek Konsep');
});

test('filterFaqs matches category and search keywords case-insensitively', () => {
  const crmFaqs = filterFaqs(SAMPLE_FAQS, 'Semua', 'CRM');
  assert.equal(crmFaqs.length, 1);

  const byCategory = filterFaqs(SAMPLE_FAQS, 'Tools & Biaya', '');
  assert.equal(byCategory.length, 1);

  const emptySearch = filterFaqs(SAMPLE_FAQS, 'All', 'zzzz-nonexistent-term');
  assert.equal(emptySearch.length, 0);
});
