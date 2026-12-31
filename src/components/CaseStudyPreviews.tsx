import React from 'react';

interface CaseStudyPreviewProps {
  projectId: string;
}

/**
 * Pratinjau hasil kerja dan fotografi nyata studi kasus di beranda:
 * menggabungkan diagram arsitektur untuk proyek otomasi dengan foto nyata ruang kerja
 * dan paket aset desain untuk studi kasus CRM & materi promosi.
 */
export const CaseStudyPreview: React.FC<CaseStudyPreviewProps> = ({ projectId }) => {
  switch (projectId) {
    case 'nara-home-living-website':
      return <NaraHomePortfolioPreview />;
    case 'ai-assistant-skill-customization':
      return <AiAssistantDeliverablePreview />;
    case 'ai-lead-routing-automation-concept':
      return <LeadRoutingDiagram />;
    case 'crm-sales-pipeline-demo':
      return <CrmDeliverablePreview />;
    case 'growth-ops-reporting-demo':
      return <AdSystemDeliverablePreview />;
    case 'web-dashboard-supporting-impl':
      return <WebPortalDeliverablePreview />;
    default:
      return <LeadRoutingDiagram />;
  }
};

/* 00. Portofolio Nyata: Screenshot Website Bisnis NARA HOME & LIVING (rasio asli 1200x825, tanpa crop) */
const NaraHomePortfolioPreview: React.FC = () => (
  <figure className="w-full bg-surface-white text-ink overflow-hidden">
    <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-bg-main border-b border-border-base text-xs">
      <div className="flex items-center gap-2 min-w-0">
        <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2 h-2 rounded-full bg-border-base" />
          <span className="w-2 h-2 rounded-full bg-border-base" />
          <span className="w-2 h-2 rounded-full bg-border-base" />
        </span>
        <span className="font-mono text-ink-muted truncate">Pembuatan Website Bisnis</span>
      </div>
      <span className="font-mono text-teal-dark font-semibold shrink-0 whitespace-nowrap">
        Demo Website
      </span>
    </div>

    <div className="w-full aspect-[1200/825] bg-[#F5F2EC]">
      <img
        src="/assets/aistudio/download_d9bc8c2b.png"
        width={1200}
        height={825}
        alt="Contoh tampilan antarmuka pembuatan website bisnis dengan menu navigasi Shop, Collections, About, Journal, FAQ, Contact dan kartu hero utama"
        loading="eager"
        decoding="async"
        className="w-full h-full object-contain block"
      />
    </div>
  </figure>
);

/* 00b. Foto Nyata Laptop & Buku Referensi untuk Kustomisasi Skill & Asisten AI */
const AiAssistantDeliverablePreview: React.FC = () => (
  <figure className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
    <img
      src="/images/demo-ai-assistant.jpg"
      width={1280}
      height={853}
      alt="Laptop terbuka dan tumpukan buku referensi SOP di atas meja kerja kayu terang sebagai gambaran penyusunan basis pengetahuan asisten AI"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center block"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-6 pb-3 flex items-center justify-between gap-2 text-xs text-white">
      <span className="font-medium">Kustomisasi skill &amp; basis pengetahuan SOP</span>
      <span className="font-mono text-teal shrink-0 whitespace-nowrap">Asisten AI</span>
    </figcaption>
  </figure>
);

/* 01. Foto Nyata Meja Kerja Ponsel, Laptop & Catatan Alur Lead Routing */
const LeadRoutingDiagram: React.FC = () => (
  <figure className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
    <img
      src="/images/demo-lead-routing.jpg"
      width={1280}
      height={853}
      alt="Ponsel, laptop, buku catatan berkotak, dan pena di atas meja kerja kayu sebagai gambaran alur penerimaan pesan prospek ke sistem CRM"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center block"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-6 pb-3 flex items-center justify-between gap-2 text-xs text-white">
      <span className="font-medium">Alur input prospek &amp; pencatatan otomatis</span>
      <span className="font-mono text-teal shrink-0 whitespace-nowrap">Make / n8n</span>
    </figcaption>
  </figure>
);

/* 02. Foto Nyata Laptop Menampilkan Grafik Analitik CRM & Prospek */
const CrmDeliverablePreview: React.FC = () => (
  <figure className="relative aspect-[16/10] w-full overflow-hidden bg-navy-secondary">
    <img
      src="/images/demo-crm-analytics.jpg"
      width={960}
      height={640}
      alt="Laptop menampilkan grafik tren pengunjung dan proporsi kanal di samping ponsel pada meja kerja"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center block"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-6 pb-3 flex items-center justify-between gap-2 text-xs text-white">
      <span className="font-medium">Pemantauan pipeline &amp; aktivitas prospek CRM</span>
      <span className="font-mono text-teal shrink-0 whitespace-nowrap">CRM</span>
    </figcaption>
  </figure>
);

/* 03. Foto Nyata Laptop & Buku Panduan Visual untuk Materi Promosi */
const AdSystemDeliverablePreview: React.FC = () => (
  <figure className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
    <img
      src="/images/demo-ad-design.jpg"
      width={1280}
      height={854}
      alt="Laptop dan buku panduan fotografi visual di atas meja kayu sebagai gambaran penyusunan aset promosi merek"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center block"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-6 pb-3 flex items-center justify-between gap-2 text-xs text-white">
      <span className="font-medium">Sistem visual &amp; template materi promosi</span>
      <span className="font-mono text-teal shrink-0 whitespace-nowrap">Figma / Canva</span>
    </figcaption>
  </figure>
);

/* 04. Foto Nyata Kode Aplikasi Web pada Layar Laptop */
const WebPortalDeliverablePreview: React.FC = () => (
  <figure className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
    <img
      src="/images/demo-web-portal.jpg"
      width={1280}
      height={850}
      alt="Layar laptop menampilkan kode sumber aplikasi web dalam mode gelap"
      loading="lazy"
      decoding="async"
      className="w-full h-full object-cover object-center block"
    />
    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-6 pb-3 flex items-center justify-between gap-2 text-xs text-white">
      <span className="font-medium">Pengembangan portal web &amp; dashboard internal</span>
      <span className="font-mono text-teal shrink-0 whitespace-nowrap">React / PostgreSQL</span>
    </figcaption>
  </figure>
);
