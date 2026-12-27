import React from 'react';
import {
  Globe,
  MessageSquare,
  Workflow,
  Palette,
  Compass,
  Users,
  Check,
  ArrowRight,
  FileText,
  Mail,
} from 'lucide-react';

interface ServiceVisualProps {
  serviceId: string;
}

/**
 * Bespoke, lightweight UI showcase visuals for the 6 Core Solutions bento cards.
 * Zero external image dependencies, GPU-only hover micro-interactions.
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

const WebsiteAppVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#06121B] via-[#0A202C] to-[#0D2E38] p-4 sm:p-5 flex items-end justify-center"
  >
    {/* Subtle technical hairline grid fading out */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.14]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(121,184,178,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(121,184,178,0.22) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 82%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 82%)',
      }}
    />
    {/* Subtle atmospheric glow */}
    <div className="pointer-events-none absolute -top-10 right-6 w-44 h-44 rounded-full bg-[#2DD4BF]/12 blur-2xl" />

    {/* Desktop Browser Frame */}
    <div className="relative w-full max-w-[360px] rounded-t-xl bg-[#F7FAFB] shadow-[0_20px_48px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:-translate-y-1.5 overflow-hidden border border-white/15">
      <div className="flex items-center justify-between px-3 py-2 bg-[#0F2A38] border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
          <span className="w-2 h-2 rounded-full bg-white/25" />
        </div>
        <div className="h-3.5 w-32 rounded bg-white/10 flex items-center justify-center gap-1 px-2">
          <Globe className="w-2 h-2 text-[#2DD4BF]" />
          <span className="h-1 w-16 rounded-full bg-white/35" />
        </div>
        <span className="w-6" />
      </div>

      <div className="p-3.5 space-y-2.5">
        <div className="grid grid-cols-12 gap-2.5 items-center">
          <div className="col-span-7 space-y-1.5">
            <div className="h-2.5 w-24 rounded-sm bg-[#0F3D4E]" />
            <div className="h-2 w-full rounded-sm bg-[#C5D8DB]" />
            <div className="h-2 w-4/5 rounded-sm bg-[#D8E6E8]" />
            <div className="pt-1 flex gap-1.5">
              <span className="h-4 w-14 rounded bg-[#1FA6A6]" />
              <span className="h-4 w-10 rounded border border-[#C5D8DB]" />
            </div>
          </div>
          <div className="col-span-5 h-[62px] rounded-lg bg-gradient-to-br from-[#0F3D4E] to-[#1FA6A6] p-2 flex flex-col justify-between">
            <div className="h-1.5 w-10 rounded-full bg-white/60" />
            <div className="flex items-end gap-1 h-7">
              <span className="w-2 h-3 rounded-t bg-[#79B8B2]/70" />
              <span className="w-2 h-5 rounded-t bg-[#2DD4BF]" />
              <span className="w-2 h-4 rounded-t bg-white/75" />
              <span className="w-2 h-6 rounded-t bg-[#2DD4BF]" />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-7 rounded-md bg-[#EFF5F6] border border-[#D8E6E8]" />
          <div className="h-7 rounded-md bg-[#EFF5F6] border border-[#D8E6E8]" />
          <div className="h-7 rounded-md bg-[#EFF5F6] border border-[#D8E6E8]" />
        </div>
      </div>
    </div>

    {/* Overlapping Responsive Mobile Preview */}
    <div className="hidden sm:flex flex-col absolute right-5 bottom-0 w-20 h-32 rounded-t-2xl bg-[#0B1E28] border-x-2 border-t-2 border-white/25 p-1.5 shadow-2xl transition-transform duration-300 group-hover:-translate-y-2.5">
      <div className="mx-auto w-7 h-1 rounded-full bg-white/25 mb-1.5" />
      <div className="flex-1 rounded-t-lg bg-[#F7FAFB] p-1.5 space-y-1.5">
        <div className="h-8 rounded bg-gradient-to-br from-[#0D7476] to-[#0F3D4E]" />
        <div className="h-1.5 w-full rounded bg-[#C5D8DB]" />
        <div className="h-1.5 w-3/4 rounded bg-[#D8E6E8]" />
        <div className="h-4 w-full rounded bg-[#1FA6A6]/90 mt-2" />
      </div>
    </div>
  </div>
);

const AiSkillAssistantVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-52 sm:h-56 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#06121B] via-[#0A202C] to-[#0C2B33] p-4 sm:p-5 flex flex-col justify-between"
  >
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.12]"
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(121,184,178,0.5) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
        maskImage: 'radial-gradient(ellipse at center, black 38%, transparent 82%)',
        WebkitMaskImage: 'radial-gradient(ellipse at center, black 38%, transparent 82%)',
      }}
    />
    <div className="pointer-events-none absolute -bottom-10 left-8 w-44 h-44 rounded-full bg-[#1FA6A6]/14 blur-2xl" />

    {/* Conversation preview */}
    <div className="relative space-y-2.5 z-10">
      <div className="flex justify-end">
        <div className="max-w-[78%] rounded-xl rounded-tr-sm bg-white/10 border border-white/12 px-3 py-2 text-[11px] text-[#EAF4F5] transition-transform duration-300 group-hover:-translate-x-0.5">
          Buat balasan CS ramah untuk calon klien paket bulanan.
        </div>
      </div>

      <div className="flex items-start gap-2 max-w-[88%]">
        <div className="w-7 h-7 rounded-lg bg-[#2DD4BF]/18 border border-[#2DD4BF]/35 flex items-center justify-center shrink-0">
          <MessageSquare className="w-3.5 h-3.5 text-[#2DD4BF]" />
        </div>
        <div className="rounded-xl rounded-tl-sm bg-[#0F2C3B] border border-[#2DD4BF]/25 px-3 py-2 text-[11px] text-[#D8E6E8] space-y-1 transition-transform duration-300 group-hover:translate-x-0.5">
          <div className="text-[#99F6E4] font-semibold text-[10px]">
            Draf sesuai SOP &amp; Brand Voice
          </div>
          <div className="h-1.5 w-44 rounded-full bg-white/25" />
          <div className="h-1.5 w-32 rounded-full bg-white/15" />
        </div>
      </div>
    </div>

    {/* Connected Skill Nodes */}
    <div className="relative z-10 pt-3 border-t border-white/10 grid grid-cols-3 gap-2">
      {[
        { label: 'SOP Tim', icon: FileText },
        { label: 'Gaya Bahasa', icon: MessageSquare },
        { label: 'Guardrails', icon: Check },
      ].map(({ label, icon: Icon }, i) => (
        <div
          key={label}
          style={{ transitionDelay: `${i * 40}ms` }}
          className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-white/6 border border-white/12 text-[10px] font-semibold text-[#D8E6E8] transition-transform duration-200 group-hover:-translate-y-0.5"
        >
          <Icon className="w-3 h-3 text-[#2DD4BF] shrink-0" />
          <span className="truncate">{label}</span>
        </div>
      ))}
    </div>
  </div>
);

const AutomationFlowVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#071520] to-[#0D2A36] p-4 flex items-center justify-center"
  >
    <div className="relative w-full max-w-[300px] flex items-center justify-between gap-2">
      {/* Animated SVG connecting line */}
      <svg
        className="absolute inset-x-6 top-1/2 -translate-y-1/2 w-[calc(100%-3rem)] h-6 pointer-events-none"
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="10" x2="200" y2="10" stroke="rgba(121,184,178,0.28)" strokeWidth="1.5" />
        <line
          x1="0"
          y1="10"
          x2="200"
          y2="10"
          stroke="#2DD4BF"
          strokeWidth="1.8"
          className="flow-dash"
        />
      </svg>

      {/* Node 1 */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="w-11 h-11 rounded-xl bg-[#0F2C3B] border border-white/20 flex items-center justify-center shadow-lg">
          <Mail className="w-4 h-4 text-[#D8E6E8]" />
        </div>
        <span className="text-[10px] font-medium text-[#9CC8C3]">Form</span>
      </div>

      {/* Node 2 (center AI hub) */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 transition-transform duration-300 group-hover:scale-105">
        <div className="w-13 h-13 rounded-2xl bg-[#1FA6A6]/20 border border-[#2DD4BF]/55 flex items-center justify-center shadow-[0_0_24px_rgba(45,212,191,0.2)]">
          <Workflow className="w-5 h-5 text-[#5EEAD4]" />
        </div>
        <span className="text-[10px] font-semibold text-white">AI Filter</span>
      </div>

      {/* Node 3 */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="w-11 h-11 rounded-xl bg-[#0F2C3B] border border-white/20 flex items-center justify-center shadow-lg">
          <Users className="w-4 h-4 text-[#2DD4BF]" />
        </div>
        <span className="text-[10px] font-medium text-[#9CC8C3]">CRM</span>
      </div>
    </div>
  </div>
);

const CrmPipelineVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#EFF5F6] to-[#E3EFF1] border border-[#D8E6E8] p-3.5 flex flex-col justify-between"
  >
    <div className="grid grid-cols-3 gap-2 h-full">
      {[
        { stage: 'Baru', bars: ['w-full bg-[#0F3D4E]/15', 'w-4/5 bg-[#0F3D4E]/12'] },
        { stage: 'Diskusi', bars: ['w-full bg-[#0D7476]/25', 'w-3/4 bg-[#0D7476]/15'] },
        { stage: 'Deal', bars: ['w-full bg-[#1FA6A6]/35', 'w-2/3 bg-[#18A67E]/25'] },
      ].map((col, idx) => (
        <div
          key={col.stage}
          className="rounded-lg bg-white/90 border border-[#D8E6E8]/80 p-2 flex flex-col gap-1.5 transition-transform duration-300 group-hover:-translate-y-0.5"
          style={{ transitionDelay: `${idx * 45}ms` }}
        >
          <span className="text-[10px] font-bold text-[#0F3D4E] pb-1 border-b border-[#EFF5F6]">
            {col.stage}
          </span>
          {col.bars.map((cls, bi) => (
            <div
              key={bi}
              className="rounded bg-[#F7FAFB] border border-[#E6F0F2] p-1.5 space-y-1"
            >
              <div className={`h-1.5 rounded-full ${cls}`} />
              <div className="h-1 w-2/3 rounded-full bg-[#D8E6E8]" />
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const AdDesignPromoVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#071520] via-[#0B222F] to-[#113640] p-4 flex items-center justify-center"
  >
    <div className="relative w-full max-w-[260px] h-32">
      {/* Back Story Card */}
      <div className="absolute left-3 top-1 w-20 h-28 rounded-lg bg-[#0D7476] border border-white/20 p-2 flex flex-col justify-between shadow-lg -rotate-6 transition-transform duration-300 group-hover:-rotate-12 group-hover:-translate-x-1">
        <div className="w-4 h-4 rounded bg-white/25" />
        <div className="space-y-1">
          <div className="h-1.5 w-full rounded bg-white/75" />
          <div className="h-1.5 w-2/3 rounded bg-white/45" />
        </div>
      </div>

      {/* Main Feed Post Mockup */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 z-10 w-28 h-28 rounded-xl bg-[#F7FAFB] p-2.5 shadow-2xl flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <Palette className="w-3.5 h-3.5 text-[#0D7476]" />
          <span className="h-1.5 w-8 rounded-full bg-[#C5D8DB]" />
        </div>
        <div className="space-y-1.5">
          <div className="h-6 rounded-md bg-gradient-to-r from-[#0F3D4E] to-[#1FA6A6]" />
          <div className="h-1.5 w-4/5 rounded bg-[#0F3D4E]/35" />
        </div>
      </div>

      {/* Swatch Palette Strip */}
      <div className="absolute right-2 bottom-2 z-20 flex rounded-lg overflow-hidden shadow-lg border border-white/20 rotate-3 transition-transform duration-300 group-hover:rotate-6 group-hover:translate-x-1">
        <span className="w-4 h-12 bg-[#071520]" />
        <span className="w-4 h-12 bg-[#0D7476]" />
        <span className="w-4 h-12 bg-[#2DD4BF]" />
        <span className="w-4 h-12 bg-[#F7FAFB]" />
      </div>
    </div>
  </div>
);

const ConsultingStrategyVisual: React.FC = () => (
  <div
    aria-hidden="true"
    className="relative h-44 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#EFF5F6] to-[#E5F0F2] border border-[#D8E6E8] p-4 flex items-center justify-center"
  >
    {/* Subtle clarity rings */}
    <div className="pointer-events-none absolute w-40 h-40 rounded-full border border-[#0D7476]/12" />
    <div className="pointer-events-none absolute w-24 h-24 rounded-full border border-[#0D7476]/18" />

    <div className="relative z-10 w-full max-w-[270px] space-y-2">
      {[
        { step: '01', label: 'Audit Operasional', width: 'w-2/3' },
        { step: '02', label: 'Prioritas Tools', width: 'w-5/6' },
        { step: '03', label: 'Peta Jalan AI', width: 'w-full' },
      ].map((row, idx) => (
        <div
          key={row.step}
          className="flex items-center gap-2.5 transition-transform duration-300 group-hover:translate-x-1"
          style={{ transitionDelay: `${idx * 45}ms` }}
        >
          <span className="font-mono text-[10px] font-bold text-[#0D7476] tabular-nums w-5">
            {row.step}
          </span>
          <div className="flex-1 bg-white/85 rounded-lg border border-[#D8E6E8] px-2.5 py-1.5 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#0F3D4E] whitespace-nowrap">
              {row.label}
            </span>
            {idx === 2 ? (
              <Compass className="w-3.5 h-3.5 text-[#0D7476] shrink-0" />
            ) : (
              <ArrowRight className="w-3 h-3 text-[#79B8B2] shrink-0" />
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);
