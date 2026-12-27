export function HeroSection() {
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
        <div className="w-full max-w-[400px] aspect-[9/16] mx-auto shadow-xl shadow-[#3B2314]/10 rounded-3xl overflow-hidden border border-[#EBD9BC] bg-[#FFFFFF] flex items-center justify-center">
          <span className="text-[#6B4F3A] font-semibold text-sm sm:text-base tracking-wider tabular-nums select-none">
            9:16
          </span>
        </div>
      </div>
    </section>
  );
}
