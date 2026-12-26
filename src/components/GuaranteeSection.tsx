export function GuaranteeSection() {
  return (
    <section className="bg-sage-light py-16 px-4 md:py-24 border-b border-[#1B241E]/[0.08]">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div className="relative mb-8 group">
          <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-[#F4F7F4] border-2 border-amber-600/60 shadow-xl shadow-black/10 relative overflow-hidden flex flex-col items-center justify-center">
            <span className="text-[#526055] font-semibold text-sm tracking-wider tabular-nums select-none">
              1:1
            </span>
          </div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1B241E] tracking-tight text-balance">
          Risco Zero: Garantia Incondicional de 7 Dias
        </h2>
      </div>
    </section>
  );
}
