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
        title="FAQ | AI Consulting, Workflow Automation, Marketing & CRM | Gizen Labs"
        description="Jawaban lengkap mengenai layanan AI Consulting, Workflow Automation, Digital Marketing, Advertising Management, konfigurasi CRM, pemisahan biaya tools pihak ketiga, serta kepemilikan data di Gizen Labs."
        keywords="FAQ Gizen Labs, AI Consulting, Workflow Automation, CRM Solutions, Managed Services"
        path="/faq"
      />

      <PageHeader
        kicker="Frequently Asked Questions · FAQ"
        title="Frequently Asked Questions for Business Owners."
        description="Penjelasan jujur seputar cara kerja Gizen Labs, kebutuhan latar belakang teknis, pemisahan biaya jasa dari biaya platform pihak ketiga, hingga kepemilikan akun dan database."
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
        headline="Still Have Questions About Your Business Needs?"
        description="Ceritakan tantangan Business Operations atau alur kerja tim Anda. Kami siap berdiskusi secara terbuka sebelum Anda mengambil keputusan."
      />
    </div>
  );
};
