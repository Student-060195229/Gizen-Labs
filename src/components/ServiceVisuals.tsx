import React from 'react';

interface ServiceVisualProps {
  serviceId: string;
  variant?: 'home' | 'solutions';
}

/**
 * Contoh hasil kerja dan spesimen konkret untuk tiap layanan Gizen Labs.
 * Menggunakan token desain Tahap 2 dan ukuran teks minimum 12px agar mudah dibaca.
 * Variant 'home' mempertahankan tampilan beranda Tahap 3; variant 'solutions' menyajikan
 * demonstrasi lebih rinci untuk halaman /solutions Tahap 4.
 */
export const ServiceVisual: React.FC<ServiceVisualProps> = ({
  serviceId,
  variant = 'home',
}) => {
  if (variant === 'solutions') {
    switch (serviceId) {
      case 'website-web-app-development':
        return <SolutionsWebsiteVisual />;
      case 'ai-skill-customization':
        return <SolutionsAiSkillVisual />;
      case 'ai-consulting-business-strategy':
        return <SolutionsConsultingVisual />;
      case 'ai-automation-integration':
        return <SolutionsAutomationVisual />;
      case 'ad-design-promotional-materials':
        return <SolutionsAdDesignVisual />;
      case 'crm-customer-relationship-solutions':
        return <SolutionsCrmVisual />;
      default:
        return <SolutionsConsultingVisual />;
    }
  }

  switch (serviceId) {
    case 'website-web-app-development':
      return <WebsiteAppVisual />;
    case 'ai-skill-customization':
      return <AiSkillAssistantVisual />;
    case 'ai-consulting-business-strategy':
      return <ConsultingStrategyVisual />;
    case 'ai-automation-integration':
      return <AutomationFlowVisual />;
    case 'ad-design-promotional-materials':
      return <AdDesignPromoVisual />;
    case 'crm-customer-relationship-solutions':
      return <CrmPipelineVisual />;
    default:
      return <ConsultingStrategyVisual />;
  }
};

const DemoCaption: React.FC<{ text: string; dark?: boolean }> = ({ text, dark = false }) => (
  <p
    className={`font-mono text-xs leading-snug ${
      dark ? 'text-ink-on-dark' : 'text-ink-muted'
    }`}
  >
    {text}
  </p>
);

/* 01. Website: Contoh tampilan website bisnis (rasio asli 1200x825) dalam bingkai figure seragam */
const WebsiteAppVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-[#F5F2EC] overflow-hidden shadow-[var(--shadow-card)] aspect-[1200/825]">
      <img
        src="/assets/aistudio/download_d9bc8c2b.png"
        width={1200}
        height={825}
        alt="Contoh tampilan antarmuka pembuatan website bisnis dengan navigasi Shop, Collections, About, Journal, FAQ, Contact dan kartu hero utama"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-contain block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Contoh tampilan website bisnis · Struktur katalog & navigasi responsif" />
    </figcaption>
  </figure>
);

/* 02. Asisten AI: Foto nyata meja kerja laptop & catatan SOP tanpa wajah manusia */
const AiSkillAssistantVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-ai-assistant.jpg"
        width={1280}
        height={851}
        alt="Meja kerja kayu minimalis dengan laptop, kopi, pensil, dan catatan tempel untuk menyusun panduan SOP dan draf asisten AI"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Asisten AI disesuaikan dengan SOP tertulis agar draf respons tim konsisten" />
    </figcaption>
  </figure>
);

/* 03. Consulting: Foto nyata laptop laporan & buku catatan perencanaan bisnis */
const ConsultingStrategyVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-consulting-strategy.jpg"
        width={960}
        height={640}
        alt="Laptop menampilkan laporan evaluasi bisnis dengan grafik serta buku catatan dan pena di atas meja kerja"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Evaluasi alur kerja & penentuan prioritas implementasi sebelum memilih tools" />
    </figcaption>
  </figure>
);

/* 04. Automation: Foto nyata rak server & infrastruktur sistem terintegrasi */
const AutomationFlowVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-navy overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-automation-workflow.webp"
        width={1024}
        height={680}
        alt="Deretan rak server biru di pusat data sebagai gambaran integrasi sistem dan otomasi alur kerja"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Integrasi formulir, spreadsheet, email, dan sistem bisnis agar berjalan terhubung" />
    </figcaption>
  </figure>
);

/* 05. Design: Foto nyata flatlay ponsel konten promosi, laptop, dan buku catatan kreatif */
const AdDesignPromoVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-ad-design.jpg"
        width={960}
        height={640}
        alt="Flatlay meja kreatif dengan ponsel menampilkan tata letak konten promosi, laptop, buku catatan, dan cangkir kopi"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Materi iklan & konten promosi selaras identitas merek di berbagai kanal digital" />
    </figcaption>
  </figure>
);

/* 06. CRM: Foto nyata laptop menampilkan dasbor analitik & data pelanggan */
const CrmPipelineVisual: React.FC = () => (
  <figure className="space-y-2.5">
    <div className="rounded-[var(--radius-card)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-crm-pipeline.webp"
        width={1024}
        height={678}
        alt="Laptop menampilkan grafik pemantauan data pengguna, tren aktivitas, dan distribusi perangkat"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Pencatatan prospek, riwayat komunikasi, dan pemantauan tindak lanjut terpusat" />
    </figcaption>
  </figure>
);

/* ============================================================================
 * Spesimen Halaman Solusi (/solutions — Tahap 4)
 * ========================================================================== */

