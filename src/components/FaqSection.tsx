import React from 'react';
import { FaqAccordion } from './FaqAccordion';

export const FaqSection: React.FC = () => {
  return (
    <section id="faq" className="py-24 bg-[#F6F7F8] relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <FaqAccordion
          title="Jawaban Transparan & Jelas"
          description="Informasi penting seputar proses kerja, estimasi pengerjaan, dan garansi pengembangan bersama Gizen Labs."
          showSearch={true}
          showCategories={true}
          showSchemaInspector={false}
        />
      </div>
    </section>
  );
};

