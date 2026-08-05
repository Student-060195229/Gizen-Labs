import React, { useState } from 'react';
import { COMPANY_DETAILS, SERVICES } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  MessageSquare, MapPin, Phone, Clock, Send, CheckCircle2, ArrowRight, Mail 
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    serviceInterest: SERVICES[0].title,
    projectSummary: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateWhatsAppUrl = () => {
    let msg = `Halo Gizen Labs, perkenalkan saya ${formData.name || 'Pengunjung'}`;
    if (formData.organization) {
      msg += ` dari ${formData.organization}`;
    }
    msg += `.\nSaya ingin berkonsultasi mengenai layanan: ${formData.serviceInterest}.`;
    if (formData.projectSummary) {
      msg += `\n\nRingkasan Kebutuhan Proyek:\n${formData.projectSummary}`;
    }
    return `${COMPANY_DETAILS.whatsappLink}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Kontak & Konsultasi Proyek Software | Gizen Labs"
        description="Hubungi Gizen Labs untuk konsultasi gratis proyek rekayasa software, aplikasi web custom, maupun transformasi sistem informasi enterprise Anda."
        keywords="Kontak Gizen Labs, Konsultasi Software House, Jasa IT Surabaya, Jasa Web Application Indonesia, Hubungi Gizen Systems"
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

          {/* Right Column: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#D8E6E8] shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0F3D4E] mb-2">
                Formulir Konsultasi Proyek
              </h3>
              <p className="text-xs text-[#4F5B66] mb-8">
                Isi rincian kebutuhan Anda di bawah ini untuk menyiapkan pesan konsultasi via WhatsApp.
              </p>

              {submitted ? (
                <div className="bg-[#EAF4F5] p-8 rounded-2xl border border-[#1FA6A6]/30 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#18A67E] mx-auto" />
                  <h4 className="text-xl font-bold text-[#0F3D4E]">Formulir Siap Dikirim!</h4>
                  <p className="text-xs text-[#4F5B66] max-w-md mx-auto">
                    Klik tombol di bawah untuk langsung mengirimkan rincian konsultasi ke tim Gizen Labs via WhatsApp.
                  </p>
                  <a
                    href={generateWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F3D4E] text-white font-bold text-xs shadow-md hover:bg-[#1FA6A6]"
                  >
                    <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                    Kirim Pesan ke WhatsApp Gizen Labs
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Nama Anda</label>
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
                    <label htmlFor="contact-summary" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Ringkasan Kebutuhan Proyek</label>
                    <textarea
                      id="contact-summary"
                      rows={4}
                      value={formData.projectSummary}
                      onChange={(e) => setFormData({ ...formData, projectSummary: e.target.value })}
                      placeholder="Jelaskan kebutuhan ringkas Anda (misal: pembuatan website profil usaha, landing page, atau aplikasi web kustom)..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                    >
                      <Send className="w-4 h-4 text-[#79B8B2]" />
                      <span>Siapkan Pesan WhatsApp</span>
                    </button>

                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[#1FA6A6] text-[#0F3D4E] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Konsultasi WhatsApp Langsung</span>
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
