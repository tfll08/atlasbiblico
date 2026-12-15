import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const AUDIENCE_ITEMS = [
  'quem estuda a Bíblia',
  'professores de EBD',
  'líderes e pregadores',
  'quem prepara aulas e mensagens',
];

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const [audienceIndex, setAudienceIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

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

        {/* Mockup Principal */}
        <div className="relative mx-auto mt-4 sm:mt-6 w-full max-w-3xl flex flex-col items-center justify-center">
          <picture className="w-full max-w-2xl sm:max-w-3xl flex justify-center">
            <source media="(max-width: 640px)" srcSet="/images/hero-bundle-mobile.webp" type="image/webp" />
            <source media="(min-width: 641px)" srcSet="/images/hero-bundle.webp" type="image/webp" />
            <img
              src="/images/hero-bundle.webp"
              alt="Atlas Bíblico Visual em plataforma digital no celular e nos 4 volumes ilustrados"
              width={1200}
              height={900}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                if (e.currentTarget.src !== 'https://i.imgur.com/GqMNX5T.png') {
                  e.currentTarget.src = 'https://i.imgur.com/GqMNX5T.png';
                }
              }}
              className="w-full max-h-[260px] xs:max-h-[290px] sm:max-h-[420px] md:max-h-[460px] h-auto object-contain select-none filter drop-shadow-md"
            />
          </picture>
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
