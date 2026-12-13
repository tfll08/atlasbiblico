import React from 'react';

export const Warranty: React.FC = () => {
  return (
    <section
      id="garantia"
      className="bg-[#FAF8F5] px-4 xs:px-5 sm:px-6 pt-4 sm:pt-6 pb-12 sm:pb-16 text-[#173B4D] border-b border-[#EAE5DB] scroll-mt-6"
    >
      <div className="mx-auto max-w-2xl">
        <div className="relative overflow-hidden flex flex-col sm:flex-row items-center gap-5 sm:gap-7 rounded-2xl bg-white border border-[#EAE5DB] p-6 sm:p-8 shadow-sm text-center sm:text-left">
          <div className="shrink-0 flex items-center justify-center">
            <img
              src="/images/selo-garantia.webp"
              alt="Garantia Incondicional de 7 Dias"
              width={240}
              height={240}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              draggable={false}
              onError={(e) => {
                if (e.currentTarget.src !== 'https://i.imgur.com/Twu6lAt.png') {
                  e.currentTarget.src = 'https://i.imgur.com/Twu6lAt.png';
                }
              }}
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-sm select-none"
            />
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="font-heading text-lg sm:text-xl font-bold tracking-tight text-[#173B4D]">
              Experimente o Atlas por 7 dias com tranquilidade.
            </h2>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C6E75]">
              Acesse os volumes, explore os mapas e utilize os materiais nos seus momentos de estudo. Se dentro de 7 dias após a compra você decidir que o Atlas não é para você, basta solicitar o reembolso dentro do prazo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
