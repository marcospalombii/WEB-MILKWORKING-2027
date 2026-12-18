import { useCallback, useMemo, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { DemandantesModal } from './components/modals/DemandantesModal';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ContactoRespaldoSection } from './components/sections/ContactoRespaldoSection';
import { DemandantesSection } from './components/sections/DemandantesSection';
import { DirectorioMetodologiaSection } from './components/sections/DirectorioMetodologiaSection';
import { DisertacionesSection } from './components/sections/DisertacionesSection';
import { EventoSection } from './components/sections/EventoSection';
import { OferentesCarouselSection } from './components/sections/OferentesCarouselSection';
import { ProgramaSection } from './components/sections/ProgramaSection';
import { RespaldoInstitucionalLogosSection } from './components/sections/RespaldoInstitucionalLogosSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import {
  NAV_ITEMS,
  SHOW_AGENDA_SECTION,
  SHOW_DISSERTATIONS_SECTION,
} from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const { progress, isScrolled } = useScrollProgress();
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [isBuyerModalOpen, setIsBuyerModalOpen] = useState(false);

  const handleOpenBuyerRegistration = useCallback(() => {
    setIsBuyerModalOpen(true);
  }, []);

  const handleCloseBuyerRegistration = useCallback(() => {
    setIsBuyerModalOpen(false);
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#0B1F3A]">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#0B1F3A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#7DD3FC]"
      >
        Saltar al contenido principal
      </a>

      <ScrollProgressBar progress={progress} />
      <Navbar activeSection={activeSection} isScrolled={isScrolled} />

      <main id="contenido-principal">
        <HeroSection />
        <OferentesCarouselSection />
        <EventoSection />
        <DemandantesSection
          onOpenBuyerRegistration={handleOpenBuyerRegistration}
        />
        <DirectorioMetodologiaSection />
        {SHOW_AGENDA_SECTION && <ProgramaSection />}
        {SHOW_DISSERTATIONS_SECTION && <DisertacionesSection />}
        <RespaldoInstitucionalLogosSection />
        <ContactoRespaldoSection
          onOpenBuyerRegistration={handleOpenBuyerRegistration}
        />
      </main>

      <Footer />

      <WhatsAppFloatingButton />

      {/* Modal de inscripción exclusivo para compradores */}
      <DemandantesModal
        isOpen={isBuyerModalOpen}
        onClose={handleCloseBuyerRegistration}
      />
    </div>
  );
}
