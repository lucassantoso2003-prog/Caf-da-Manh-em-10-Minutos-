export function GuaranteeSection() {
  return (
    <section className="bg-[#FFF8EC] py-16 px-4 md:py-24 border-b border-[#EBD9BC]">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div className="relative mb-8 group">
          <div className="w-44 h-44 md:w-52 md:h-52 rounded-full bg-[#FFF8EC] border-2 border-[#FFB020] shadow-xl shadow-[#3B2314]/10 relative overflow-hidden flex flex-col items-center justify-center p-1">
            <img
              src="https://i.imgur.com/eyFNhn1.jpeg"
              alt="Selo Garantia de 7 Dias"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain rounded-full transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold text-[#3B2314] tracking-tight text-balance mb-4">
          Risco Zero: Garantia Incondicional de 7 Dias
        </h2>
        <p className="text-base md:text-lg text-[#6B4F3A] max-w-2xl leading-relaxed text-balance">
          Acesse, escolha uma receita e experimente. Se não gostar, peça o reembolso em até 7 dias
          e devolvemos 100% do valor.
        </p>
      </div>
    </section>
  );
}
