import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface ProvaSocialItem {
  src: string;
  alt: string;
}

/**
 * Adicione aqui os prints reais de clientes (de /prova-01.jpg até /prova-10.jpg,
 * salvos na pasta `public/`). Quando houver imagens na lista, apenas elas serão
 * exibidas (sem molduras vazias).
 *
 * Exemplo:
 * const provasSociais: ProvaSocialItem[] = [
 *   { src: '/prova-01.jpg', alt: 'Mensagem de cliente 01' },
 *   { src: '/prova-02.jpg', alt: 'Mensagem de cliente 02' },
 *   // ... até /prova-10.jpg
 * ];
 */
const provasSociais: ProvaSocialItem[] = [];

const PLACEHOLDER_ITEMS: ProvaSocialItem[] = Array.from({ length: 10 }, (_, index) => ({
  src: '',
  alt: `Prova social ${String(index + 1).padStart(2, '0')}`,
}));

export function ProvasSociaisSection() {
  const realItems = provasSociais.slice(0, 10);
  const items = realItems.length > 0 ? realItems : PLACEHOLDER_ITEMS;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<ProvaSocialItem | null>(null);

  const scrollToIndex = useCallback(
    (targetIndex: number) => {
      const total = items.length;
      if (total === 0) return;
      const nextIndex = ((targetIndex % total) + total) % total;
      setActiveIndex(nextIndex);

      const track = trackRef.current;
      if (!track) return;
      const card = track.children[nextIndex] as HTMLElement | undefined;
      if (!card) return;

      const trackRect = track.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const nextScrollLeft =
        track.scrollLeft + (cardRect.left - trackRect.left) - (trackRect.width - cardRect.width) / 2;

      track.scrollTo({
        left: Math.max(0, nextScrollLeft),
        behavior: 'smooth',
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      const el = child as HTMLElement;
      const cardCenter = el.offsetLeft + el.offsetWidth / 2;
      const distance = Math.abs(center - cardCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    if (closestIndex !== activeIndex) {
      setActiveIndex(closestIndex);
    }
  };

  return (
    <section className="bg-[#4A2C1A] py-16 px-4 md:py-24 overflow-hidden border-b border-[#3B2314]/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#FFF8EC] mb-4 tracking-tight text-balance">
            Quem já está usando conta como foi
          </h2>
          <p className="text-base md:text-lg text-[#FBE7C3]">
            Mensagens reais de clientes, enviadas pelo WhatsApp. Deslize para ver.
          </p>
        </div>

        <div className="relative select-none">
          {items.length > 1 && (
            <button
              type="button"
              aria-label="Print anterior"
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="absolute left-1 sm:left-2 md:-left-5 top-[45%] -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#FFFFFF]/95 hover:bg-[#C2410C] text-[#C2410C] hover:text-[#FFF6E5] border border-[#EBD9BC] shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2410C]"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            ref={trackRef}
            onScroll={handleScroll}
            className={`flex items-center gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-6 px-4 sm:px-14 md:px-0 md:mx-14 ${
              items.length < 3 ? 'lg:justify-center' : ''
            }`}
          >
            {items.map((item, index) => (
              <button
                key={`${item.src || item.alt}-${index}`}
                type="button"
                aria-label={item.src ? `Ampliar ${item.alt}` : item.alt}
                onClick={() => {
                  setActiveIndex(index);
                  if (item.src) {
                    setSelectedItem(item);
                  }
                }}
                className={`group/card snap-center lg:snap-start shrink-0 w-[82%] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] aspect-[4/5] bg-[#FFFFFF] rounded-3xl relative overflow-hidden cursor-pointer transition-all duration-300 flex items-center justify-center p-2 shadow-lg shadow-black/20 ${
                  index === activeIndex
                    ? 'border-2 border-[#C2410C]'
                    : 'border border-[#EBD9BC] hover:border-[#C2410C]/70'
                }`}
              >
                {item.src ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    draggable={false}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover/card:scale-[1.02]"
                  />
                ) : (
                  <span className="text-[#6B4F3A] font-semibold text-sm sm:text-base tracking-wider tabular-nums select-none">
                    4:5
                  </span>
                )}
              </button>
            ))}
          </div>

          {items.length > 1 && (
            <button
              type="button"
              aria-label="Próximo print"
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="absolute right-1 sm:right-2 md:-right-5 top-[45%] -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#FFFFFF]/95 hover:bg-[#C2410C] text-[#C2410C] hover:text-[#FFF6E5] border border-[#EBD9BC] shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2410C]"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {items.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4 flex-wrap px-4">
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${item.src || item.alt}-dot-${index}`}
                    type="button"
                    aria-label={`Ir para ${item.alt}`}
                    onClick={() => scrollToIndex(index)}
                    className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-8 bg-[#C2410C]' : 'w-2.5 bg-[#FFF8EC]/30 hover:bg-[#C2410C]/60'
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.alt}
        >
          <div
            className="absolute inset-0 bg-[#3B2314]/85 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          />
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-[#FFFFFF] rounded-3xl p-3 sm:p-4 shadow-2xl border border-[#EBD9BC] flex items-center justify-center">
            <button
              type="button"
              aria-label="Fechar imagem"
              onClick={() => setSelectedItem(null)}
              className="absolute -top-3 -right-3 sm:top-3 sm:right-3 z-20 w-10 h-10 flex items-center justify-center rounded-full bg-[#FFFFFF] hover:bg-[#C2410C] text-[#3B2314] hover:text-[#FFF6E5] border border-[#EBD9BC] shadow-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedItem.src}
              alt={selectedItem.alt}
              className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
