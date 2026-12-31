import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  BUSINESS_TYPE_OPTIONS,
  COMPANY_DETAILS,
  INTERESTED_SOLUTION_OPTIONS,
} from '../data/gizenData';
import {
  ConsultationFormInput,
  buildConsultationEmailUrl,
  buildConsultationWhatsAppUrl,
  formatConsultationSummary,
  validateConsultationStep1,
} from '../utils/consultation';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import { FormField, getFieldInputClassName } from '../components/ui/FormField';
import {
  MessageSquare,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Clock,
  FileText,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

const SOLUTION_ALIAS_MAP: Record<string, (typeof INTERESTED_SOLUTION_OPTIONS)[number]> = {
  'pembuatan website & aplikasi web': 'Pembuatan Website & Aplikasi Web',
  'website bisnis': 'Pembuatan Website & Aplikasi Web',
  'website-web-app-development': 'Pembuatan Website & Aplikasi Web',
  'website & landing page development': 'Pembuatan Website & Aplikasi Web',
  'website-landing-page-development': 'Pembuatan Website & Aplikasi Web',
  'pembuatan website': 'Pembuatan Website & Aplikasi Web',
  'jasa pembuatan website': 'Pembuatan Website & Aplikasi Web',
  'aplikasi web': 'Pembuatan Website & Aplikasi Web',
  'landing page': 'Pembuatan Website & Aplikasi Web',
  'web & system foundation': 'Pembuatan Website & Aplikasi Web',
  'fondasi web & sistem': 'Pembuatan Website & Aplikasi Web',
  'custom digital tools': 'Pembuatan Website & Aplikasi Web',
  'custom-digital-tools': 'Pembuatan Website & Aplikasi Web',
  'kustomisasi skill & asisten ai': 'Kustomisasi Skill & Asisten AI',
  'ai-skill-customization': 'Kustomisasi Skill & Asisten AI',
  'kustomisasi skill ai': 'Kustomisasi Skill & Asisten AI',
  'asisten ai': 'Kustomisasi Skill & Asisten AI',
  'custom gpt': 'Kustomisasi Skill & Asisten AI',
  'ai skill customization': 'Kustomisasi Skill & Asisten AI',
  'ai consulting & business strategy': 'AI Consulting & Business Strategy',
  'ai-consulting-business-strategy': 'AI Consulting & Business Strategy',
  'konsultasi ai & strategi bisnis': 'AI Consulting & Business Strategy',
  'konsultasi ai': 'AI Consulting & Business Strategy',
  'ai consulting': 'AI Consulting & Business Strategy',
  'workflow automation & ai integration': 'Workflow Automation & AI Integration',
  'ai automation & integration': 'Workflow Automation & AI Integration',
  'ai-automation-integration': 'Workflow Automation & AI Integration',
  'workflow automation': 'Workflow Automation & AI Integration',
  'otomatisasi ai & integrasi sistem': 'Workflow Automation & AI Integration',
  'otomatisasi ai': 'Workflow Automation & AI Integration',
  'ai automation': 'Workflow Automation & AI Integration',
  'desain iklan & materi promosi': 'Desain Iklan & Materi Promosi',
  'ad-design-promotional-materials': 'Desain Iklan & Materi Promosi',
  'desain iklan': 'Desain Iklan & Materi Promosi',
  'materi promosi': 'Desain Iklan & Materi Promosi',
  'ad design': 'Desain Iklan & Materi Promosi',
  'promotional materials': 'Desain Iklan & Materi Promosi',
  'digital marketing & advertising management': 'Desain Iklan & Materi Promosi',
  'digital marketing & growth operations': 'Desain Iklan & Materi Promosi',
  'digital-marketing-growth-operations': 'Desain Iklan & Materi Promosi',
  'digital marketing ops': 'Desain Iklan & Materi Promosi',
  'digital marketing': 'Desain Iklan & Materi Promosi',
  'advertising management': 'Desain Iklan & Materi Promosi',
  'pemasaran digital & operasional iklan': 'Desain Iklan & Materi Promosi',
  'pemasaran digital': 'Desain Iklan & Materi Promosi',
  'operasional pemasaran': 'Desain Iklan & Materi Promosi',
  'pengelolaan iklan': 'Desain Iklan & Materi Promosi',
  'crm & lead management': 'CRM & Lead Management',
  'customer relationship management (crm)': 'CRM & Lead Management',
  'customer relationship management (crm) solutions': 'CRM & Lead Management',
  'crm & customer relationship solutions': 'CRM & Lead Management',
  'crm-customer-relationship-solutions': 'CRM & Lead Management',
  'crm & sales pipeline': 'CRM & Lead Management',
  'crm solutions': 'CRM & Lead Management',
  'solusi crm & hubungan pelanggan': 'CRM & Lead Management',
  'solusi crm': 'CRM & Lead Management',
  'multiple solutions': 'Multiple Solutions',
  'beberapa solusi sekaligus': 'Multiple Solutions',
  'not sure yet': 'Belum Yakin, Ingin Konsultasi Dulu',
  'belum yakin, ingin konsultasi dulu': 'Belum Yakin, Ingin Konsultasi Dulu',
};

const BUDGET_OPTIONS = [
  'Menyesuaikan Hasil Diskusi Awal',
  'Di bawah Rp 5 Juta (Konsultasi / Setup Dasar)',
  'Rp 5 Juta - Rp 15 Juta (Implementasi Terintegrasi)',
  'Di atas Rp 15 Juta (Implementasi Multi-Sistem)',
  'Skema Bulanan (Pendampingan Rutin)',
] as const;

const TIMELINE_OPTIONS = [
  'Fleksibel',
  'Segera (1-2 Minggu)',
  'Terjadwal (2-4 Minggu)',
  'Bertahap (1-3 Bulan)',
] as const;

const STEP1_FIELD_ORDER: Array<{
  key: keyof ConsultationFormInput;
  inputId: string;
}> = [
  { key: 'fullName', inputId: 'consult-full-name' },
  { key: 'businessName', inputId: 'consult-business-name' },
  { key: 'email', inputId: 'consult-email' },
  { key: 'whatsapp', inputId: 'consult-whatsapp' },
  { key: 'mainChallenge', inputId: 'consult-challenge' },
];

export const ConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const formCardRef = useRef<HTMLDivElement>(null);

  const resolveSolutionParam = (param: string | null): string => {
    if (!param) return INTERESTED_SOLUTION_OPTIONS[0];
    const normalized = param.trim().toLowerCase();
    return SOLUTION_ALIAS_MAP[normalized] || INTERESTED_SOLUTION_OPTIONS[0];
  };

  const [step, setStep] = useState<1 | 2>(1);
  const [formData, setFormData] = useState<ConsultationFormInput>({
    fullName: '',
    businessName: '',
    businessType: BUSINESS_TYPE_OPTIONS[0],
    email: '',
    whatsapp: '',
    mainChallenge: '',
    interestedSolution: resolveSolutionParam(
      searchParams.get('solution') || searchParams.get('service')
    ),
    currentTools: '',
    estimatedBudget: BUDGET_OPTIONS[0],
    expectedTimeline: TIMELINE_OPTIONS[0],
    additionalInfo: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const param = searchParams.get('solution') || searchParams.get('service');
    if (param) {
      setFormData((prev) => ({
        ...prev,
        interestedSolution: resolveSolutionParam(param),
      }));
    }
  }, [searchParams]);

  const scrollToFormTop = () => {
    const el = formCardRef.current;
    if (!el) return;
    const headerEl = document.querySelector('header');
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72;
    const targetTop = Math.max(0, window.scrollY + el.getBoundingClientRect().top - headerHeight - 20);
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const focusAndScrollToFirstError = (validationErrors: Record<string, string>) => {
    const firstInvalid = STEP1_FIELD_ORDER.find(
      ({ key }) => Boolean(validationErrors[key])
    );
    if (!firstInvalid) return;

    window.requestAnimationFrame(() => {
      const inputEl = document.getElementById(firstInvalid.inputId);
      if (!inputEl) return;

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72;
      const rect = inputEl.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - headerHeight - 40);
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });

      if (inputEl instanceof HTMLElement) {
        inputEl.focus({ preventScroll: true });
      }
    });
  };

  const handleNextStep = () => {
    const result = validateConsultationStep1(formData);
    if (!result.valid) {
      setErrors(result.errors);
      focusAndScrollToFirstError(result.errors);
      return;
    }
    setErrors({});
    setStep(2);
    window.requestAnimationFrame(scrollToFormTop);
  };

  const handleBackStep = () => {
    setStep(1);
    window.requestAnimationFrame(scrollToFormTop);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      handleNextStep();
      return;
    }
    const result = validateConsultationStep1(formData);
    if (!result.valid) {
      setErrors(result.errors);
      setStep(1);
      focusAndScrollToFirstError(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    window.requestAnimationFrame(scrollToFormTop);
  };

  const handleCopySummary = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(formatConsultationSummary(formData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28 pb-20">
      <SEO
        title="Jadwalkan Konsultasi | Gizen Labs"
        description="Jadwalkan konsultasi awal bersama Gizen Labs untuk memetakan kebutuhan website, asisten AI, otomasi alur kerja, materi promosi, atau CRM bisnis Anda."
        keywords="Jadwalkan Konsultasi, Pembuatan Website, Kustomisasi Skill AI, AI Consulting, Workflow Automation, Desain Iklan, CRM, Gizen Labs"
        path="/konsultasi-proyek"
      />

      <PageHeader
        kicker="Konsultasi Awal"
        title="Pahami Kebutuhan Bisnis Sebelum Menentukan Solusi."
        description="Ceritakan gambaran singkat kebutuhan Anda dalam dua langkah mudah. Ringkasan konsultasi disiapkan di perangkat Anda untuk dikirim langsung ke tim Gizen Labs."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Kolom Utama: Formulir 2 Langkah */}
          <div className="lg:col-span-7" ref={formCardRef}>
            <div className="bg-surface-white p-6 sm:p-9 rounded-[var(--radius-panel)] border border-border-base">
              {/* Header & Indikator Langkah */}
              <div className="pb-5 mb-6 border-b border-border-base space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink">
                      Formulir Konsultasi Proyek
                    </h2>
                    <p className="text-xs sm:text-sm text-ink-muted mt-1">
                      {submitted
                        ? 'Ringkasan konsultasi Anda siap dikirim melalui kanal pilihan.'
                        : step === 1
                          ? 'Langkah 1: Lengkapi informasi awal dan kebutuhan utama bisnis Anda.'
                          : 'Langkah 2: Tambahkan konteks pendukung agar diskusi awal lebih terarah.'}
                    </p>
                  </div>
                  {!submitted && (
                    <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums shrink-0">
                      {step} / 2
                    </span>
                  )}
                </div>

                {!submitted && (
                  <div aria-label="Progres formulir konsultasi" className="space-y-2.5">
                    <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => step === 2 && handleBackStep()}
                        className={`text-left pb-2 border-b-2 transition-colors ${
                          step === 1
                            ? 'border-teal-dark text-ink'
                            : 'border-teal-dark/50 text-teal-dark hover:text-ink cursor-pointer'
                        }`}
                      >
                        <span className="font-mono mr-1.5">01</span>
                        Informasi Awal
                      </button>
                      <button
                        type="button"
                        onClick={() => step === 1 && handleNextStep()}
                        className={`text-left pb-2 border-b-2 transition-colors ${
                          step === 2
                            ? 'border-teal-dark text-ink'
                            : 'border-border-base text-ink-muted hover:text-ink cursor-pointer'
                        }`}
                      >
                        <span className="font-mono mr-1.5">02</span>
                        Detail Kebutuhan
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {submitted ? (
                <div className="bg-bg-secondary p-6 sm:p-7 rounded-[var(--radius-card)] border border-border-base space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-teal-dark shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-bold text-ink">
                        Ringkasan Konsultasi Siap Dikirim
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                        Formulir ini tidak mengirim data otomatis ke server. Ringkasan disusun di perangkat Anda agar dapat dikirim langsung melalui WhatsApp atau Email resmi Gizen Labs.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-white p-4 sm:p-5 rounded-[var(--radius-card)] border border-border-base text-xs font-mono whitespace-pre-line text-ink leading-relaxed overflow-x-auto">
                    {formatConsultationSummary(formData)}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildConsultationWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-teal" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <a
                      href={buildConsultationEmailUrl(formData)}
                      className="min-h-[46px] px-5 py-3 rounded-[var(--radius-control)] border border-navy text-navy hover:bg-navy hover:text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Kirim via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="min-h-[46px] px-4 py-3 rounded-[var(--radius-control)] bg-surface-white border border-border-base text-navy font-semibold text-xs inline-flex items-center gap-2 hover:border-teal-dark transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-teal-dark" />
                      ) : (
                        <Copy className="w-4 h-4 text-teal-dark" />
                      )}
                      <span>{copied ? 'Ringkasan Tersalin' : 'Salin Ringkasan'}</span>
                    </button>
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-4 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setStep(2);
                      }}
                      className="font-semibold text-teal-dark hover:underline cursor-pointer"
                    >
                      ← Ubah Detail Kebutuhan
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                      }}
                      className="font-semibold text-ink-muted hover:text-ink hover:underline cursor-pointer"
                    >
                      Ubah Informasi Awal
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {step === 1 ? (
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          id="consult-full-name"
                          label="Nama Lengkap"
                          required
                          error={errors.fullName}
                        >
                          <input
                            id="consult-full-name"
                            type="text"
                            autoComplete="name"
                            value={formData.fullName}
                            onChange={(e) => {
                              setFormData({ ...formData, fullName: e.target.value });
                              if (errors.fullName) setErrors({ ...errors, fullName: '' });
                            }}
                            placeholder="Nama lengkap Anda"
                            aria-invalid={Boolean(errors.fullName)}
                            aria-describedby={errors.fullName ? 'consult-full-name-error' : undefined}
                            className={getFieldInputClassName(Boolean(errors.fullName))}
                          />
                        </FormField>

                        <FormField
                          id="consult-business-name"
                          label="Nama Bisnis / Organisasi"
                          required
                          error={errors.businessName}
                        >
                          <input
                            id="consult-business-name"
                            type="text"
                            autoComplete="organization"
                            value={formData.businessName}
                            onChange={(e) => {
                              setFormData({ ...formData, businessName: e.target.value });
                              if (errors.businessName)
                                setErrors({ ...errors, businessName: '' });
                            }}
                            placeholder="Nama usaha / perusahaan"
                            aria-invalid={Boolean(errors.businessName)}
                            aria-describedby={
                              errors.businessName ? 'consult-business-name-error' : undefined
                            }
                            className={getFieldInputClassName(Boolean(errors.businessName))}
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          id="consult-email"
                          label="Alamat Email"
                          required
                          error={errors.email}
                        >
                          <input
                            id="consult-email"
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            placeholder="anda@bisnis.com"
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'consult-email-error' : undefined}
                            className={getFieldInputClassName(Boolean(errors.email))}
                          />
                        </FormField>

                        <FormField
                          id="consult-whatsapp"
                          label="Nomor WhatsApp"
                          required
                          error={errors.whatsapp}
                        >
                          <input
                            id="consult-whatsapp"
                            type="tel"
                            autoComplete="tel"
                            value={formData.whatsapp}
                            onChange={(e) => {
                              setFormData({ ...formData, whatsapp: e.target.value });
                              if (errors.whatsapp) setErrors({ ...errors, whatsapp: '' });
                            }}
                            placeholder="081234567890"
                            aria-invalid={Boolean(errors.whatsapp)}
                            aria-describedby={
                              errors.whatsapp ? 'consult-whatsapp-error' : undefined
                            }
                            className={getFieldInputClassName(Boolean(errors.whatsapp))}
                          />
                        </FormField>
                      </div>

                      <FormField
                        id="consult-challenge"
                        label="Kebutuhan Utama"
                        required
                        hint="Ceritakan singkat kendala atau solusi yang ingin Anda diskusikan."
                        error={errors.mainChallenge}
                      >
                        <textarea
                          id="consult-challenge"
                          rows={4}
                          value={formData.mainChallenge}
                          onChange={(e) => {
                            setFormData({ ...formData, mainChallenge: e.target.value });
                            if (errors.mainChallenge)
                              setErrors({ ...errors, mainChallenge: '' });
                          }}
                          placeholder="Contoh: Kami ingin website katalog produk yang rapi dan terhubung ke WhatsApp, atau merapikan pencatatan prospek pelanggan."
                          aria-invalid={Boolean(errors.mainChallenge)}
                          aria-describedby={
                            errors.mainChallenge
                              ? 'consult-challenge-error'
                              : 'consult-challenge-hint'
                          }
                          className={getFieldInputClassName(Boolean(errors.mainChallenge))}
                        />
                      </FormField>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-ink-muted">
                          Data digunakan hanya untuk menyusun ringkasan konsultasi Anda.
                        </p>
                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="min-h-[48px] px-7 py-3 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <span>Lanjutkan</span>
                          <ArrowRight className="w-4 h-4 text-teal" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="p-4 rounded-[var(--radius-card)] bg-bg-secondary border border-border-base flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="text-ink-muted">
                          Informasi awal:{' '}
                          <strong className="text-ink font-semibold">
                            {formData.fullName}
                          </strong>{' '}
                          ({formData.businessName})
                        </span>
                        <button
                          type="button"
                          onClick={handleBackStep}
                          className="font-semibold text-teal-dark hover:underline cursor-pointer"
                        >
                          Ubah
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          id="consult-business-type"
                          label="Jenis Bisnis"
                          optionalLabel="Opsional"
                        >
                          <select
                            id="consult-business-type"
                            value={formData.businessType}
                            onChange={(e) =>
                              setFormData({ ...formData, businessType: e.target.value })
                            }
                            className={getFieldInputClassName(false)}
                          >
                            {BUSINESS_TYPE_OPTIONS.map((type) => (
                              <option key={type} value={type}>
                                {type}
                              </option>
                            ))}
                          </select>
                        </FormField>

                        <FormField
                          id="consult-solution"
                          label="Layanan yang Diminati"
                          optionalLabel="Dapat diubah"
                        >
                          <select
                            id="consult-solution"
                            value={formData.interestedSolution}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                interestedSolution: e.target.value,
                              })
                            }
                            className={getFieldInputClassName(false)}
                          >
                            {INTERESTED_SOLUTION_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </FormField>
                      </div>

                      <FormField
                        id="consult-tools"
                        label="Aplikasi yang Digunakan Saat Ini"
                        optionalLabel="Opsional"
                        hint="Contoh: WhatsApp Business, Google Sheets, Canva, Figma, ChatGPT, atau belum memakai CRM."
                      >
                        <input
                          id="consult-tools"
                          type="text"
                          value={formData.currentTools}
                          onChange={(e) =>
                            setFormData({ ...formData, currentTools: e.target.value })
                          }
                          placeholder="Tuliskan aplikasi harian yang sudah dipakai tim"
                          aria-describedby="consult-tools-hint"
                          className={getFieldInputClassName(false)}
                        />
                      </FormField>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          id="consult-budget"
                          label="Perkiraan Anggaran (Biaya Jasa)"
                          optionalLabel="Opsional"
                        >
                          <select
                            id="consult-budget"
                            value={formData.estimatedBudget}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                estimatedBudget: e.target.value,
                              })
                            }
                            className={getFieldInputClassName(false)}
                          >
                            {BUDGET_OPTIONS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                        </FormField>

                        <FormField
                          id="consult-timeline"
                          label="Target Waktu"
                          optionalLabel="Opsional"
                        >
                          <select
                            id="consult-timeline"
                            value={formData.expectedTimeline}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                expectedTimeline: e.target.value,
                              })
                            }
                            className={getFieldInputClassName(false)}
                          >
                            {TIMELINE_OPTIONS.map((t) => (
                              <option key={t} value={t}>
                                {t}
                              </option>
                            ))}
                          </select>
                        </FormField>
                      </div>

                      <FormField
                        id="consult-additional"
                        label="Catatan Tambahan"
                        optionalLabel="Opsional"
                      >
                        <textarea
                          id="consult-additional"
                          rows={3}
                          value={formData.additionalInfo}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              additionalInfo: e.target.value,
                            })
                          }
                          placeholder="Jumlah anggota tim, preferensi jadwal diskusi, atau konteks tambahan lainnya..."
                          className={getFieldInputClassName(false)}
                        />
                      </FormField>

                      <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={handleBackStep}
                          className="min-h-[48px] px-5 py-3 rounded-[var(--radius-control)] border border-border-base hover:border-teal-dark text-navy font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <ArrowLeft className="w-4 h-4 text-teal-dark" />
                          <span>Kembali</span>
                        </button>

                        <button
                          type="submit"
                          className="min-h-[48px] px-6 py-3 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <span>Siapkan Ringkasan Konsultasi</span>
                          <ArrowUpRight className="w-4 h-4 text-teal" />
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Kolom Pendamping: Alur Konsultasi & Transparansi */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy text-white p-7 sm:p-8 rounded-[var(--radius-panel)] border border-navy-secondary space-y-6">
              <div>
                <p className="text-xs font-semibold text-teal mb-2">
                  Alur Konsultasi Awal
                </p>
                <h3 className="font-heading text-xl font-bold mb-2">
                  Bagaimana Diskusi Awal Berjalan?
                </h3>
                <p className="text-xs sm:text-sm text-ink-on-dark leading-relaxed">
                  Konsultasi awal difokuskan pada pemetaan masalah operasional Anda, bukan penjualan software tertentu.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <span className="font-mono font-semibold text-teal tabular-nums shrink-0 mt-0.5">
                    01.
                  </span>
                  <div>
                    <span className="font-semibold text-white block mb-0.5">
                      Konsultasi &amp; Konteks Bisnis
                    </span>
                    <span className="text-ink-on-dark/85">
                      Memahami hambatan harian serta aplikasi yang sudah berjalan di usaha Anda.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="font-mono font-semibold text-teal tabular-nums shrink-0 mt-0.5">
                    02.
                  </span>
                  <div>
                    <span className="font-semibold text-white block mb-0.5">
                      Pemilihan Solusi yang Sesuai
                    </span>
                    <span className="text-ink-on-dark/85">
                      Menentukan pendekatan paling relevan: website, asisten AI, otomasi alur kerja, materi promosi, atau CRM.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="font-mono font-semibold text-teal tabular-nums shrink-0 mt-0.5">
                    03.
                  </span>
                  <div>
                    <span className="font-semibold text-white block mb-0.5">
                      Ruang Lingkup &amp; Biaya Transparan
                    </span>
                    <span className="text-ink-on-dark/85">
                      Menyampaikan opsi kerja sama (Konsultasi, Implementasi, atau Pendampingan) secara terbuka.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-[var(--radius-control)] bg-teal hover:bg-teal-hover text-navy font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Tanya Langsung via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-surface-white p-7 rounded-[var(--radius-panel)] border border-border-base space-y-4">
              <h3 className="font-heading font-bold text-sm text-ink border-b border-border-base pb-3">
                Komitmen Transparansi Gizen Labs
              </h3>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <ShieldCheck className="w-4 h-4 text-teal-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Pemisahan Biaya yang Jelas
                  </span>
                  <span>
                    Biaya jasa selalu dipisahkan dari langganan aplikasi pihak ketiga (AI, CRM, Canva/Figma), pemakaian API, hosting/domain, serta anggaran iklan mandiri.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <FileText className="w-4 h-4 text-teal-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Kepemilikan Akun &amp; Data
                  </span>
                  <span>
                    Pelanggan memegang kendali penuh atas akun software dan data bisnis sesuai ruang lingkup yang disepakati.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <Clock className="w-4 h-4 text-teal-dark shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Layanan Remote Seluruh Indonesia
                  </span>
                  <span>
                    {COMPANY_DETAILS.serviceHours} ·{' '}
                    <Link
                      to="/how-we-work"
                      className="text-teal-dark font-semibold hover:underline"
                    >
                      Lihat Cara Kerja Kami
                    </Link>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
