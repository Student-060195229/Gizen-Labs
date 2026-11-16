import React from 'react';
import { Link } from 'react-router-dom';
import {
  COMPANY_DETAILS,
  ABOUT_PROFILE,
  WHY_US_PILLARS,
  TARGET_CLIENTS,
} from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { MapPin, CheckCircle2, ArrowUpRight, MessageSquare } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="Tentang Kami | Mitra Solusi AI & Bisnis | Gizen Labs"
        description="Profil Gizen Labs: misi, pendekatan berbasis kebutuhan bisnis, prinsip kerja, dan segmen bisnis yang kami bantu dalam menerapkan AI, pemasaran digital dan iklan, serta sistem CRM."
        keywords="Tentang Gizen Labs, Mitra Solusi AI Bisnis, Konsultan AI Indonesia, Madiun"
        path="/about"
      />

      <PageHeader
        kicker="Tentang Gizen Labs"
        title="Mitra Praktis untuk Menjadikan AI dan Teknologi Bekerja bagi Bisnis Anda."
        description={ABOUT_PROFILE.introduction}
      />

      {/* Mission & Approach Editorial Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#D8E6E8] p-8">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">Misi Kami</p>
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D4E] mb-4">
              Mengubah Teknologi Kompleks Menjadi Solusi Operasional.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              {ABOUT_PROFILE.mission}
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#EFF5F6] rounded-2xl border border-[#D8E6E8] p-8">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">Pendekatan Kami</p>
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D4E] mb-4">
              Berangkat dari Proses Bisnis, Bukan Tren Tools.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              {ABOUT_PROFILE.approach}
            </p>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="py-16 bg-white border-y border-[#D8E6E8] mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#0D7476] mb-2">
                Nilai &amp; Keyakinan Kami
              </p>
              <h2 className="font-heading text-3xl font-extrabold text-[#0F3D4E] tracking-tight">
                Keyakinan Dasar dalam Setiap Kerja Sama.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_PROFILE.beliefs.map((belief, idx) => (
                <div
                  key={belief}
                  className="p-6 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]"
                >
                  <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums block mb-2">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm text-[#17202A] leading-relaxed">{belief}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Principles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[#0D7476] mb-2">
            Prinsip Kerja
          </p>
          <h2 className="font-heading text-3xl font-extrabold text-[#0F3D4E] tracking-tight">
            Enam Prinsip Kerja Gizen Labs.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs font-bold text-[#0D7476] tabular-nums">
                  {pillar.number}.
                </span>
                <IconRenderer name={pillar.icon} className="w-5 h-5 text-[#0F3D4E]" />
              </div>
              <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#4F5B66] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Help */}
      <section className="py-20 bg-[#EFF5F6] border-y border-[#D8E6E8] mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">Siapa yang Kami Bantu</p>
            <h2 className="font-heading text-3xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Pemilik Bisnis &amp; Profesional yang Ingin Bekerja Lebih Efektif.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Solusi kami disesuaikan dengan skala usaha, sumber daya tim, dan tantangan operasional masing-masing segmen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TARGET_CLIENTS.map((client) => (
              <div
                key={client.id}
                className={`bg-white rounded-2xl border border-[#D8E6E8] p-7 ${
                  client.segment === 'Sekunder' ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#EFF5F6] flex items-center justify-center text-[#0F3D4E]">
                      <IconRenderer name={client.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-semibold text-[#0D7476] block">
                        {client.segment === 'Utama' ? 'Segmen Pasar Utama' : 'Segmen Pasar Sekunder'}
                      </span>
                      <h3 className="font-heading text-lg font-extrabold text-[#0F3D4E]">
                        {client.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#4F5B66] leading-relaxed mb-4">
                  {client.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#D8E6E8]/70 text-xs">
                  <div>
                    <span className="font-bold text-[#0F3D4E] block mb-1.5">
                      Hambatan Umum:
                    </span>
                    <ul className="space-y-1.5 text-[#4F5B66]">
                      {client.painPoints.map((p) => (
                        <li key={p} className="flex items-start gap-1.5">
                          <span>•</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-bold text-[#0F3D4E] block mb-1.5">
                      Pendekatan Solusi:
                    </span>
                    <p className="text-[#17202A] flex items-start gap-1.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#18A67E] shrink-0 mt-0.5" />
                      <span>{client.gizenSolution}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Base Location & Remote Coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-2xl border border-[#D8E6E8] p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-[#0D7476]">
              Lokasi &amp; Cakupan Layanan
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-[#0F3D4E]">
              Berbasis di Madiun, Melayani Bisnis Secara Remote di Seluruh Indonesia.
            </h2>
            <div className="flex items-start gap-2.5 text-sm text-[#4F5B66]">
              <MapPin className="w-4 h-4 text-[#0D7476] shrink-0 mt-1" />
              <span>
                {COMPANY_DETAILS.address} · {COMPANY_DETAILS.remoteNote}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/konsultasi-proyek"
              className="min-h-[44px] px-5 py-3 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-3 rounded-lg border border-[#D8E6E8] hover:border-[#0D7476] text-[#0F3D4E] font-bold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#0D7476]" />
              <span>WhatsApp: {COMPANY_DETAILS.formattedPhone}</span>
            </a>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </div>
  );
};
