import { Check, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const CHECKOUT_BASIC_URL = 'https://app.zuptos.com.br/checkout/8b77c75de8dacaff';
const CHECKOUT_SUPER_URL = 'https://app.zuptos.com.br/checkout/353907540d04a82e';
const CHECKOUT_POPUP_URL = 'https://app.zuptos.com.br/checkout/b499db7628743bae';

type MockupKey = 'basic-mockup' | 'super-mockup' | 'popup-mockup';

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
      { threshold: 0.25 },
    );

    observer.observe(target);
    return () => {
      observer.disconnect();
    };
  }, []);

  const renderMockup = (
    key: MockupKey,
    _alt: string,
    containerClass = 'w-full aspect-[16/9] rounded-2xl bg-[#EAE6DF]/70 border border-[#1B241E]/12 relative overflow-hidden mb-6 flex flex-col items-center justify-center group',
  ) => {
    const className = containerClass.replace('cursor-pointer', '');
    const labelClass =
      key === 'super-mockup'
        ? 'text-zinc-400 font-semibold text-sm tracking-wider tabular-nums select-none'
        : 'text-[#526055] font-semibold text-sm tracking-wider tabular-nums select-none';
    return (
      <div className={className}>
        <span className={labelClass}>16:9</span>
      </div>
    );
  };

  return (
    <section
      id="ofertas"
      className="bg-greige-light py-12 px-4 md:py-20 scroll-mt-16 relative border-b border-[#1B241E]/[0.08]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B241E] mb-3 md:mb-4 tracking-tight text-balance">
            Escolha o plano ideal para você
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-[#424D45]">
            Acesso imediato à plataforma e aos conteúdos após a confirmação do pagamento.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-4xl mx-auto items-stretch pt-2">
          {/* Oferta Básica */}
          <div className="flex-1 bg-[#F6F4EF] rounded-[2rem] p-5 sm:p-7 md:p-9 border border-[#1B241E]/12 shadow-sm flex flex-col">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1B241E] mb-1.5 sm:mb-2">
              Oferta Básica
            </h3>
            <p className="text-sm sm:text-base text-[#5C6860] mb-3 sm:mb-4">
              Você recebe apenas o Cardápio Resolvido, sem os bônus.
            </p>
            {renderMockup(
              'basic-mockup',
              'Mockup da Oferta Básica',
              'w-full aspect-[16/9] rounded-2xl bg-[#EAE6DF]/70 border border-[#1B241E]/12 hover:border-amber-600/45 relative overflow-hidden cursor-pointer mb-4 sm:mb-6 transition-all duration-200 flex flex-col items-center justify-center group',
            )}
            <div className="mb-4 sm:mb-6 tabular-nums">
              <span className="text-4xl sm:text-5xl font-extrabold text-[#1B241E]">R$ 4,99</span>
              <span className="text-[#5C6860] font-medium ml-1">/único</span>
            </div>
            <ul className="space-y-2.5 sm:space-y-3.5 mb-6 sm:mb-8 flex-1 text-sm sm:text-base">
              <li className="flex items-center gap-2.5 sm:gap-3 text-[#253028] font-medium">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700 shrink-0" /> Acesso
                vitalício ao Cardápio Resolvido
              </li>
              <li className="flex items-center gap-2.5 sm:gap-3 text-[#6E7870]">
                <X className="w-4 h-4 sm:w-5 sm:h-5 text-[#8A948C] shrink-0" /> Sem acesso aos bônus
              </li>
            </ul>
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                setIsPopupOpen(true);
              }}
              className="w-full bg-[#1B241E]/[0.08] hover:bg-[#1B241E]/[0.14] text-[#1B241E] border border-[#1B241E]/15 font-bold text-base sm:text-lg py-3.5 sm:py-4 rounded-2xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Comprar Básica
            </button>
          </div>

          {/* Super Oferta */}
          <div
            id="super-oferta"
            className="flex-1 bg-[#16221B] rounded-[2rem] p-4 pt-5 sm:p-7 md:p-9 shadow-2xl shadow-black/20 relative flex flex-col transform lg:-translate-y-4 border border-amber-500/60 scroll-mt-20"
          >
            <div className="absolute -top-3.5 sm:-top-4 inset-x-0 flex justify-center">
              <span className="bg-amber-500 text-zinc-950 font-bold tracking-wide px-4 sm:px-6 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm uppercase shadow-lg shadow-amber-500/25 whitespace-nowrap">
                Mais Escolhido
              </span>
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA] mb-0.5 sm:mb-2">
              Super Oferta
            </h3>
            <p className="text-xs sm:text-base text-[#D4D4D8] mb-2.5 sm:mb-4">
              Adicione a Super Oferta e receba bônus especiais!
            </p>
            {renderMockup(
              'super-mockup',
              'Mockup da Super Oferta',
              'w-full aspect-[16/9] rounded-2xl bg-[#0E1611] border border-white/12 hover:border-amber-500/45 relative overflow-hidden cursor-pointer mb-3 sm:mb-6 transition-all duration-200 flex flex-col items-center justify-center group',
            )}
            <div className="mb-3 sm:mb-6 tabular-nums">
              <span className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#FAFAFA]">
                R$ 19,90
              </span>
              <span className="text-zinc-300 font-medium ml-1">/único</span>
            </div>
            <ul className="space-y-1.5 sm:space-y-3 mb-4 sm:mb-8 flex-1 text-[13px] sm:text-base">
              <li className="flex items-start gap-2 sm:gap-3 text-zinc-100 font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Acesso vitalício ao Cardápio Resolvido</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-zinc-100 font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Bônus 1: Café da Manhã Express</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-zinc-100 font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Bônus 2: Calculadora + Cardápios por Objetivo</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-zinc-100 font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Bônus 3: Lanchinho Saudável Todo Dia</span>
              </li>
              <li className="flex items-start gap-2 sm:gap-3 text-zinc-100 font-medium leading-tight sm:leading-snug">
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>Bônus 4: Receitas Sem Glúten, Sem Lactose e Vegetarianas</span>
              </li>
            </ul>
            <a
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
              className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-base sm:text-lg py-3 sm:py-4 rounded-2xl transition-colors shadow-lg shadow-amber-500/20 cursor-pointer whitespace-nowrap text-center block"
            >
              Comprar Super Oferta
            </a>
          </div>
        </div>
      </div>

      {/* Smart Upsell Popup */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsPopupOpen(false)}
          />
          <div className="bg-[#F6F4EF] border border-[#1B241E]/15 rounded-3xl p-3.5 sm:p-6 w-full max-w-lg max-h-[94vh] overflow-y-auto relative z-10 shadow-2xl">
            <button
              type="button"
              onClick={() => setIsPopupOpen(false)}
              aria-label="Fechar janela"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-[#5C6860] hover:text-[#1B241E] transition-colors cursor-pointer p-1"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            <div className="text-center mb-2 pt-0.5">
              <span className="inline-block text-amber-700 font-bold text-[10px] sm:text-xs tracking-wider uppercase mb-0.5 sm:mb-1">
                ⚡ Oferta Especial Desbloqueada
              </span>
              <h3 className="font-display text-lg sm:text-2xl md:text-3xl font-bold text-[#1B241E] mb-1 tracking-tight leading-tight sm:leading-snug text-balance px-4 sm:px-0">
                Super Oferta por apenas R$ 13,90!
              </h3>
              <p className="text-[#424D45] text-[11px] sm:text-sm mb-2 text-balance leading-snug">
                Leve o pacote completo com o Cardápio Resolvido e os 4 bônus exclusivos:
              </p>
              {renderMockup(
                'popup-mockup',
                'Mockup do Pacote Completo por R$ 13,90',
                'w-full max-w-[220px] sm:max-w-[285px] mx-auto aspect-[16/9] rounded-xl bg-[#EAE6DF]/80 border border-[#1B241E]/12 hover:border-amber-600/45 relative overflow-hidden cursor-pointer mb-2 sm:mb-2.5 transition-all duration-200 flex flex-col items-center justify-center group',
              )}
            </div>

            <div className="bg-[#EAE6DF]/85 rounded-xl p-2 sm:p-2.5 mb-2.5 sm:mb-3 border border-amber-600/35">
              <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 text-[11px] sm:text-[13px] font-medium text-[#253028] leading-tight">
                <div className="col-span-2 flex items-start sm:items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0 mt-0.5 sm:mt-0" />
                  <span>Acesso ao Cardápio Resolvido</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Bônus 1: Cafés da manhã que sacia</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Bônus 2: Cardápios automáticos</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Bônus 3: Receitas inclusivas</span>
                </div>
                <div className="flex items-start gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>Bônus 4: SOS delivery</span>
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
                className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm sm:text-base py-2.5 sm:py-3.5 px-3 sm:px-4 rounded-xl transition-all duration-200 shadow-xl shadow-amber-500/20 hover:-translate-y-0.5 cursor-pointer text-center block leading-tight"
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
                className="w-full bg-transparent hover:bg-[#1B241E]/[0.06] text-[#5C6860] hover:text-[#1B241E] font-medium py-1 sm:py-1.5 px-3 rounded-lg transition-colors cursor-pointer text-[11px] sm:text-xs text-center block"
              >
                Não, obrigado. Quero apenas o básico por R$ 4,99
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
