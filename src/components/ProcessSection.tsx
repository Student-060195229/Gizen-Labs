import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';

export const ProcessSection: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process" className="py-24 bg-[#0F3D4E] text-white relative overflow-hidden">
      
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#1FA6A6]/20 text-[#1FA6A6] font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <IconRenderer name="Workflow" className="w-4 h-4" />
            <span>How We Engage</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-6 font-heading text-white">
            Structured Engineering Lifecycle. Zero Guesswork.
          </h2>
          <p className="text-sm sm:text-base text-[#E6EEF1]/80 leading-relaxed font-sans">
            Our 5-phase delivery framework ensures transparent communication, fixed milestone accountability, and clean maintainable code.
          </p>
        </div>

        {/* Step Indicator Navigation Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = activeStepIndex === idx;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#1FA6A6] text-[#0F3D4E] border-[#1FA6A6] shadow-lg font-bold scale-[1.02]'
                    : 'bg-white/5 text-white/80 border-white/10 hover:bg-white/10 hover:border-[#79B8B2]'
                }`}
              >
                <span className={`text-xs font-mono font-bold block mb-1 ${isActive ? 'text-[#0F3D4E]/80' : 'text-[#79B8B2]'}`}>
                  Phase {step.number}
                </span>
                <span className="text-xs font-bold truncate block">{step.stage}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Content Card */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center backdrop-blur-md">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-4xl sm:text-5xl font-extrabold font-mono text-[#1FA6A6]">
                {activeStep.number}
              </span>
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#79B8B2] block">
                  {activeStep.stage}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                  {activeStep.title}
                </h3>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#E6EEF1]/90 leading-relaxed font-sans">
              {activeStep.description}
            </p>

            <div className="pt-4 border-t border-white/10">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#79B8B2] block mb-3">
                Key Deliverables Produced:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeStep.deliverables.map((del, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2">
                    <IconRenderer name="CheckCircle2" className="w-4 h-4 text-[#1FA6A6] shrink-0" />
                    <span className="text-xs font-semibold text-white/90">{del}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-8 rounded-2xl bg-[#1D1F23]/80 border border-white/10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0F3D4E] text-[#1FA6A6] flex items-center justify-center font-bold border border-[#1FA6A6]/30">
                <IconRenderer name={activeStep.icon} className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white font-heading">
                Gizen Systems SLA Promise
              </h4>
              <p className="text-xs text-[#E6EEF1]/75 leading-relaxed font-sans">
                Every phase includes weekly video check-ins, asynchronous git pull-request access, and staging environment updates so your executive team maintains 100% project visibility.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono">
              <span className="text-[#79B8B2]">Transparency Rating</span>
              <span className="text-[#1FA6A6] font-bold">100% Verifiable</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
