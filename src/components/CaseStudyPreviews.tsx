import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface CaseStudyPreviewProps {
  projectId: string;
}

/**
 * Portfolio-style architectural & deliverable previews replacing generic stock laptop/3D imagery
 * on the homepage Case Studies section. Full photos remain available inside CaseStudyModal & /case-studies.
 */
export const CaseStudyPreview: React.FC<CaseStudyPreviewProps> = ({ projectId }) => {
  switch (projectId) {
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

/* 01. Workflow Automation System Diagram */
const LeadRoutingDiagram: React.FC = () => (
  <div className="min-h-[235px] sm:aspect-[16/10] w-full bg-[#0C1B24] text-white p-4 sm:p-6 flex flex-col justify-between">
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10px] font-mono text-[#8FA8AC]">
      <span>DIAGRAM ALUR · LEAD ROUTING</span>
      <span className="shrink-0 whitespace-nowrap">PREVIEW DELIVERABLE</span>
    </div>

    <div className="my-auto py-3 space-y-3">
      <div className="grid grid-cols-11 items-center gap-2 text-[10px]">
        <div className="col-span-3 rounded border border-white/15 bg-white/[0.04] p-2.5">
          <span className="font-mono text-[#55C9C0] block mb-0.5">Input</span>
          <span className="font-semibold block">Formulir &amp; Chat</span>
        </div>
        <div className="col-span-1 flex justify-center text-[#74B0AC]">
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
        <div className="col-span-3 rounded border border-[#28B8AE]/45 bg-[#122834] p-2.5">
          <span className="font-mono text-[#55C9C0] block mb-0.5">Proses AI</span>
          <span className="font-semibold block">Ringkas &amp; Label</span>
        </div>
        <div className="col-span-1 flex justify-center text-[#74B0AC]">
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
        <div className="col-span-3 rounded border border-white/15 bg-white/[0.04] p-2.5">
          <span className="font-mono text-[#55C9C0] block mb-0.5">Output</span>
          <span className="font-semibold block">CRM + Notif Tim</span>
        </div>
      </div>

      <div className="rounded border border-white/10 bg-white/[0.025] px-3 py-2 text-[10px] font-mono text-[#B7C9CC] flex flex-wrap items-center justify-between gap-2">
        <span>Catatan: Penanganan gagal kirim tersimpan di log</span>
        <span className="text-[#55C9C0]">Webhook → API</span>
      </div>
    </div>

    <div className="text-[10px] text-[#8FA8AC] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-white/10 pt-3">
      <span>Format: Dokumentasi arsitektur + skenario aktif</span>
      <span className="font-mono shrink-0 whitespace-nowrap">Make / n8n</span>
    </div>
  </div>
);

/* 02. CRM Pipeline Interface Preview */
const CrmDeliverablePreview: React.FC = () => (
  <div className="min-h-[235px] sm:aspect-[16/10] w-full bg-[#F2F0EB] text-[#161E24] p-4 sm:p-6 flex flex-col justify-between">
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10px] font-mono text-[#5C666E]">
      <span>ANTARMUKA CRM · DATA DEMO</span>
      <span className="shrink-0 whitespace-nowrap">PIPELINE PENJUALAN</span>
    </div>

    <div className="my-auto py-3 bg-white rounded border border-[#D8D6D0] overflow-hidden">
      <div className="px-3.5 py-2 border-b border-[#EFECE7] grid grid-cols-12 text-[10px] font-mono text-[#5C666E] bg-[#FAF9F7]">
        <span className="col-span-5">Prospek</span>
        <span className="col-span-4">Tahap</span>
        <span className="col-span-3 text-right">Pengingat</span>
      </div>
      <div className="divide-y divide-[#EFECE7] text-[11px]">
        {[
          { name: 'CV Karya Mandiri', stage: 'Penawaran', due: 'H+2' },
          { name: 'Toko Bahan Bangunan', stage: 'Diskusi', due: 'Besok' },
          { name: 'Studio Foto Lensa', stage: 'Baru', due: 'Hari ini' },
          { name: 'Katering Keluarga', stage: 'Disepakati', due: 'Selesai' },
        ].map((row) => (
          <div key={row.name} className="px-3.5 py-2 grid grid-cols-12 items-center">
            <span className="col-span-5 font-medium truncate">{row.name}</span>
            <span className="col-span-4 text-[#0D7476] font-medium">{row.stage}</span>
            <span className="col-span-3 text-right font-mono text-[10px] text-[#4D575E]">
              {row.due}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className="text-[10px] text-[#5C666E] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#D8D6D0] pt-3">
      <span>Termasuk panduan tim &amp; template tindak lanjut</span>
      <span className="font-mono shrink-0 whitespace-nowrap">CRM Setup</span>
    </div>
  </div>
);

/* 03. Ad Visual System Board Deliverable */
const AdSystemDeliverablePreview: React.FC = () => (
  <div className="min-h-[235px] sm:aspect-[16/10] w-full bg-[#EFECE7] text-[#161E24] p-4 sm:p-6 flex flex-col justify-between gap-3">
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10px] font-mono text-[#5C666E]">
      <span>DELIVERABLE DESAIN · SISTEM PROMOSI</span>
      <span className="shrink-0 whitespace-nowrap">TEMPLATE EDITABLE</span>
    </div>

    <div className="my-auto py-2 sm:py-3 grid grid-cols-2 sm:grid-cols-12 gap-2.5 sm:gap-3 items-stretch">
      <div className="col-span-1 sm:col-span-5 rounded bg-[#0F3D4E] text-white p-3 sm:p-3.5 flex flex-col justify-between min-h-[104px] sm:min-h-[120px]">
        <span className="font-mono text-[9px] text-white/60">01 · Poster Promo</span>
        <div>
          <p className="text-[12px] sm:text-[13px] font-bold leading-snug mb-1">Seragam di Setiap Kanal</p>
          <p className="text-[9px] text-[#9BC4C0]">Grid &amp; hierarki terkunci</p>
        </div>
      </div>

      <div className="col-span-1 sm:col-span-4 rounded bg-white border border-[#D8D6D0] p-3 sm:p-3.5 flex flex-col justify-between min-h-[104px] sm:min-h-[120px]">
        <span className="font-mono text-[9px] text-[#5C666E]">02 · Carousel</span>
        <div className="space-y-1.5">
          <div className="h-1.5 w-10 bg-[#0D7476]" />
          <p className="text-[11px] font-bold leading-tight">Template Edukasi Produk</p>
          <p className="text-[9px] text-[#5C666E]">Slide 1-5 siap isi</p>
        </div>
      </div>

      <div className="col-span-2 sm:col-span-3 rounded bg-[#FCFBF9] border border-[#D8D6D0] p-2.5 sm:p-3 flex flex-col justify-between gap-2 sm:min-h-[120px]">
        <span className="font-mono text-[9px] text-[#5C666E] whitespace-nowrap">03 · Kalender</span>
        <div className="grid grid-cols-4 sm:grid-cols-2 gap-1 text-[8px] font-mono">
          {['Sen', 'Rab', 'Jum', 'Min'].map((d) => (
            <span key={d} className="bg-[#EFECE7] rounded px-1 py-1 text-center text-[#161E24]">
              {d}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="text-[10px] text-[#5C666E] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#D8D6D0] pt-3">
      <span>Fokus aset visual (bukan kelola anggaran iklan)</span>
      <span className="font-mono shrink-0 whitespace-nowrap">Figma / Canva</span>
    </div>
  </div>
);

/* 04. Operational Web Portal & Dashboard Interface */
const WebPortalDeliverablePreview: React.FC = () => (
  <div className="min-h-[235px] sm:aspect-[16/10] w-full bg-[#0E1E28] text-white p-4 sm:p-6 flex flex-col justify-between gap-3">
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[10px] font-mono text-[#8FA8AC]">
      <span>PORTAL OPERASIONAL · NON-AI</span>
      <span className="shrink-0 whitespace-nowrap">WEB APPLICATION</span>
    </div>

    <div className="my-auto py-3 rounded bg-[#FCFBF9] text-[#161E24] overflow-hidden border border-white/10">
      <div className="grid grid-cols-12 min-h-[132px]">
        <div className="col-span-3 bg-[#102430] text-white/75 p-3 space-y-2 text-[9px] font-mono">
          <div className="text-[#55C9C0] font-semibold pb-1 border-b border-white/10">Menu</div>
          <div className="text-white">Ringkasan</div>
          <div>Dokumen</div>
          <div>Riwayat</div>
          <div>Pengguna</div>
        </div>
        <div className="col-span-9 p-3.5 space-y-3">
          <div className="flex items-center justify-between border-b border-[#EFECE7] pb-2">
            <span className="text-[11px] font-bold">Ringkasan Permohonan Internal</span>
            <span className="font-mono text-[9px] text-[#0D7476]">Hak akses aktif</span>
          </div>
          <div className="flex items-end gap-2 h-14 pt-1 px-1">
            {[38, 62, 48, 78, 56, 86, 68].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <span
                  className={`w-full rounded-t-sm ${i === 5 ? 'bg-[#0D7476]' : 'bg-[#0F3D4E]/22'}`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1.5 text-[9px] text-[#4D575E]">
            <Check className="w-3 h-3 text-[#189674]" />
            <span>Validasi formulir terstruktur &amp; ekspor laporan</span>
          </div>
        </div>
      </div>
    </div>

    <div className="text-[10px] text-[#8FA8AC] flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-white/10 pt-3">
      <span>Kode sumber penuh diserahkan ke pemilik bisnis</span>
      <span className="font-mono shrink-0 whitespace-nowrap">React / PostgreSQL</span>
    </div>
  </div>
);
