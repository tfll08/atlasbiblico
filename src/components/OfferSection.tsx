import React, { useState, useEffect } from 'react';
import { ArrowRight, Lock, Check } from 'lucide-react';

interface OfferSectionProps {
  onCtaClick?: () => void;
}

const OFFER_ITEMS = [
  '4 volumes completos do Atlas Bíblico Visual',
  'Mais de 300 páginas visuais organizadas por temas',
  '4 guias visuais complementares',
  'Quiz Bíblico Visual',
  'Acesso pelo navegador com experiência de aplicativo',
  'Downloads em PDF para consultar offline e imprimir',
  'Acesso imediato após a confirmação do pagamento',
  'Acesso vitalício sem mensalidades',
];

export const OfferSection: React.FC<OfferSectionProps> = ({ onCtaClick }) => {
  const BASE_CHECKOUT_URL = 'https://pagamento.projetoreino.com/checkout/212527976:1';
  const [checkoutUrl, setCheckoutUrl] = useState(BASE_CHECKOUT_URL);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      try {
        const url = new URL(BASE_CHECKOUT_URL);
        const searchParams = new URLSearchParams(window.location.search);
        searchParams.forEach((value, key) => {
          url.searchParams.set(key, value);
        });
        setCheckoutUrl(url.toString());
      } catch {
        // Fallback to BASE_CHECKOUT_URL
      }
    }
  }, []);

  return (
    <section
      id="oferta"
      className="relative px-4 xs:px-5 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-10 bg-[#FAF8F5] text-[#173B4D] scroll-mt-6 border-t border-[#EAE5DB] overflow-hidden"
    >
      {/* Elemento sutil de papel quadriculado */}
      <div
        className="absolute inset-0 pointer-events-none text-[#173B4D] opacity-[0.035] z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Cabeçalho */}
        <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#C4932F] border border-[#EAE5DB] shadow-2xs">
          COLEÇÃO DIGITAL COMPLETA
        </span>

        <h2 className="mt-3 mx-auto max-w-2xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-[#173B4D] text-balance">
          Tenha seu Atlas Bíblico sempre ao{' '}
          <span className="font-migra italic font-normal text-[#C85A32]">
            alcance das mãos.
          </span>
        </h2>

        <p className="mt-2.5 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C6E75] text-balance">
          Tudo o que você precisa para visualizar os lugares, acompanhar as jornadas e compreender melhor o contexto das histórias bíblicas.
        </p>

        {/* Card Principal da Oferta */}
        <div className="relative mt-8 sm:mt-10 mx-auto max-w-2xl rounded-3xl bg-white border-2 border-[#EAE5DB] p-5 xs:p-6 sm:p-8 shadow-xl">
          {/* Mockup do Produto */}
          <div className="mb-5 sm:mb-6 w-full flex justify-center">
            <img
              src="/images/offer-bundle.webp"
              alt="Coleção Atlas Bíblico Visual Completo"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                if (e.currentTarget.src !== 'https://i.imgur.com/punOLdB.png') {
                  e.currentTarget.src = 'https://i.imgur.com/punOLdB.png';
                }
              }}
              className="w-full max-w-md h-auto object-contain select-none filter drop-shadow-lg"
            />
          </div>

          {/* Checklist Completo */}
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE5DB] p-4 sm:p-6 text-left">
            <h3 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#C4932F] mb-3.5">
              O que está incluído:
            </h3>

            <ul className="space-y-2.5">
              {OFFER_ITEMS.map((text, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#173B4D] text-[#E5C158]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="text-[#173B4D] font-medium text-xs sm:text-sm leading-snug">
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bloco de Preço */}
          <div className="mt-6 sm:mt-7 flex flex-col items-center justify-center text-center">
            <div className="mb-4 max-w-lg space-y-2 text-xs sm:text-sm leading-relaxed text-[#5C6E75] text-balance">
              <p className="font-semibold text-[#173B4D]/85">
                Uma coleção para acompanhar seus estudos por muitos anos.
              </p>
              <p>
                Consulte os mapas durante seus devocionais, prepare suas aulas, revise acontecimentos e explore novas passagens sempre que desejar.
              </p>
              <p>
                Com um único pagamento, toda essa coleção estará disponível para você.
              </p>
            </div>

            <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#C4932F]">
              Tudo isso por apenas
            </span>

            <div className="mt-1.5 flex items-baseline justify-center gap-1.5 whitespace-nowrap">
              <span className="text-2xl sm:text-3xl font-bold font-migra italic text-[#C4932F] self-end mb-2 sm:mb-3">
                R$
              </span>
              <span className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none text-[#173B4D]">
                45,00
              </span>
            </div>

            <p className="mt-2 text-xs sm:text-sm font-semibold text-[#5C6E75]">
              Pagamento único. Sem mensalidades.
            </p>
          </div>

          {/* CTA Principal */}
          <div className="mt-5 sm:mt-6 flex flex-col items-center">
            {onCtaClick ? (
              <button
                type="button"
                onClick={onCtaClick}
                className="animate-breathe group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 sm:px-10 py-4 sm:py-5 text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-white shadow-lg shadow-green-900/20 transition-colors hover:bg-[#15803D] active:scale-[0.99] cursor-pointer"
              >
                <span>QUERO ACESSAR MEU ATLAS AGORA</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <a
                href={checkoutUrl}
                className="animate-breathe group inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-6 sm:px-10 py-4 sm:py-5 text-sm sm:text-base font-bold uppercase tracking-[0.06em] text-white shadow-lg shadow-green-900/20 transition-colors hover:bg-[#15803D] active:scale-[0.99] cursor-pointer"
              >
                <span>QUERO ACESSAR MEU ATLAS AGORA</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
            )}

            {/* Informações abaixo do botão */}
            <div className="mt-4 space-y-1.5 text-center">
              <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#173B4D]">
                <Lock className="h-3.5 w-3.5 text-[#15803D] shrink-0" />
                <span>Compra segura • Acesso imediato • Garantia de 7 dias</span>
              </p>
              <p className="text-[11px] sm:text-xs text-[#5C6E75] leading-relaxed">
                Após a confirmação do pagamento, você receberá as instruções de acesso no seu e-mail.
              </p>
              <p className="text-[11px] sm:text-xs font-medium text-[#5C6E75]">
                Produto 100% digital. Nenhum material físico será enviado.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
