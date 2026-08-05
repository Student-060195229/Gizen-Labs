import React, { useState } from 'react';
import { IconRenderer } from './IconRenderer';
import { COMPANY_DETAILS } from '../data/gizenData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    clientType: 'UMKM & Usaha Lokal',
    serviceInterest: 'Website Development',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [showInteractiveMap, setShowInteractiveMap] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        organization: '',
        clientType: 'UMKM & Usaha Lokal',
        serviceInterest: 'Website Development',
        message: ''
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#E6EEF1]/40 border-t border-[#E6EEF1] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-[#E6EEF1] shadow-xl">
            
            <div className="mb-8">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#79B8B2] block mb-2">
                // Konsultasi & Pengajuan Proyek
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F3D4E] font-heading tracking-tight">
                Diskusi Rencana Sistem & Web Anda
              </h2>
              <p className="text-xs sm:text-sm text-[#1D1F23]/70 mt-2 font-sans">
                Sampaikan rincian kebutuhan perangkat lunak atau website Anda. Tim pengembang kami akan memberikan tanggapan secara profesional.
              </p>
            </div>

            {submitted ? (
              <div className="p-12 text-center space-y-4 bg-[#F6F7F8] rounded-2xl border border-[#1FA6A6] animate-fadeIn">
                <div className="w-16 h-16 bg-[#1FA6A6]/20 text-[#1FA6A6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconRenderer name="CheckCircle2" className="w-10 h-10 text-[#1FA6A6]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F3D4E] font-heading">Pesan Berhasil Terkirim</h3>
                <p className="text-xs sm:text-sm text-[#1D1F23]/80 max-w-md mx-auto font-sans">
                  Terima kasih telah menghubungi Gizen Labs. Tim kami akan segera meninjau pesan Anda dan menghubungi Anda kembali.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Email Kerja / Pribadi *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Nama Usaha / Instansi *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: PT Nusa Digital / Toko Berkah"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Kategori Klien
                    </label>
                    <select
                      value={formData.clientType}
                      onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    >
                      <option value="UMKM & Usaha Lokal">UMKM & Usaha Lokal</option>
                      <option value="Perusahaan / Enterprise">Perusahaan / Enterprise</option>
                      <option value="Startup & Produk Digital">Startup & Produk Digital</option>
                      <option value="Instansi / Organisasi">Instansi / Organisasi</option>
                      <option value="Perorangan">Perorangan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                    Kategori Layanan
                  </label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                  >
                    <option value="Website Development">Website Development (Profil Usaha & Landing Page)</option>
                    <option value="Web Application Development">Web Application Development (Sistem Kustom)</option>
                    <option value="Data & Analytics Dashboard">Data & Analytics Dashboard</option>
                    <option value="UI/UX & Visual Brand Systems">UI/UX & Visual Brand Systems</option>
                    <option value="Konsultasi Perangkat Lunak">Konsultasi Perangkat Lunak</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                    Cakupan & Deskripsi Proyek *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Jelaskan gambaran singkat kebutuhan sistem, fitur utama yang diinginkan, atau kendala yang ingin diselesaikan..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#0F3D4E] text-white font-bold text-sm tracking-wide hover:bg-[#1FA6A6] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Kirim Formulir Konsultasi</span>
                  <IconRenderer name="Send" className="w-4 h-4" />
                </button>

              </form>
            )}

          </div>

          {/* Right Column: Interactive Map & Business Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Headquarters Card */}
            <div className="bg-[#0F3D4E] text-white p-8 rounded-3xl border border-[#0F3D4E] shadow-xl relative overflow-hidden">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#79B8B2] block mb-2">
                // Studio & Pusat Operasional
              </span>
              <h3 className="text-2xl font-extrabold font-heading mb-4">
                {COMPANY_DETAILS.name}
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#E6EEF1]/85 font-sans">
                <div className="flex items-start gap-3">
                  <IconRenderer name="MapPin" className="w-5 h-5 text-[#1FA6A6] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Lokasi Studio</span>
                    <span>{COMPANY_DETAILS.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <IconRenderer name="Mail" className="w-5 h-5 text-[#1FA6A6] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Email Resmi:</span>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="font-mono text-[#1FA6A6] hover:underline block">
                      {COMPANY_DETAILS.email}
                    </a>
                    <a href={`mailto:${COMPANY_DETAILS.secondaryEmail}`} className="font-mono text-[#1FA6A6] hover:underline block">
                      {COMPANY_DETAILS.secondaryEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <IconRenderer name="Phone" className="w-5 h-5 text-[#1FA6A6] shrink-0" />
                  <span className="font-mono text-[#E6EEF1]">{COMPANY_DETAILS.formattedPhone} (WhatsApp / Telepon)</span>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Placeholder View */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6EEF1] shadow-md relative overflow-hidden flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase text-[#0F3D4E]">
                  Peta Lokasi Studio
                </span>
                <button
                  onClick={() => setShowInteractiveMap(!showInteractiveMap)}
                  className="text-[10px] font-mono text-[#1FA6A6] hover:underline font-bold"
                >
                  {showInteractiveMap ? 'Tampilan Satelit' : 'Tampilan Standar'}
                </button>
              </div>

              {/* Map Representation */}
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[#0F3D4E] border border-[#E6EEF1] flex items-center justify-center">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#1FA6A6_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Location Marker Pulsing Node */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#1FA6A6]/30 flex items-center justify-center animate-ping absolute" />
                  <div className="w-10 h-10 rounded-full bg-[#0F3D4E] border-2 border-[#1FA6A6] text-[#1FA6A6] flex items-center justify-center shadow-lg relative z-10">
                    <IconRenderer name="MapPin" className="w-5 h-5" />
                  </div>
                  <span className="mt-2 px-3 py-1 rounded-md bg-[#0F3D4E] text-white font-mono text-[10px] font-bold border border-[#1FA6A6] shadow-md">
                    {COMPANY_DETAILS.name} ({COMPANY_DETAILS.locationCoordinates.city})
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6EEF1] flex items-center justify-between text-[11px] text-[#1D1F23]/70 font-mono">
                <span>Respon Konsultasi: Cepat</span>
                <span className="text-[#1FA6A6] font-bold">Senin - Sabtu, 08:00 - 20:00 WIB</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
