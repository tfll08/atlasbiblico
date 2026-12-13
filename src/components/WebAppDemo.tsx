import React, { useRef, useState, useEffect } from 'react';
import { Globe, Smartphone, Download, ShieldCheck, Pause, Play, Maximize2, X } from 'lucide-react';

/**
 * ESPAÇO PREPARADO PARA O VÍDEO REAL DO WEB APP:
 * Quando a gravação em MP4 (15-20s, proporção vertical 9:16) estiver pronta,
 * basta inserir a URL ou o caminho em /public abaixo (ex: '/videos/webapp-demo.mp4').
 * Enquanto estiver como null, exibimos uma imagem real do produto sem player vazio.
 */
export const WEB_APP_DEMO_VIDEO_URL: string | null = null;
export const WEB_APP_DEMO_POSTER = '/video-preview-thumb.jpg';
export const WEB_APP_FALLBACK_IMAGE = '/images/volumes/vol-3-map.webp';

const PLATFORM_BENEFITS = [
  {
    icon: Globe,
    text: 'Acesse diretamente pelo navegador.',
  },
  {
    icon: Smartphone,
    text: 'Adicione à tela inicial do celular.',
  },
  {
    icon: Download,
    text: 'Baixe os materiais para consultar offline.',
  },
  {
    icon: ShieldCheck,
    text: 'Sem mensalidades.',
  },
];

interface WebAppDemoProps {
  onCtaClick?: () => void;
  onModalStateChange?: (isOpen: boolean) => void;
}

export const WebAppDemo: React.FC<WebAppDemoProps> = ({ onCtaClick, onModalStateChange }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const hasVideo = Boolean(WEB_APP_DEMO_VIDEO_URL && WEB_APP_DEMO_VIDEO_URL.trim().length > 0);

  useEffect(() => {
    onModalStateChange?.(isExpanded);
    if (isExpanded) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isExpanded, onModalStateChange]);

  useEffect(() => {
    if (!isExpanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isExpanded]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="veja-como-funciona"
      className="bg-[#FAF8F5] border-y border-[#EAE5DB] px-4 xs:px-5 sm:px-6 py-12 sm:py-16 text-[#173B4D] scroll-mt-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Cabeçalho */}
        <div className="text-center">
          <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#C4932F] border border-[#EAE5DB] shadow-2xs">
            VEJA COMO FUNCIONA
          </span>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-[#173B4D] text-balance">
            Toda a sua coleção bíblica organizada em{' '}
            <span className="font-migra italic font-normal text-[#C85A32]">um só lugar.</span>
          </h2>

          <p className="mt-2.5 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#5C6E75] text-balance">
            Acesse pelo celular, escolha o tema que deseja estudar e consulte os mapas, trajetos e guias enquanto acompanha sua leitura da Bíblia.
          </p>
        </div>

        {/* Layout Smartphone Mockup + Benefícios Compactos */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-10 items-center">
          {/* Mockup de Smartphone */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[248px] xs:max-w-[264px] sm:max-w-[285px] rounded-[2.2rem] bg-[#173B4D] p-2.5 shadow-xl border border-[#102A36]">
              {/* Alto-falante / Notch sutil do celular */}
              <div className="mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/20" aria-hidden="true" />

              {/* Tela interna */}
              <div className="relative overflow-hidden rounded-[1.6rem] bg-white border border-black/10 aspect-[3/4]">
                {hasVideo && WEB_APP_DEMO_VIDEO_URL ? (
                  <>
                    <video
                      ref={videoRef}
                      src={WEB_APP_DEMO_VIDEO_URL}
                      poster={WEB_APP_DEMO_POSTER}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      disablePictureInPicture
                      onContextMenu={(e) => e.preventDefault()}
                      className="w-full h-full object-cover block select-none"
                    />

                    {/* Botão discreto para pausar/retomar */}
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPaused ? 'Retomar demonstração' : 'Pausar demonstração'}
                      className="absolute bottom-2.5 left-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#173B4D]/85 hover:bg-[#173B4D] text-white px-2.5 py-1.5 text-[11px] font-semibold backdrop-blur-xs border border-white/20 shadow-md transition-colors cursor-pointer"
                    >
                      {isPaused ? (
                        <>
                          <Play className="h-3 w-3 fill-white" />
                          <span>Reproduzir</span>
                        </>
                      ) : (
                        <>
                          <Pause className="h-3 w-3" />
                          <span>Pausar</span>
                        </>
                      )}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsExpanded(true)}
                    aria-label="Ampliar prévia visual do Atlas no celular"
                    className="w-full h-full block bg-[#FAF8F5] group cursor-pointer focus:outline-hidden"
                  >
                    <img
                      src={WEB_APP_FALLBACK_IMAGE}
                      alt="Visualização de mapa do Atlas Bíblico Visual no celular"
                      width={750}
                      height={1000}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      onError={(e) => {
                        if (e.currentTarget.src !== WEB_APP_DEMO_POSTER) {
                          e.currentTarget.src = WEB_APP_DEMO_POSTER;
                        }
                      }}
                      className="w-full h-full object-contain p-1 select-none transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                {/* Botão para ampliar */}
                <button
                  type="button"
                  onClick={() => setIsExpanded(true)}
                  aria-label="Ampliar visualização"
                  className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#173B4D]/85 hover:bg-[#173B4D] text-white px-2.5 py-1.5 text-[11px] font-semibold backdrop-blur-xs border border-white/20 shadow-md transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3 text-[#E5C158]" />
                  <span>Ampliar</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4 Benefícios Compactos da Plataforma */}
          <div className="md:col-span-7 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PLATFORM_BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3.5 rounded-xl bg-white border border-[#EAE5DB] p-4 shadow-2xs"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#173B4D] text-[#E5C158]">
                      <Icon className="h-5 w-5 stroke-[2]" />
                    </div>
                    <span className="text-sm font-semibold text-[#173B4D] leading-snug">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="mt-1 text-xs sm:text-sm text-[#5C6E75] leading-relaxed text-center md:text-left">
              Organizado por volumes e temas para você abrir o mapa certo em segundos, sem depender de aplicativos pesados.
            </p>
          </div>
        </div>

        {/* Botão para levar diretamente até a oferta */}
        {onCtaClick && (
          <div className="mt-8 sm:mt-10 flex justify-center">
            <button
              type="button"
              onClick={onCtaClick}
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-[#173B4D] px-8 sm:px-12 py-4 text-center text-sm font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#102A36] active:scale-[0.99] shadow-md cursor-pointer"
            >
              QUERO ESTUDAR COM O ATLAS
            </button>
          </div>
        )}
      </div>

      {/* Modal de Ampliação */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da plataforma"
          onClick={() => setIsExpanded(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#0F2833] border border-white/20 p-3 sm:p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                Visualização no Atlas
              </span>
              <button
                type="button"
                onClick={() => setIsExpanded(false)}
                aria-label="Fechar ampliação"
                className="h-8 w-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-white flex items-center justify-center">
              {hasVideo && WEB_APP_DEMO_VIDEO_URL ? (
                <video
                  src={WEB_APP_DEMO_VIDEO_URL}
                  poster={WEB_APP_DEMO_POSTER}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  controlsList="nodownload"
                  className="w-full max-h-[75vh] object-contain"
                />
              ) : (
                <img
                  src={WEB_APP_FALLBACK_IMAGE}
                  alt="Prévia ampliada de página do Atlas Bíblico Visual"
                  className="w-full max-h-[75vh] object-contain p-2"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
