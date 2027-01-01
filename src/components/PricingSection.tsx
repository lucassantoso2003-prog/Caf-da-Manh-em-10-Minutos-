import { Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const CHECKOUT_BASIC_URL = 'https://app.zuptos.com.br/checkout/f0d077133bdca57b';
const CHECKOUT_SUPER_URL = 'https://app.zuptos.com.br/checkout/3e8cfd8e8f10d1a0';
const CHECKOUT_POPUP_URL = 'https://app.zuptos.com.br/checkout/60e7fb0e66728cf7';

type MockupKey = 'basic-mockup' | 'super-mockup' | 'popup-mockup';

const MOCKUP_IMAGES: Partial<Record<MockupKey, { src: string; alt: string }>> = {
  'basic-mockup': {
    src: 'https://i.imgur.com/1Pxw8w9.jpeg',
    alt: 'Oferta Básica',
  },
  'super-mockup': {
    src: 'https://i.imgur.com/E7kEC2y.jpeg',
    alt: 'Super Oferta',
  },
  'popup-mockup': {
    src: 'https://i.imgur.com/E7kEC2y.jpeg',
    alt: 'Super Oferta por apenas R$ 13,90',
  },
};

function trackEvent(eventName: string, params?: Record<string, string | number>) {
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    if (params) {
      window.fbq('track', eventName, params);
    } else {
      window.fbq('track', eventName);
    }
  }
}

