import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Eye, ChevronLeft, ChevronRight, ZoomIn, X, MapPin, Compass, BookOpen } from 'lucide-react';

interface GalleryPageItem {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  label: string;
  title: string;
  contentSummary: string;
  biblicalContext: string;
  howToUse: string;
}

interface VolumeCategory {
  id: 'vol-1' | 'vol-2' | 'vol-3' | 'vol-4';
  tabLabel: string;
  volumeBadge: string;
  description: string;
  accentColor: string;
  pages: GalleryPageItem[];
}

const VOLUME_CATEGORIES: VolumeCategory[] = [
  {
    id: 'vol-1',
    tabLabel: 'O Mundo da Bíblia',
    volumeBadge: 'Volume 1',
    description:
      'Conheça as cidades, regiões, rios e montanhas que serviram de cenário para os relatos bíblicos.',
    accentColor: '#1B4958',
    pages: [
      {
        id: 'v1-map-tribos',
        src: '/images/volumes/vol-1-map.webp',
        fallbackSrc: 'https://i.imgur.com/xszeYxL.png',
        alt: 'Página 08 do Atlas - As 12 Tribos de Israel',
        label: 'Mapa • As 12 Tribos de Israel',
        title: 'As 12 Tribos de Israel — Distribuição Territorial em Canaã',
        contentSummary:
          'Mapa detalhado mostrando a divisão das terras entre as tribos de Israel ao redor do Rio Jordão, Mar da Galileia e Mar Morto, incluindo notas sobre Levi e José.',
        biblicalContext:
          'A partilha da Terra Prometida descrita em Josué 13–21, contextualizando a herança de cada tribo desde Dã ao norte até Simeão e Judá ao sul.',
        howToUse:
          'Consulte ao ler Josué, Juízes, Samuel e Reis para localizar exatamente onde cada evento, batalha ou ministério profético ocorreu.',
      },
      {
        id: 'v1-mundo-visao',
        src: '/images/marquee/preview-2.webp',
        fallbackSrc: 'https://i.imgur.com/t0qnGer.jpeg',
        alt: 'Página 03 do Atlas - O Mundo Bíblico em uma Visão Geral',
        label: 'Página 03 • O Mundo Bíblico',
        title: 'O Mundo Bíblico em uma Visão — Canaã Entre os Impérios',
        contentSummary:
          'Visão geográfica panorâmica mostrando a terra de Canaã como ponte estratégica entre o Mar Mediterrâneo, o Egito (Rio Nilo), a Síria e a Mesopotâmia.',
        biblicalContext:
          'O cenário territorial de todo o Antigo Testamento — a rota de Abraão (Gn 12), a terra prometida aos patriarcas (Gn 15:18) e a extensão do reino sob Salomão.',
        howToUse:
          'Mapa essencial para situar mares, rios e impérios sempre que iniciar a leitura de qualquer livro histórico ou profético.',
      },
      {
        id: 'v1-desertos',
        src: '/images/marquee/preview-5.webp',
        fallbackSrc: 'https://i.imgur.com/wk0hUnc.jpeg',
        alt: 'Página 07 do Atlas - Desertos e Caminhos nas Escrituras',
        label: 'Página 07 • Desertos e Caminhos',
        title: 'Desertos e Caminhos — Quando o Caminho Passa Pelo Deserto',
        contentSummary:
          'Mapeamento dos desertos de Sur, Parã, Neguebe, Arabá e Judá, conectando o Delta do Nilo à Península do Sinai e Canaã.',
        biblicalContext:
          'Os trajetos de Abraão pelo Neguebe (Gn 12–13), os 40 anos de peregrinação em Êxodo e Números e a fuga de Elias ao Horebe (1Rs 19).',
        howToUse:
          'Ajuda a compreender como a geografia árida e os pontos de água definiam as rotas bíblicas.',
      },
      {
        id: 'v1-jerusalem',
        src: '/images/marquee/preview-7.webp',
        fallbackSrc: 'https://i.imgur.com/akSXN1x.jpeg',
        alt: 'Página 10 do Atlas - Jerusalém, a Cidade Decisiva',
        label: 'Página 10 • Jerusalém',
        title: 'Jerusalém — A Cidade no Centro de Acontecimentos Decisivos',
        contentSummary:
          'Reconstrução visual em perspectiva topográfica de Jerusalém nas colinas de Judá, evidenciando o Monte do Templo, muralhas, Monte das Oliveiras e vales.',
        biblicalContext:
          'Da conquista por Davi (2Sm 5–6) ao Templo de Salomão (1Rs 8), reconstrução com Neemias (Ne 2) e os acontecimentos centrais dos Evangelhos.',
        howToUse:
          'Visualização direta dos relevos, vales e acessos para Belém, Betânia e Jericó.',
      },
      {
        id: 'v1-imperio-persa',
        src: '/images/marquee/preview-8.webp',
        fallbackSrc: 'https://i.imgur.com/ufC1u8q.jpeg',
        alt: 'Página 31 do Atlas - Império Persa e o Retorno dos Exilados',
        label: 'Página 31 • Império Persa',
        title: 'Império Persa — O Retorno dos Exilados e Reconstrução',
        contentSummary:
          'Extensão territorial do Império Persa até o Egito e Ásia Menor, destacando Susa, Persépolis e o trajeto do retorno a Judá sob o decreto de Ciro.',
        biblicalContext:
          'Os livros de 2 Crônicas 36, Esdras, Neemias, Ester e Daniel após os 70 anos na Babilônia.',
        howToUse:
          'Ideal para acompanhar Esdras, Neemias e Ester situando províncias e capitais do império.',
      },
      {
        id: 'v1-grandes-imperios',
        src: '/images/marquee/preview-9.webp',
        fallbackSrc: 'https://i.imgur.com/A3abYP3.jpeg',
        alt: 'Página 34 do Atlas - Os Grandes Impérios da Bíblia',
        label: 'Página 34 • Os Grandes Impérios',
        title: 'Os Grandes Impérios da Bíblia — Linha Cronológica Comparativa',
        contentSummary:
          'Quadro cronológico e geográfico dos 5 grandes impérios ligados às Escrituras: Assíria, Babilônia, Pérsia, Grécia e Roma.',
        biblicalContext:
          'Contextualiza as profecias de Daniel, os exílios de Israel e Judá e o cenário romano do Novo Testamento.',
        howToUse:
          'Síntese rápida para situar em qual império cada profeta ou evento bíblico aconteceu.',
      },
      {
        id: 'v1-linha-tempo',
        src: '/images/marquee/preview-10.webp',
        fallbackSrc: 'https://i.imgur.com/GjLk1yN.jpeg',
        alt: 'Página 36 do Atlas - Linha do Tempo Bíblica da Criação à Igreja Primitiva',
        label: 'Página 36 • Linha do Tempo',
        title: 'Linha do Tempo Bíblica — Da Criação à Igreja Primitiva',
        contentSummary:
          'Infográfico sequencial ilustrado com as 12 grandes eras bíblicas, da Criação e Patriarcas até Jesus e a Igreja Primitiva.',
        biblicalContext:
          'Panorama completo da história da redenção conectando Antigo e Novo Testamento.',
        howToUse:
          'Referência rápida para não se perder na ordem histórica dos livros bíblicos.',
      },
      {
        id: 'v1-cover',
        src: '/images/volumes/vol-1-cover.webp',
        fallbackSrc: 'https://i.imgur.com/oYbpctK.png',
        alt: 'Capa do Volume 1 - O Mundo da Bíblia',
        label: 'Capa • Volume 1',
        title: 'Volume 1 — O Mundo da Bíblia',
        contentSummary:
          'Capa do primeiro volume dedicado à geografia geral, regiões, mares, rios, montanhas e impérios do mundo bíblico.',
        biblicalContext:
          'Base geográfica para compreender o cenário onde se passam os relatos do Antigo e do Novo Testamento.',
        howToUse:
          'Ponto de partida para localizar qualquer região citada durante sua leitura.',
      },
    ],
  },
  {
    id: 'vol-2',
    tabLabel: 'Os Patriarcas',
    volumeBadge: 'Volume 2',
    description:
      'Acompanhe as jornadas de Abraão, Isaque, Jacó e José pelos caminhos da Terra Prometida e do Egito.',
    accentColor: '#8C4827',
    pages: [
      {
        id: 'v2-travessia',
        src: '/images/volumes/vol-2-map.webp',
        fallbackSrc: 'https://i.imgur.com/jBpMsM3.png',
        alt: 'Página 13 do Volume 2 - A Travessia do Mar',
        label: 'Página 13 • A Travessia do Mar',
        title: 'A Travessia do Mar — Da Mudança de Direção ao Deserto de Sur',
        contentSummary:
          'Diagrama geográfico com a sequência de Etã, Pi-Hairote, o acampamento diante do mar, a travessia e a entrada no deserto de Sur.',
        biblicalContext:
          'Relato de Êxodo 14:1–15:22 na saída do Egito após a trajetória de José e os descendentes de Israel.',
        howToUse:
          'Acompanhe passo a passo a sequência descrita no texto bíblico ao estudar o Êxodo.',
      },
      {
        id: 'v2-pagina-interna-1',
        src: 'https://i.imgur.com/zlX0JJf.png',
        fallbackSrc: '/images/volumes/vol-2-map.webp',
        alt: 'Página interna do Volume 2 - Os Patriarcas',
        label: 'Mapa Interno • Volume 2',
        title: 'Jornadas dos Patriarcas — Rotas e Contexto Histórico',
        contentSummary:
          'Página visual ilustrada do Volume 2 apresentando deslocamentos, pontos de parada e referências bíblicas das histórias patriarcais.',
        biblicalContext:
          'Passagens de Gênesis e Êxodo envolvendo Abraão, Isaque, Jacó, José e a formação do povo de Israel.',
        howToUse:
          'Consulte lado a lado com o livro de Gênesis para visualizar distâncias e regiões percorridas.',
      },
      {
        id: 'v2-pagina-interna-2',
        src: 'https://i.imgur.com/kK9to3m.png',
        fallbackSrc: '/images/volumes/vol-2-map.webp',
        alt: 'Segunda página interna do Volume 2 - Os Patriarcas',
        label: 'Prévia • Volume 2',
        title: 'Os Patriarcas — Lugares e Conexões do Relato Bíblico',
        contentSummary:
          'Prancha ilustrativa detalhando cidades, rotas e marcos geográficos ligados às promessas feitas aos patriarcas.',
        biblicalContext:
          'Narrativas fundacionais do Antigo Testamento entre a Mesopotâmia, Canaã e o Egito.',
        howToUse:
          'Ideal para estudos devocionais em Gênesis e preparação de aulas bíblicas.',
      },
      {
        id: 'v2-cover',
        src: '/images/volumes/vol-2-cover.webp',
        fallbackSrc: 'https://i.imgur.com/GCPoAHE.png',
        alt: 'Capa do Volume 2 - Os Patriarcas',
        label: 'Capa • Volume 2',
        title: 'Volume 2 — Os Patriarcas',
        contentSummary:
          'Capa do volume focado em Abraão, Isaque, Jacó, José e a caminhada da promessa até a entrada em Canaã.',
        biblicalContext:
          'Abrange os eventos de Gênesis ao início da formação de Israel.',
        howToUse:
          'Use sempre que estudar as histórias dos patriarcas e a peregrinação de Israel.',
      },
    ],
  },
  {
    id: 'vol-3',
    tabLabel: 'Os Caminhos de Jesus',
    volumeBadge: 'Volume 3',
    description:
      'Explore as cidades, vilarejos e regiões por onde Jesus passou durante o seu ministério nos Evangelhos.',
    accentColor: '#B08830',
    pages: [
      {
        id: 'v3-inicio-ministerio',
        src: '/images/marquee/preview-11.webp',
        fallbackSrc: 'https://i.imgur.com/b9rPMWF.jpeg',
        alt: 'Página 01 do Volume 3 - Os Caminhos de Jesus',
        label: 'Página 01 • Primeiros Passos',
        title: 'Os Caminhos de Jesus — Do Nascimento ao Início do Ministério',
        contentSummary:
          'Mapa sequencial numerado: Belém (nascimento), Egito (fuga), Nazaré (infância), Jerusalém (Templo), Rio Jordão (batismo) e Galileia (início do ministério).',
        biblicalContext:
          'Mateus 2, Lucas 2 e Marcos 1, ligando a profecia do nascimento em Belém à atuação na Galileia.',
        howToUse:
          'Excelente para abrir durante a leitura dos primeiros capítulos dos Evangelhos.',
      },
      {
        id: 'v3-betania-oliveiras',
        src: '/images/volumes/vol-3-map.webp',
        fallbackSrc: 'https://i.imgur.com/MfLDu9A.png',
        alt: 'Página 27 do Volume 3 - Betânia, Betfagé e o Monte das Oliveiras',
        label: 'Página 27 • Monte das Oliveiras',
        title: 'Betânia, Betfagé e o Monte das Oliveiras — Arredores de Jerusalém',
        contentSummary:
          'Mapa topográfico mostrando Jerusalém, o Templo, o Vale do Cedrom, Getsêmani, Betfagé e Betânia com escala real de distância.',
        biblicalContext:
          'Entrada triunfal (Mc 11:1; Lc 19:29–40), ressurreição de Lázaro em Betânia (Jo 11) e momentos finais no Getsêmani.',
        howToUse:
          'Ajuda a visualizar quão próximos ficavam Betânia, Getsêmani e o Templo na última semana do ministério de Jesus.',
      },
      {
        id: 'v3-jerico-jordao',
        src: '/images/marquee/preview-3.webp',
        fallbackSrc: 'https://i.imgur.com/Fxs0fo4.jpeg',
        alt: 'Página 26 do Atlas - Jericó e o Caminho do Jordão',
        label: 'Página 26 • Jericó e Jordão',
        title: 'Jericó e o Caminho do Jordão — Vale, Oásis e Acesso a Jerusalém',
        contentSummary:
          'Mapa topográfico mostrando Jericó, o Rio Jordão, o Mar Morto e a rota íngreme de subida até Jerusalém.',
        biblicalContext:
          'Cura de Bartimeu (Mc 10), encontro com Zaqueu (Lc 19) e cenário da parábola do Bom Samaritano.',
        howToUse:
          'Facilita entender o desnível real da subida de Jericó para Jerusalém nos Evangelhos.',
      },
      {
        id: 'v3-emaus',
        src: '/images/marquee/preview-4.webp',
        fallbackSrc: 'https://i.imgur.com/nRM7kss.jpeg',
        alt: 'Página 33 do Atlas - O Caminho para Emaús',
        label: 'Página 33 • Caminho para Emaús',
        title: 'O Caminho para Emaús — A Aparição no Dia da Ressurreição',
        contentSummary:
          'Mapeamento da rota pelas colinas e vales a oeste de Jerusalém até o vilarejo de Emaús.',
        biblicalContext:
          'O relato de Lucas 24:13–35 no dia da ressurreição, quando Jesus caminha com dois discípulos.',
        howToUse:
          'Ótimo apoio para estudos de Lucas e pregações sobre a ressurreição.',
      },
      {
        id: 'v3-mar-tiberiades',
        src: '/images/marquee/preview-6.webp',
        fallbackSrc: 'https://i.imgur.com/cMrOLht.jpeg',
        alt: 'Página 35 do Atlas - O Mar de Tiberíades após a Ressurreição',
        label: 'Página 35 • Mar de Tiberíades',
        title: 'O Mar de Tiberíades Após a Ressurreição — Galileia',
        contentSummary:
          'Visão detalhada do Mar da Galileia com Cafarnaum, Genesaré, Magdala, Tiberíades e o encontro na praia.',
        biblicalContext:
          'João 21:1–19, quando Jesus aparece aos discípulos na margem e restaura Pedro.',
        howToUse:
          'Consulte ao estudar o Evangelho de João para situar as cidades da Galileia.',
      },
      {
        id: 'v3-cover',
        src: '/images/volumes/vol-3-cover.webp',
        fallbackSrc: 'https://i.imgur.com/CfnIevz.png',
        alt: 'Capa do Volume 3 - Os Caminhos de Jesus',
        label: 'Capa • Volume 3',
        title: 'Volume 3 — Os Caminhos de Jesus',
        contentSummary:
          'Capa do volume dedicado aos trajetos, milagres e ensinos de Jesus da Galileia à Judeia.',
        biblicalContext:
          'Acompanha Mateus, Marcos, Lucas e João em ordem visual clara.',
        howToUse:
          'Mantenha aberto durante a leitura diária dos Evangelhos.',
      },
    ],
  },
  {
    id: 'vol-4',
    tabLabel: 'As Viagens de Paulo',
    volumeBadge: 'Volume 4',
    description:
      'Siga as rotas missionárias de Paulo e entenda como as cidades e igrejas do Novo Testamento se conectavam.',
    accentColor: '#2B5349',
    pages: [
      {
        id: 'v4-roma',
        src: '/images/volumes/vol-4-map.webp',
        fallbackSrc: 'https://i.imgur.com/0zrUyqe.png',
        alt: 'Página 67 do Atlas - Dois Anos em Roma',
        label: 'Página 67 • Dois Anos em Roma',
        title: 'Dois Anos em Roma — Pregando Sem Impedimento Algum (At 28:31)',
        contentSummary:
          'Planta urbana de Roma no século I com o Coliseu, Fórum Romano, Rio Tibre e a moradia alugada de Paulo, além do mapa da expansão no Mediterrâneo.',
        biblicalContext:
          'Encerramento de Atos dos Apóstolos (At 28:30–31) e contexto das cartas da prisão como Efésios, Filipenses e Colossenses.',
        howToUse:
          'Consulte ao estudar o final de Atos e as epístolas escritas em Roma.',
      },
      {
        id: 'v4-cover',
        src: '/images/volumes/vol-4-cover.webp',
        fallbackSrc: 'https://i.imgur.com/j0qZp6v.png',
        alt: 'Capa do Volume 4 - As Viagens de Paulo',
        label: 'Capa • Volume 4',
        title: 'Volume 4 — As Viagens de Paulo',
        contentSummary:
          'Capa do volume que reúne as jornadas missionárias de Paulo por terra e mar até a capital do império.',
        biblicalContext:
          'Acompanha Atos dos Apóstolos e as epístolas paulinas pelo mundo mediterrâneo.',
        howToUse:
          'Consulte para entender como Antioquia, Éfeso, Corinto, Filipos e Roma se ligavam.',
      },
    ],
  },
];

