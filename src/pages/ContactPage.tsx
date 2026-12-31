import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  COMPANY_DETAILS,
  INTERESTED_SOLUTION_OPTIONS,
} from '../data/gizenData';
import {
  ContactFormInput,
  buildWhatsAppLink,
  validateContactForm,
} from '../utils/consultation';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import { FormField, getFieldInputClassName } from '../components/ui/FormField';
import {
  MessageSquare,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Mail,
  Copy,
  Check,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormInput>({
    fullName: '',
    businessName: '',
    email: '',
    whatsapp: '',
    interestedSolution: INTERESTED_SOLUTION_OPTIONS[0],
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateEmailBody = () => {
    return [
      'Yth. Tim Gizen Labs,',
      '',
      'Saya ingin menanyakan informasi atau menjadwalkan diskusi awal terkait solusi digital dan AI:',
      '',
      '--- INFORMASI PENGIRIM ---',
      `• Nama Lengkap: ${formData.fullName.trim() || '-'}`,
      `• Nama Bisnis: ${formData.businessName.trim() || '-'}`,
      `• Email: ${formData.email.trim() || '-'}`,
      `• WhatsApp: ${formData.whatsapp.trim() || '-'}`,
      `• Solusi Diminati: ${formData.interestedSolution}`,
      '',
      '--- PESAN / PERTANYAAN ---',
      formData.message.trim() || '-',
      '',
      'Terima kasih,',
      formData.fullName.trim() || 'Calon Klien',
    ].join('\n');
  };

  const generateEmailUrl = () => {
    const subject = `[Kontak] ${formData.interestedSolution} - ${formData.businessName.trim() || formData.fullName.trim() || 'Pengunjung'}`;
    return `mailto:${COMPANY_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(generateEmailBody())}`;
  };

  const generateWhatsAppUrl = () => {
    const lines = [
      `Saya ${formData.fullName.trim() || 'Pengunjung'}${formData.businessName.trim() ? ` dari ${formData.businessName.trim()}` : ''}.`,
      `Saya ingin menanyakan layanan: ${formData.interestedSolution}.`,
    ];
    if (formData.whatsapp.trim()) lines.push(`• WhatsApp: ${formData.whatsapp.trim()}`);
    if (formData.email.trim()) lines.push(`• Email: ${formData.email.trim()}`);
    if (formData.message.trim()) lines.push('', `Pesan:\n${formData.message.trim()}`);
    return buildWhatsAppLink(lines.join('\n'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyText = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(generateEmailBody());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28 pb-20">
      <SEO
        title="Kontak | Hubungi Gizen Labs"
        description="Hubungi Gizen Labs melalui WhatsApp resmi atau email untuk pertanyaan seputar website, asisten AI, otomasi alur kerja, materi promosi, dan CRM."
        keywords="Kontak Gizen Labs, WhatsApp, Email Gizen Labs, Madiun Indonesia"
        path="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Kontak Gizen Labs',
          description:
            'Kanal komunikasi resmi Gizen Labs untuk Pembuatan Website, Kustomisasi Skill AI, AI Consulting, Workflow Automation, Desain Iklan & Materi Promosi, dan CRM.',
          mainEntity: {
            '@type': 'Organization',
            name: 'Gizen Labs',
            url: 'https://gizen.web.id/',
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+62-823-3772-9193',
              email: 'admin.gizen@gmail.com',
              contactType: 'customer service',
              availableLanguage: ['Indonesian', 'English'],
            },
          },
        }}
      />

      <PageHeader
        kicker="Kontak"
        title="Terhubung Langsung dengan Tim Gizen Labs."
        description="Ajukan pertanyaan singkat melalui WhatsApp atau email resmi, atau gunakan formulir Konsultasi Proyek untuk memetakan kebutuhan bisnis Anda lebih terstruktur."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Kolom Kiri: Kanal Resmi & Lokasi */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-navy text-white p-7 sm:p-8 rounded-[var(--radius-panel)] border border-navy-secondary">
              <p className="text-xs font-semibold text-teal mb-2">
                Respon Cepat
              </p>
              <h2 className="font-heading text-2xl font-bold mb-3">
                Kanal Konsultasi WhatsApp
              </h2>
              <p className="text-xs sm:text-sm text-ink-on-dark leading-relaxed mb-6">
                Cocok untuk pertanyaan awal seputar kecocokan layanan, ketersediaan jadwal diskusi, atau klarifikasi ruang lingkup kerja sama.
              </p>

              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-5 rounded-[var(--radius-control)] bg-teal hover:bg-teal-hover text-navy font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat WhatsApp: {COMPANY_DETAILS.formattedPhone}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-surface-white p-7 sm:p-8 rounded-[var(--radius-panel)] border border-border-base space-y-5">
              <h3 className="font-heading font-bold text-lg text-ink border-b border-border-base pb-3">
                Informasi Kontak Resmi
              </h3>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <MapPin className="w-4 h-4 text-teal-dark shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Lokasi Basis
                  </span>
                  <span>{COMPANY_DETAILS.address}</span>
                  <span className="block text-xs text-teal-dark mt-1">
                    {COMPANY_DETAILS.remoteNote}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <Phone className="w-4 h-4 text-teal-dark shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    WhatsApp &amp; Telepon
                  </span>
                  <a
                    href={COMPANY_DETAILS.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy hover:text-teal-dark font-semibold"
                  >
                    {COMPANY_DETAILS.formattedPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <Mail className="w-4 h-4 text-teal-dark shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Email Resmi
                  </span>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${COMPANY_DETAILS.email}`}
                      className="text-teal-dark hover:underline font-semibold block"
                    >
                      {COMPANY_DETAILS.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_DETAILS.secondaryEmail}`}
                      className="text-teal-dark hover:underline font-semibold block"
                    >
                      {COMPANY_DETAILS.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-ink-muted">
                <Clock className="w-4 h-4 text-teal-dark shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-ink block mb-0.5">
                    Jam Operasional Konsultasi
                  </span>
                  <span>{COMPANY_DETAILS.serviceHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Pintasan Konsultasi + Penyusun Pesan Lokal */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-bg-secondary p-6 sm:p-7 rounded-[var(--radius-panel)] border border-border-base flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  Diskusi Lebih Terstruktur
                </p>
                <h2 className="font-heading text-lg sm:text-xl font-bold text-ink mb-1.5">
                  Ingin Menjelaskan Kebutuhan Proyek?
                </h2>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed max-w-lg">
                  Gunakan formulir konsultasi dua langkah untuk menyertakan aplikasi yang dipakai, perkiraan anggaran, dan target waktu.
                </p>
              </div>
              <Link
                to="/konsultasi-proyek"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 text-teal" />
              </Link>
            </div>

            <div className="bg-surface-white p-6 sm:p-9 rounded-[var(--radius-panel)] border border-border-base">
              <h2 className="font-heading text-xl font-bold text-ink mb-1.5">
                Kirim Pesan Langsung
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted mb-6">
                Lengkapi formulir berikut untuk menyiapkan format pesan di perangkat Anda sebelum dikirim melalui WhatsApp atau aplikasi Email.
              </p>

              {submitted ? (
                <div className="bg-bg-secondary p-6 rounded-[var(--radius-card)] border border-border-base space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-teal-dark shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg font-bold text-ink">
                        Ringkasan Pesan Siap Dikirim
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed">
                        Pesan disusun secara lokal di perangkat Anda dan belum terkirim otomatis ke server. Pilih salah satu kanal di bawah ini untuk menghubungi tim kami.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-white p-4 rounded-[var(--radius-card)] border border-border-base text-xs font-mono whitespace-pre-line text-ink leading-relaxed overflow-x-auto">
                    {generateEmailBody()}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-teal" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <a
                      href={generateEmailUrl()}
                      className="min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] border border-navy text-navy hover:bg-navy hover:text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Buka Aplikasi Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="min-h-[44px] px-4 py-2.5 rounded-[var(--radius-control)] bg-surface-white border border-border-base text-navy font-semibold text-xs inline-flex items-center gap-2 hover:border-teal-dark transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-teal-dark" />
                      ) : (
                        <Copy className="w-4 h-4 text-teal-dark" />
                      )}
                      <span>{copied ? 'Tersalin' : 'Salin Teks'}</span>
                    </button>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-teal-dark hover:underline cursor-pointer"
                    >
                      ← Ubah Isi Pesan
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="contact-name"
                      label="Nama Lengkap"
                      required
                      error={errors.fullName}
                    >
                      <input
                        id="contact-name"
                        type="text"
                        autoComplete="name"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: '' });
                        }}
                        placeholder="Contoh: Hendra Wijaya"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                        className={getFieldInputClassName(Boolean(errors.fullName))}
                      />
                    </FormField>

                    <FormField
                      id="contact-business"
                      label="Nama Bisnis / Organisasi"
                      optionalLabel="Opsional"
                    >
                      <input
                        id="contact-business"
                        type="text"
                        autoComplete="organization"
                        value={formData.businessName}
                        onChange={(e) =>
                          setFormData({ ...formData, businessName: e.target.value })
                        }
                        placeholder="Contoh: CV Maju Sejahtera"
                        className={getFieldInputClassName(false)}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <FormField
                      id="contact-email"
                      label="Alamat Email"
                      required
                      error={errors.email}
                    >
                      <input
                        id="contact-email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="nama@bisnis.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={getFieldInputClassName(Boolean(errors.email))}
                      />
                    </FormField>

                    <FormField
                      id="contact-whatsapp"
                      label="Nomor WhatsApp"
                      required
                      error={errors.whatsapp}
                    >
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        autoComplete="tel"
                        value={formData.whatsapp}
                        onChange={(e) => {
                          setFormData({ ...formData, whatsapp: e.target.value });
                          if (errors.whatsapp) setErrors({ ...errors, whatsapp: '' });
                        }}
                        placeholder="081234567890"
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={errors.whatsapp ? 'contact-whatsapp-error' : undefined}
                        className={getFieldInputClassName(Boolean(errors.whatsapp))}
                      />
                    </FormField>
                  </div>

                  <FormField
                    id="contact-solution"
                    label="Topik / Layanan yang Diminati"
                  >
                    <select
                      id="contact-solution"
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

                  <FormField
                    id="contact-message"
                    label="Pertanyaan atau Ringkasan Kebutuhan"
                    required
                    error={errors.message}
                  >
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Tuliskan pertanyaan Anda atau gambaran kendala operasional yang ingin didiskusikan..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={getFieldInputClassName(Boolean(errors.message))}
                    />
                  </FormField>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="min-h-[48px] px-6 py-3 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Siapkan Ringkasan Pesan</span>
                      <ArrowUpRight className="w-4 h-4 text-teal" />
                    </button>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-6 py-3 rounded-[var(--radius-control)] border border-border-base hover:border-teal-dark text-navy font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-teal-dark" />
                      <span>Langsung ke WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
