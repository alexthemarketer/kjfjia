import React, { useEffect } from 'react';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import MethodSection from './components/MethodSection';
import AudienceSection from './components/AudienceSection';
import TestimonialsSection from './components/TestimonialsSection';
import PricingSection from './components/PricingSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

export default function App() {
  
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden selection:bg-brand-500 selection:text-white">
      <Hero />
      <ProblemSection />
      <SolutionSection />
      <MethodSection />
      <AudienceSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <Footer />
      <StickyCTA />
    </div>
  );
}