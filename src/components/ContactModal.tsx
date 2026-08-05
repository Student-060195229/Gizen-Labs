import React, { useState } from 'react';
import { IconRenderer } from './IconRenderer';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, initialSubject = "" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    subject: initialSubject || 'General Enterprise Advisory',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-contact"
    >
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E6EEF1] my-8 animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F3D4E] p-8 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Tutup dialog konsultasi"
          >
            <IconRenderer name="X" className="w-6 h-6" />
          </button>

          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#79B8B2] block mb-2 font-bold">
            // Konsultasi Teknis & Sistem
          </span>
          <h2 id="modal-title-contact" className="text-2xl sm:text-3xl font-extrabold tracking-tight font-heading">
            Jadwalkan Sesi Konsultasi
          </h2>
          <p className="text-xs sm:text-sm text-[#E6EEF1]/85 mt-1 font-sans">
            Terhubung langsung dengan tim Gizen Labs untuk membahas rencana website atau aplikasi Anda.
          </p>
        </div>

        {submitted ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-[#1FA6A6]/20 text-[#0D7476] rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <IconRenderer name="CheckCircle2" className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#0F3D4E] font-heading">Pesan Konsultasi Diterima</h3>
            <p className="text-xs sm:text-sm text-[#1D1F23]/70 max-w-md mx-auto font-sans">
              Terima kasih telah menghubungi Gizen Labs. Tim pengembang kami akan merespon pesan Anda segera.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="modal-name" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                  Nama Lengkap *
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                  Email Kerja / Pribadi *
                </label>
                <input
                  id="modal-email"
                  type="email"
                  required
                  placeholder="nama@email.com"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="modal-org" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                Nama Usaha / Instansi *
              </label>
              <input
                id="modal-org"
                type="text"
                required
                placeholder="Contoh: PT Nusa Digital / Toko Berkah"
                value={formData.organization}
                onChange={e => setFormData({...formData, organization: e.target.value})}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label htmlFor="modal-subject" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                Topik / Layanan Utama
              </label>
              <input
                id="modal-subject"
                type="text"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all font-mono"
              />
            </div>

            <div>
              <label htmlFor="modal-msg" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                Ringkasan Kebutuhan Proyek *
              </label>
              <textarea
                id="modal-msg"
                required
                rows={3}
                placeholder="Jelaskan kebutuhan website atau aplikasi yang ingin Anda kembangkan..."
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all resize-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[11px] text-[#1D1F23]/60 font-mono">
                Pesan Aman & Terenkripsi
              </span>
              <button
                type="submit"
                className="min-h-[48px] px-8 py-3.5 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-all flex items-center gap-2 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <span>Kirim Pesan</span>
                <IconRenderer name="Send" className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
