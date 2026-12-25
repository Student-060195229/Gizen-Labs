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
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28 pb-20">
      <SEO
        title={
          isPrivacy
            ? 'Privacy Policy & Data Protection | Gizen Labs'
            : 'Terms of Service & Fee Transparency | Gizen Labs'
        }
        description={
          isPrivacy
            ? 'Kebijakan privasi Gizen Labs terkait kerahasiaan data bisnis, pengumpulan formulir konsultasi, serta kepemilikan akun dan data pelanggan.'
            : 'Ketentuan umum layanan Gizen Labs mengenai ruang lingkup Consulting, Implementation, Managed Services, pemisahan biaya pihak ketiga, dan hak kepemilikan sistem.'
        }
        keywords="Privacy Policy, Terms of Service, Data Ownership, Gizen Labs"
        path={isPrivacy ? '/privacy-policy' : '/terms'}
      />

      <PageHeader
        kicker={isPrivacy ? 'Legal · Privacy Policy' : 'Legal · Terms of Service'}
        title={
          isPrivacy
            ? 'Privacy Policy & Client Data Confidentiality.'
            : 'General Service Terms & Cost Transparency.'
        }
        description={
          isPrivacy
            ? 'Komitmen Gizen Labs dalam menjaga kerahasiaan informasi bisnis serta menegaskan kepemilikan penuh data dan akun oleh pelanggan.'
            : 'Ringkasan ketentuan kerja sama untuk layanan Consulting, Implementation, dan Managed Services bersama Gizen Labs.'
        }
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#D8E6E8] p-7 sm:p-10 space-y-8 text-sm text-[#4F5B66] leading-relaxed">
          {isPrivacy ? (
            <>
              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  1. Information Submitted Through This Website
                </h2>
                <p>
                  Situs web Gizen Labs menyediakan formulir konsultasi dan pesan singkat yang memformat ringkasan kebutuhan secara lokal di peramban Anda untuk dikirim langsung melalui WhatsApp atau email resmi ({COMPANY_DETAILS.email}). Kami hanya menggunakan informasi kontak serta konteks bisnis yang Anda kirimkan untuk merespons permintaan konsultasi, melakukan Business Assessment, dan menyusun proposal ruang lingkup kerja.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  2. Confidentiality of Client Operational Data
                </h2>
                <p>
                  Seluruh informasi proses bisnis, database pelanggan, alur kerja internal, maupun kredensial yang Anda bagikan selama tahap Discovery, Implementation, atau Managed Services diperlakukan secara rahasia dan tidak diperjualbelikan atau dibagikan kepada pihak lain di luar keperluan integrasi teknis yang telah Anda setujui.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  3. Account Ownership &amp; Third-Party Platforms
                </h2>
                <p>
                  Penggunaan platform AI, Workflow Automation, CRM, maupun platform iklan pihak ketiga tunduk pada kebijakan privasi penyedia layanan masing-masing. Gizen Labs mendorong agar akun berlangganan dan database pelanggan dibuat atas nama bisnis Anda sendiri sehingga Anda tetap memegang kendali penuh atas data tersebut.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  4. Website Traffic Analytics
                </h2>
                <p>
                  Situs ini menggunakan Google Analytics standar untuk memahami statistik kunjungan halaman secara agregat demi perbaikan materi informasi layanan. Tidak ada data sensitif formulir konsultasi yang dikirimkan sebagai pelacakan profil iklan pihak ketiga.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  1. Scope of Delivery Models
                </h2>
                <p>
                  Layanan Gizen Labs terbagi menjadi tiga skema kerja sama: Consulting (sesi konsultasi dan Business Assessment satu kali atau bertahap), Implementation (pengerjaan konfigurasi, Workflow Automation, AI Integration, atau setup CRM berbasis scope dan Hasil Kerja), serta Managed Services (pengelolaan dan optimasi berkelanjutan berbasis kontrak terpisah).
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  2. Separation of Service Fees &amp; Third-Party Costs
                </h2>
                <p>
                  Biaya jasa Gizen Labs (Consulting Fee, Implementation Fee, maupun Ongoing Management Fee) selalu dipisahkan secara eksplisit dari biaya langganan software pihak ketiga (termasuk AI, CRM, Workflow Automation, maupun tools desain seperti Canva/Figma), biaya pemakaian API, hosting atau domain, lisensi aset stok berbayar, serta anggaran iklan mandiri bila pelanggan menjalankan kampanye iklan sendiri.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  3. Ownership of Systems, Accounts &amp; Data
                </h2>
                <p>
                  Pelanggan menjadi pemilik sah atas akun platform, database pelanggan, dan konfigurasi yang disiapkan untuk operasional bisnisnya sesuai rincian perjanjian kerja pada tahap Proposal &amp; Agreement. Setelah tahap Training &amp; Handover selesai, akses administratif penuh berada di pihak pelanggan.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-lg font-extrabold text-[#0F3D4E] mb-2">
                  4. Realistic Expectations &amp; Compliance
                </h2>
                <p>
                  Seluruh estimasi waktu pengerjaan dan proyeksi hasil kerja disusun secara realistis berdasarkan kondisi data, kesiapan tim, serta ketentuan platform pihak ketiga yang digunakan. Gizen Labs tidak memberikan janji hasil instan yang tidak dapat diverifikasi.
                </p>
              </div>
            </>
          )}

          <div className="pt-6 border-t border-[#D8E6E8] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-[#4F5B66]">
              Pertanyaan terkait kebijakan ini dapat dikirim ke{' '}
              <a
                href={`mailto:${COMPANY_DETAILS.email}`}
                className="text-[#0D7476] font-semibold hover:underline"
              >
                {COMPANY_DETAILS.email}
              </a>
              .
            </div>
            <Link
              to="/konsultasi-proyek"
              className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
