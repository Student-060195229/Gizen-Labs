import { CaseStudyStatus } from '../types';

export const CASE_STUDY_STATUS_LABELS: Record<CaseStudyStatus, string> = {
  'Real Portfolio': 'Demo Website',
  'Concept Project': 'Proyek Konsep',
  'Solution Demonstration': 'Demonstrasi Solusi',
  'Supporting Digital Implementation': 'Implementasi Web Pendukung',
};

export function formatCaseStudyStatus(status: CaseStudyStatus): string {
  return CASE_STUDY_STATUS_LABELS[status] ?? status;
}

export const CASE_STUDY_STATUS_DESCRIPTIONS: Record<CaseStudyStatus, string> = {
  'Real Portfolio':
    'Contoh desain dan struktur website bisnis yang ditampilkan melalui tangkapan layar asli tanpa klaim klien, penjualan, atau URL fiktif.',
  'Concept Project':
    'Proyek konsep arsitektur sistem dan alur kerja sebagai referensi implementasi, bukan klaim proyek klien nyata.',
  'Solution Demonstration':
    'Demonstrasi solusi dan aset operasional menggunakan data simulasi agar alur kerja mudah ditinjau sejak awal.',
  'Supporting Digital Implementation':
    'Implementasi web pendukung berupa aplikasi atau dashboard operasional non-AI sebagai fondasi sistem bisnis.',
};

export function getCaseStudyStatusDescription(status: CaseStudyStatus): string {
  return CASE_STUDY_STATUS_DESCRIPTIONS[status] ?? '';
}

export const DELIVERY_MODE_LABELS: Record<
  'Consulting' | 'Implementation' | 'Managed Services',
  string
> = {
  Consulting: 'Konsultasi',
  Implementation: 'Implementasi',
  'Managed Services': 'Pendampingan Rutin',
};

export function formatDeliveryMode(
  mode: 'Consulting' | 'Implementation' | 'Managed Services'
): string {
  return DELIVERY_MODE_LABELS[mode] ?? mode;
}
