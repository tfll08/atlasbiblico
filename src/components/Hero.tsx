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
          as histórias aconteceram.
        </h1>

        {/* Mockup Principal */}
        <div className="relative mx-auto mt-4 sm:mt-6 w-full max-w-3xl flex flex-col items-center justify-center">
          {/* Selo: Aprovado por leitores da Bíblia */}
          <div
            className="absolute -top-2 right-1 xs:right-3 sm:-top-2 sm:right-6 md:right-10 z-20 -rotate-3 transition-transform duration-300 hover:rotate-0 drop-shadow-lg select-none"
            aria-label="Selo Aprovado por leitores da Bíblia"
          >
            <svg
              viewBox="0 0 200 200"
              className="w-[4.75rem] h-[4.75rem] xs:w-20 xs:h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 drop-shadow-md"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
            >
              <defs>
                <linearGradient id="heroSealGold" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="40%" stopColor="#D8AC4F" />
                  <stop offset="100%" stopColor="#9A6E18" />
                </linearGradient>

                <linearGradient id="heroSealNavy" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1C4556" />
                  <stop offset="100%" stopColor="#102A36" />
                </linearGradient>
              </defs>

              <circle cx="100" cy="100" r="95" fill="#0F2833" stroke="url(#heroSealGold)" strokeWidth="2.5" />
              <circle
                cx="100"
                cy="100"
                r="89"
                fill="none"
                stroke="#E5C158"
                strokeWidth="1.5"
                strokeDasharray="3 3.5"
                opacity="0.9"
              />
              <circle cx="100" cy="100" r="84" fill="url(#heroSealGold)" />
              <circle cx="100" cy="100" r="80" fill="url(#heroSealNavy)" />
              <circle
                cx="100"
                cy="100"
                r="73"
                fill="none"
                stroke="#E5C158"
                strokeWidth="1"
                strokeDasharray="2 3"
                opacity="0.6"
              />

              <g fill="#FDE68A" stroke="#B48222" strokeWidth="0.5">
                <polygon points="66,54 68,48 74,48 69,44 71,38 66,42 61,38 63,44 58,48 64,48" transform="scale(0.85) translate(12, 8)" />
                <polygon points="82,47 84,41 90,41 85,37 87,31 82,35 77,31 79,37 74,41 80,41" transform="scale(0.9) translate(9, 5)" />
                <polygon points="100,43 102.5,36 109,36 103.5,32 106,25 100,29.5 94,25 96.5,32 91,36 97.5,36" transform="translate(0, 10)" />
                <polygon points="118,47 120,41 126,41 121,37 123,31 118,35 113,31 115,37 110,41 116,41" transform="scale(0.9) translate(13, 5)" />
                <polygon points="134,54 136,48 142,48 137,44 139,38 134,42 129,38 131,44 126,48 132,48" transform="scale(0.85) translate(24, 8)" />
              </g>

              <circle cx="100" cy="71" r="12" fill="url(#heroSealGold)" />
              <path
                d="M94.5 71.5 L98.5 75.5 L106 67"
                fill="none"
                stroke="#0F2833"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text
                x="100"
                y="102"
                fill="#FFFFFF"
                fontSize="16.5"
                fontWeight="900"
                letterSpacing="0.14em"
                textAnchor="middle"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                APROVADO
              </text>
              <text
                x="100"
                y="119"
                fill="#FDE68A"
                fontSize="10"
                fontWeight="800"
                letterSpacing="0.16em"
                textAnchor="middle"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                POR LEITORES
              </text>
              <text
                x="100"
                y="136"
                fill="#FFFFFF"
                fontSize="11.5"
                fontWeight="900"
                letterSpacing="0.18em"
                textAnchor="middle"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                DA BÍBLIA
              </text>

              <path id="heroSealBottomArc" d="M 44,130 A 62,62 0 0,0 156,130" fill="none" />
              <text fill="#E5C158" fontSize="7.5" fontWeight="700" letterSpacing="0.22em" opacity="0.95">
                <textPath href="#heroSealBottomArc" startOffset="50%" textAnchor="middle">
                  ★ RECOMENDADO ★
                </textPath>
              </text>
            </svg>
          </div>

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
