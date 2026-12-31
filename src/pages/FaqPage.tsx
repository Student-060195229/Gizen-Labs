import React from 'react';
import { FAQ_ITEMS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { PageHeader } from '../components/PageHeader';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';

export const FaqPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-main text-ink pt-24 sm:pt-28">
      <SEO
        title="FAQ | Pertanyaan yang Sering Diajukan | Gizen Labs"
        description="Jawaban lengkap mengenai layanan, biaya, proses kerja, konsultasi, studi kasus, aplikasi pihak ketiga, serta pemeliharaan di Gizen Labs."
        keywords="FAQ Gizen Labs, Studi Kasus, Demo Website, Biaya Layanan, Konsultasi, Pemeliharaan, Aplikasi Pihak Ketiga"
        path="/faq"
      />

      <PageHeader
        kicker="FAQ"
        title="Pertanyaan yang Sering Diajukan Pemilik Bisnis."
        description="Penjelasan terbuka seputar layanan, pemisahan biaya, proses kerja, konsultasi, studi kasus, aplikasi pihak ketiga, hingga pemeliharaan."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <FaqAccordion
          items={FAQ_ITEMS}
          showSearch={true}
          showCategories={true}
          allowMultipleOpen={true}
        />
      </section>

      <ConsultationCtaBanner
        headline="Masih Ada Pertanyaan Seputar Kebutuhan Bisnis Anda?"
        description="Ceritakan tantangan operasional atau alur kerja tim Anda. Kami siap berdiskusi secara terbuka sebelum Anda mengambil keputusan."
      />
    </div>
  );
};