/* 4.1 Website & Aplikasi Web: Screenshot portofolio website nyata dalam bingkai browser sederhana */
const SolutionsWebsiteVisual: React.FC = () => (
  <div className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 bg-bg-main border-b border-border-base text-xs">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-border-base" />
            <span className="w-2.5 h-2.5 rounded-full bg-border-base" />
            <span className="w-2.5 h-2.5 rounded-full bg-border-base" />
          </span>
          <span className="font-mono font-semibold text-teal-dark shrink-0">
            Demo Website
          </span>
          <span className="text-ink-muted/60" aria-hidden="true">
            ·
          </span>
          <span className="font-mono text-ink truncate">Pembuatan Website Bisnis</span>
        </div>
        <span className="font-mono text-ink-muted shrink-0 whitespace-nowrap">
          Website Bisnis
        </span>
      </div>

      <div className="w-full aspect-[1200/825] bg-[#F5F2EC]">
        <img
          src="/assets/aistudio/download_d9bc8c2b.png"
          width={1200}
          height={825}
          alt="Contoh tampilan demo pembuatan website bisnis dengan navigasi Shop, Collections, About, Journal, FAQ, Contact dan kartu hero utama"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain block"
        />
      </div>
    </div>
    <DemoCaption text="Contoh tampilan website bisnis pada rasio asli tanpa pemotongan" />
  </div>
);

/* 4.2 Skill & Asisten AI: Foto nyata meja kerja laptop & catatan SOP tanpa wajah manusia */
const SolutionsAiSkillVisual: React.FC = () => (
  <figure className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-ai-assistant.jpg"
        width={1280}
        height={851}
        alt="Meja kerja kayu minimalis dengan laptop, kopi, pensil, dan catatan tempel untuk menyusun panduan SOP dan draf asisten AI"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Asisten AI disesuaikan dengan SOP tertulis agar draf respons dan rangkuman tim konsisten" />
    </figcaption>
  </figure>
);

/* 4.3 Konsultasi & Strategi AI: Foto nyata laptop laporan evaluasi & buku catatan bisnis */
const SolutionsConsultingVisual: React.FC = () => (
  <figure className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-consulting-strategy.jpg"
        width={960}
        height={640}
        alt="Laptop menampilkan laporan evaluasi bisnis dengan grafik serta buku catatan dan pena di atas meja kerja"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Evaluasi alur kerja & urutan prioritas objektif sebelum bisnis memilih tools atau membangun sistem" />
    </figcaption>
  </figure>
);

/* 4.4 Otomasi Alur Kerja: Foto nyata rak server & infrastruktur sistem terintegrasi */
const SolutionsAutomationVisual: React.FC = () => (
  <figure className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-navy overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-automation-workflow.webp"
        width={1024}
        height={680}
        alt="Deretan rak server biru di pusat data sebagai gambaran integrasi sistem dan otomasi alur kerja"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Alur terhubung: Formulir Masuk, Ringkasan AI, CRM, dan Pengingat Tim berjalan otomatis" />
    </figcaption>
  </figure>
);

/* 4.5 Desain Iklan & Materi Promosi: Foto nyata flatlay konten promosi + variasi 5 format */
const SolutionsAdDesignVisual: React.FC = () => (
  <div className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)]">
      <figure className="relative aspect-[16/10] w-full overflow-hidden bg-bg-secondary">
        <img
          src="/images/service-ad-design.jpg"
          width={960}
          height={640}
          alt="Flatlay meja kreatif dengan ponsel menampilkan tata letak konten promosi, laptop, buku catatan, dan cangkir kopi"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-center block"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 via-navy/55 to-transparent px-4 pt-8 pb-3 flex flex-wrap items-center justify-between gap-2 text-xs text-white">
          <span className="font-medium">Visual promosi &amp; panduan merek</span>
          <span className="font-mono text-teal shrink-0 whitespace-nowrap">Figma / Canva</span>
        </figcaption>
      </figure>

      <div className="p-4 sm:p-5 bg-bg-main border-t border-border-base">
        <p className="text-xs font-semibold text-navy mb-2.5">
          Variasi format yang disiapkan dalam satu panduan visual:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          {[
            { format: 'Feed media sosial', ratio: '1:1 / 4:5' },
            { format: 'Story', ratio: '9:16' },
            { format: 'Banner', ratio: 'Web & Promo' },
            { format: 'Carousel', ratio: 'Multi-slide' },
            { format: 'Katalog digital', ratio: 'PDF / Web' },
          ].map((item) => (
            <div
              key={item.format}
              className="rounded-[var(--radius-control)] border border-border-base bg-surface-white px-3 py-2 flex items-center justify-between gap-2"
            >
              <span className="font-semibold text-ink">{item.format}</span>
              <span className="font-mono text-ink-muted shrink-0">{item.ratio}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <DemoCaption text="Template editable agar tim internal mudah memperbarui teks dan harga secara mandiri" />
  </div>
);

/* 4.6 CRM & Lead Management: Foto nyata laptop menampilkan dasbor analitik & data pelanggan */
const SolutionsCrmVisual: React.FC = () => (
  <figure className="space-y-3">
    <div className="rounded-[var(--radius-panel)] border border-border-base bg-surface-white overflow-hidden shadow-[var(--shadow-card)] aspect-[3/2]">
      <img
        src="/images/service-crm-pipeline.webp"
        width={1024}
        height={678}
        alt="Laptop menampilkan grafik pemantauan data pengguna, tren aktivitas, dan distribusi perangkat"
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-center block"
      />
    </div>
    <figcaption>
      <DemoCaption text="Pencatatan prospek, riwayat komunikasi, dan pemantauan tahapan CRM dalam satu tempat" />
    </figcaption>
  </figure>
);
