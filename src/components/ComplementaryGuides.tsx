import React from 'react';
import { COMPLEMENTARY_GUIDES } from '../data/content';
import { Sparkles, HelpCircle } from 'lucide-react';

interface ComplementaryGuidesProps {
  onCtaClick?: () => void;
}

export const ComplementaryGuides: React.FC<ComplementaryGuidesProps> = ({ onCtaClick }) => {
  return (
    <section
      id="materiais-complementares"
      className="bg-[#173A45] px-4 xs:px-5 sm:px-6 py-12 sm:py-16 text-white scroll-mt-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] border border-white/20">
            <Sparkles className="h-3.5 w-3.5 text-[#E5C158]" />
            <span>CONTEÚDO EXTRA INCLUÍDO</span>
          </div>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-white text-balance">
            E você ainda recebe{' '}
            <span className="font-migra italic font-normal text-[#E5C158]">
              4 guias visuais
            </span>{' '}
            para aprofundar seus estudos.
          </h2>

          <p className="mx-auto mt-2.5 max-w-2xl text-sm sm:text-base text-[#D1E0E5] leading-relaxed text-balance">
            Conheça melhor os personagens, períodos históricos e acontecimentos que ajudam a compreender cada passagem.
          </p>
        </div>

        {/* Grade Compacta: 2 colunas no mobile, 4 no desktop */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {COMPLEMENTARY_GUIDES.map((guide) => (
            <div
              key={guide.id}
              id={`complementary-${guide.id}`}
              className="overflow-hidden rounded-2xl bg-white border border-[#EAE5DB] shadow-md flex flex-col text-[#173B4D]"
            >
              <div className="relative w-full aspect-[1586/992] overflow-hidden border-b border-[#EAE5DB] bg-[#FAF8F5]">
                <img
                  src={guide.imageSrc}
                  srcSet={
                    guide.imageSrcSm
                      ? `${guide.imageSrcSm} 640w, ${guide.imageSrc} 1200w`
                      : undefined
                  }
                  sizes="(max-width: 640px) 48vw, (max-width: 1024px) 45vw, 270px"
                  alt={guide.title}
                  width={1586}
                  height={992}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={(e) => {
                    if (guide.fallbackSrc && e.currentTarget.src !== guide.fallbackSrc) {
                      e.currentTarget.src = guide.fallbackSrc;
                      e.currentTarget.removeAttribute('srcset');
                    }
                  }}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 right-2 rounded-full bg-emerald-700/95 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
                  Incluso
                </span>
              </div>

              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between bg-white text-left">
                <div>
                  <h3 className="font-heading text-xs xs:text-sm sm:text-[0.95rem] font-bold tracking-tight text-[#173B4D] leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-[11px] xs:text-xs sm:text-[0.82rem] leading-relaxed text-[#5C6E75]">
                    {guide.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Destaque Compacto do Quiz Bíblico Visual */}
        <div className="mt-6 sm:mt-8 mx-auto max-w-3xl rounded-2xl bg-white/10 border border-white/20 px-4 sm:px-6 py-3.5 sm:py-4 text-center backdrop-blur-xs">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#E5C158] shrink-0">
              <HelpCircle className="h-4 w-4 shrink-0" />
              <span>+ QUIZ BÍBLICO VISUAL</span>
            </div>
            <span className="hidden sm:inline text-white/30">•</span>
            <p className="text-xs sm:text-sm text-white/95 leading-snug">
              Teste seus conhecimentos e revise aquilo que aprendeu durante seus estudos.
            </p>
          </div>
        </div>

        {/* Botão para levar diretamente até a oferta */}
        {onCtaClick && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white px-8 sm:px-12 py-4 text-center text-sm font-bold uppercase tracking-[0.1em] text-[#173B4D] transition-colors hover:bg-[#FAF8F5] active:scale-[0.99] shadow-lg cursor-pointer"
            >
              QUERO GARANTIR O ATLAS + BÔNUS
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
