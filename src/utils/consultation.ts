import { CaseStudyItem, FaqItem } from '../types';

export const GIZEN_DISPATCH_CONFIG = {
  whatsappNumber: '6282337729193',
  primaryEmail: 'admin.gizen@gmail.com',
};

export interface ConsultationFormInput {
  fullName: string;
  businessName: string;
  businessType: string;
  email: string;
  whatsapp: string;
  mainChallenge: string;
  interestedSolution: string;
  currentTools: string;
  estimatedBudget: string;
  expectedTimeline: string;
  additionalInfo: string;
}

export interface ContactFormInput {
  fullName: string;
  businessName: string;
  email: string;
  whatsapp: string;
  interestedSolution: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function buildWhatsAppLink(text?: string): string {
  const number = GIZEN_DISPATCH_CONFIG.whatsappNumber;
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
}

export type ConsultationStep1Input = Pick<
  ConsultationFormInput,
  'fullName' | 'businessName' | 'email' | 'whatsapp' | 'mainChallenge'
>;

export function validateConsultationStep1(data: ConsultationStep1Input): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Nama lengkap wajib diisi.';
  }
  if (!data.businessName.trim()) {
    errors.businessName = 'Nama bisnis atau organisasi wajib diisi.';
  }
  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }
  const phoneDigits = data.whatsapp.replace(/\D/g, '');
  if (phoneDigits.length < 8) {
    errors.whatsapp = 'Masukkan nomor WhatsApp aktif yang valid.';
  }
  if (!data.mainChallenge.trim()) {
    errors.mainChallenge = 'Jelaskan kebutuhan utama atau tantangan bisnis yang sedang Anda hadapi.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateConsultationForm(data: ConsultationFormInput): ValidationResult {
  return validateConsultationStep1(data);
}

export function validateContactForm(data: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Nama lengkap wajib diisi.';
  }
  if (!data.email.trim() || !EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Masukkan alamat email yang valid.';
  }
  const phoneDigits = data.whatsapp.replace(/\D/g, '');
  if (phoneDigits.length < 8) {
    errors.whatsapp = 'Masukkan nomor WhatsApp yang valid.';
  }
  if (!data.message.trim()) {
    errors.message = 'Tuliskan ringkasan kebutuhan atau pertanyaan Anda.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatConsultationSummary(data: ConsultationFormInput): string {
  return [
    'Yth. Tim Gizen Labs,',
    '',
    'Saya ingin menjadwalkan konsultasi awal untuk membahas solusi AI dan bisnis yang sesuai:',
    '',
    '--- CLIENT & BUSINESS PROFILE ---',
    `• Nama Lengkap: ${data.fullName.trim() || '-'}`,
    `• Nama Bisnis: ${data.businessName.trim() || '-'}`,
    `• Jenis Bisnis: ${data.businessType || '-'}`,
    `• Email: ${data.email.trim() || '-'}`,
    `• WhatsApp: ${data.whatsapp.trim() || '-'}`,
    '',
    '--- SOLUTION & CONTEXT ---',
    `• Solusi Diminati: ${data.interestedSolution || '-'}`,
    `• Tools Saat Ini: ${data.currentTools.trim() || 'Belum ada / belum terintegrasi'}`,
    `• Estimasi Anggaran: ${data.estimatedBudget || '-'}`,
    `• Target Waktu: ${data.expectedTimeline || '-'}`,
    '',
    '--- MAIN BUSINESS CHALLENGE ---',
    data.mainChallenge.trim() || '-',
    '',
    '--- ADDITIONAL INFORMATION ---',
    data.additionalInfo.trim() || '(Tidak ada catatan tambahan)',
    '',
    'Terima kasih,',
    data.fullName.trim() || 'Calon Klien',
  ].join('\n');
}

export function buildConsultationEmailUrl(data: ConsultationFormInput): string {
  const subject = `[Jadwalkan Konsultasi] ${data.interestedSolution} - ${data.businessName.trim() || data.fullName.trim() || 'Konsultasi Bisnis'}`;
  const body = formatConsultationSummary(data);
  return `mailto:${GIZEN_DISPATCH_CONFIG.primaryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildConsultationWhatsAppUrl(data: ConsultationFormInput): string {
  const lines = [
    `Saya ${data.fullName.trim() || 'Calon Klien'} dari ${data.businessName.trim() || 'bisnis saya'} (${data.businessType}).`,
    'Saya ingin menjadwalkan konsultasi awal bersama Gizen Labs:',
    `• Solusi Diminati: ${data.interestedSolution}`,
    `• Email: ${data.email.trim() || '-'}`,
    `• WhatsApp: ${data.whatsapp.trim() || '-'}`,
    `• Tools Saat Ini: ${data.currentTools.trim() || '-'}`,
    `• Estimasi Anggaran: ${data.estimatedBudget}`,
    `• Target Waktu: ${data.expectedTimeline}`,
    '',
    `Tantangan Utama:\n${data.mainChallenge.trim() || '-'}`,
  ];

  if (data.additionalInfo.trim()) {
    lines.push('', `Informasi Tambahan:\n${data.additionalInfo.trim()}`);
  }

  return buildWhatsAppLink(lines.join('\n'));
}

export function filterCaseStudies(
  items: CaseStudyItem[],
  category: string
): CaseStudyItem[] {
  if (category === 'Semua' || category === 'All') {
    return items;
  }
  return items.filter(
    (item) => item.category === category || item.demoFilterKey === category
  );
}

export function filterFaqs(
  items: FaqItem[],
  category: string,
  searchQuery: string
): FaqItem[] {
  const query = searchQuery.toLowerCase().trim();
  return items.filter((item) => {
    const matchesCategory =
      category === 'All' || category === 'Semua' || item.category === category;
    if (!query) return matchesCategory;
    return (
      matchesCategory &&
      (item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query))
    );
  });
}
