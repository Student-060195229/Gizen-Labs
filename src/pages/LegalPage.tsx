import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { SEO } from '../components/SEO';
import { ArrowUpRight } from 'lucide-react';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ mode }) => {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28 pb-20">
      <SEO
        title={
          isPrivacy
            ? 'Kebijakan Privasi & Perlindungan Data | Gizen Labs'
            : 'Syarat & Ketentuan Layanan | Gizen Labs'
        }
        description={
          isPrivacy
            ? 'Kebijakan privasi Gizen Labs terkait kerahasiaan data bisnis, pengumpulan formulir konsultasi, serta kepemilikan akun dan data pelanggan.'
            : 'Ketentuan umum layanan Gizen Labs mengenai ruang lingkup Konsultasi, Implementasi, Pendampingan, pemisahan biaya pihak ketiga, dan hak kepemilikan sistem.'
        }
        keywords="Kebijakan Privasi, Syarat & Ketentuan, Kepemilikan Data, Gizen Labs"
        path={isPrivacy ? '/privacy-policy' : '/terms'}
      />

      <PageHeader
        kicker={isPrivacy ? 'Legal · Kebijakan Privasi' : 'Legal · Syarat & Ketentuan'}
        title={
          isPrivacy
            ? 'Kebijakan Privasi & Kerahasiaan Data Pelanggan.'
            : 'Syarat Umum Layanan & Transparansi Biaya.'
        }
        description={
          isPrivacy
            ? 'Komitmen Gizen Labs dalam menjaga kerahasiaan informasi bisnis serta menegaskan kepemilikan penuh data dan akun oleh pelanggan.'
            : 'Ringkasan ketentuan kerja sama untuk layanan Konsultasi, Implementasi, dan Pendampingan bersama Gizen Labs.'
        }
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base p-7 sm:p-10 space-y-8 text-sm text-ink-muted leading-relaxed">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  1. Informasi yang Dimasukkan Melalui Situs Ini
                </h2>
                <p>
                  Situs web Gizen Labs menyediakan formulir konsultasi dan pesan singkat yang memformat ringkasan kebutuhan secara lokal di peramban Anda untuk dikirim langsung melalui WhatsApp atau email resmi ({COMPANY_DETAILS.email}). Kami hanya menggunakan informasi kontak serta konteks bisnis yang Anda kirimkan untuk merespons permintaan konsultasi, melakukan evaluasi awal, dan menyusun proposal ruang lingkup kerja.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  2. Kerahasiaan Data Operasional Pelanggan
                </h2>
                <p>
                  Seluruh informasi proses bisnis, database pelanggan, alur kerja internal, maupun kredensial yang Anda bagikan selama tahap Konsultasi, Implementasi, atau Pendampingan diperlakukan secara rahasia dan tidak diperjualbelikan atau dibagikan kepada pihak lain di luar keperluan integrasi teknis yang telah Anda setujui.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  3. Kepemilikan Akun &amp; Platform Pihak Ketiga
                </h2>
                <p>
                  Penggunaan platform AI, Workflow Automation, CRM, maupun platform iklan pihak ketiga tunduk pada kebijakan privasi penyedia layanan masing-masing. Gizen Labs mendorong agar akun berlangganan dan database pelanggan dibuat atas nama bisnis Anda sendiri sehingga Anda tetap memegang kendali penuh atas data tersebut.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  4. Analitik Kunjungan Website
                </h2>
                <p>
                  Situs ini menggunakan Google Analytics standar untuk memahami statistik kunjungan halaman secara agregat demi perbaikan materi informasi layanan. Tidak ada data sensitif formulir konsultasi yang dikirimkan sebagai pelacakan profil iklan pihak ketiga.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  1. Ruang Lingkup Model Layanan
                </h2>
                <p>
                  Layanan Gizen Labs terbagi menjadi tiga skema kerja sama: Konsultasi (sesi konsultasi dan evaluasi awal satu kali atau bertahap), Implementasi (pengerjaan konfigurasi, Workflow Automation, AI Integration, atau setup CRM berbasis ruang lingkup dan hasil kerja), serta Pendampingan / Managed Services (pengelolaan dan optimasi berkelanjutan berbasis kontrak terpisah).
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  2. Pemisahan Biaya Jasa &amp; Biaya Pihak Ketiga
                </h2>
                <p>
                  Biaya jasa Gizen Labs selalu dipisahkan secara eksplisit dari biaya langganan software pihak ketiga (termasuk AI, CRM, Workflow Automation, maupun tools desain seperti Canva/Figma), biaya pemakaian API, hosting atau domain, lisensi aset stok berbayar, serta anggaran iklan mandiri bila pelanggan menjalankan kampanye iklan sendiri.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  3. Kepemilikan Sistem, Akun &amp; Data
                </h2>
                <p>
                  Pelanggan menjadi pemilik sah atas akun platform, database pelanggan, dan konfigurasi yang disiapkan untuk operasional bisnisnya sesuai rincian perjanjian kerja. Setelah tahap pelatihan dan serah terima selesai, akses administratif penuh berada di pihak pelanggan.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-bold text-ink mb-2">
                  4. Ekspektasi Realistis &amp; Kepatuhan
                </h2>
                <p>
                  Seluruh estimasi waktu pengerjaan dan proyeksi hasil kerja disusun secara realistis berdasarkan kondisi data, kesiapan tim, serta ketentuan platform pihak ketiga yang digunakan. Gizen Labs tidak memberikan janji hasil instan yang tidak dapat diverifikasi.
                </p>
              </div>
            </>
          )}

          <div className="pt-6 border-t border-border-base flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-ink-muted">
              Pertanyaan terkait kebijakan ini dapat dikirim ke{' '}
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="text-teal-dark font-semibold hover:underline"
              >
                {COMPANY_DETAILS.email}
              </a>
              .
            </div>
            <Link
              to="/konsultasi-proyek"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-teal" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
