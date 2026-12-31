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
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="Tentang Kami | Mitra Solusi Digital & AI | Gizen Labs"
        description="Profil Gizen Labs: fokus layanan, pendekatan berbasis proses kerja bisnis, nilai, prinsip kerja, dan segmen usaha yang kami bantu."
        keywords="Tentang Gizen Labs, Mitra Solusi Digital, AI Consulting, Madiun, Indonesia"
        path="/about"
      />

      <PageHeader
        kicker="Tentang Gizen Labs"
        title="Mitra Praktis agar Teknologi dan AI Membantu Bisnis Anda."
        description={ABOUT_PROFILE.introduction}
      />

      {/* Profil, Fokus & Pendekatan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 gap-6">
            <div className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base p-7 sm:p-8">
              <p className="text-xs font-semibold text-teal-dark mb-2">Fokus Layanan</p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink mb-3">
                Mengubah Teknologi Kompleks Menjadi Kerja yang Praktis.
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                {ABOUT_PROFILE.mission}
              </p>
            </div>

            <div className="bg-bg-secondary rounded-[var(--radius-panel)] border border-border-base p-7 sm:p-8">
              <p className="text-xs font-semibold text-teal-dark mb-2">Pendekatan Kami</p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-ink mb-3">
                Dimulai dari Alur Kerja Bisnis, Bukan Tren Aplikasi.
              </h2>
              <p className="text-sm sm:text-[15px] text-ink-muted leading-relaxed">
                {ABOUT_PROFILE.approach}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="h-full flex flex-col rounded-[var(--radius-panel)] overflow-hidden border border-border-base bg-surface-white">
              <div className="flex-1 min-h-[240px] bg-bg-secondary overflow-hidden">
                <img
                  src="/images/workspace-desk-neat.jpg"
                  alt="Meja kerja rapi dengan laptop dan catatan kerja tanpa objek manusia"
                  width={1280}
                  height={853}
                  loading="lazy"
                  className="w-full h-full object-cover block"
                />
              </div>
              <figcaption className="px-5 py-4 border-t border-border-base text-xs text-ink-muted leading-relaxed">
                Fokus kami adalah membangun sistem digital, materi promosi, dan alur kerja yang tertata serta mudah dijalankan tim bisnis sehari-hari.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Nilai & Keyakinan Kerja */}
      <section className="py-16 bg-surface-white border-y border-border-base mb-16 sm:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-teal-dark mb-2">
                Nilai Kerja
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight">
                Prinsip Utama di Balik Setiap Kerja Sama.
              </h2>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {ABOUT_PROFILE.beliefs.map((belief, idx) => (
                <div
                  key={belief}
                  className="p-6 rounded-[var(--radius-card)] bg-bg-main border border-border-base"
                >
                  <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums block mb-2">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm text-ink leading-relaxed">{belief}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mengapa Gizen Labs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-teal-dark mb-2">
            Mengapa Gizen Labs
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight">
            Enam Pilar Cara Kerja Kami.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_US_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-surface-white rounded-[var(--radius-card)] border border-border-base p-6 sm:p-7"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="font-mono text-xs font-semibold text-teal-dark tabular-nums">
                  {pillar.number}.
                </span>
                <IconRenderer name={pillar.icon} className="w-5 h-5 text-navy" />
              </div>
              <p className="text-xs font-semibold text-teal-dark mb-1">
                {pillar.highlight}
              </p>
              <h3 className="font-heading text-lg font-bold text-ink mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm text-ink-muted leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Segmen Bisnis yang Kami Bantu */}
      <section className="py-16 sm:py-20 bg-bg-secondary border-y border-border-base mb-16 sm:mb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-teal-dark mb-2">
              Siapa yang Kami Bantu
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-3">
              Pemilik Usaha &amp; Profesional yang Ingin Operasional Lebih Rapi.
            </h2>
            <p className="text-sm text-ink-muted leading-relaxed">
              Pendekatan solusi disesuaikan dengan skala usaha, kesiapan tim, dan tantangan operasional masing-masing bisnis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TARGET_CLIENTS.map((client) => (
              <div
                key={client.id}
                className={`bg-surface-white rounded-[var(--radius-card)] border border-border-base p-6 sm:p-7 ${
                  client.segment === 'Sekunder' ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-[var(--radius-control)] bg-bg-secondary flex items-center justify-center text-navy shrink-0">
                    <IconRenderer name={client.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-teal-dark block">
                      {client.segment === 'Utama' ? 'Segmen Utama' : 'Segmen Sekunder'}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-ink">
                      {client.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-ink-muted leading-relaxed mb-4">
                  {client.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border-base text-xs">
                  <div>
                    <span className="font-bold text-navy block mb-1.5">
                      Hambatan Umum:
                    </span>
                    <ul className="space-y-1.5 text-ink-muted">
                      {client.painPoints.map((p) => (
                        <li key={p} className="flex items-start gap-1.5">
                          <span>•</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-bold text-navy block mb-1.5">
                      Pendekatan Solusi:
                    </span>
                    <p className="text-ink flex items-start gap-1.5 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-teal-dark shrink-0 mt-0.5" />
                      <span>{client.gizenSolution}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lokasi & Cakupan Remote */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20">
        <div className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-teal-dark">
              Lokasi &amp; Cakupan Layanan
            </p>
            <h2 className="font-heading text-2xl font-bold text-ink">
              Berbasis di Madiun, Melayani Bisnis Secara Remote di Seluruh Indonesia.
            </h2>
            <div className="flex items-start gap-2.5 text-sm text-ink-muted">
              <MapPin className="w-4 h-4 text-teal-dark shrink-0 mt-1" />
              <span>
                {COMPANY_DETAILS.address}. {COMPANY_DETAILS.remoteNote}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/konsultasi-proyek"
              className="min-h-[44px] px-5 py-3 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-teal" />
            </Link>
            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-3 rounded-[var(--radius-control)] border border-border-base hover:border-teal-dark text-navy font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-teal-dark" />
              <span>WhatsApp: {COMPANY_DETAILS.formattedPhone}</span>
            </a>
          </div>
        </div>
      </section>

      <ConsultationCtaBanner />
    </div>
  );
};
