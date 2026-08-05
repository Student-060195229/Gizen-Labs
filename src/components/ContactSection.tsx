import React, { useState } from 'react';
import { IconRenderer } from './IconRenderer';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    clientType: 'Enterprise',
    serviceInterest: 'Software Engineering',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [showInteractiveMap, setShowInteractiveMap] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        organization: '',
        clientType: 'Enterprise',
        serviceInterest: 'Software Engineering',
        message: ''
      });
    }, 4000);
  };

  return (
    <section id="contact" className="py-24 bg-[#E6EEF1]/40 border-t border-[#E6EEF1] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-12 border border-[#E6EEF1] shadow-xl">
            
            <div className="mb-8">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#79B8B2] block mb-2">
                // Direct Advisory Engagement
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F3D4E] font-heading tracking-tight">
                Initiate Strategic Technical Dialogue
              </h2>
              <p className="text-xs sm:text-sm text-[#1D1F23]/70 mt-2 font-sans">
                Speak directly with a Senior Software Architect. We respond to all institutional inquiries within 12 business hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-12 text-center space-y-4 bg-[#F6F7F8] rounded-2xl border border-[#1FA6A6] animate-fadeIn">
                <div className="w-16 h-16 bg-[#1FA6A6]/20 text-[#1FA6A6] rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconRenderer name="CheckCircle2" className="w-10 h-10 text-[#1FA6A6]" />
                </div>
                <h3 className="text-2xl font-bold text-[#0F3D4E] font-heading">Briefing Received</h3>
                <p className="text-xs sm:text-sm text-[#1D1F23]/80 max-w-md mx-auto font-sans">
                  Thank you for contacting Gizen Labs. A Senior Technical Principal will review your briefing and contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Organization / Company *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Global Group"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                      Organization Profile
                    </label>
                    <select
                      value={formData.clientType}
                      onChange={(e) => setFormData({ ...formData, clientType: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                    >
                      <option value="Enterprise">Enterprise</option>
                      <option value="Small & Medium Business">Small & Medium Business</option>
                      <option value="Startup">High-Growth Startup</option>
                      <option value="Government">Government / Public Sector</option>
                      <option value="Organization">Non-Profit / Organization</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                    Primary Solution Area
                  </label>
                  <select
                    value={formData.serviceInterest}
                    onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all"
                  >
                    <option value="Software Engineering">Software Engineering</option>
                    <option value="Digital Transformation">Digital Transformation & Legacy Modernization</option>
                    <option value="Business Intelligence">Business Intelligence & Data Pipelines</option>
                    <option value="Technology Consulting">Technology Consulting & Security Audit</option>
                    <option value="UI/UX & Product Design">UI/UX & Product Design Systems</option>
                    <option value="Emerging Technology Solutions">Emerging Technology & Applied AI</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                    Project Scope & Objectives *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your current tech stack bottlenecks, target delivery timeline, or functional goals..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#F6F7F8] border border-[#E6EEF1] text-sm focus:outline-none focus:border-[#1FA6A6] focus:bg-white transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#0F3D4E] text-white font-bold text-sm tracking-wide hover:bg-[#1FA6A6] transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Transmit Advisory Briefing</span>
                  <IconRenderer name="Send" className="w-4 h-4" />
                </button>

              </form>
            )}

          </div>

          {/* Right Column: Interactive Map & Business Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            {/* Headquarters Card */}
            <div className="bg-[#0F3D4E] text-white p-8 rounded-3xl border border-[#0F3D4E] shadow-xl relative overflow-hidden">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#79B8B2] block mb-2">
                // Global Technology Hub
              </span>
              <h3 className="text-2xl font-extrabold font-heading mb-4">
                Gizen Systems HQ
              </h3>

              <div className="space-y-4 text-xs sm:text-sm text-[#E6EEF1]/85 font-sans">
                <div className="flex items-start gap-3">
                  <IconRenderer name="MapPin" className="w-5 h-5 text-[#1FA6A6] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Enterprise Tech Tower</span>
                    <span>Suite 4400, Financial & Technology Corridor</span>
                    <span className="block text-xs text-[#79B8B2]">Jakarta 12190, Indonesia</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <IconRenderer name="Mail" className="w-5 h-5 text-[#1FA6A6] shrink-0" />
                  <span className="font-mono text-[#1FA6A6]">hello@gizenlabs.com</span>
                </div>

                <div className="flex items-center gap-3">
                  <IconRenderer name="Phone" className="w-5 h-5 text-[#1FA6A6] shrink-0" />
                  <span className="font-mono text-[#E6EEF1]">+62 21 5088 4422 (Advisory Desk)</span>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Placeholder View */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6EEF1] shadow-md relative overflow-hidden flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold uppercase text-[#0F3D4E]">
                  HQ Location Preview
                </span>
                <button
                  onClick={() => setShowInteractiveMap(!showInteractiveMap)}
                  className="text-[10px] font-mono text-[#1FA6A6] hover:underline font-bold"
                >
                  {showInteractiveMap ? 'Show Satellite' : 'Show Standard'}
                </button>
              </div>

              {/* Map Representation */}
              <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-[#0F3D4E] border border-[#E6EEF1] flex items-center justify-center">
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#1FA6A6_1px,transparent_1px)] [background-size:16px_16px]" />
                
                {/* Location Marker Pulsing Node */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-[#1FA6A6]/30 flex items-center justify-center animate-ping absolute" />
                  <div className="w-10 h-10 rounded-full bg-[#0F3D4E] border-2 border-[#1FA6A6] text-[#1FA6A6] flex items-center justify-center shadow-lg relative z-10">
                    <IconRenderer name="MapPin" className="w-5 h-5" />
                  </div>
                  <span className="mt-2 px-3 py-1 rounded-md bg-[#0F3D4E] text-white font-mono text-[10px] font-bold border border-[#1FA6A6] shadow-md">
                    Gizen Systems HQ
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6EEF1] flex items-center justify-between text-[11px] text-[#1D1F23]/70 font-mono">
                <span>Response SLA: &lt; 12 Hours</span>
                <span className="text-[#1FA6A6] font-bold">Mon - Fri, 08:00 - 18:00 UTC+7</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
