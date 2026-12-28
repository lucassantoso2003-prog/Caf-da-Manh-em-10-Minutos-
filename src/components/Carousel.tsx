import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface CarouselItem {
  id: string;
  label: string;
  imageUrl?: string;
  sublabel?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  aspectClass?: string;
  cardWidthClass?: string;
  frameSurfaceClass?: string;
  imageFitClass?: string;
  showArrows?: boolean;
  autoPlayMs?: number;
  ratioLabel?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function Carousel({
  items,
  aspectClass = 'aspect-[4/5]',
  cardWidthClass = 'w-[260px] sm:w-[300px] md:w-[330px]',
  frameSurfaceClass = 'bg-[#FFFFFF]',
  imageFitClass = 'object-cover',
  showArrows = true,
  autoPlayMs = 3400,
  ratioLabel,
  imageWidth,
  imageHeight,
}: CarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
    if (isPaused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      scrollToIndex(activeIndex + 1);
    }, autoPlayMs);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, items.length, autoPlayMs, scrollToIndex]);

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
    <div
      className="relative select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {showArrows && (
        <button
          type="button"
          aria-label="Moldura anterior"
          onClick={() => scrollToIndex(activeIndex - 1)}
          className="absolute left-1 sm:left-2 md:-left-5 top-[45%] -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#FFFFFF]/95 hover:bg-[#C2410C] text-[#C2410C] hover:text-[#FFF6E5] border border-[#EBD9BC] shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2410C]"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex items-center gap-5 md:gap-7 overflow-x-auto snap-x snap-mandatory hide-scrollbar py-6 px-8 sm:px-14 md:px-16"
      >
        {items.map((item, index) => (
          <div
            key={item.id}
            onClick={() => scrollToIndex(index)}
            className={`group/card snap-center shrink-0 ${cardWidthClass} ${aspectClass} ${frameSurfaceClass} rounded-3xl relative overflow-hidden cursor-pointer transition-all duration-300 flex items-center justify-center ${
              index === activeIndex
                ? 'border-2 border-[#C2410C] shadow-xl shadow-[#3B2314]/15 scale-[1.02]'
                : 'border border-[#EBD9BC] shadow-md shadow-[#3B2314]/8 opacity-85 hover:opacity-100 hover:border-[#C2410C]/50'
            }`}
          >
            {item.imageUrl ? (
              <img
                src={item.imageUrl}
                alt={item.label}
                width={imageWidth}
                height={imageHeight}
                loading="lazy"
                referrerPolicy="no-referrer"
                draggable={false}
                className={`w-full h-full ${imageFitClass} transition-transform duration-300 group-hover/card:scale-[1.03]`}
              />
            ) : (
              ratioLabel && (
                <span className="text-[#6B4F3A] font-semibold text-sm sm:text-base tracking-wider tabular-nums select-none">
                  {ratioLabel}
                </span>
              )
            )}
          </div>
        ))}
      </div>

      {showArrows && (
        <button
          type="button"
          aria-label="Próxima moldura"
          onClick={() => scrollToIndex(activeIndex + 1)}
          className="absolute right-1 sm:right-2 md:-right-5 top-[45%] -translate-y-1/2 z-20 w-11 h-11 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-[#FFFFFF]/95 hover:bg-[#C2410C] text-[#C2410C] hover:text-[#FFF6E5] border border-[#EBD9BC] shadow-lg backdrop-blur-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C2410C]"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      <div className="flex items-center justify-center gap-2 mt-4 flex-wrap px-4">
        {items.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`Ir para ${item.label}`}
              onClick={() => scrollToIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                isActive ? 'w-8 bg-[#C2410C]' : 'w-2.5 bg-[#3B2314]/20 hover:bg-[#C2410C]/50'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
