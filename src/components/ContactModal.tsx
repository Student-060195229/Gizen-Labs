import React, { useState, useEffect } from 'react';
import { IconRenderer } from './IconRenderer';
import { COMPANY_DETAILS } from '../data/gizenData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, initialSubject = "" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    subject: initialSubject || 'Konsultasi Layanan Software',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      if (initialSubject) {
        setFormData(prev => ({
          ...prev,
          subject: initialSubject
        }));
      }
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const generateEmailBody = () => {
    let body = `Yth. Tim Gizen Labs,\n\nSaya mengajukan sesi konsultasi proyek melalui website Gizen Labs.\n\n`;
    body += `--- RINCIAN INFORMASI FORMULIR ---\n`;
    body += `• Nama Lengkap: ${formData.name || '-'}\n`;
    body += `• Email Kontak: ${formData.email || '-'}\n`;
    body += `• No. WhatsApp / Telepon: ${formData.phone || '-'}\n`;
    body += `• Usaha / Instansi: ${formData.organization || '-'}\n`;
    body += `• Topik / Layanan: ${formData.subject || '-'}\n\n`;
    body += `--- RINGKASAN KEBUTUHAN PROYEK ---\n`;
    body += `${formData.message || '-'}\n\n`;
    body += `Terima kasih,\n${formData.name || 'Pengunjung'}`;
    return body;
  };

  const generateEmailUrl = () => {
    const subject = `[Konsultasi Software] ${formData.subject || 'Proyek Baru'} - ${formData.name || 'Klien'}`;
    const body = generateEmailBody();
    return `mailto:${COMPANY_DETAILS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const generateWhatsAppUrl = () => {
    let msg = `Halo Gizen Labs, perkenalkan saya ${formData.name || 'Pengunjung'}`;
    if (formData.organization) {
      msg += ` dari ${formData.organization}`;
    }
    msg += `.\nSaya ingin berkonsultasi mengenai: ${formData.subject || 'Layanan Software'}.`;
    if (formData.phone) {
      msg += `\n• No. WA/Telp: ${formData.phone}`;
    }
    if (formData.email) {
      msg += `\n• Email: ${formData.email}`;
    }
    if (formData.message) {
      msg += `\n\nRingkasan Kebutuhan:\n${formData.message}`;
    }
    return `${COMPANY_DETAILS.whatsappLink}?text=${encodeURIComponent(msg)}`;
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
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/70 backdrop-blur-md animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title-contact"
      onClick={onClose}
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
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-16 h-16 bg-[#1FA6A6]/20 text-[#0D7476] rounded-full flex items-center justify-center mx-auto mb-2">
              <IconRenderer name="CheckCircle2" className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#0F3D4E] font-heading">Draft Email Konsultasi Siap</h3>
            <p className="text-xs sm:text-sm text-[#1D1F23]/70 max-w-md mx-auto font-sans">
              Pesan konsultasi email Anda telah dibuat sesuai dengan data yang diisi.
            </p>

            <div className="bg-[#F6F7F8] p-4 rounded-xl border border-[#E6EEF1] text-xs text-left space-y-1.5 font-mono text-[#0F3D4E]">
              <p><span className="font-bold text-[#0D7476]">Tujuan:</span> {COMPANY_DETAILS.email} / {COMPANY_DETAILS.secondaryEmail}</p>
              <p><span className="font-bold text-[#0D7476]">Nama:</span> {formData.name || '-'}</p>
              <p><span className="font-bold text-[#0D7476]">Email:</span> {formData.email || '-'}</p>
              <p><span className="font-bold text-[#0D7476]">No. WhatsApp:</span> {formData.phone || '-'}</p>
              <p><span className="font-bold text-[#0D7476]">Instansi/Usaha:</span> {formData.organization || '-'}</p>
              <p><span className="font-bold text-[#0D7476]">Topik:</span> {formData.subject}</p>
              <div className="pt-1">
                <span className="font-bold text-[#0D7476] block">Ringkasan:</span>
                <p className="whitespace-pre-line text-[#1D1F23]/80 mt-0.5">{formData.message || '-'}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <a
                href={generateEmailUrl()}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <IconRenderer name="Mail" className="w-4 h-4 text-[#79B8B2]" />
                <span>Buka Aplikasi Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyText}
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-white border border-[#E6EEF1] text-[#0F3D4E] font-bold text-xs uppercase tracking-wider hover:bg-[#F6F7F8] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <IconRenderer name={copied ? "Check" : "Copy"} className="w-4 h-4 text-[#0D7476]" />
                <span>{copied ? "Teks Tersalin!" : "Salin Teks Email"}</span>
              </button>
            </div>

            <div className="pt-2 flex justify-center gap-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-[#0D7476] hover:underline cursor-pointer"
              >
                ← Edit Formulir
              </button>
              <button
                type="button"
                onClick={onClose}
                className="text-[#1D1F23]/60 hover:underline cursor-pointer"
              >
                Tutup Dialog
              </button>
            </div>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="modal-phone" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                  No. WhatsApp / Telepon *
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  placeholder="08123456789"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all"
                />
              </div>

              <div>
                <label htmlFor="modal-org" className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                  Nama Usaha / Instansi
                </label>
                <input
                  id="modal-org"
                  type="text"
                  placeholder="Contoh: PT Nusa Digital / Toko Berkah"
                  value={formData.organization}
                  onChange={e => setFormData({...formData, organization: e.target.value})}
                  className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 focus:bg-white transition-all"
                />
              </div>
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

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 rounded-full bg-[#1FA6A6] text-[#0F3D4E] font-bold text-xs uppercase tracking-wider hover:bg-[#79B8B2] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <IconRenderer name="MessageSquare" className="w-3.5 h-3.5" />
                <span>Konsultasi WhatsApp</span>
              </a>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-full bg-[#0F3D4E] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1FA6A6] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <IconRenderer name="Mail" className="w-3.5 h-3.5 text-[#79B8B2]" />
                <span>Kirim via Email</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
