import React from 'react';
import { PROCESS_STEPS } from '../data/gizenData';
import { PageHeader } from '../components/PageHeader';
import { DeliveryModelsSection } from '../components/DeliveryModelsSection';
import { ConsultationCtaBanner } from '../components/ConsultationCtaBanner';
import { IconRenderer } from '../components/IconRenderer';
import { SEO } from '../components/SEO';
import { Check, FileText } from 'lucide-react';

export const ProcessPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-24 sm:pt-28">
      <SEO
        title="How We Work | 7-Stage Consulting & Implementation Process | Gizen Labs"
        description="Pelajari proses kerja 7 tahap Gizen Labs dari Discovery, Business Assessment, Solution Design, Proposal & Agreement, Implementation, Training & Handover hingga Monitoring & Optimization."
        keywords="How We Work, AI Consulting, Workflow Automation, Implementation, Managed Services, Gizen Labs"
        path="/how-we-work"
      />

      <PageHeader
        kicker="How We Work · Process & Delivery Models"
        title="Structured Delivery Process from Discovery to Ongoing Optimization."
        description="Setiap kerja sama, baik Consulting satu kali, Implementation, maupun Managed Services, mengikuti 7 tahapan kerja terstruktur agar ruang lingkup, biaya, dan hasilnya terukur dengan jelas."
      />

      {/* 7-Stage Process */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 mb-20">
        {PROCESS_STEPS.map((step) => (
          <div
            key={step.number}
            className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-8 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0F3D4E] text-white flex items-center justify-center shrink-0">
                  <IconRenderer name={step.icon} className="w-5 h-5 text-[#79B8B2]" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7476] mb-1">
                    <span className="font-mono tabular-nums">Stage {step.number}</span>
                    <span aria-hidden="true">·</span>
                    <span>{step.stage}</span>
                  </div>
                  <h2 className="font-heading text-xl font-extrabold text-[#0F3D4E] mb-2">
                    {step.title}
                  </h2>
                  <p className="text-sm text-[#4F5B66] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              <div className="md:col-span-4 bg-[#F7FAFB] p-4 rounded-xl border border-[#D8E6E8]">
                <div className="text-xs font-bold text-[#0F3D4E] mb-2.5 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#0D7476]" />
                  <span>Hasil Kerja</span>
                </div>
                <ul className="space-y-2">
                  {step.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-start gap-2 text-xs text-[#17202A]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#18A67E] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* 3 Hybrid Delivery Models */}
      <section className="py-20 bg-white border-t border-[#D8E6E8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#0D7476] mb-2">
              3 Hybrid Delivery Models
            </p>
            <h2 className="font-heading text-3xl font-extrabold text-[#0F3D4E] tracking-tight mb-3">
              Consulting, Implementation &amp; Managed Services Explained.
            </h2>
            <p className="text-sm text-[#4F5B66] leading-relaxed">
              Kami memisahkan secara tegas antara layanan Consulting satu kali, Implementation sesuai ruang lingkup, dan Managed Services berkelanjutan berbasis kontrak.
            </p>
          </div>
          <DeliveryModelsSection />
        </div>
      </section>

      <ConsultationCtaBanner />
    </div>
  );
};
