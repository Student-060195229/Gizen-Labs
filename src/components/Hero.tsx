import React, { useState, useEffect } from 'react';
import { IconRenderer } from './IconRenderer';

interface HeroProps {
  onExplore: () => void;
  onOpenContact: (subject?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onOpenContact }) => {
  const [activeNode, setActiveNode] = useState<number>(0);
  const [liveReqCount, setLiveReqCount] = useState<number>(8420);

  // Live telemetry pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4);
      setLiveReqCount((prev) => prev + Math.floor(Math.random() * 15) - 7);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { title: 'Core API Gateway', latency: '11ms', load: '18%', status: 'Healthy' },
    { title: 'Data Pipelines (ETL)', latency: '14ms', load: '32%', status: 'Active' },
    { title: 'Distributed Cache', latency: '2ms', load: '12%', status: 'Optimal' },
    { title: 'Microservice Cluster', latency: '8ms', load: '24%', status: 'Healthy' }
  ];

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-[#E6EEF1]/40 via-[#F6F7F8] to-[#F6F7F8]">
      
      {/* Abstract Grid Mesh Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f3d4e0a_1px,transparent_1px),linear-gradient(to_bottom,#0f3d4e0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Decorative Gradient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#1FA6A6]/15 to-[#79B8B2]/10 blur-3xl rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Top Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0F3D4E]/10 border border-[#0F3D4E]/20 text-[#0F3D4E] font-mono text-[11px] font-bold tracking-wider uppercase mb-6 animate-fadeIn">
              <span className="w-2 h-2 rounded-full bg-[#1FA6A6] animate-ping" />
              <span>Gizen Systems • Enterprise Technology Solutions</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F3D4E] tracking-tight leading-[1.1] mb-6 font-heading">
              Engineering Efficiency.{' '}
              <span className="text-gradient block mt-1">
                Empowering Transformation.
              </span>
            </h1>

            {/* Subtitle Positioning */}
            <p className="text-base sm:text-lg text-[#1D1F23]/80 leading-relaxed max-w-2xl mb-8 font-sans">
              Gizen Labs builds high-performance software, scalable data intelligence pipelines, and custom digital transformation platforms for businesses, enterprises, startups, and government institutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              <button
                onClick={onExplore}
                className="px-8 py-4 rounded-full bg-[#0F3D4E] text-white font-bold text-sm tracking-wide shadow-lg shadow-[#0F3D4E]/20 hover:bg-[#1FA6A6] hover:shadow-[#1FA6A6]/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Explore Our Solutions</span>
                <IconRenderer name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onOpenContact('Technical Architecture Audit Request')}
                className="px-8 py-4 rounded-full bg-white border border-[#E6EEF1] text-[#0F3D4E] font-bold text-sm hover:bg-[#E6EEF1]/60 hover:border-[#79B8B2] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <IconRenderer name="Code2" className="w-4 h-4 text-[#1FA6A6]" />
                <span>Request Architecture Audit</span>
              </button>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-6 border-t border-[#E6EEF1] w-full flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-[#1D1F23]/70">
              <div className="flex items-center gap-2">
                <IconRenderer name="CheckCircle2" className="w-4 h-4 text-[#1FA6A6]" />
                <span>100% Senior Engineers</span>
              </div>
              <div className="flex items-center gap-2">
                <IconRenderer name="ShieldCheck" className="w-4 h-4 text-[#1FA6A6]" />
                <span>SOC2 & OWASP Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <IconRenderer name="Cpu" className="w-4 h-4 text-[#1FA6A6]" />
                <span>Pragmatic Value First</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive System Architecture Card */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#E6EEF1] shadow-2xl relative overflow-hidden">
              
              {/* Header Bar */}
              <div className="flex items-center justify-between pb-5 border-b border-[#E6EEF1]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-mono font-bold text-[#0F3D4E] uppercase tracking-wider">
                    Gizen Engine Telemetry
                  </span>
                </div>
                <span className="text-[11px] font-mono bg-[#0F3D4E] text-[#1FA6A6] px-2.5 py-1 rounded-md font-bold">
                  99.99% Operational
                </span>
              </div>

              {/* Real-Time Metrics Bar */}
              <div className="grid grid-cols-2 gap-3 my-5">
                <div className="p-3.5 rounded-2xl bg-[#E6EEF1]/50 border border-white">
                  <span className="text-[10px] font-mono text-[#1D1F23]/60 uppercase block">Total Throughput</span>
                  <span className="text-xl font-extrabold text-[#0F3D4E] font-mono mt-0.5 block">
                    {liveReqCount.toLocaleString()} <span className="text-xs font-normal text-[#1FA6A6]">req/s</span>
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#E6EEF1]/50 border border-white">
                  <span className="text-[10px] font-mono text-[#1D1F23]/60 uppercase block">p99 Latency</span>
                  <span className="text-xl font-extrabold text-[#0F3D4E] font-mono mt-0.5 block">
                    12.4 <span className="text-xs font-normal text-[#1FA6A6]">ms</span>
                  </span>
                </div>
              </div>

              {/* Node Cluster Cards */}
              <div className="space-y-2.5">
                {nodes.map((node, index) => {
                  const isActive = activeNode === index;
                  return (
                    <div
                      key={node.title}
                      onClick={() => setActiveNode(index)}
                      className={`p-3.5 rounded-2xl transition-all duration-300 cursor-pointer border ${
                        isActive
                          ? 'bg-[#0F3D4E] text-white border-[#1FA6A6] shadow-md scale-[1.02]'
                          : 'bg-white text-[#1D1F23] border-[#E6EEF1] hover:border-[#79B8B2]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-[#1FA6A6]' : 'bg-[#79B8B2]'}`} />
                          <span className="text-xs font-bold">{node.title}</span>
                        </div>
                        <div className="flex items-center gap-3 text-[11px] font-mono">
                          <span className={isActive ? 'text-[#79B8B2]' : 'text-gray-500'}>
                            {node.latency}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                            isActive ? 'bg-[#1FA6A6] text-[#0F3D4E]' : 'bg-[#E6EEF1] text-[#0F3D4E]'
                          }`}>
                            {node.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom System Banner */}
              <div className="mt-5 pt-4 border-t border-[#E6EEF1] flex items-center justify-between text-[11px] text-[#1D1F23]/70 font-mono">
                <span>Stack: Go • React • Kubernetes • Postgres</span>
                <span className="text-[#1FA6A6] font-bold">Zero Lock-In</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
