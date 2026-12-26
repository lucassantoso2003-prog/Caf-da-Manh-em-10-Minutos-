export function HeroSection() {
  return (
    <section className="bg-greige-light py-16 px-4 md:py-24 border-b border-[#1B241E]/[0.08]">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="font-display text-[1.9rem] sm:text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold text-[#0F2419] mb-6 tracking-tight leading-[1.15] text-balance">
          <span className="text-[#C93B17]">Organize suas refeições</span>, coma bem e{' '}
          <span className="text-[#C93B17] underline decoration-[#C93B17]/75 decoration-[3px] underline-offset-[6px]">
            chegue mais perto do corpo que você quer
          </span>
        </h1>
        <p className="text-lg md:text-xl text-[#424D45] mb-10 max-w-2xl mx-auto leading-relaxed text-balance">
          veja como o produto funciona na pratica
        </p>
        <div className="w-full max-w-[400px] aspect-[9/16] mx-auto shadow-xl shadow-black/10 rounded-3xl overflow-hidden border border-[#1B241E]/15 bg-[#F4F7F4] flex items-center justify-center">
          <span className="text-[#526055] font-semibold text-sm sm:text-base tracking-wider tabular-nums select-none">
            9:16
          </span>
        </div>
      </div>
    </section>
  );
}
