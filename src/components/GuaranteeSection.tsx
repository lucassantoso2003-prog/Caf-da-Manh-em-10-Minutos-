export function GuaranteeSection() {
  return (
    <section className="bg-[#FFF8EC] py-16 px-4 md:py-24 border-b border-[#EBD9BC]">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div className="mb-8 flex justify-center">
          <img
            src="https://i.imgur.com/eyFNhn1.jpeg"
            alt="Selo Garantia de 7 Dias"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-[200px] md:w-[240px] h-auto object-contain block mx-auto"
          />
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
