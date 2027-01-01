import { useEffect } from 'react';

const VTURB_SCRIPT_SRC =
  'https://scripts.converteai.net/93517c72-159c-48de-bc2f-236258075fda/players/6b32ce959bdaa282a6dfad79/v4/player.js';

export function HeroSection() {
  useEffect(() => {
    if (document.querySelector(`script[src="${VTURB_SCRIPT_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = VTURB_SCRIPT_SRC;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  return (
    <section className="bg-[#FFF8EC] py-16 px-4 md:py-24 border-b border-[#EBD9BC]">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-display text-[1.9rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#3B2314] mb-6 tracking-tight leading-[1.15] text-balance">
          <span className="text-[#C2410C]">Café da manhã pronto</span> em até 10 minutos,{' '}
          <span className="text-[#C2410C] underline decoration-[#C2410C]/75 decoration-[3px] underline-offset-[6px]">
            gostoso, proteico e barato
          </span>
        </h1>
        <p className="text-lg md:text-xl text-[#6B4F3A] mb-10 max-w-2xl mx-auto leading-relaxed text-balance">
          200 receitas com ingredientes simples para você parar de pular o café ou comer sempre a
          mesma coisa. Veja como funciona na prática:
        </p>
        <div className="w-full max-w-[400px] aspect-[9/16] mx-auto shadow-xl shadow-[#3B2314]/10 rounded-3xl overflow-hidden border border-[#EBD9BC] bg-black">
          <vturb-smartplayer
            id="vid-6b32ce959bdaa282a6dfad79"
            className="block mx-auto w-full max-w-[400px]"
          >
            <div className="vturb-player-placeholder relative w-full pt-[177.77777777777777%] z-0 bg-black" />
          </vturb-smartplayer>
        </div>
        <div className="mt-8 max-w-[400px] mx-auto">
          <a
            href="#btn-super-oferta"
            onClick={(event) => {
              const target = document.getElementById('btn-super-oferta');
              if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
            className="inline-block bg-[#FFB020] hover:bg-[#F59E0B] text-[#3B2314] font-bold text-base sm:text-lg py-3.5 px-10 rounded-2xl transition-all duration-200 shadow-lg shadow-[#FFB020]/25 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap text-center"
          >
            quero as receitas
          </a>
        </div>
      </div>
    </section>
  );
}
