import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'Preciso saber cozinhar?',
    a: 'Não. As receitas têm passo a passo simples, inclusive para iniciantes.',
  },
  {
    q: 'Vou precisar de ingredientes caros?',
    a: 'Não. A base são itens comuns, como ovo, tapioca, frango, queijo e legumes.',
  },
  {
    q: 'Serve para a família toda?',
    a: 'Sim, há opções para vários gostos. Em caso de alergia ou restrição, confira os ingredientes.',
  },
  {
    q: 'Como vou receber?',
    a: 'Após a confirmação do pagamento, você recebe o acesso pelo WhatsApp. O material é em PDF, para ver no celular, no computador ou imprimir.',
  },
  {
    q: 'Quais são as formas de pagamento?',
    a: 'PIX, com liberação imediata, ou cartão de crédito.',
  },
  {
    q: 'O pagamento é seguro?',
    a: 'Sim. Ele é processado pela Zuptos, e não temos acesso aos dados do seu cartão.',
  },
  {
    q: 'Por quanto tempo terei acesso?',
    a: 'O acesso é vitalício. Você paga uma única vez, sem mensalidade.',
  },
  {
    q: 'E se eu tiver dúvidas?',
    a: 'Você recebe um WhatsApp de suporte junto com o acesso.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#FBE7C3] py-16 px-4 md:py-24 border-b border-[#EBD9BC]">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-center text-[#3B2314] mb-12 tracking-tight text-balance">
          Perguntas Frequentes
        </h2>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="bg-[#FFFFFF] rounded-2xl border border-[#EBD9BC] shadow-sm overflow-hidden transition-colors hover:border-[#C2410C]/45"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-semibold text-[#3B2314] text-lg pr-4">{item.q}</span>
                  <div className="shrink-0 ml-4">
                    {isOpen ? (
                      <div className="bg-[#FBE7C3] p-2 rounded-full text-[#C2410C]">
                        <Minus className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="bg-[#F1E3CC] p-2 rounded-full text-[#6B4F3A]">
                        <Plus className="w-5 h-5" />
                      </div>
                    )}
                  </div>
                </button>
                <div
                  className={`transition-all duration-200 ease-out overflow-hidden ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-6 text-[#6B4F3A] leading-relaxed">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
