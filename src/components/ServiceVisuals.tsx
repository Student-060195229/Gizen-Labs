import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface ServiceVisualProps {
  serviceId: string;
}

/**
 * Concrete, explicitly labeled demo previews for each of Gizen Labs' 6 services.
 * No decorative fluff, no continuous idle animations, crisp typography.
 */
export const ServiceVisual: React.FC<ServiceVisualProps> = ({ serviceId }) => {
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
  <span
    className={`font-mono text-[10px] tracking-wide ${
      dark ? 'text-[#8FA8AC]' : 'text-[#5C666E]'
    }`}
  >
    {text}
  </span>
);

/* 01. Website: Realistic Indonesian service-page UI preview */
const WebsiteAppVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md overflow-hidden border border-white/12 bg-[#F6F5F2] text-[#161E24]">
      <div className="flex items-center justify-between px-3 py-2 bg-[#11222C] text-white/80 text-[10px] border-b border-white/10">
        <span className="font-mono text-white/60">contoh-klien.id</span>
        <div className="flex items-center gap-3 font-medium">
          <span className="hidden sm:inline">Layanan</span>
          <span className="hidden sm:inline">Katalog</span>
          <span className="text-[#55C9C0]">WhatsApp</span>
        </div>
      </div>

      <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-7 space-y-2">
          <p className="font-mono text-[10px] text-[#0D7476]">Klinik Gigi Pratama</p>
          <p className="text-[15px] sm:text-base font-bold leading-snug tracking-tight text-[#161E24]">
            Pendaftaran jadwal dokter &amp; konsultasi langsung dari ponsel.
          </p>
          <p className="text-[11px] text-[#4D575E] leading-relaxed">
            Terhubung ke formulir pasien, pengingat WhatsApp, dan peta lokasi cabang.
          </p>
          <div className="pt-1 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-[#0F3D4E] text-white text-[10px] font-semibold">
              Buat Janji
            </span>
            <span className="px-2.5 py-1 rounded border border-[#161E24]/20 text-[10px] font-medium text-[#161E24]">
              Daftar Layanan
            </span>
          </div>
        </div>

        <div className="sm:col-span-5 rounded border border-[#D8D6D0] bg-white p-3 space-y-2">
          <div className="flex items-center justify-between text-[10px] font-semibold border-b border-[#EFECE7] pb-1.5">
            <span>Jadwal Praktik</span>
            <span className="font-mono text-[#0D7476]">Sen-Sab</span>
          </div>
          {[
            ['Pagi', '08.30 - 12.00'],
            ['Siang', '13.30 - 16.30'],
            ['Sore', '17.00 - 20.00'],
          ].map(([sesi, jam]) => (
            <div key={sesi} className="flex items-center justify-between text-[10px]">
              <span className="text-[#4D575E]">{sesi}</span>
              <span className="font-mono tabular-nums text-[#161E24]">{jam}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
    <DemoCaption text="Contoh antarmuka · Halaman layanan responsif + integrasi kontak" dark />
  </div>
);

/* 02. AI Assistant: Realistic SOP rules, prompt, and tailored output */
const AiSkillAssistantVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md overflow-hidden border border-white/12 bg-[#0B1922] text-white divide-y divide-white/10">
      <div className="px-4 py-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] bg-white/[0.02]">
        <span className="font-mono text-[#55C9C0]">Instruksi aktif:</span>
        <span className="text-[#CAD9DC]">Nada ramah &amp; ringkas</span>
        <span className="text-white/25">·</span>
        <span className="text-[#CAD9DC]">Sebut estimasi awal</span>
        <span className="text-white/25">·</span>
        <span className="text-[#CAD9DC]">Tutup dengan opsi jadwal</span>
      </div>

      <div className="p-4 sm:p-5 space-y-3.5 text-[11px] leading-relaxed">
        <div>
          <p className="font-mono text-[10px] text-[#8FA8AC] mb-1">Pertanyaan calon klien</p>
          <p className="text-white/90 bg-white/[0.04] border border-white/10 rounded px-3 py-2">
            "Kak, apakah melayani paket desain katalog produk untuk 20 item?"
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] text-[#55C9C0] mb-1">Draf respons asisten AI (sesuai SOP)</p>
          <p className="text-[#D9E6E8] bg-[#122633] border border-[#28B8AE]/25 rounded px-3 py-2">
            "Halo Kak, bisa sekali. Untuk 20 item biasanya selesai dalam 5-7 hari kerja termasuk file siap cetak dan template editable. Apakah materi foto &amp; harga sudah siap kami bantu tinjau?"
          </p>
        </div>
      </div>
    </div>
    <DemoCaption text="Contoh skenario · Instruksi SOP terpasang agar respons konsisten" dark />
  </div>
);

/* 03. Consulting: Strategy document / readiness table snippet */
const ConsultingStrategyVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md border border-[#161E24]/12 bg-white overflow-hidden text-[#161E24]">
      <div className="px-4 py-2.5 border-b border-[#EFECE7] bg-[#FAF9F7] flex items-center justify-between text-[10px]">
        <span className="font-semibold">Ringkasan Evaluasi &amp; Prioritas</span>
        <span className="font-mono text-[#4D575E]">Dokumen Contoh</span>
      </div>
      <div className="divide-y divide-[#EFECE7] text-[11px]">
        {[
          { area: 'Rekap pesanan harian', action: 'Otomatisasi form ke spreadsheet', phase: 'Tahap 1' },
          { area: 'Balasan FAQ pelanggan', action: 'Asisten AI berbasis SOP tim', phase: 'Tahap 1' },
          { area: 'Follow-up penawaran', action: 'Pengingat otomatis di CRM', phase: 'Tahap 2' },
          { area: 'Laporan bulanan', action: 'Dashboard ringkasan mingguan', phase: 'Tahap 3' },
        ].map((row) => (
          <div key={row.area} className="px-4 py-2.5 grid grid-cols-12 gap-2 items-center">
            <span className="col-span-5 font-medium text-[#161E24]">{row.area}</span>
            <span className="col-span-5 text-[#4D575E]">{row.action}</span>
            <span className="col-span-2 text-right font-mono text-[10px] text-[#0D7476]">
              {row.phase}
            </span>
          </div>
        ))}
      </div>
    </div>
    <DemoCaption text="Contoh dokumen strategi · Urutan prioritas sebelum beli software" />
  </div>
);

/* 04. Automation: Clean static directed flow diagram with meaningful connections */
const AutomationFlowVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md border border-[#161E24]/12 bg-white p-4 sm:p-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {[
          { step: '01', label: 'Formulir Web', detail: 'Data prospek masuk' },
          { step: '02', label: 'Ringkasan AI', detail: 'Klasifikasi kebutuhan' },
          { step: '03', label: 'Catat ke CRM', detail: 'Kartu prospek baru' },
          { step: '04', label: 'Notifikasi WA', detail: 'Pesan ke tim sales' },
        ].map((node, idx, arr) => (
          <React.Fragment key={node.step}>
            <div className="flex-1 rounded border border-[#D8D6D0] bg-[#FAF9F7] px-3 py-2.5">
              <span className="font-mono text-[10px] text-[#0D7476] block mb-0.5 tabular-nums">
                {node.step}
              </span>
              <span className="text-[11px] font-bold text-[#161E24] block leading-tight">
                {node.label}
              </span>
              <span className="text-[10px] text-[#4D575E] block mt-0.5 leading-snug">
                {node.detail}
              </span>
            </div>
            {idx < arr.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#0D7476]/60 shrink-0 rotate-90 sm:rotate-0 self-center"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
    <DemoCaption text="Diagram alur demo · Mengurangi salin-tempel manual antar aplikasi" />
  </div>
);

/* 05. Design: Cohesive promotional asset composition board */
const AdDesignPromoVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md border border-[#161E24]/12 bg-[#EFECE7] p-4 grid grid-cols-12 gap-3 items-stretch">
      {/* Feed 1:1 */}
      <div className="col-span-5 rounded bg-[#0F3D4E] text-white p-3 flex flex-col justify-between min-h-[126px]">
        <span className="font-mono text-[9px] text-white/60">Feed 1:1</span>
        <div className="space-y-1">
          <p className="text-[12px] font-bold leading-tight">Promo Paket Awal Tahun</p>
          <p className="text-[9px] text-[#9BC4C0]">Konsultasi &amp; audit alur kerja</p>
        </div>
      </div>

      {/* Story 9:16 */}
      <div className="col-span-4 rounded bg-[#FCFBF9] border border-[#D8D6D0] text-[#161E24] p-3 flex flex-col justify-between min-h-[126px]">
        <span className="font-mono text-[9px] text-[#5C666E]">Story 9:16</span>
        <div className="space-y-1.5">
          <div className="h-1.5 w-10 bg-[#0D7476]" />
          <p className="text-[11px] font-bold leading-tight">3 Tanda Tim Butuh SOP AI</p>
          <span className="inline-block text-[9px] font-semibold text-[#0D7476]">Geser &rarr;</span>
        </div>
      </div>

      {/* Color & Type Sheet */}
      <div className="col-span-3 rounded bg-white border border-[#D8D6D0] p-2.5 flex flex-col justify-between">
        <span className="font-mono text-[9px] text-[#5C666E]">Palet</span>
        <div className="space-y-1.5">
          <div className="h-4 rounded-sm bg-[#091822]" />
          <div className="h-4 rounded-sm bg-[#0D7476]" />
          <div className="h-4 rounded-sm bg-[#74B0AC]" />
          <div className="h-4 rounded-sm bg-[#F6F5F2] border border-[#D8D6D0]" />
        </div>
      </div>
    </div>
    <DemoCaption text="Contoh komposisi materi · Satu panduan visual untuk semua format" />
  </div>
);

/* 06. CRM: Realistic mini pipeline table with Indonesian sample entries */
const CrmPipelineVisual: React.FC = () => (
  <div className="space-y-2">
    <div className="rounded-md border border-[#161E24]/12 bg-white p-3.5 sm:p-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[10px]">
        {[
          {
            stage: 'Prospek Baru',
            count: '2',
            items: [
              { name: 'Biro Arsitek Sinar', note: 'Tanya website profil' },
              { name: 'Kopi Tani Mandiri', note: 'Minta contoh katalog' },
            ],
          },
          {
            stage: 'Follow-Up',
            count: '1',
            items: [
              { name: 'Klinik Mitra Sehat', note: 'Jadwal kirim penawaran' },
            ],
          },
          {
            stage: 'Disepakati',
            count: '1',
            items: [
              { name: 'Usaha Catering Rapi', note: 'Setup CRM & form order', done: true },
            ],
          },
        ].map((col) => (
          <div key={col.stage} className="rounded bg-[#FAF9F7] border border-[#E5E2DC] p-2.5 space-y-2">
            <div className="flex items-center justify-between pb-1.5 border-b border-[#E5E2DC]">
              <span className="font-semibold text-[#161E24]">{col.stage}</span>
              <span className="font-mono text-[#5C666E] tabular-nums">{col.count}</span>
            </div>
            {col.items.map((item) => (
              <div key={item.name} className="rounded bg-white border border-[#E5E2DC] p-2 space-y-0.5">
                <div className="flex items-center justify-between gap-1">
                  <span className="font-semibold text-[#161E24] leading-tight">{item.name}</span>
                  {item.done && <Check className="w-3 h-3 text-[#189674] shrink-0" />}
                </div>
                <span className="text-[#4D575E] block">{item.note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
    <DemoCaption text="Data demo · Status prospek tercatat dalam satu tampilan sederhana" />
  </div>
);
