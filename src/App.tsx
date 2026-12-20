import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AuthorityBar } from './components/AuthorityBar';
import { ProblemSection } from './components/ProblemSection';
import { GoogleVsSocial } from './components/GoogleVsSocial';
import { ProfileSection } from './components/ProfileSection';
import { MethodSection } from './components/MethodSection';
import { OptimizationChecklist } from './components/OptimizationChecklist';
import { MetricsDashboard } from './components/MetricsDashboard';
import { ProofSection } from './components/ProofSection';
import { AuthoritySection } from './components/AuthoritySection';
import { DifferentiationSection } from './components/DifferentiationSection';
import { TimelineSection } from './components/TimelineSection';
import { PricingSection } from './components/PricingSection';
import { CalculatorSection } from './components/CalculatorSection';
import { FAQSection } from './components/FAQSection';
import { AboutSection } from './components/AboutSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#11114E] text-white overflow-x-hidden">
      {/* 1. Header Navigation */}
      <Header />

      <main>
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. Authority Bar */}
        <AuthorityBar />

        {/* 4. Problem & Diagnosis */}
        <ProblemSection />

        {/* 5. Google vs Social Media Intent */}
        <GoogleVsSocial />

        {/* 6. The Business Profile as an Asset */}
        <ProfileSection />

        {/* 7. Method & Step-by-Step */}
        <MethodSection />

        {/* 8. 16-Point Optimization Checklist */}
        <OptimizationChecklist />

        {/* 9. Metrics Dashboard (with demonstrative disclosure) */}
        <MetricsDashboard />

        {/* 10. Real Proofs & Lightbox Gallery */}
        <ProofSection />

        {/* 11. Specialization & Authority */}
        <AuthoritySection />

        {/* 12. Generalist Agency vs GMB·PRO Specialist */}
        <DifferentiationSection />

        {/* 13. Timeline & Expectations (1 month vs 3 months) */}
        <TimelineSection />

        {/* 14. Offer & Pricing (R$ 490 vs R$ 1.200) */}
        <PricingSection />

        {/* 15. Value & ROI Calculator */}
        <CalculatorSection />

        {/* 16. FAQ & Objections Accordion */}
        <FAQSection />

        {/* 17. About the Specialist */}
        <AboutSection />

        {/* 18. Final High-Contrast Call to Action */}
        <FinalCTA />
      </main>

      {/* 19. Footer */}
      <Footer />

      {/* 20. Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
