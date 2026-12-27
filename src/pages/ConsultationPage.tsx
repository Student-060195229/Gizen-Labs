import React, { useState, useEffect } from 'react';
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
  validateConsultationForm,
} from '../utils/consultation';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import {
  MessageSquare,
  CheckCircle2,
  Mail,
  Copy,
  Check,
  ShieldCheck,
  Clock,
  FileText,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react';

const SOLUTION_ALIAS_MAP: Record<string, (typeof INTERESTED_SOLUTION_OPTIONS)[number]> = {
  'pembuatan website & aplikasi web': 'Pembuatan Website & Aplikasi Web',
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
  'Menyesuaikan Hasil Business Assessment',
  'Di bawah Rp 5 Juta (Consulting / Basic Setup)',
  'Rp 5 Juta - Rp 15 Juta (Implementation Terintegrasi)',
  'Di atas Rp 15 Juta (Multi-System Implementation)',
  'Skema Bulanan (Managed Services)',
] as const;

const TIMELINE_OPTIONS = [
  'Fleksibel',
  'Segera (1-2 Minggu)',
  'Terjadwal (2-4 Minggu)',
  'Bertahap (1-3 Bulan)',
] as const;

const REQUIRED_FIELD_ORDER: Array<{
  key: keyof ConsultationFormInput;
  inputId: string;
  wrapperId: string;
}> = [
  { key: 'fullName', inputId: 'consult-full-name', wrapperId: 'field-full-name' },
  { key: 'businessName', inputId: 'consult-business-name', wrapperId: 'field-business-name' },
  { key: 'email', inputId: 'consult-email', wrapperId: 'field-email' },
  { key: 'whatsapp', inputId: 'consult-whatsapp', wrapperId: 'field-whatsapp' },
  { key: 'mainChallenge', inputId: 'consult-challenge', wrapperId: 'field-challenge' },
];

export const ConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams();

  const resolveSolutionParam = (param: string | null): string => {
    if (!param) return INTERESTED_SOLUTION_OPTIONS[0];
    const normalized = param.trim().toLowerCase();
    return SOLUTION_ALIAS_MAP[normalized] || INTERESTED_SOLUTION_OPTIONS[0];
  };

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

  const focusAndScrollToFirstError = (validationErrors: Record<string, string>) => {
    const firstInvalid = REQUIRED_FIELD_ORDER.find(
      ({ key }) => Boolean(validationErrors[key])
    );
    if (!firstInvalid) return;

    window.requestAnimationFrame(() => {
      const inputEl = document.getElementById(firstInvalid.inputId);
      const wrapperEl = document.getElementById(firstInvalid.wrapperId) || inputEl;
      if (!wrapperEl) return;

      const headerEl = document.querySelector('header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 72;
      const offsetBuffer = 24;
      const rect = wrapperEl.getBoundingClientRect();
      const targetTop = Math.max(0, window.scrollY + rect.top - headerHeight - offsetBuffer);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateConsultationForm(formData);
    if (!result.valid) {
      setErrors(result.errors);
      focusAndScrollToFirstError(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopySummary = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(formatConsultationSummary(formData));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28 pb-20">
      <SEO
        title="Schedule Consultation | Website, Skill AI, Desain Iklan & CRM | Gizen Labs"
        description="Jadwalkan konsultasi awal bersama Gizen Labs untuk memetakan kebutuhan Pembuatan Website & Aplikasi Web, Kustomisasi Skill & Asisten AI, AI Consulting, Workflow Automation, Desain Iklan & Materi Promosi, atau CRM & Lead Management."
        keywords="Schedule Consultation, Pembuatan Website, Kustomisasi Skill AI, Asisten AI, AI Consulting, Workflow Automation, Desain Iklan, Materi Promosi, CRM & Lead Management, Gizen Labs"
        path="/konsultasi-proyek"
      />

      <PageHeader
        kicker="Schedule Consultation"
        title="Understand Your Business Needs Before Defining the Solution."
        description="Konsultasi awal bertujuan memahami proses kerja, kebutuhan website atau asisten AI, materi promosi, serta pengelolaan data pelanggan Anda."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Primary Column: 11-Field Consultation Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-7 sm:p-10 rounded-2xl border border-[#D8E6E8]">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[#D8E6E8]">
                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F3D4E]">
                    Schedule Consultation Form
                  </h2>
                  <p className="text-xs text-[#4F5B66] mt-1">
                    Lengkapi data di bawah ini untuk menyiapkan ringkasan konsultasi terstruktur bagi tim Gizen Labs.
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#0D7476]">
                  11 Kolom Terstruktur
                </span>
              </div>

              {submitted ? (
                <div className="bg-[#EFF5F6] p-6 sm:p-8 rounded-xl border border-[#1FA6A6]/30 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#18A67E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-xl font-bold text-[#0F3D4E]">
                        Ringkasan Konsultasi Siap Dikirim
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4F5B66] mt-1 leading-relaxed">
                        Brief konsultasi di bawah ini diformat secara lokal pada peramban Anda. Silakan kirimkan langsung via WhatsApp atau aplikasi Email untuk menjadwalkan sesi diskusi bersama tim kami.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl border border-[#D8E6E8] text-xs font-mono whitespace-pre-line text-[#17202A]">
                    {formatConsultationSummary(formData)}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildConsultationWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] px-5 py-3 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <a
                      href={buildConsultationEmailUrl(formData)}
                      className="min-h-[46px] px-5 py-3 rounded-lg border border-[#0F3D4E] text-[#0F3D4E] hover:bg-[#0F3D4E] hover:text-white font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Kirim via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="min-h-[46px] px-4 py-3 rounded-lg bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-xs inline-flex items-center gap-2 hover:border-[#0D7476] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#18A67E]" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#0D7476]" />
                      )}
                      <span>{copied ? 'Ringkasan Tersalin' : 'Salin Ringkasan'}</span>
                    </button>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold text-[#0D7476] hover:underline cursor-pointer"
                    >
                      ← Kembali Edit Formulir
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {/* Row 1: Full Name & Business Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-full-name" className="scroll-mt-28">
                      <label
                        htmlFor="consult-full-name"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        1. Nama Lengkap *
                      </label>
                      <input
                        id="consult-full-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: '' });
                        }}
                        placeholder="Nama lengkap Anda"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'consult-error-fullName' : undefined}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476] ${
                          errors.fullName ? 'border-red-600' : 'border-[#D8E6E8]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="consult-error-fullName"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div id="field-business-name" className="scroll-mt-28">
                      <label
                        htmlFor="consult-business-name"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        2. Nama Bisnis / Organisasi *
                      </label>
                      <input
                        id="consult-business-name"
                        type="text"
                        value={formData.businessName}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            businessName: e.target.value,
                          });
                          if (errors.businessName)
                            setErrors({ ...errors, businessName: '' });
                        }}
                        placeholder="Nama usaha / perusahaan / organisasi"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={
                          errors.businessName ? 'consult-error-businessName' : undefined
                        }
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476] ${
                          errors.businessName ? 'border-red-600' : 'border-[#D8E6E8]'
                        }`}
                      />
                      {errors.businessName && (
                        <p
                          id="consult-error-businessName"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.businessName}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2: Business Type & Email Address */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-business-type"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        3. Jenis Bisnis
                      </label>
                      <select
                        id="consult-business-type"
                        value={formData.businessType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            businessType: e.target.value,
                          })
                        }
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      >
                        {BUSINESS_TYPE_OPTIONS.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div id="field-email" className="scroll-mt-28">
                      <label
                        htmlFor="consult-email"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        4. Alamat Email *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="anda@perusahaan.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'consult-error-email' : undefined}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476] ${
                          errors.email ? 'border-red-600' : 'border-[#D8E6E8]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="consult-error-email"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3: WhatsApp Number & Interested Solution */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-whatsapp" className="scroll-mt-28">
                      <label
                        htmlFor="consult-whatsapp"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        5. Nomor WhatsApp *
                      </label>
                      <input
                        id="consult-whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => {
                          setFormData({ ...formData, whatsapp: e.target.value });
                          if (errors.whatsapp) setErrors({ ...errors, whatsapp: '' });
                        }}
                        placeholder="081234567890"
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={errors.whatsapp ? 'consult-error-whatsapp' : undefined}
                        className={`w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476] ${
                          errors.whatsapp ? 'border-red-600' : 'border-[#D8E6E8]'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p
                          id="consult-error-whatsapp"
                          role="alert"
                          className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.whatsapp}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="consult-solution"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        6. Solusi yang Diminati *
                      </label>
                      <select
                        id="consult-solution"
                        value={formData.interestedSolution}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            interestedSolution: e.target.value,
                          })
                        }
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      >
                        {INTERESTED_SOLUTION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Main Business Challenge */}
                  <div id="field-challenge" className="scroll-mt-28">
                    <label
                      htmlFor="consult-challenge"
                      className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                    >
                      7. Tantangan Bisnis Utama *
                    </label>
                    <textarea
                      id="consult-challenge"
                      rows={4}
                      value={formData.mainChallenge}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          mainChallenge: e.target.value,
                        });
                        if (errors.mainChallenge)
                          setErrors({ ...errors, mainChallenge: '' });
                      }}
                      placeholder="Contoh: Kami belum memiliki website bisnis yang rapi, atau tim kami ingin asisten AI khusus agar jawaban CS dan rekap laporan lebih cepat."
                      aria-invalid={Boolean(errors.mainChallenge)}
                      aria-describedby={
                        errors.mainChallenge ? 'consult-error-mainChallenge' : undefined
                      }
                      className={`w-full px-4 py-3 rounded-lg bg-[#F7FAFB] border text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476] ${
                        errors.mainChallenge ? 'border-red-600' : 'border-[#D8E6E8]'
                      }`}
                    />
                    {errors.mainChallenge && (
                      <p
                        id="consult-error-mainChallenge"
                        role="alert"
                        className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.mainChallenge}</span>
                      </p>
                    )}
                  </div>

                  {/* Row 5: Current Tools Used */}
                  <div>
                    <label
                      htmlFor="consult-tools"
                      className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                    >
                      8. Tools yang Saat Ini Digunakan
                    </label>
                    <input
                      id="consult-tools"
                      type="text"
                      value={formData.currentTools}
                      onChange={(e) =>
                        setFormData({ ...formData, currentTools: e.target.value })
                      }
                      placeholder="Contoh: WhatsApp Business, Google Workspace, Excel, Canva, Figma, belum pakai CRM"
                      className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                    />
                  </div>

                  {/* Row 6: Estimated Budget & Expected Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="consult-budget"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        9. Estimasi Anggaran (Biaya Jasa)
                      </label>
                      <select
                        id="consult-budget"
                        value={formData.estimatedBudget}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            estimatedBudget: e.target.value,
                          })
                        }
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-timeline"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        10. Target Waktu Pelaksanaan
                      </label>
                      <select
                        id="consult-timeline"
                        value={formData.expectedTimeline}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            expectedTimeline: e.target.value,
                          })
                        }
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 7: Additional Information */}
                  <div>
                    <label
                      htmlFor="consult-additional"
                      className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                    >
                      11. Informasi Tambahan
                    </label>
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
                      placeholder="Jumlah anggota tim yang akan menggunakan sistem, preferensi waktu diskusi, atau catatan khusus lainnya..."
                      className="w-full px-4 py-3 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="min-h-[48px] px-7 py-3 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Siapkan Ringkasan Konsultasi</span>
                      <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
                    </button>

                    <a
                      href={buildConsultationWhatsAppUrl(formData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-6 py-3 rounded-lg border border-[#D8E6E8] hover:border-[#0D7476] text-[#0F3D4E] font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#0D7476]" />
                      <span>Kirim Langsung via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Secondary Column: What Happens in Initial Consultation & Transparency */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B1E28] text-white p-7 sm:p-8 rounded-2xl border border-[#1FA6A6]/25 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#79B8B2] mb-2">
                  Consultation Flow
                </p>
                <h3 className="font-heading text-xl font-extrabold mb-2">
                  How Does the Initial Consultation Work?
                </h3>
                <p className="text-xs text-[#D8E6E8] leading-relaxed">
                  Konsultasi awal difokuskan pada pemetaan masalah Business Operations Anda, bukan penjualan paksa software tertentu.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs">
                <div className="flex items-start gap-3">
                  <span className="font-mono font-bold text-[#79B8B2] tabular-nums shrink-0 mt-0.5">
                    01.
                  </span>
                  <div>
                    <span className="font-bold text-white block mb-0.5">
                      Discovery &amp; Business Context
                    </span>
                    <span className="text-[#D8E6E8]/85">
                      Menelaah tantangan operasional utama serta tools yang saat ini sudah berjalan di bisnis Anda.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="font-mono font-bold text-[#79B8B2] tabular-nums shrink-0 mt-0.5">
                    02.
                  </span>
                  <div>
                    <span className="font-bold text-white block mb-0.5">
                      Business Assessment &amp; Solution Fit
                    </span>
                    <span className="text-[#D8E6E8]/85">
                      Menentukan apakah kebutuhan Anda paling tepat ditangani melalui Pembuatan Website &amp; Aplikasi Web, Kustomisasi Skill &amp; Asisten AI, AI Consulting, Workflow Automation, Desain Iklan &amp; Materi Promosi, atau CRM &amp; Lead Management.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="font-mono font-bold text-[#79B8B2] tabular-nums shrink-0 mt-0.5">
                    03.
                  </span>
                  <div>
                    <span className="font-bold text-white block mb-0.5">
                      Proposal &amp; Transparent Fee Scope
                    </span>
                    <span className="text-[#D8E6E8]/85">
                      Menyampaikan pilihan model kerja sama (Consulting, Implementation, atau Managed Services) secara terbuka.
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Tanya Langsung via WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-[#D8E6E8] space-y-4">
              <h3 className="font-heading font-bold text-sm text-[#0F3D4E] uppercase tracking-wider border-b border-[#D8E6E8] pb-3">
                Gizen Labs Transparency Commitment
              </h3>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <ShieldCheck className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Pemisahan Biaya yang Jelas
                  </span>
                  <span>
                    Biaya jasa Gizen Labs selalu dipisahkan dari biaya langganan platform pihak ketiga (AI, CRM, Canva/Figma), pemakaian API, hosting/domain, aset stok berbayar, maupun anggaran iklan mandiri Anda.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <FileText className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Kepemilikan Akun &amp; Data Pelanggan
                  </span>
                  <span>
                    Pelanggan memegang kendali penuh atas akun software dan data pelanggan mereka sendiri sesuai kesepakatan ruang lingkup kerja.
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <Clock className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Layanan Remote Seluruh Indonesia
                  </span>
                  <span>
                    {COMPANY_DETAILS.serviceHours} ·{' '}
                    <Link
                      to="/how-we-work"
                      className="text-[#0D7476] font-semibold hover:underline"
                    >
                      Lihat 7 Tahap Kerja Kami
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