interface InteractiveGalleryProps {
  onCtaClick: () => void;
  onModalStateChange?: (isOpen: boolean) => void;
}

export const InteractiveGallery: React.FC<InteractiveGalleryProps> = ({
  onCtaClick,
  onModalStateChange,
}) => {
  // Inicia com "Os Caminhos de Jesus" selecionado por padrão
  const [activeCategoryId, setActiveCategoryId] = useState<VolumeCategory['id']>('vol-3');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<GalleryPageItem | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const activeCategory =
    VOLUME_CATEGORIES.find((cat) => cat.id === activeCategoryId) || VOLUME_CATEGORIES[2];
  const pages = activeCategory.pages;

  useEffect(() => {
    onModalStateChange?.(Boolean(selectedItem));
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedItem, onModalStateChange]);

  const handleCategoryChange = (catId: VolumeCategory['id']) => {
    setActiveCategoryId(catId);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const scrollToSlide = useCallback(
    (index: number) => {
      const container = trackRef.current;
      if (!container) return;
      const clamped = Math.max(0, Math.min(index, pages.length - 1));
      setActiveIndex(clamped);
      const slideEl = container.children[clamped] as HTMLElement | undefined;
      if (slideEl) {
        container.scrollTo({
          left: slideEl.offsetLeft - container.offsetLeft,
          behavior: 'smooth',
        });
      }
    },
    [pages.length]
  );

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container || container.children.length === 0) return;
    const firstCard = container.children[0] as HTMLElement;
    const step = firstCard.offsetWidth + 16;
    if (step > 0) {
      const idx = Math.round(container.scrollLeft / step);
      setActiveIndex(Math.max(0, Math.min(idx, pages.length - 1)));
    }
  };

  // Navegação no modal por teclado
  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = pages.findIndex((p) => p.id === selectedItem.id);
        setSelectedItem(pages[(idx + 1) % pages.length]);
      } else if (e.key === 'ArrowLeft') {
        const idx = pages.findIndex((p) => p.id === selectedItem.id);
        setSelectedItem(pages[(idx - 1 + pages.length) % pages.length]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, pages]);

  return (
    <section
      id="explore-por-dentro"
      className="bg-[#173A45] px-4 xs:px-5 sm:px-6 py-12 sm:py-18 text-white scroll-mt-6 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#E5C158] border border-white/20">
            <Eye className="h-3.5 w-3.5 text-[#E5C158]" />
            <span>EXPLORE O ATLAS POR DENTRO</span>
          </div>

          <h2 className="mt-3 mx-auto max-w-3xl font-heading text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight text-white text-balance">
            Escolha uma história e descubra{' '}
            <span className="font-migra italic font-normal text-[#E5C158]">
              onde tudo aconteceu.
            </span>
          </h2>

          <p className="mt-2.5 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-[#D1E0E5] text-balance">
            Navegue pelos quatro volumes e amplie os mapas para conhecer os detalhes que você poderá explorar durante seus estudos.
          </p>
        </div>

        {/* 4 Abas / Botões de Categoria (2x2 mobile, horizontal desktop) */}
        <div
          role="tablist"
          aria-label="Volumes do Atlas Bíblico Visual"
          className="mt-7 sm:mt-9 grid grid-cols-2 md:flex md:flex-wrap md:justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto"
        >
          {VOLUME_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category.id)}
                className={`rounded-xl px-3 py-3 sm:px-5 sm:py-3 text-xs sm:text-sm font-bold transition-all cursor-pointer text-center border ${
                  isSelected
                    ? 'bg-[#E5C158] text-[#102A36] border-[#E5C158] shadow-md'
                    : 'bg-white/10 text-white/90 border-white/20 hover:bg-white/15 hover:border-white/35'
                }`}
              >
                {category.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Contexto do Volume Selecionado */}
        <div className="mt-6 mx-auto max-w-2xl rounded-2xl bg-white/10 border border-white/15 px-4 py-3.5 sm:px-6 sm:py-4 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E5C158]">
              {activeCategory.volumeBadge} — {activeCategory.tabLabel}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#D1E0E5] leading-relaxed">
            {activeCategory.description}
          </p>
        </div>

        {/* Carrossel / Grade Deslizável das Páginas do Volume Selecionado */}
        <div className="relative mt-6 sm:mt-8">
          {/* Setas Desktop / Tablet */}
          {pages.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Página anterior do volume"
                className="hidden sm:flex absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#173B4D] shadow-lg border border-[#EAE5DB] transition-all hover:scale-105 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5 stroke-[2.5]" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= pages.length - 1}
                aria-label="Próxima página do volume"
                className="hidden sm:flex absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white text-[#173B4D] shadow-lg border border-[#EAE5DB] transition-all hover:scale-105 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="h-5 w-5 stroke-[2.5]" />
              </button>
            </>
          )}

          {/* Track com snap horizontal */}
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className={`flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2 px-1 ${
              pages.length <= 2 ? 'sm:justify-center' : ''
            }`}
          >
            {pages.map((page) => (
              <div
                key={page.id}
                className="snap-start shrink-0 w-[76%] xs:w-[68%] sm:w-[270px] md:w-[290px]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(page)}
                  aria-label={`Ampliar ${page.title}`}
                  className="w-full h-full flex flex-col rounded-2xl bg-white p-2 border border-white/20 shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-[#E5C158] group cursor-pointer text-left focus:outline-hidden focus:ring-2 focus:ring-[#E5C158]"
                >
                  <div className="relative aspect-[3/4] w-full rounded-xl bg-[#FAF8F5] border border-[#EAE5DB] overflow-hidden flex items-center justify-center">
                    <img
                      src={page.src}
                      alt={page.alt}
                      width={600}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={(e) => {
                        if (page.fallbackSrc && e.currentTarget.src !== page.fallbackSrc) {
                          e.currentTarget.src = page.fallbackSrc;
                        }
                      }}
                      className="w-full h-full object-contain p-1 select-none transition-transform duration-300 group-hover:scale-[1.02]"
                    />

                    <div className="absolute bottom-2 right-2 bg-[#173B4D]/90 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm">
                      <ZoomIn className="h-3 w-3 text-[#E5C158]" />
                      <span>Ampliar</span>
                    </div>
                  </div>

                  <div className="pt-2.5 pb-1 px-1.5">
                    <p className="text-xs font-bold text-[#173B4D] line-clamp-1">
                      {page.label}
                    </p>
                  </div>
                </button>
              </div>
            ))}
          </div>

          {/* Indicador de posição + setas compactas no mobile */}
          {pages.length > 1 && (
            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Slide anterior"
                className="sm:hidden h-8 w-8 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20 disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {pages.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Ir para página ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-5 bg-[#E5C158]' : 'w-2 bg-white/30 hover:bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <span className="text-xs font-medium text-[#D1E0E5] tabular-nums">
                {activeIndex + 1}/{pages.length}
              </span>

              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= pages.length - 1}
                aria-label="Próximo slide"
                className="sm:hidden h-8 w-8 rounded-full bg-white/10 text-white flex items-center justify-center border border-white/20 disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Nota discreta sobre formato */}
        <p className="mt-5 text-center text-xs sm:text-sm text-[#D1E0E5]/85">
          Material visual organizado em PDF para consultar no celular, tablet, computador ou imprimir em A4.
        </p>

        {/* CTA da Seção */}
        <div className="mt-7 sm:mt-9 flex justify-center">
          <button
            type="button"
            onClick={onCtaClick}
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-xl bg-white px-8 sm:px-12 py-4 text-center text-sm font-bold uppercase tracking-[0.1em] text-[#173B4D] transition-colors hover:bg-[#FAF8F5] active:scale-[0.99] shadow-lg cursor-pointer"
          >
            QUERO ACESSAR OS 4 VOLUMES
          </button>
        </div>
      </div>

      {/* Modal Lightbox de Ampliação com Contexto */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl bg-[#0F2833] border border-white/20 shadow-2xl overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Topo do modal */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/15 bg-[#173A45]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5C158]/20 border border-[#E5C158]/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FDE68A]">
                <Eye className="h-3.5 w-3.5 text-[#E5C158]" />
                <span>{activeCategory.volumeBadge}</span>
              </span>

              <div className="flex items-center gap-2">
                {pages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = pages.findIndex((p) => p.id === selectedItem.id);
                        setSelectedItem(pages[(idx - 1 + pages.length) % pages.length]);
                      }}
                      aria-label="Página anterior"
                      className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = pages.findIndex((p) => p.id === selectedItem.id);
                        setSelectedItem(pages[(idx + 1) % pages.length]);
                      }}
                      aria-label="Próxima página"
                      className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/15 cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar ampliação"
                  className="h-8 w-8 rounded-full bg-white/15 hover:bg-rose-500 text-white flex items-center justify-center ml-1 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Corpo rolável */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
              <div className="rounded-2xl bg-white p-2 sm:p-3 flex items-center justify-center">
                <img
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  width={900}
                  height={1200}
                  draggable={false}
                  onError={(e) => {
                    if (selectedItem.fallbackSrc && e.currentTarget.src !== selectedItem.fallbackSrc) {
                      e.currentTarget.src = selectedItem.fallbackSrc;
                    }
                  }}
                  className="w-full max-h-[50vh] sm:max-h-[56vh] object-contain rounded-xl select-none"
                />
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 p-4 sm:p-5 text-left space-y-3">
                <h3
                  id="gallery-modal-title"
                  className="font-heading text-base sm:text-xl font-bold text-white leading-snug"
                >
                  {selectedItem.title}
                </h3>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>O que você encontra</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedItem.contentSummary}
                  </p>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <Compass className="h-3.5 w-3.5" />
                    <span>Contexto bíblico</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedItem.biblicalContext}
                  </p>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-2.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E5C158]">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Como consultar</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#D1E0E5]">
                    {selectedItem.howToUse}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
