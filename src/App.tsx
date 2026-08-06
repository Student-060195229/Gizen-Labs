import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then(m => ({ default: m.AboutPage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then(m => ({ default: m.ServicesPage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then(m => ({ default: m.PortfolioPage })));
const ProcessPage = lazy(() => import('./pages/ProcessPage').then(m => ({ default: m.ProcessPage })));
const WhyUsPage = lazy(() => import('./pages/WhyUsPage').then(m => ({ default: m.WhyUsPage })));
const FaqPage = lazy(() => import('./pages/FaqPage').then(m => ({ default: m.FaqPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then(m => ({ default: m.ContactPage })));

export function App() {
  // Prefetch lazy components during idle time for instantaneous route switching
  React.useEffect(() => {
    if ('requestIdleCallback' in window) {
      (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(() => {
        import('./pages/AboutPage');
        import('./pages/ServicesPage');
        import('./pages/PortfolioPage');
        import('./pages/ProcessPage');
        import('./pages/WhyUsPage');
        import('./pages/FaqPage');
        import('./pages/ContactPage');
      });
    }
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F7FAFB] text-[#17202A] selection:bg-[#1FA6A6] selection:text-white relative">
        {/* Subtle Global Background Image & Grid Overlay */}
        <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.035]">
          <picture>
            <source type="image/webp" srcSet="/site-bg.webp" />
            <img 
              src="/site-bg.jpg" 
              alt="" 
              width={1920}
              height={1080}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="w-full h-full object-cover object-center"
            />
          </picture>
        </div>
        <Navbar />
        
        <main className="flex-grow relative z-10">
          <Suspense fallback={
            <div className="min-h-[50vh] flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-[#1FA6A6] border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/process" element={<ProcessPage />} />
              <Route path="/why-us" element={<WhyUsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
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
