import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS, SERVICES, getWhatsAppUrl } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  MessageSquare, MapPin, Phone, Clock, Send, CheckCircle2, ArrowRight, Mail, Copy, Check 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    serviceInterest: SERVICES[0].title,
    projectSummary: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateEmailBody = () => {
    let body = `Yth. Tim Gizen Labs,\n\nSaya ingin berkonsultasi mengenai proyek / layanan software.\n\n`;
    body += `--- RINCIAN INFORMASI PENGIRIM ---\n`;
    body += `• Nama Lengkap: ${formData.name || '-'}\n`;
    body += `• Email Kontak: ${formData.email || '-'}\n`;
    body += `• Nomor Telepon / WhatsApp: ${formData.phone || '-'}\n`;
    body += `• Usaha / Instansi: ${formData.organization || '-'}\n`;
    body += `• Layanan Yang Dibutuhkan: ${formData.serviceInterest || '-'}\n\n`;
    body += `--- RINGKASAN KEBUTUHAN PROYEK ---\n`;
    body += `${formData.projectSummary || '(Tidak ada rincian tambahan)'}\n\n`;
    body += `Terima kasih,\n${formData.name || 'Pengunjung'}`;
    return body;
  };

  const generateEmailUrl = () => {
    const subject = `Konsultasi Proyek Software Gizen Labs - ${formData.name || 'Pengunjung'}`;
    const body = generateEmailBody();
    return `mailto:${COMPANY_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const generateWhatsAppUrl = () => {
    let msg = `Assalamualaikum Gizen Labs,\n\nSaya ${formData.name || 'Pengunjung'}`;
    if (formData.organization) {
      msg += ` dari ${formData.organization}`;
    }
    msg += `.\nSaya ingin berkonsultasi mengenai layanan: ${formData.serviceInterest}.`;
    if (formData.phone) {
      msg += `\n• No. WA/Telp: ${formData.phone}`;
    }
    if (formData.email) {
      msg += `\n• Email: ${formData.email}`;
    }
    if (formData.projectSummary) {
      msg += `\n\nRingkasan Kebutuhan Proyek:\n${formData.projectSummary}`;
    }
    return getWhatsAppUrl(msg);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = generateEmailUrl();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateEmailBody());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Hubungi Jasa Pembuatan Website Terbaik & Murah — Gizen Labs"
        description="Konsultasi gratis jasa pembuatan website murah, terbaik, & profesional untuk bisnis dan portofolio Anda via WhatsApp & email di Gizen Labs."
        keywords="Jasa Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, Gizen Labs"
        path="/contact"
        schema={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Kontak & Konsultasi Gizen Labs",
          "description": "Formulir konsultasi dan kontak layanan pengembangan software Gizen Labs.",
          "mainEntity": {
            "@type": "Organization",
            "name": "Gizen Labs",
            "url": "https://gizenlabs.com",
            "contactPoint": {
              "@type": "ContactPoint",
              "contactType": "customer service",
              "availableLanguage": ["Indonesian", "English"]
            }
          }
        }}
      />
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-[#0B1E28] text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-[#1FA6A6]/20 text-center">
          <picture>
            <source type="image/webp" srcSet="/hero-bg.webp" />
            <img 
              src="/hero-bg.jpg" 
              alt="" 
              width={1400}
              height={800}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E28]/95 via-[#0B1E28]/85 to-[#0F3D4E]/90" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#1FA6A6]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            <span className="text-[#79B8B2] text-xs font-extrabold uppercase tracking-widest block mb-3">
              Kontak & Konsultasi Proyek
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Diskusi Layanan Pengembangan Web.
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed max-w-2xl mx-auto">
              Hubungi Gizen Labs secara langsung untuk konsultasi kebutuhan website, aplikasi web, dashboard, atau estimasi pengerjaan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info & Quick WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0F3D4E] text-white p-8 rounded-3xl shadow-xl">
              <span className="text-[#79B8B2] text-xs font-bold uppercase tracking-wider block mb-2">
                Respon Langsung & Cepat
              </span>
              <h2 className="text-2xl font-extrabold mb-4">
                Konsultasi WhatsApp
              </h2>
              <p className="text-xs text-[#EAF4F5] leading-relaxed mb-6">
                Terhubung langsung dengan tim pengembang kami untuk mendiskusikan kebutuhan sistem atau website Anda.
              </p>

              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-xl bg-[#1FA6A6] hover:bg-[#79B8B2] text-[#0F3D4E] font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.02]"
              >
                <MessageSquare className="w-4 h-4" />
                Buka Chat WhatsApp
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Address & Office Details */}
            <div className="bg-white p-8 rounded-3xl border border-[#D8E6E8] space-y-6">
              <h3 className="font-bold text-lg text-[#0F3D4E] border-b border-[#D8E6E8] pb-3">
                Informasi Kontak
              </h3>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <MapPin className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Alamat Lengkap</span>
                  <span>{COMPANY_DETAILS.address}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4F5B66]">
                <Phone className="w-5 h-5 text-[#0D7476] shrink-0" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Nomor Telepon / Kontak</span>
                  <span>{COMPANY_DETAILS.formattedPhone}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <Mail className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Email Resmi</span>
                  <div className="space-y-0.5">
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-[#0D7476] hover:underline font-bold block">
                      {COMPANY_DETAILS.email}
                    </a>
                    <a href={`mailto:${COMPANY_DETAILS.secondaryEmail}`} className="text-[#0D7476] hover:underline font-bold block">
                      {COMPANY_DETAILS.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4F5B66]">
                <MessageSquare className="w-5 h-5 text-[#0D7476] shrink-0" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Layanan Chat WhatsApp</span>
                  <a href={COMPANY_DETAILS.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-[#0D7476] hover:underline font-bold">
                    Klik di sini untuk Chat WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4F5B66]">
                <Clock className="w-5 h-5 text-[#0D7476] shrink-0" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Jam Layanan Konsultasi</span>
                  <span>Senin – Sabtu: 08:00 – 20:00 WIB</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Project Order CTA & Quick Message */}
          <div id="consultation-form" className="lg:col-span-7 scroll-mt-28 space-y-6">
            
            {/* Prominent Banner for Dedicated Consultation Order Page */}
            <div className="bg-gradient-to-br from-[#0F3D4E] to-[#0B1E28] text-white p-8 sm:p-10 rounded-3xl shadow-lg border border-[#1FA6A6]/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-40 h-40 bg-[#1FA6A6]/20 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1FA6A6]/20 text-[#79B8B2] text-xs font-bold uppercase tracking-wider mb-3 border border-[#1FA6A6]/30">
                  Halaman Khusus Pemesanan
                </span>
                <h3 className="text-2xl font-extrabold mb-3">
                  Ingin Mengajukan Order Proyek / Konsultasi Lengkap?
                </h3>
                <p className="text-xs text-[#EAF4F5] leading-relaxed mb-6 max-w-xl">
                  Kami telah menyediakan formulir pemesanan khusus dengan opsi pilihan estimasi anggaran, tenggat waktu, serta rincian spesifikasi sistem yang lebih detail.
                </p>
                
                <Link
                  to="/konsultasi-proyek"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#79B8B2] text-[#0F3D4E] font-extrabold text-xs shadow-md transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Buka Form Order & Konsultasi Proyek</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* General Contact Message Form */}
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#D8E6E8] shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0F3D4E] mb-2">
                Kirim Pesan Langsung
              </h3>
              <p className="text-xs text-[#4F5B66] mb-8">
                Isi rincian di bawah ini untuk mengirimkan pertanyaan umum atau pesan konsultasi singkat ke email Gizen Labs.
              </p>

              {submitted ? (
                <div className="bg-[#EAF4F5] p-6 sm:p-8 rounded-2xl border border-[#1FA6A6]/30 space-y-5">
                  <div className="text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#18A67E] mx-auto mb-2" />
                    <h4 className="text-xl font-bold text-[#0F3D4E]">Pesan Pesan Siap Dikirim!</h4>
                    <p className="text-xs text-[#4F5B66] max-w-md mx-auto mt-1">
                      Pesan email Anda telah dibuat secara otomatis. Klik tombol di bawah untuk membukanya di aplikasi email atau kirim via WhatsApp.
                    </p>
                  </div>

                  {/* Form Summary Box */}
                  <div className="bg-white p-4 rounded-xl border border-[#D8E6E8] text-xs space-y-2 text-left font-mono">
                    <div className="text-[#0F3D4E] font-bold border-b border-[#D8E6E8] pb-1 font-sans">
                      Ringkasan Isi Pesan:
                    </div>
                    <p><span className="text-[#0D7476] font-bold">Penerima:</span> {COMPANY_DETAILS.email}</p>
                    <p><span className="text-[#0D7476] font-bold">Pengirim:</span> {formData.name || '-'} {formData.email ? `(${formData.email})` : ''}</p>
                    <p><span className="text-[#0D7476] font-bold">No. WhatsApp:</span> {formData.phone || '-'}</p>
                    <p><span className="text-[#0D7476] font-bold">Instansi/Usaha:</span> {formData.organization || '-'}</p>
                    <p><span className="text-[#0D7476] font-bold">Layanan:</span> {formData.serviceInterest}</p>
                    <div className="pt-1">
                      <span className="text-[#0D7476] font-bold block">Ringkasan Kebutuhan:</span>
                      <p className="whitespace-pre-line text-[#4F5B66] mt-0.5">{formData.projectSummary || '(Tidak ada rincian tambahan)'}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={generateEmailUrl()}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F3D4E] text-white font-bold text-xs shadow-md hover:bg-[#1FA6A6] transition-all"
                    >
                      <Mail className="w-4 h-4 text-[#79B8B2]" />
                      <span>Kirim via Email</span>
                    </a>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1FA6A6] text-[#0F3D4E] font-extrabold text-xs shadow-md hover:bg-[#79B8B2] transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Kirim via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-xs hover:bg-[#F7FAFB] transition-all cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#18A67E]" /> : <Copy className="w-4 h-4 text-[#0D7476]" />}
                      <span>{copied ? 'Tersalin!' : 'Salin Teks Email'}</span>
                    </button>
                  </div>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#0D7476] font-bold hover:underline cursor-pointer"
                    >
                      ← Isi Ulang Pesan
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Nama Lengkap *</label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Email Anda *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="nama@email.com"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">No. WhatsApp / Telepon *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="08123456789"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Nama Usaha / Instansi</label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Contoh: Toko Berkah / PT Nusa Digital"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Layanan Yang Dibutuhkan</label>
                    <select
                      id="contact-service"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-summary" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Pesan / Ringkasan Pertanyaan</label>
                    <textarea
                      id="contact-summary"
                      rows={4}
                      value={formData.projectSummary}
                      onChange={(e) => setFormData({ ...formData, projectSummary: e.target.value })}
                      placeholder="Jelaskan pertanyaan atau topik yang ingin Anda diskusikan..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                    >
                      <Mail className="w-4 h-4 text-[#79B8B2]" />
                      <span>Kirim via Email</span>
                    </button>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#79B8B2] text-[#0F3D4E] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Konsultasi via WhatsApp</span>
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
