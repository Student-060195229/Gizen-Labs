import React from 'react';
import { FAQ_ITEMS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { PageHeader } from '../components/PageHeader';
import { FaqAccordion } from '../components/FaqAccordion';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';

export const FaqPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="FAQ — Pertanyaan Seputar AI Consulting, Automation, CRM & Biaya | Gizen Labs"
        description="Jawaban lengkap mengenai layanan AI consulting, implementasi automasi, pengelolaan pemasaran digital, setup CRM, pemisahan biaya tools pihak ketiga, kepemilikan data, dan kerja sama remote di Gizen Labs."
        keywords="FAQ Gizen Labs, Biaya AI Consulting, Kepemilikan Sistem dan Data, Remote AI Consultant Indonesia, Tools AI Bisnis"
        path="/faq"
      />

      <PageHeader
        kicker="Frequently Asked Questions"
        title="Pertanyaan yang Sering Diajukan Pemilik Bisnis."
        description="Penjelasan jujur seputar cara kerja Gizen Labs, kebutuhan latar belakang teknis, pemisahan biaya jasa dan software pihak ketiga, hingga kepemilikan akun dan data."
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
        headline="Masih Ada Pertanyaan Terkait Kebutuhan Bisnis Anda?"
        description="Ceritakan tantangan operasional atau alur kerja tim Anda. Kami siap berdiskusi secara terbuka sebelum Anda mengambil keputusan."
      />
    </div>
  );
};
