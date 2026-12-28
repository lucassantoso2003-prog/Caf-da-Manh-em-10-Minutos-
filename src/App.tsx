import { useState } from 'react';
import { BonusesSection } from './components/BonusesSection';
import { FaqSection } from './components/FaqSection';
import { Footer, type LegalModalType } from './components/Footer';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeroSection } from './components/HeroSection';
import { InsideProductSection } from './components/InsideProductSection';
import { PricingSection } from './components/PricingSection';
import { ProvasSociaisSection } from './components/ProvasSociaisSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TopBar } from './components/TopBar';

export default function App() {
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#3B2314] font-sans selection:bg-[#FFB020]/30 selection:text-[#3B2314]">
      <TopBar />
      <HeroSection />
      <InsideProductSection />
      <BonusesSection />
      <ProvasSociaisSection />
      <TestimonialsSection />
      <PricingSection />
      <GuaranteeSection />
      <FaqSection />
      <Footer activeModal={activeModal} onOpenModal={setActiveModal} />
    </div>
  );
}
