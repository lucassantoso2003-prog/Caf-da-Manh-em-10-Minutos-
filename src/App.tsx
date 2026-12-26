import { useState } from 'react';
import { BonusesSection } from './components/BonusesSection';
import { FaqSection } from './components/FaqSection';
import { Footer, type LegalModalType } from './components/Footer';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HeroSection } from './components/HeroSection';
import { InsideProductSection } from './components/InsideProductSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TopBar } from './components/TopBar';

export default function App() {
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen bg-greige-light text-[#1B241E] font-sans selection:bg-amber-500/30 selection:text-amber-950">
      <TopBar />
      <HeroSection />
      <InsideProductSection />
      <BonusesSection />
      <TestimonialsSection />
      <PricingSection />
      <GuaranteeSection />
      <FaqSection />
      <Footer activeModal={activeModal} onOpenModal={setActiveModal} />
    </div>
  );
}
