import React, { useState, useEffect, lazy, Suspense } from 'react';
import { TopBanner } from './components/TopBanner';
import { Hero } from './components/Hero';
import { WebAppDemo } from './components/WebAppDemo';
import { InteractiveGallery } from './components/InteractiveGallery';
import { BenefitsSection } from './components/BenefitsSection';
import { ComplementaryGuides } from './components/ComplementaryGuides';
import { Testimonials } from './components/Testimonials';
import { OfferSection } from './components/OfferSection';
import { Warranty } from './components/Warranty';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';

const LegalModal = lazy(() =>
  import('./components/LegalModal').then((module) => ({ default: module.LegalModal }))
);

export default function App() {
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | 'contact' | null>(
    null
  );
  const [isWebAppModalOpen, setIsWebAppModalOpen] = useState(false);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);

  // Anti-drag and context menu protection specifically for images and video
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'IMG' ||
        target?.closest('img') ||
        target?.tagName === 'VIDEO' ||
        target?.closest('video')
      ) {
        e.preventDefault();
        return false;
      }
    };

    const handleDragStart = (e: DragEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.tagName === 'IMG' ||
        target?.closest('img') ||
        target?.tagName === 'VIDEO' ||
        target?.closest('video')
      ) {
        e.preventDefault();
        return false;
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  // Scroll to "Oferta" - robustly optimized for mobile, tablets and desktop
  const handleScrollToOffer = () => {
    const offerElement = document.getElementById('oferta');
    if (!offerElement) return;

    const performScroll = (behavior: ScrollBehavior = 'smooth') => {
      const topBanner = document.getElementById('top-announcement-banner');
      const bannerHeight = topBanner ? topBanner.offsetHeight : 0;
      const rect = offerElement.getBoundingClientRect();
      const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
      const targetY = currentScrollY + rect.top - bannerHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior,
      });
    };

    performScroll('smooth');

    const checkpoints = [350, 700, 1100];
    checkpoints.forEach((delay, idx) => {
      setTimeout(() => {
        const topBanner = document.getElementById('top-announcement-banner');
        const bannerHeight = topBanner ? topBanner.offsetHeight : 0;
        const rect = offerElement.getBoundingClientRect();
        const expectedTop = bannerHeight + 12;
        if (Math.abs(rect.top - expectedTop) > 40) {
          performScroll(idx === checkpoints.length - 1 ? 'auto' : 'smooth');
        }
      }, delay);
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#173B4D] font-sans flex flex-col">
      {/* Faixa superior */}
      <TopBanner />

      <main className="flex-1 w-full">
        {/* 1. Hero — Apresentação e promessa principal */}
        <Hero onCtaClick={handleScrollToOffer} />

        {/* 2. Demonstração — Como funciona a plataforma */}
        <WebAppDemo
          onCtaClick={handleScrollToOffer}
          onModalStateChange={setIsWebAppModalOpen}
        />

        {/* 3. Galeria interativa — Imagens organizadas por volume */}
        <InteractiveGallery
          onCtaClick={handleScrollToOffer}
          onModalStateChange={setIsGalleryModalOpen}
        />

        {/* 4. Benefícios — Identificação e solução das dificuldades */}
        <BenefitsSection onCtaClick={handleScrollToOffer} />

        {/* 5. Bônus — Apresentação compacta */}
        <ComplementaryGuides onCtaClick={handleScrollToOffer} />

        {/* 6. Depoimentos — Prova social */}
        <Testimonials />

        {/* 7. Oferta — Apresentação do preço e condições */}
        <OfferSection />

        {/* 8. Garantia — Redução do risco */}
        <Warranty />

        {/* 9. FAQ — Quebra de objeções */}
        <FaqSection onCtaClick={handleScrollToOffer} />
      </main>

      {/* 10. Rodapé */}
      <Footer onOpenLegal={(type) => setLegalModalType(type)} />

      {/* Interactive Modals (Lazy Loaded) */}
      <Suspense fallback={null}>
        {legalModalType && (
          <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
        )}
      </Suspense>
    </div>
  );
}
