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
  AlertCircle,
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
      'Saya ingin menanyakan informasi atau menjadwalkan diskusi awal terkait solusi AI dan bisnis:',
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
    const subject = `[Contact Inquiry] ${formData.interestedSolution} - ${formData.businessName.trim() || formData.fullName.trim() || 'Pengunjung'}`;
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
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28 pb-20">
      <SEO
        title="Contact | Connect with Gizen Labs | AI & Business Solutions Partner"
        description="Hubungi Gizen Labs untuk pertanyaan atau diskusi awal seputar Pembuatan Website, Kustomisasi Skill AI, AI Consulting, Workflow Automation, Desain Iklan & Materi Promosi, serta CRM melalui WhatsApp atau email."
        keywords="Contact Gizen Labs, WhatsApp AI Consultant, Email Gizen Labs, Madiun Indonesia"
        path="/contact"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Gizen Labs',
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
        kicker="Contact"
        title="Connect Directly with the Gizen Labs Team."
        description="Ajukan pertanyaan singkat melalui pesan langsung, WhatsApp, atau email, atau gunakan formulir Jadwalkan Konsultasi untuk Business Assessment yang lebih terstruktur."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Channels & Location */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B1E28] text-white p-7 sm:p-8 rounded-2xl border border-[#1FA6A6]/25">
              <p className="text-xs font-semibold text-[#79B8B2] mb-2">
                Fast Response Channel
              </p>
              <h2 className="font-heading text-2xl font-extrabold mb-3">
                WhatsApp Consultation Channel
              </h2>
              <p className="text-xs sm:text-sm text-[#D8E6E8] leading-relaxed mb-6">
                Cocok untuk pertanyaan awal seputar kecocokan layanan, ketersediaan jadwal konsultasi, atau klarifikasi ruang lingkup kerja sama.
              </p>

              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-5 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat WhatsApp: {COMPANY_DETAILS.formattedPhone}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-2xl border border-[#D8E6E8] space-y-5">
              <h3 className="font-heading font-bold text-lg text-[#0F3D4E] border-b border-[#D8E6E8] pb-3">
                Official Contact Information
              </h3>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#4F5B66]">
                <MapPin className="w-4 h-4 text-[#0D7476] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Lokasi Basis
                  </span>
                  <span>{COMPANY_DETAILS.address}</span>
                  <span className="block text-xs text-[#0D7476] mt-1">
                    {COMPANY_DETAILS.remoteNote}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#4F5B66]">
                <Phone className="w-4 h-4 text-[#0D7476] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    WhatsApp &amp; Telepon
                  </span>
                  <a
                    href={COMPANY_DETAILS.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0F3D4E] hover:text-[#0D7476] font-semibold"
                  >
                    {COMPANY_DETAILS.formattedPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#4F5B66]">
                <Mail className="w-4 h-4 text-[#0D7476] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Email Resmi
                  </span>
                  <div className="space-y-1">
                    <a
                      href={`mailto:${COMPANY_DETAILS.email}`}
                      className="text-[#0D7476] hover:underline font-semibold block"
                    >
                      {COMPANY_DETAILS.email}
                    </a>
                    <a
                      href={`mailto:${COMPANY_DETAILS.secondaryEmail}`}
                      className="text-[#0D7476] hover:underline font-semibold block"
                    >
                      {COMPANY_DETAILS.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm text-[#4F5B66]">
                <Clock className="w-4 h-4 text-[#0D7476] shrink-0 mt-1" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">
                    Jam Operasional Konsultasi
                  </span>
                  <span>{COMPANY_DETAILS.serviceHours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Book Consultation Shortcut + Quick Message Builder */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#EFF5F6] p-7 sm:p-8 rounded-2xl border border-[#D8E6E8] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-[#0D7476] mb-1">
                  Structured Business Assessment
                </p>
                <h2 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-1.5">
                  Need a Structured Initial Assessment?
                </h2>
                <p className="text-xs text-[#4F5B66] leading-relaxed max-w-lg">
                  Formulir Jadwalkan Konsultasi mencakup tantangan Business Operations utama, tools yang sedang digunakan, estimasi anggaran, dan target waktu pelaksanaan.
                </p>
              </div>
              <Link
                to="/konsultasi-proyek"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
              </Link>
            </div>

            <div className="bg-white p-7 sm:p-9 rounded-2xl border border-[#D8E6E8]">
              <h2 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-1.5">
                Send a Direct Message
              </h2>
              <p className="text-xs text-[#4F5B66] mb-6">
                Lengkapi formulir di bawah ini untuk menyiapkan format pesan yang siap dikirim langsung ke WhatsApp atau Email tim Gizen Labs.
              </p>

              {submitted ? (
                <div className="bg-[#EFF5F6] p-6 rounded-xl border border-[#1FA6A6]/30 space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#18A67E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-heading text-lg font-bold text-[#0F3D4E]">
                        Ringkasan Pesan Siap Dikirim
                      </h3>
                      <p className="text-xs text-[#4F5B66] mt-1">
                        Pesan disiapkan secara lokal pada perangkat Anda. Pilih salah satu kanal pengiriman di bawah ini untuk menghubungi tim kami secara langsung.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-[#D8E6E8] text-xs font-mono whitespace-pre-line text-[#17202A]">
                    {generateEmailBody()}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <a
                      href={generateEmailUrl()}
                      className="min-h-[44px] px-5 py-2.5 rounded-lg border border-[#0F3D4E] text-[#0F3D4E] hover:bg-[#0F3D4E] hover:text-white font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Buka Aplikasi Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="min-h-[44px] px-4 py-2.5 rounded-lg bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-xs inline-flex items-center gap-2 hover:border-[#0D7476] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-4 h-4 text-[#18A67E]" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#0D7476]" />
                      )}
                      <span>{copied ? 'Tersalin' : 'Salin Teks'}</span>
                    </button>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-bold text-[#0D7476] hover:underline cursor-pointer"
                    >
                      ← Ubah Isi Pesan
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        Nama Lengkap *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: '' });
                        }}
                        placeholder="Contoh: Hendra Wijaya"
                        aria-invalid={Boolean(errors.fullName)}
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-business"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        Nama Bisnis / Organisasi
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        value={formData.businessName}
                        onChange={(e) =>
                          setFormData({ ...formData, businessName: e.target.value })
                        }
                        placeholder="Contoh: CV Maju Sejahtera"
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        Alamat Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="nama@bisnis.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                      >
                        Nomor WhatsApp *
                      </label>
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        value={formData.whatsapp}
                        onChange={(e) => {
                          setFormData({ ...formData, whatsapp: e.target.value });
                          if (errors.whatsapp) setErrors({ ...errors, whatsapp: '' });
                        }}
                        placeholder="081234567890"
                        aria-invalid={Boolean(errors.whatsapp)}
                        className="w-full min-h-[46px] px-4 py-2.5 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                      />
                      {errors.whatsapp && (
                        <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.whatsapp}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-solution"
                      className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                    >
                      Topik / Solusi yang Diminati
                    </label>
                    <select
                      id="contact-solution"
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

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#0F3D4E] mb-1.5"
                    >
                      Pertanyaan atau Ringkasan Kebutuhan *
                    </label>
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
                      className="w-full px-4 py-3 rounded-lg bg-[#F7FAFB] border border-[#D8E6E8] text-sm text-[#17202A] focus:outline-none focus:border-[#0D7476]"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="min-h-[48px] px-6 py-3 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Siapkan Ringkasan Pesan</span>
                      <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
                    </button>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] px-6 py-3 rounded-lg border border-[#D8E6E8] hover:border-[#0D7476] text-[#0F3D4E] font-bold text-xs inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-[#0D7476]" />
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
