import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const AUDIENCE_ITEMS = [
  'quem estuda a Bíblia',
  'professores de EBD',
  'líderes e pregadores',
  'quem prepara aulas e mensagens',
];

const HERO_SLIDES = [
  {
    src: '/images/hero/slide-1.webp',
    srcMobile: '/images/hero/slide-1-mobile.webp',
    fallbackSrc: 'https://i.imgur.com/4v7nZvM.png',
    alt: 'Atlas Bíblico Visual — Visualização dos mapas e conteúdos da coleção',
  },
  {
    src: '/images/hero/slide-2.webp',
    srcMobile: '/images/hero/slide-2-mobile.webp',
    fallbackSrc: 'https://i.imgur.com/F006HuC.png',
    alt: 'Atlas Bíblico Visual — Páginas ilustradas com rotas e acontecimentos bíblicos',
  },
  {
    src: '/images/hero/slide-3.webp',
    srcMobile: '/images/hero/slide-3-mobile.webp',
    fallbackSrc: 'https://i.imgur.com/KGdcYpL.png',
    alt: 'Atlas Bíblico Visual — Detalhes visuais de geografia e história bíblica',
  },
  {
    src: '/images/hero/slide-4.webp',
    srcMobile: '/images/hero/slide-4-mobile.webp',
    fallbackSrc: 'https://i.imgur.com/DijCfIO.png',
    alt: 'Atlas Bíblico Visual — Mapas, cronologias e contextos visuais para estudo',
  },
];

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const [audienceIndex, setAudienceIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let fadeTimeout: ReturnType<typeof setTimeout> | null = null;
    const interval = setInterval(() => {
      setIsFading(true);
      fadeTimeout = setTimeout(() => {
        setAudienceIndex((prev) => (prev + 1) % AUDIENCE_ITEMS.length);
        setIsFading(false);
      }, 350);
    }, 2800);

    return () => {
      clearInterval(interval);
      if (fadeTimeout) clearTimeout(fadeTimeout);
    };
  }, []);

  const pauseTemporarily = useCallback((durationMs = 5000) => {
    setIsPaused(true);
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, durationMs);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Auto-advance carousel every 3.8s unless paused
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    const normalized = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setCurrentSlide(normalized);
    pauseTemporarily(5500);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        goToSlide(currentSlide + 1);
      } else {
        goToSlide(currentSlide - 1);
      }
    } else {
      pauseTemporarily(3500);
    }
    touchStartXRef.current = null;
  };

  return (
    <section id="hero" className="bg-white px-3.5 xs:px-4 sm:px-6 pt-5 sm:pt-10 pb-10 sm:pb-16">
      <div className="mx-auto max-w-5xl text-center">
        {/* Headline Versão C */}
        <h1 className="mx-auto w-full max-w-4xl font-heading text-[1.45rem] xs:text-[1.7rem] sm:text-4xl md:text-[2.75rem] lg:text-[3.1rem] font-bold leading-[1.2] sm:leading-[1.16] tracking-tight text-[#173B4D] text-balance">
          Entenda melhor a Bíblia visualizando{' '}
          <span className="font-migra italic font-normal text-[#C85A32]">
            onde, quando e como
          </span>{' '}
          as histórias aconteceram
        </h1>

        {/* Carrossel Principal */}
        <div
          className="relative mx-auto mt-4 sm:mt-6 w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[430px] md:max-w-[460px] select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          aria-roledescription="carousel"
          aria-label="Galeria de prévias do Atlas Bíblico Visual"
        >
          <div
            className="relative overflow-hidden rounded-2xl border border-[#EAE5DB] bg-[#FAF8F5] shadow-md aspect-square"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex h-full w-full transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {HERO_SLIDES.map((slide, idx) => (
                <div key={slide.src} className="w-full h-full shrink-0">
                  <picture className="w-full h-full block">
                    <source media="(max-width: 640px)" srcSet={slide.srcMobile} type="image/webp" />
                    <source media="(min-width: 641px)" srcSet={slide.src} type="image/webp" />
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      width={960}
                      height={960}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={(e) => {
                        if (e.currentTarget.src !== slide.fallbackSrc) {
                          e.currentTarget.src = slide.fallbackSrc;
                        }
                      }}
                      className="w-full h-full object-contain select-none"
                    />
                  </picture>
                </div>
              ))}
            </div>

            {/* Botão Anterior */}
            <button
              type="button"
              onClick={() => goToSlide(currentSlide - 1)}
              aria-label="Imagem anterior"
              className="absolute left-1.5 sm:left-2 top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/45 hover:bg-white/85 text-[#173B4D]/70 hover:text-[#173B4D] border border-[#173B4D]/10 opacity-75 hover:opacity-100 backdrop-blur-xs transition-all active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2]" />
            </button>

            {/* Botão Próximo */}
            <button
              type="button"
              onClick={() => goToSlide(currentSlide + 1)}
              aria-label="Próxima imagem"
              className="absolute right-1.5 sm:right-2 top-1/2 -translate-y-1/2 z-10 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white/45 hover:bg-white/85 text-[#173B4D]/70 hover:text-[#173B4D] border border-[#173B4D]/10 opacity-75 hover:opacity-100 backdrop-blur-xs transition-all active:scale-95 cursor-pointer"
            >
              <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2]" />
            </button>
          </div>

          {/* Indicadores (Dots) para navegação manual */}
          <div className="mt-3 flex items-center justify-center gap-2" role="tablist" aria-label="Selecionar imagem">
            {HERO_SLIDES.map((_, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver imagem ${idx + 1} de ${HERO_SLIDES.length}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-6 bg-[#173B4D]'
                      : 'w-2 bg-[#173B4D]/25 hover:bg-[#173B4D]/45'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Subheadline */}
        <p className="mx-auto mt-3.5 sm:mt-5 max-w-2xl text-[0.92rem] xs:text-[0.98rem] sm:text-lg leading-relaxed text-[#5C6E75] text-balance">
          Mapas, trajetos, personagens e linhas do tempo reunidos{' '}
          <strong className="font-semibold text-[#173B4D]">
            em uma única plataforma
          </strong>{' '}
          para{' '}
          <strong className="font-semibold text-[#173B4D] underline decoration-[#C85A32]/50 decoration-2 underline-offset-4">
            acompanhar seus momentos de estudo
          </strong>.
        </p>

        {/* CTA Principal */}
        <div className="mt-5 sm:mt-7 flex justify-center">
          <button
            type="button"
            onClick={onCtaClick}
            id="hero-cta-btn"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#173B4D] px-7 sm:px-12 py-4 sm:py-4.5 text-center text-sm sm:text-base font-bold tracking-wide uppercase text-white transition-colors hover:bg-[#102A36] active:scale-[0.99] shadow-lg cursor-pointer"
          >
            QUERO ESTUDAR COM O ATLAS
          </button>
        </div>

        {/* Linha compacta de segurança */}
        <ul
          aria-label="Garantias de acesso"
          className="mt-3.5 sm:mt-4 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-7 gap-y-1.5 text-xs sm:text-sm font-medium text-[#5C6E75]"
        >
          <li className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#15803D] stroke-[2.8] shrink-0" />
            <span>Acesso vitalício e imediato</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#15803D] stroke-[2.8] shrink-0" />
            <span>Pagamento único</span>
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#15803D] stroke-[2.8] shrink-0" />
            <span>Garantia de 7 dias</span>
          </li>
        </ul>

        {/* Linha dinâmica rotativa: Feito para */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center">
          <div className="inline-flex max-w-full items-center justify-center gap-2 px-3.5 xs:px-4 py-2 rounded-full bg-[#FAF8F5] border border-[#EAE5DB] shadow-2xs">
            <span className="text-[11px] xs:text-xs sm:text-sm font-semibold uppercase tracking-wider text-[#5C6E75] shrink-0">
              Feito para
            </span>
            <span className="text-[#C4932F] font-bold select-none text-xs sm:text-sm">→</span>
            <span
              className={`font-migra italic font-bold text-[#173B4D] text-xs xs:text-sm sm:text-base transition-all duration-300 min-w-[155px] xs:min-w-[175px] sm:min-w-[210px] text-left ${
                isFading ? 'opacity-0 -translate-y-0.5' : 'opacity-100 translate-y-0'
              }`}
            >
              {AUDIENCE_ITEMS[audienceIndex]}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
