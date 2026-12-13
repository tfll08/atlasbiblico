import React, { useState } from 'react';
import { FAQ_DATA } from '../data/content';
import { ChevronDown, ArrowRight } from 'lucide-react';

interface FaqSectionProps {
  onCtaClick: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onCtaClick }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-white px-4 xs:px-5 sm:px-6 py-12 sm:py-16 text-[#173B4D] scroll-mt-6">
      <div className="mx-auto max-w-3xl">
        {/* Cabeçalho */}
        <div className="text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight text-[#173B4D] text-balance">
            Dúvidas frequentes
          </h2>
          <p className="mt-2.5 mx-auto max-w-xl text-sm sm:text-base text-[#5C6E75] leading-relaxed">
            Tire suas dúvidas sobre o acesso, conteúdo e formato do Atlas Bíblico Visual.
          </p>
        </div>

        {/* Lista de Perguntas */}
        <div className="mt-8 sm:mt-10 space-y-3">
          {FAQ_DATA.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                id={`faq-item-${item.id}`}
                className="overflow-hidden rounded-2xl bg-[#FAF8F5] border border-[#EAE5DB] shadow-2xs transition-colors text-[#173B4D]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-4 sm:p-5 text-left cursor-pointer transition-colors hover:bg-white"
                >
                  <span className="text-sm sm:text-base font-bold text-[#173B4D] pr-4 leading-snug">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#C4932F] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-3 text-xs sm:text-sm leading-relaxed text-[#5C6E75] border-t border-[#EAE5DB] bg-white">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Final do FAQ -> rola suavemente até a oferta */}
        <div className="mt-8 sm:mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={onCtaClick}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-[#173B4D] px-8 sm:px-12 py-4 text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-white shadow-lg transition-colors hover:bg-[#102A36] active:scale-[0.99] cursor-pointer"
          >
            <span>QUERO ESTUDAR COM O ATLAS</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
};