export function PricingSection() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const superCtaRef = useRef<HTMLAnchorElement>(null);
  const hasTrackedViewContent = useRef(false);

  useEffect(() => {
    const target = superCtaRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTrackedViewContent.current) {
            hasTrackedViewContent.current = true;
            trackEvent('ViewContent', {
              content_name: 'Super Oferta',
              content_category: 'Oferta Principal',
              value: 19.9,
              currency: 'BRL',
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.01 },
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, []);

  const renderMockup = (
    key: MockupKey,
    containerClass = 'w-full aspect-[16/9] rounded-2xl bg-[#FFF8EC] border border-[#EBD9BC] relative overflow-hidden mb-6 flex flex-col items-center justify-center group',
  ) => {
    const className = containerClass.replace('cursor-pointer', '');
    const image = MOCKUP_IMAGES[key];
    const labelClass =
      key === 'super-mockup'
        ? 'text-[#FFF6E5]/70 font-semibold text-sm tracking-wider tabular-nums select-none'
        : 'text-[#6B4F3A] font-semibold text-sm tracking-wider tabular-nums select-none';
    return (
      <div className={className}>
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            width={800}
            height={450}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <span className={labelClass}>16:9</span>
        )}
      </div>
    );
  };

  return (
    <section
      id="ofertas"
      className="bg-[#FBE7C3] py-12 px-4 md:py-20 scroll-mt-16 relative border-b border-[#EBD9BC]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#3B2314] mb-3 md:mb-4 tracking-tight text-balance">
            Escolha como quer começar suas manhãs
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#6B4F3A]">
            Pagamento único. Acesso liberado após a confirmação.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-4xl mx-auto items-stretch pt-2">
          {/* Oferta Básica */}
          <div className="flex-1 bg-[#FFFFFF] rounded-[2rem] p-5 sm:p-7 md:p-9 border border-[#EBD9BC] shadow-sm flex flex-col">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#3B2314] mb-1.5 sm:mb-2">
              Oferta Básica
            </h3>
            <p className="text-sm sm:text-base text-[#6B4F3A] mb-3 sm:mb-4">
              Para quem quer só as receitas.
            </p>
            {renderMockup(
              'basic-mockup',
              'w-full aspect-[16/9] rounded-2xl bg-[#FFF8EC] border border-[#EBD9BC] hover:border-[#C2410C]/45 relative overflow-hidden mb-4 sm:mb-6 transition-all duration-200 flex flex-col items-center justify-center group',
            )}
            <div className="mb-4 sm:mb-6 tabular-nums">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#3B2314]">R$ 4,99</span>
              <span className="text-[#6B4F3A] font-medium ml-1">/único</span>
            </div>
            <ul className="space-y-2.5 sm:space-y-3.5 mb-6 sm:mb-8 flex-1 text-sm sm:text-base">
              <li className="flex items-center gap-2.5 sm:gap-3 text-[#3B2314] font-medium">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#C2410C] shrink-0" />
                <span>200 receitas de até 10 minutos</span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3 text-[#3B2314] font-medium">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#C2410C] shrink-0" />
                <span>Acesso vitalício</span>
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3 text-[#6B4F3A]">
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#6B4F3A]/70 shrink-0" />
                <span>Sem os 5 bônus</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                setIsPopupOpen(true);
              }}
              className="w-full bg-[#F1E3CC] hover:bg-[#E7D4B4] text-[#3B2314] border border-[#EBD9BC] font-bold text-base sm:text-lg py-3.5 sm:py-4 rounded-2xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Quero só as receitas
            </button>
          </div>

          {/* Super Oferta */}
          <div
            id="super-oferta"
            className="flex-1 bg-[#3B2314] rounded-[2rem] p-4 pt-5 sm:p-7 md:p-9 shadow-2xl shadow-[#3B2314]/25 relative flex flex-col transform lg:-translate-y-4 border border-[#FFB020] scroll-mt-20"
          >
            <div className="absolute -top-3.5 sm:-top-4 inset-x-0 flex justify-center">
              <span className="bg-[#FFB020] text-[#3B2314] font-bold tracking-wide px-4 sm:px-6 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm uppercase shadow-lg shadow-[#FFB020]/25 whitespace-nowrap">
                Mais completa
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFF6E5] mb-0.5 sm:mb-2">
              Super Oferta
            </h3>
            <p className="text-xs sm:text-base text-[#FFF6E5]/85 mb-2.5 sm:mb-4">
              As 200 receitas e tudo para facilitar sua semana.
            </p>
            {renderMockup(
              'super-mockup',
              'w-full aspect-[16/9] rounded-2xl bg-[#4A2C1A] border border-[#FFB020]/35 hover:border-[#FFB020]/65 relative overflow-hidden mb-3 sm:mb-6 transition-all duration-200 flex flex-col items-center justify-center group',
            )}
            <div className="mb-3 sm:mb-6 tabular-nums">
              <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FFF6E5]">
                R$ 19,90
              </span>
              <span className="text-[#FFF6E5]/80 font-medium ml-1">/único</span>
            </div>
            <ul className="space-y-1.5 sm:space-y-3 mb-4 sm:mb-8 flex-1 text-[13px] sm:text-base">
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>200 receitas de até 10 minutos</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Acesso vitalício</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Bônus 1: Mercado Inteligente</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Bônus 2: Congelou, Tá Pronto</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Bônus 3: Doce Sem Culpa</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Bônus 4: Manhã Low Carb</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-[#FFF6E5] font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-[#FFB020] shrink-0 mt-0.5" />
                <span>Bônus 5: Café de Quem Treina</span>
              </li>
            </ul>
            <a
              id="btn-super-oferta"
              ref={superCtaRef}
              href={CHECKOUT_SUPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent('AddToCart', {
                  content_name: 'Super Oferta',
                  content_category: 'Super Oferta',
                  value: 19.9,
                  currency: 'BRL',
                })
              }
              className="w-full bg-[#FFB020] hover:bg-[#F59E0B] text-[#3B2314] font-bold text-base sm:text-lg py-3 sm:py-4 rounded-2xl transition-colors shadow-lg shadow-[#FFB020]/20 cursor-pointer whitespace-nowrap text-center block"
            >
              Quero a Super Oferta
            </a>
          </div>
        </div>
      </div>

      {/* Smart Upsell Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="absolute inset-0 bg-[#3B2314]/60 backdrop-blur-sm"
            onClick={() => setIsPopupOpen(false)}
          />
          <div className="bg-[#FFFFFF] border border-[#EBD9BC] rounded-3xl p-3.5 sm:p-6 w-full max-w-lg max-h-[94vh] overflow-y-auto relative z-10 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsPopupOpen(false)}
              aria-label="Fechar janela"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[#6B4F3A] hover:text-[#3B2314] transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="text-center mb-2 pt-0.5">
              <span className="inline-block text-[#9A3412] font-bold text-[10px] sm:text-xs tracking-wider uppercase mb-0.5 sm:mb-1">
                ⚡ Oferta Especial Desbloqueada
              </span>
              <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-bold text-[#3B2314] mb-1 tracking-tight leading-tight sm:leading-snug text-balance px-4 sm:px-0">
                Super Oferta por apenas R$ 13,90!
              </h3>
              <p className="text-[#6B4F3A] text-[11px] sm:text-sm mb-2 text-balance leading-snug">
                Leve as 200 receitas e os 5 bônus exclusivos:
              </p>
              {renderMockup(
                'popup-mockup',
                'w-full max-w-[220px] sm:max-w-[285px] mx-auto aspect-[16/9] rounded-xl bg-[#FFF8EC] border border-[#EBD9BC] hover:border-[#C2410C]/45 relative overflow-hidden mb-2 sm:mb-2.5 transition-all duration-200 flex flex-col items-center justify-center group',
              )}
            </div>

            <div className="bg-[#FFF8EC] rounded-xl p-2 sm:p-2.5 mb-2.5 sm:mb-3 border border-[#EBD9BC]">
              <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] sm:text-[13px] font-medium text-[#3B2314] leading-tight">
                <div className="col-span-2 flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5 sm:mt-0" />
                  <span>200 receitas de até 10 minutos + Acesso vitalício</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Bônus 1: Mercado Inteligente</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Bônus 2: Congelou, Tá Pronto</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Bônus 3: Doce Sem Culpa</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5" />
                  <span>Bônus 4: Manhã Low Carb</span>
                </div>
                <div className="col-span-2 flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C2410C] shrink-0 mt-0.5 sm:mt-0" />
                  <span>Bônus 5: Café de Quem Treina</span>
                </div>
              </div>
            </div>

            <div className="space-y-1 sm:space-y-1.5">
              <a
                href={CHECKOUT_POPUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent('AddToCart', {
                    content_name: 'Super Oferta Especial (Pop-up)',
                    content_category: 'Super Oferta',
                    value: 13.9,
                    currency: 'BRL',
                  });
                  setIsPopupOpen(false);
                }}
                className="w-full bg-[#FFB020] hover:bg-[#F59E0B] text-[#3B2314] font-bold text-sm sm:text-base py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-xl transition-all duration-200 shadow-xl shadow-[#FFB020]/20 hover:-translate-y-0.5 cursor-pointer text-center block leading-tight"
              >
                SIM! Quero a Super Oferta por R$ 13,90
              </a>
              <a
                href={CHECKOUT_BASIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent('AddToCart', {
                    content_name: 'Oferta Básica',
                    content_category: 'Oferta Básica',
                    value: 4.99,
                    currency: 'BRL',
                  });
                  setIsPopupOpen(false);
                }}
                className="w-full bg-transparent hover:bg-[#F1E3CC]/60 text-[#6B4F3A] hover:text-[#3B2314] font-medium py-1 sm:py-1.5 px-3 rounded-lg transition-colors cursor-pointer text-[11px] sm:text-xs text-center block"
              >
                Não, obrigado. Quero apenas as receitas por R$ 4,99
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
