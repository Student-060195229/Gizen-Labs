import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { COMPANY_DETAILS, SERVICES, getWhatsAppUrl } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  MessageSquare, Send, CheckCircle2, ArrowRight, Mail, Copy, Check, 
  FileText, ShieldCheck, Clock, HelpCircle, Sparkles, Phone
} from 'lucide-react';

export const ConsultationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].title;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    clientType: 'UMKM & Usaha Lokal',
    serviceInterest: initialService,
    budget: 'Menyesuaikan Kebutuhan',
    timeline: 'Standard (2-4 Minggu)',
    projectSummary: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      const matched = SERVICES.find(s => s.title.toLowerCase() === serviceParam.toLowerCase() || s.id === serviceParam);
      if (matched) {
        setFormData(prev => ({ ...prev, serviceInterest: matched.title }));
      }
    }
  }, [searchParams]);

  const generateOrderSummaryText = () => {
    let body = `Yth. Tim Gizen Labs,\n\nSaya mengajukan order / konsultasi kebutuhan proyek perangkat lunak:\n\n`;
    body += `--- DATA PEMESAN ---\n`;
    body += `• Nama Lengkap: ${formData.name || '-'}\n`;
    body += `• Email Kontak: ${formData.email || '-'}\n`;
    body += `• No. WhatsApp / Telp: ${formData.phone || '-'}\n`;
    body += `• Usaha / Instansi: ${formData.organization || '-'}\n`;
    body += `• Kategori Klien: ${formData.clientType}\n\n`;
    body += `--- SPESIFIKASI PROYEK ---\n`;
    body += `• Layanan Dibutuhkan: ${formData.serviceInterest}\n`;
    body += `• Perkiraan Anggaran: ${formData.budget}\n`;
    body += `• Target Tenggat Waktu: ${formData.timeline}\n\n`;
    body += `--- RINCIAN KEBUTUHAN / INSTRUKSI PROYEK ---\n`;
    body += `${formData.projectSummary || '(Tidak ada rincian tambahan)'}\n\n`;
    body += `Terima kasih,\n${formData.name || 'Calon Klien'}`;
    return body;
  };

  const generateEmailUrl = () => {
    const subject = `[Order Proyek] ${formData.serviceInterest} - ${formData.name || 'Klien Baru'}`;
    const body = generateOrderSummaryText();
    return `mailto:${COMPANY_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const generateWhatsAppUrl = () => {
    let msg = `Assalamualaikum Gizen Labs,\n\nSaya ${formData.name || 'Calon Klien'}`;
    if (formData.organization) {
      msg += ` dari ${formData.organization}`;
    }
    msg += `.\n\nSaya bermaksud mengajukan order / konsultasi proyek:`;
    msg += `\n• Layanan: ${formData.serviceInterest}`;
    msg += `\n• Kategori: ${formData.clientType}`;
    if (formData.phone) {
      msg += `\n• No. Telp/WA: ${formData.phone}`;
    }
    if (formData.email) {
      msg += `\n• Email: ${formData.email}`;
    }
    msg += `\n• Est. Anggaran: ${formData.budget}`;
    msg += `\n• Target Waktu: ${formData.timeline}`;
    if (formData.projectSummary) {
      msg += `\n\nRincian Kebutuhan:\n${formData.projectSummary}`;
    }
    return getWhatsAppUrl(msg);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = generateEmailUrl();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateOrderSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Formulir Konsultasi Proyek & Order Website — Gizen Labs"
        description="Isi formulir order & konsultasi proyek website, aplikasi web, atau dashboard untuk mendapatkan penawaran cepat dari tim Gizen Labs."
        keywords="Order Website, Konsultasi Proyek Website, Pembuatan Website Bisnis, Form Order Website, Gizen Labs"
        path="/konsultasi-proyek"
      />

      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-[#0B1E28] text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-[#1FA6A6]/20">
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

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1FA6A6]/20 border border-[#1FA6A6]/40 text-[#79B8B2] text-xs font-extrabold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Formulir Order & Konsultasi Proyek</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 font-heading">
              Mulai Konsultasi & Pemesanan Software
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed max-w-2xl mx-auto">
              Sampaikan ide, kebutuhan website, atau aplikasi web Anda. Tim Gizen Labs siap membantu merancang solusi tepat guna dengan estimasi biaya transparan.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Column: Order Form Card (Placed at the top / first) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#D8E6E8] shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F3D4E]">
                  Formulir Pemesanan & Konsultasi
                </h3>
                <span className="text-[11px] font-mono font-bold bg-[#EAF4F5] text-[#0D7476] px-2.5 py-1 rounded-full border border-[#1FA6A6]/30">
                  Gratis & Cepat
                </span>
              </div>
              <p className="text-xs text-[#4F5B66] mb-8">
                Isi rincian di bawah ini. Anda dapat mengirimkan formulir via Email atau langsung terhubung ke WhatsApp kami.
              </p>

              {submitted ? (
                <div className="bg-[#EAF4F5] p-6 sm:p-8 rounded-2xl border border-[#1FA6A6]/30 space-y-5">
                  <div className="text-center">
                    <CheckCircle2 className="w-12 h-12 text-[#18A67E] mx-auto mb-2 animate-bounce" />
                    <h4 className="text-xl font-bold text-[#0F3D4E]">Formulir Konsultasi Siap Dikirim!</h4>
                    <p className="text-xs text-[#4F5B66] max-w-md mx-auto mt-1">
                      Data order dan spesifikasi proyek Anda telah terformat dengan rapi.
                    </p>
                  </div>

                  {/* Summary Preview */}
                  <div className="bg-white p-5 rounded-xl border border-[#D8E6E8] text-xs space-y-2 text-left font-mono">
                    <div className="text-[#0F3D4E] font-bold border-b border-[#D8E6E8] pb-1 font-sans flex items-center justify-between">
                      <span>Ringkasan Order Proyek:</span>
                      <span className="text-[10px] text-[#0D7476]">{new Date().toLocaleDateString('id-ID')}</span>
                    </div>
                    <p><span className="text-[#0D7476] font-bold">Pengirim:</span> {formData.name || '-'} {formData.email ? `(${formData.email})` : ''}</p>
                    <p><span className="text-[#0D7476] font-bold">No. WA/Telp:</span> {formData.phone || '-'}</p>
                    <p><span className="text-[#0D7476] font-bold">Usaha/Instansi:</span> {formData.organization || '-'}</p>
                    <p><span className="text-[#0D7476] font-bold">Kategori:</span> {formData.clientType}</p>
                    <p><span className="text-[#0D7476] font-bold">Layanan:</span> {formData.serviceInterest}</p>
                    <p><span className="text-[#0D7476] font-bold">Anggaran:</span> {formData.budget}</p>
                    <p><span className="text-[#0D7476] font-bold">Tenggat Waktu:</span> {formData.timeline}</p>
                    <div className="pt-1">
                      <span className="text-[#0D7476] font-bold block">Spesifikasi Kebutuhan:</span>
                      <p className="whitespace-pre-line text-[#4F5B66] mt-0.5">{formData.projectSummary || '(Tidak ada rincian tambahan)'}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1FA6A6] text-[#0F3D4E] font-extrabold text-xs shadow-md hover:bg-[#79B8B2] transition-all"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Kirim via Chat WhatsApp</span>
                    </a>

                    <a
                      href={generateEmailUrl()}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F3D4E] text-white font-bold text-xs shadow-md hover:bg-[#1FA6A6] transition-all"
                    >
                      <Mail className="w-4 h-4 text-[#79B8B2]" />
                      <span>Kirim via Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-xs hover:bg-[#F7FAFB] transition-all cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4 text-[#18A67E]" /> : <Copy className="w-4 h-4 text-[#0D7476]" />}
                      <span>{copied ? 'Tersalin!' : 'Salin Ringkasan'}</span>
                    </button>
                  </div>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#0D7476] font-bold hover:underline cursor-pointer"
                    >
                      ← Edit / Isi Ulang Formulir
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="order-name" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Nama Lengkap *</label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="order-email" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Email Anda *</label>
                      <input
                        id="order-email"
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
                      <label htmlFor="order-phone" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">No. WhatsApp / Telepon *</label>
                      <input
                        id="order-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="08123456789"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="order-org" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Nama Usaha / Instansi</label>
                      <input
                        id="order-org"
                        type="text"
                        value={formData.organization}
                        onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                        placeholder="Contoh: Toko Berkah / PT Nusa Digital"
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="order-client-type" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Kategori Pemesan</label>
                      <select
                        id="order-client-type"
                        value={formData.clientType}
                        onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      >
                        <option value="UMKM & Usaha Lokal">UMKM & Usaha Lokal</option>
                        <option value="Perusahaan / Perusahaan Menengah">Perusahaan / Korporasi</option>
                        <option value="Instansi Pendidikan / Pemerintah">Instansi Pendidikan / Pemerintah</option>
                        <option value="Personal / Freelance / Portofolio">Personal / Portofolio Individu</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="order-service" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Layanan Utama *</label>
                      <select
                        id="order-service"
                        value={formData.serviceInterest}
                        onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>{s.title}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="order-budget" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Estimasi Anggaran (Budget)</label>
                      <select
                        id="order-budget"
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      >
                        <option value="Menyesuaikan Kebutuhan">Menyesuaikan Kebutuhan</option>
                        <option value="Rp 500rb - Rp 1.5 Juta (Website Hemat)">Rp 500rb – Rp 1.5 Juta (Paket Hemat)</option>
                        <option value="Rp 1.5 Juta - Rp 3.5 Juta (Website Bisnis)">Rp 1.5 Juta – Rp 3.5 Juta (Profil Bisnis)</option>
                        <option value="Rp 3.5 Juta - Rp 7.5 Juta (Aplikasi Web / Dashboard)">Rp 3.5 Juta – Rp 7.5 Juta (Aplikasi Web)</option>
                        <option value="Di atas Rp 7.5 Juta (Sistem Enterprise)">Di atas Rp 7.5 Juta (Kustom Enterprise)</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="order-timeline" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Target Tenggat Waktu</label>
                      <select
                        id="order-timeline"
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20"
                      >
                        <option value="Standard (2-4 Minggu)">Standard (2–4 Minggu)</option>
                        <option value="Cepat / Kilat (< 1-2 Minggu)">Cepat / Express (&lt; 1–2 Minggu)</option>
                        <option value="Jangka Panjang (> 1 Bulan)">Jangka Panjang (&gt; 1 Bulan)</option>
                        <option value="Fleksibel">Fleksibel</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="order-summary" className="block text-xs font-bold text-[#0F3D4E] uppercase mb-1">Rincian Kebutuhan & Fitur Proyek</label>
                    <textarea
                      id="order-summary"
                      rows={5}
                      value={formData.projectSummary}
                      onChange={(e) => setFormData({ ...formData, projectSummary: e.target.value })}
                      placeholder="Jelaskan gambaran proyek Anda. Contoh: Pembuatan website profil bisnis toko baju dengan halaman katalog produk, tombol WhatsApp, dan desain responsif HP..."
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
                      <span>Kirim via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Secondary Column: Form Guidelines & Guarantee */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0F3D4E] text-white p-8 rounded-3xl shadow-xl">
              <span className="text-[#79B8B2] text-xs font-bold uppercase tracking-wider block mb-2">
                Respon Cepat & Diskusi Gratis
              </span>
              <h2 className="text-2xl font-extrabold mb-4">
                Proses Konsultasi Mudah
              </h2>
              <p className="text-xs text-[#EAF4F5] leading-relaxed mb-6">
                Setelah mengisi formulir order, tim kami akan meninjau spesifikasi kebutuhan Anda dan memberikan rekomendasi serta estimasi penawaran dalam waktu singkat.
              </p>

              <div className="space-y-4 pt-4 border-t border-[#1FA6A6]/30 text-xs">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-[#1FA6A6]/20 flex items-center justify-center text-[#79B8B2] shrink-0 font-bold">1</div>
                  <div>
                    <span className="font-bold text-white block">Pengisian Formulir</span>
                    <span className="text-[#D8E6E8]">Lengkapi rincian kebutuhan dan kontak Anda.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-[#1FA6A6]/20 flex items-center justify-center text-[#79B8B2] shrink-0 font-bold">2</div>
                  <div>
                    <span className="font-bold text-white block">Review Teknis Gratis</span>
                    <span className="text-[#D8E6E8]">Tim teknis menganalisis alur kerja & kebutuhan sistem.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-lg bg-[#1FA6A6]/20 flex items-center justify-center text-[#79B8B2] shrink-0 font-bold">3</div>
                  <div>
                    <span className="font-bold text-white block">Penawaran Transparan</span>
                    <span className="text-[#D8E6E8]">Kami mengirimkan proposal estimasi biaya & timeline.</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#1FA6A6]/30">
                <a
                  href={COMPANY_DETAILS.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-[#1FA6A6] hover:bg-[#79B8B2] text-[#0F3D4E] font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.02]"
                >
                  <MessageSquare className="w-4 h-4" />
                  Atau Diskusi Langsung via WhatsApp
                </a>
              </div>
            </div>

            {/* Quick Guarantees Box */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#D8E6E8] space-y-4">
              <h3 className="font-bold text-sm text-[#0F3D4E] uppercase tracking-wider border-b border-[#D8E6E8] pb-3">
                Jaminan Layanan Gizen Labs
              </h3>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <ShieldCheck className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Tanpa Biaya Tersembunyi</span>
                  <span>Setiap spesifikasi dan biaya dijelaskan secara terbuka dalam kontrak kerja.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <Clock className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Pengerjaan Tepat Waktu</span>
                  <span>Jadwal rilis disepakati dari awal dan dipantau secara berkala.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-[#4F5B66]">
                <FileText className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#0F3D4E] block mb-0.5">Dokumentasi & Garansi</span>
                  <span>Setiap hasil pengerjaan dilengkapi panduan penggunaan dan garansi pemeliharaan.</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
