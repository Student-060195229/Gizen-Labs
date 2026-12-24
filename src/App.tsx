import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

import { HomePage } from './pages/HomePage';

const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage }))
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage }))
);
const WhyUsPage = lazy(() =>
  import('./pages/WhyUsPage').then((m) => ({ default: m.WhyUsPage }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const ConsultationPage = lazy(() =>
  import('./pages/ConsultationPage').then((m) => ({ default: m.ConsultationPage }))
);
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F7FAFB] text-[#17202A] selection:bg-[#1FA6A6] selection:text-white relative">
        {/* Subtle Architectural Grid Backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none z-0 bg-architectural-grid opacity-55"
        />

        <Navbar />

        <main className="flex-1 relative z-10">
          <Suspense
            fallback={
              <div
                aria-label="Memuat halaman"
                aria-busy="true"
                className="min-h-[75vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 space-y-8 animate-pulse"
              >
                <div className="space-y-4 max-w-2xl">
                  <div className="h-3.5 w-36 rounded bg-[#D8E6E8]" />
                  <div className="h-10 w-full rounded-lg bg-[#D8E6E8]/80" />
                  <div className="h-4 w-4/5 rounded bg-[#D8E6E8]/60" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="h-52 rounded-2xl bg-white border border-[#D8E6E8]" />
                  <div className="h-52 rounded-2xl bg-white border border-[#D8E6E8]" />
                  <div className="h-52 rounded-2xl bg-white border border-[#D8E6E8] hidden lg:block" />
                </div>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />

              {/* Primary Information Architecture Routes */}
              <Route path="/solutions" element={<ServicesPage />} />
              <Route path="/case-studies" element={<PortfolioPage />} />
              <Route path="/how-we-work" element={<ProcessPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/konsultasi-proyek" element={<ConsultationPage />} />
              <Route path="/book-consultation" element={<ConsultationPage />} />

              {/* Legacy & Supporting Routes */}
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/why-us" element={<WhyUsPage />} />
              <Route path="/konsultasi" element={<ConsultationPage />} />
              <Route path="/order" element={<ConsultationPage />} />

              {/* Legal Routes */}
              <Route
                path="/privacy-policy"
                element={<LegalPage mode="privacy" />}
              />
              <Route path="/terms" element={<LegalPage mode="terms" />} />

              {/* Fallback Catch-All Route */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <WhatsAppFloatingButton />
      </div>
    </BrowserRouter>
  );
}

export default App;
