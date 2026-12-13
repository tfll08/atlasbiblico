import React from 'react';
import { MapPin, Compass, Clock, BookOpen, Smartphone } from 'lucide-react';

interface BenefitsSectionProps {
  onCtaClick?: () => void;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ onCtaClick }) => {
  const benefits = [
    {
      icon: MapPin,
      title: 'Localize os lugares',
      description:
        'Visualize cidades, regiões, rios e montanhas enquanto lê cada passagem.',
    },
    {
      icon: Compass,
      title: 'Conecte os acontecimentos',
      description:
        'Entenda a distância, a direção e a ordem histórica entre os relatos.',
    },
    {
      icon: Clock,
      title: 'Estude no seu próprio ritmo',
      description:
        'Consulte os temas quando precisar, sem precisar seguir uma ordem rígida.',
    },
    {
      icon: BookOpen,
      title: 'Prepare aulas e mensagens',
      description:
        'Tenha um apoio visual prático para estudar, ensinar e compartilhar a Palavra.',
    },
    {
      icon: Smartphone,
      title: 'Leve seus estudos com você',
      description:
        'Consulte pelo celular, tablet, computador ou imprima as páginas que preferir.',
    },
  ];

  return (
    <section
      id="beneficios"
      className="bg-[#FAF8F5] px-4 xs:px-5 sm:px-6 py-12 sm:py-16 text-[#173B4D] border-b border-[#EAE5DB] scroll-mt-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Cabeçalho */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#C4932F] border border-[#EAE5DB] shadow-2xs">
            MAIS CLAREZA PARA SEUS ESTUDOS
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-[#173B4D] text-balance">
            Já se perdeu entre tantos nomes, lugares e acontecimentos da{' '}
            <span className="font-migra italic font-normal text-[#C85A32]">Bíblia?</span>
          </h2>

          <p className="mt-2.5 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C6E75] text-balance">
            Com o Atlas Bíblico Visual, você tem uma referência para consultar sempre que surgir uma dúvida durante a leitura.
          </p>
        </div>

        {/* Lista Compacta de 5 Benefícios */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isLast = index === benefits.length - 1;
            return (
              <div
                key={benefit.title}
                className={`flex items-start gap-3.5 rounded-xl bg-white border border-[#EAE5DB] p-4 sm:p-5 shadow-2xs ${
                  isLast ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#173B4D] text-[#E5C158] mt-0.5">
                  <Icon className="h-5 w-5 stroke-[2]" />
                </div>
                <div className="text-left">
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#173B4D] leading-snug">
                    {benefit.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#5C6E75]">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Botão para levar diretamente até a oferta */}
        {onCtaClick && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#173B4D] px-8 sm:px-12 py-4 text-center text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#102A36] active:scale-[0.99] shadow-md cursor-pointer"
            >
              QUERO ACESSAR O ATLAS COMPLETO
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
