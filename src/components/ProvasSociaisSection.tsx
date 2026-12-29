import { X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface ProvaSocialItem {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Adicione ou remova prints reais de clientes (até 10 imagens).
 * Enquanto houver imagens na lista, apenas elas serão exibidas (sem molduras vazias).
 */
const provasSociais: ProvaSocialItem[] = [
  {
    src: 'https://i.imgur.com/4e5Rucb.jpeg',
    alt: 'Mensagem de cliente 01',
    width: 942,
    height: 1670,
  },
  {
    src: 'https://i.imgur.com/QtAMecJ.jpeg',
    alt: 'Mensagem de cliente 02',
    width: 942,
    height: 1670,
  },
  {
    src: 'https://i.imgur.com/LqL2Gcg.jpeg',
    alt: 'Mensagem de cliente 03',
    width: 942,
    height: 1670,
  },
  {
    src: 'https://i.imgur.com/mTQ7ynx.jpeg',
    alt: 'Mensagem de cliente 04',
    width: 942,
    height: 1670,
  },
  {
    src: 'https://i.imgur.com/FZOYrXc.jpeg',
    alt: 'Mensagem de cliente 05',
    width: 942,
    height: 1670,
  },
  {
    src: 'https://i.imgur.com/xe7Bnrn.jpeg',
    alt: 'Mensagem de cliente 06',
    width: 941,
    height: 1670,
  },
];

const AUTO_PLAY_MS = 2200;

export function ProvasSociaisSection() {
  const items = provasSociais.slice(0, 10);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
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
      const centeredLeft =
        track.scrollLeft + (cardRect.left - trackRect.left) - (trackRect.width - cardRect.width) / 2;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

      track.scrollTo({
        left: Math.min(maxScroll, Math.max(0, centeredLeft)),
        behavior: 'smooth',
      });
    },
    [items.length],
  );

  useEffect(() => {
    if (isPaused || selectedItem || items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const track = trackRef.current;
        const maxScroll = track ? Math.max(0, track.scrollWidth - track.clientWidth) : 0;
        const atEnd = track ? track.scrollLeft >= maxScroll - 8 : false;
        const next = atEnd || prev >= items.length - 1 ? 0 : prev + 1;

        if (track) {
          const card = track.children[next] as HTMLElement | undefined;
          if (card) {
            const trackRect = track.getBoundingClientRect();
            const cardRect = card.getBoundingClientRect();
            const centeredLeft =
              track.scrollLeft +
              (cardRect.left - trackRect.left) -
              (trackRect.width - cardRect.width) / 2;
            track.scrollTo({
              left: next === 0 ? 0 : Math.min(maxScroll, Math.max(0, centeredLeft)),
              behavior: 'smooth',
            });
          }
        }

        return next;
      });
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, selectedItem, items.length]);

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

  if (items.length === 0) {
    return null;
  }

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

        <div
          className="relative select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className={`flex items-center gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-6 px-4 sm:px-6 lg:px-0 ${
              items.length < 3 ? 'lg:justify-center' : ''
            }`}
          >
            {items.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                aria-label={`Ampliar ${item.alt}`}
                onClick={() => {
                  setActiveIndex(index);
                  setSelectedItem(item);
                }}
                className={`group/card snap-center lg:snap-start shrink-0 w-[82%] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)] aspect-[942/1670] bg-[#FFFFFF] rounded-3xl relative overflow-hidden cursor-pointer transition-all duration-300 flex items-center justify-center shadow-lg shadow-black/20 ${
                  index === activeIndex
                    ? 'border-2 border-[#C2410C]'
                    : 'border border-[#EBD9BC] hover:border-[#C2410C]/70'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover/card:scale-[1.02]"
                />
              </button>
            ))}
          </div>

          {items.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-4 flex-wrap px-4">
              {items.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${item.src}-dot-${index}`}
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
              width={selectedItem.width}
              height={selectedItem.height}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[82vh] w-auto h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
