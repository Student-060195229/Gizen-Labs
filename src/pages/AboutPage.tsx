import React from 'react';
import { COMPANY_DETAILS, TARGET_CLIENTS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  MapPin, MessageSquare, ArrowRight, 
  Store, Building, Rocket, GraduationCap, Users, Landmark
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const getClientIcon = (iconName: string) => {
    switch (iconName) {
      case 'Store': return <Store className="w-5 h-5 text-[#0D7476]" />;
      case 'Building': return <Building className="w-5 h-5 text-[#0D7476]" />;
      case 'Rocket': return <Rocket className="w-5 h-5 text-[#0D7476]" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-[#0D7476]" />;
      case 'Users': return <Users className="w-5 h-5 text-[#0D7476]" />;
      default: return <Landmark className="w-5 h-5 text-[#0D7476]" />;
    }
  };

  const brandTraits = [
    'Terstruktur', 'Modern', 'Sederhana', 'Responsif', 
    'Transparan', 'Jujur', 'Kode Bersih', 'Dukungan Purna Jual'
  ];

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="Tentang Gizen Labs — Profil Mitra Rekayasa Digital"
        description="Pelajari visi, prinsip kerja, dan komitmen Gizen Labs (Gizen Systems) dalam menghadirkan solusi software engineering berkualitas tinggi, terstruktur, dan transparan."
        keywords="Tentang Gizen Labs, Profil Gizen Systems, Software Engineering Company Indonesia, Tim Pengembang Software, Konsultan IT Terpercaya"
        path="/about"
        schema={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "Tentang Gizen Labs",
          "description": "Profil perusahaan dan komitmen layanan rekayasa perangkat lunak Gizen Labs.",
          "mainEntity": {
            "@type": "Organization",
            "name": "Gizen Labs",
            "alternateName": "Gizen Systems",
            "url": "https://gizenlabs.com",
            "logo": "https://gizenlabs.com/logo.png"
          }
        }}
      />
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E28]/95 via-[#0B1E28]/80 to-[#0F3D4E]/80" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#1FA6A6]/25 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-3xl relative z-10">
            <span className="text-[#79B8B2] text-xs font-extrabold uppercase tracking-widest block mb-3">
              Tentang Gizen Labs
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-6">
              Pengembangan Website & Aplikasi Web Terstruktur.
            </h1>
            <p className="text-[#EAF4F5] text-base sm:text-lg leading-relaxed">
              {COMPANY_DETAILS.positioning}
            </p>
          </div>
        </div>
      </section>

      {/* Brand Identity & Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] mb-3">
            Prinsip & Nilai Kerja Gizen Labs
          </h2>
          <p className="text-sm text-[#4F5B66]">
            Kami percaya bahwa perangkat lunak yang baik adalah yang mudah digunakan, ditulis dengan rapi, dan memberikan manfaat nyata bagi operasional usaha.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
          {brandTraits.map((trait, idx) => (
            <div
              key={idx}
              className="px-5 py-3 rounded-2xl bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-sm shadow-xs flex items-center gap-2 hover:border-[#1FA6A6] transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-[#0D7476]" />
              {trait}
            </div>
          ))}
        </div>
      </section>

      {/* Target Clients Breakdown */}
      <section className="py-16 bg-[#EAF4F5]/60 border-y border-[#D8E6E8] mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#0D7476] text-xs font-bold uppercase tracking-wider block mb-2">
              Siapa Yang Kami Bantu
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F3D4E]">
              Solusi Web Sesuai Skala Kebutuhan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {TARGET_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="bg-white p-7 rounded-3xl border border-[#D8E6E8] shadow-sm hover:border-[#1FA6A6] hover:shadow-lg transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center mb-4">
                  {getClientIcon(client.icon)}
                </div>
                <h3 className="font-bold text-lg text-[#0F3D4E] mb-2">{client.name}</h3>
                <p className="text-xs text-[#4F5B66] leading-relaxed mb-4">{client.description}</p>
                
                <div className="p-3.5 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] text-xs">
                  <span className="font-bold text-[#0F3D4E] block mb-1">Solusi Gizen Labs:</span>
                  <span className="text-[#4F5B66]">{client.gizenSolution}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Location & Contact Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-[#D8E6E8] p-8 sm:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <span className="text-[#0D7476] text-xs font-bold uppercase tracking-wider block mb-2">
                Lokasi & Kantor Operational
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F3D4E] mb-4">
                Berlokasi di Madiun, Jawa Timur, Indonesia
              </h2>
              <div className="flex items-start gap-3 text-sm text-[#4F5B66] mb-6">
                <MapPin className="w-5 h-5 text-[#0D7476] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#17202A] block">{COMPANY_DETAILS.address}</span>
                  <span>Melayani kebutuhan pengembangan website dan aplikasi web bagi klien secara terorganisasi via komunikasi online.</span>
                </div>
              </div>
              <p className="text-xs text-[#4F5B66] leading-relaxed">
                Kami menyediakan saluran komunikasi WhatsApp langsung dan laporan progres bertahap agar proses pengerjaan berjalan transparan dan lancar.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3.5 px-6 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
                <span>Konsultasi via WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3 px-6 rounded-xl bg-white border border-[#D8E6E8] text-[#0F3D4E] font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer hover:border-[#1FA6A6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              >
                <span>Nomor Telepon: {COMPANY_DETAILS.formattedPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
