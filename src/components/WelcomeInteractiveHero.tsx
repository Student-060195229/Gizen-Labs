import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../data/gizenData';
import { 
  MessageSquare, ArrowRight, CheckCircle2, 
  Code2, Monitor, ShieldCheck, Zap, Globe,
  Activity, Sparkles, Lock, Server, Database,
  BarChart3, Terminal, Layers, RefreshCw, Cpu
} from 'lucide-react';
import { Logo } from './Logo';

export const WelcomeInteractiveHero: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'infrastructure' | 'code'>('analytics');
  const [liveRequests, setLiveRequests] = useState<number>(18420);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Live telemetry pulse simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveRequests((prev) => prev + Math.floor(Math.random() * 9) + 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleRefreshMock = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <section className="relative pt-10 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-[#0A1922] text-white">
      {/* Background Ambient Glows & Gradient Mesh */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Soft Radial Ambient Lights */}
        <div className="absolute -top-32 left-1/4 w-[600px] h-[400px] bg-gradient-to-br from-[#1FA6A6]/25 via-[#0F3D4E]/30 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#1FA6A6]/20 via-[#0F3D4E]/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-40 bg-gradient-to-t from-[#F6F7F8] to-transparent opacity-10" />

        {/* Subtle Tech Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1FA6A60d_1px,transparent_1px),linear-gradient(to_bottom,#1FA6A60d_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_70%,transparent_100%)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Welcome Badge, Headline, Description, CTAs, Trust Bar */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start text-left">
            
            {/* 1. Small Welcome Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#1FA6A6]/30 shadow-sm mb-6 text-xs font-medium text-[#F6F7F8]">
              <div className="w-5 h-5 rounded-md overflow-hidden bg-white p-0.5 shrink-0 flex items-center justify-center">
                <Logo className="w-full h-full object-contain" />
              </div>
              <span className="font-semibold tracking-wide text-white">Gizen Labs</span>
              <span className="text-[#1FA6A6]">•</span>
              <span className="text-slate-200">Software Engineering & Web Development</span>
              <span className="relative flex h-2 w-2 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1FA6A6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1FA6A6]"></span>
              </span>
            </div>

            {/* 2. Large Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.12] mb-6 font-heading">
              Membangun Website & <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1FA6A6] via-[#52C5C5] to-[#92E0D3]">
                Aplikasi Web Professional
              </span>{' '}
              untuk Bisnis.
            </h1>

            {/* 3. Short Supporting Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8 font-normal">
              Gizen Labs merancang dan mengembangkan website profil usaha, landing page, aplikasi web kustom, serta dashboard analitik berkinerja tinggi yang cepat, responsif, dan siap mengakselerasi pertumbuhan bisnis Anda.
            </p>

            {/* 4. Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              {/* Primary WhatsApp CTA */}
              <a
                href={COMPANY_DETAILS.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] px-7 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#188B8B] text-white font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-[#1FA6A6]/30 hover:shadow-[#1FA6A6]/50 cursor-pointer hover:scale-[1.02] active:scale-[0.98] group"
              >
                <MessageSquare className="w-4 h-4 text-white fill-white/20 group-hover:scale-110 transition-transform" />
                <span>Konsultasi via WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Secondary "View Services" button */}
              <Link
                to="/services"
                className="min-h-[50px] px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-[#1FA6A6] font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md shadow-sm hover:scale-[1.01]"
              >
                <span>Lihat semua Layanan</span>
                <ArrowRight className="w-4 h-4 text-[#79B8B2]" />
              </Link>
            </div>

            {/* 5. Trust Badges & Value Highlights */}
            <div className="pt-6 border-t border-white/10 w-full grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1FA6A6] shrink-0" />
                <span>0.4s Super Fast Load</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1FA6A6] shrink-0" />
                <span>100% Mobile Responsive</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#1FA6A6] shrink-0" />
                <span>Arsitektur Kode Kustom</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive UI Mockup & Abstract Tech Visuals */}
          <div className="lg:col-span-6 xl:col-span-6 relative mt-10 lg:mt-0 opacity-95 sm:opacity-100 max-w-xl mx-auto lg:max-w-none w-full">
            
            {/* Background Decorative Glow behind Mockup */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#1FA6A6] to-[#0F3D4E] rounded-3xl blur-2xl opacity-30 pointer-events-none" />

            {/* AI Connected Nodes Background Lines (SVG overlay) */}
            <svg className="absolute -inset-10 w-[calc(100%+80px)] h-[calc(100%+80px)] pointer-events-none hidden sm:block opacity-40 z-0" xmlns="http://www.w3.org/2000/svg">
              <path d="M 40 80 Q 200 20 380 100" fill="none" stroke="#1FA6A6" strokeWidth="1.5" strokeDasharray="6 6" />
              <path d="M 100 320 Q 280 400 480 340" fill="none" stroke="#79B8B2" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="200" cy="50" r="4" fill="#1FA6A6" />
              <circle cx="380" cy="100" r="4" fill="#52C5C5" />
              <circle cx="280" cy="380" r="4" fill="#1FA6A6" />
            </svg>

            {/* Main Interactive Website Mockup Frame */}
            <div className="relative z-10 bg-[#0F3D4E]/95 backdrop-blur-2xl border border-[#1FA6A6]/30 shadow-2xl rounded-2xl overflow-hidden transition-all duration-300">
              
              {/* Browser Window Header */}
              <div className="px-4 py-3 bg-[#0B1E28]/90 border-b border-[#1FA6A6]/20 flex items-center justify-between">
                {/* Dots & Security Status */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block" />
                    <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block" />
                  </div>
                  <div className="ml-3 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0A1922] border border-[#1FA6A6]/20 text-[11px] font-mono text-slate-300">
                    <Lock className="w-3 h-3 text-[#1FA6A6]" />
                    <span>https://gizen.web.id/system</span>
                  </div>
                </div>

                {/* Live System Indicator */}
                <div className="flex items-center gap-3">
                  <button 
                    onClick={handleRefreshMock} 
                    title="Refresh Data"
                    className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#1FA6A6]' : ''}`} />
                  </button>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#1FA6A6]/15 border border-[#1FA6A6]/30 text-[10px] font-mono text-[#1FA6A6] font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1FA6A6] animate-pulse" />
                    <span>Live Uptime 99.9%</span>
                  </div>
                </div>
              </div>

              {/* Mockup Interactive Navigation Tabs */}
              <div className="px-4 pt-3 pb-2 bg-[#0E2C38]/80 border-b border-[#1FA6A6]/15 flex items-center gap-2 text-xs overflow-x-auto no-scrollbar">
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'analytics'
                      ? 'bg-[#1FA6A6] text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Analitik Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab('infrastructure')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'infrastructure'
                      ? 'bg-[#1FA6A6] text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Server className="w-3.5 h-3.5" />
                  <span>Infrastruktur Cloud</span>
                </button>

                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer flex items-center gap-2 whitespace-nowrap ${
                    activeTab === 'code'
                      ? 'bg-[#1FA6A6] text-white shadow-sm font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Arsitektur Kode</span>
                </button>
              </div>

              {/* Active Tab Panel Display */}
              <div className="p-4 sm:p-6 min-h-[260px] flex flex-col justify-between">
                
                {/* TAB 1: Dashboard Analytics & Charts */}
                {activeTab === 'analytics' && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* KPI Metrics */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-3 rounded-xl bg-[#0B1E28]/80 border border-[#1FA6A6]/20">
                        <span className="text-[10px] font-mono text-slate-400 block uppercase">Pengunjung Web</span>
                        <div className="text-base sm:text-lg font-extrabold font-mono text-white mt-0.5 flex items-baseline gap-1">
                          <span>24,850</span>
                          <span className="text-[10px] text-[#1FA6A6] font-normal">+18%</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B1E28]/80 border border-[#1FA6A6]/20">
                        <span className="text-[10px] font-mono text-slate-400 block uppercase">Speed Index</span>
                        <div className="text-base sm:text-lg font-extrabold font-mono text-[#1FA6A6] mt-0.5">
                          0.38s
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B1E28]/80 border border-[#1FA6A6]/20">
                        <span className="text-[10px] font-mono text-slate-400 block uppercase">Permintaan API</span>
                        <div className="text-base sm:text-lg font-extrabold font-mono text-white mt-0.5">
                          {liveRequests.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {/* Chart Graphic SVG */}
                    <div className="p-3.5 rounded-xl bg-[#0B1E28]/90 border border-[#1FA6A6]/20 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-slate-300 font-semibold flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-[#1FA6A6]" />
                          <span>Traffic Growth & System Load</span>
                        </span>
                        <span className="text-[10px] font-mono text-[#79B8B2]">24-Hour Monitor</span>
                      </div>

                      {/* Clean Area Chart */}
                      <div className="h-24 w-full relative pt-2">
                        <svg className="w-full h-full overflow-visible" viewBox="0 0 300 60" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#1FA6A6" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="#1FA6A6" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 0 50 Q 40 42, 80 25 T 160 30 T 240 10 T 300 5 L 300 60 L 0 60 Z"
                            fill="url(#chartGradient)"
                          />
                          <path
                            d="M 0 50 Q 40 42, 80 25 T 160 30 T 240 10 T 300 5"
                            fill="none"
                            stroke="#1FA6A6"
                            strokeWidth="2.5"
                          />
                          {/* Pulsing Node Markers */}
                          <circle cx="80" cy="25" r="3.5" fill="#FFFFFF" stroke="#1FA6A6" strokeWidth="2" />
                          <circle cx="240" cy="10" r="3.5" fill="#FFFFFF" stroke="#1FA6A6" strokeWidth="2" />
                          <circle cx="300" cy="5" r="4" fill="#1FA6A6" className="animate-ping" />
                        </svg>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: Cloud Infrastructure & Microservices */}
                {activeTab === 'infrastructure' && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="text-xs font-mono text-slate-300 font-semibold flex items-center gap-2 mb-2">
                      <Layers className="w-4 h-4 text-[#1FA6A6]" />
                      <span>Topology Microservice & Integrasi Sistem</span>
                    </div>

                    <div className="space-y-2 font-mono text-xs">
                      <div className="p-3 rounded-xl bg-[#0B1E28] border border-[#1FA6A6]/30 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Globe className="w-4 h-4 text-[#1FA6A6]" />
                          <div>
                            <div className="text-white font-bold">Edge CDN & DNS Security</div>
                            <div className="text-[10px] text-slate-400">Global SSL • Anti-DDoS</div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">9ms</span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B1E28] border border-[#1FA6A6]/30 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Cpu className="w-4 h-4 text-[#79B8B2]" />
                          <div>
                            <div className="text-white font-bold">API Gateway & App Server</div>
                            <div className="text-[10px] text-slate-400">Auto-Scaling Microservices</div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">14ms</span>
                      </div>

                      <div className="p-3 rounded-xl bg-[#0B1E28] border border-[#1FA6A6]/30 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Database className="w-4 h-4 text-[#1FA6A6]" />
                          <div>
                            <div className="text-white font-bold">Relational Database Storage</div>
                            <div className="text-[10px] text-slate-400">Encrypted Automated Backups</div>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">Encrypted</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: Minimal Code Snippet */}
                {activeTab === 'code' && (
                  <div className="p-4 rounded-xl bg-[#08141C] border border-[#1FA6A6]/30 font-mono text-[11px] leading-relaxed text-slate-300 animate-fadeIn">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-white/10 text-[10px] text-slate-400">
                      <span>gizenApp.config.ts</span>
                      <span className="text-[#1FA6A6]">TypeScript 5.8</span>
                    </div>
                    <pre className="overflow-x-auto text-slate-200">
                      <code>
                        <span className="text-[#79B8B2]">import</span> &#123; createGizenApp &#125; <span className="text-[#79B8B2]">from</span> <span className="text-[#1FA6A6]">'@gizen/core'</span>;{'\n\n'}
                        <span className="text-[#79B8B2]">export const</span> app = <span className="text-[#79B8B2]">await</span> createGizenApp(&#123;{'\n'}
                        {'  '}name: <span className="text-[#1FA6A6]">'Website & Digital System'</span>,{'\n'}
                        {'  '}performance: <span className="text-[#1FA6A6] font-bold">'0.38s Ultra Fast'</span>,{'\n'}
                        {'  '}responsive: <span className="text-emerald-400">true</span>,{'\n'}
                        {'  '}security: <span className="text-[#1FA6A6]">'Enterprise SSL & Protection'</span>,{'\n'}
                        {'  '}architecture: <span className="text-[#1FA6A6]">'React + TypeScript + Tailwind'</span>{'\n'}
                        &#125;);
                      </code>
                    </pre>
                  </div>
                )}

                {/* Bottom Status Banner */}
                <div className="mt-4 pt-3 border-t border-[#1FA6A6]/20 flex items-center justify-between text-[11px] text-slate-300 font-mono">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#1FA6A6]" />
                    <span>Teknologi Modern Terstruktur</span>
                  </div>
                  <span className="text-[#1FA6A6] font-semibold">100% Bebas Lock-In</span>
                </div>

              </div>

            </div>

            {/* Glassmorphism Floating Badge 1 (Top Right) */}
            <div className="absolute -top-6 -right-4 sm:-right-6 z-20 p-3 rounded-2xl bg-[#0B1E28]/90 backdrop-blur-md border border-[#1FA6A6]/40 shadow-xl hidden sm:flex items-center gap-3 animate-float pointer-events-none">
              <div className="w-9 h-9 rounded-xl bg-[#1FA6A6]/20 flex items-center justify-center text-[#1FA6A6] shrink-0 border border-[#1FA6A6]/30">
                <Zap className="w-5 h-5 fill-[#1FA6A6]" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white">0.38s Speed Index</div>
                <div className="text-[10px] text-slate-300 font-mono">Performa Maksimal</div>
              </div>
            </div>

            {/* Glassmorphism Floating Badge 2 (Bottom Left) */}
            <div className="absolute -bottom-6 -left-4 sm:-left-6 z-20 p-3 rounded-2xl bg-[#0B1E28]/90 backdrop-blur-md border border-[#1FA6A6]/40 shadow-xl hidden sm:flex items-center gap-3 animate-float pointer-events-none" style={{ animationDelay: '2s' }}>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white">Standar Keamanan Tinggi</div>
                <div className="text-[10px] text-slate-300 font-mono">Enkripsi & Proteksi SSL</div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
