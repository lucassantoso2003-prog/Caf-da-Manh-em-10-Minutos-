import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';

const FAQ_ITEMS = [
  {
    q: 'Como vou receber o acesso ao produto?',
    a: 'Assim que o pagamento for confirmado (PIX ou cartão), você recebe no seu WhatsApp uma mensagem com o acesso ao material.',
  },
  {
    q: 'Quais são as formas de pagamento disponíveis?',
    a: 'Você pode pagar via PIX, com liberação imediata, ou cartão de crédito.',
  },
  {
    q: 'O pagamento é realmente seguro?',
    a: 'Sim. O pagamento é processado pela Zuptos, uma plataforma de pagamentos segura. Seus dados ficam protegidos e não temos acesso às informações do seu cartão.',
  },
  {
    q: 'Por quanto tempo terei acesso ao material?',
    a: 'O acesso é vitalício. Você paga uma única vez e pode consultar o material sempre que quiser, sem mensalidade.',
  },
  {
    q: 'E se eu tiver dúvidas durante o processo?',
    a: 'Você conta com um WhatsApp exclusivo de suporte, informado junto com o seu acesso, para tirar qualquer dúvida.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-greige-light py-16 px-4 md:py-24 border-b border-[#1B241E]/[0.08]">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-center text-[#1B241E] mb-12 tracking-tight text-balance">
          Perguntas Frequentes
        </h2>
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="bg-[#F6F4EF] rounded-2xl border border-[#1B241E]/10 shadow-sm overflow-hidden transition-colors hover:border-[#1B241E]/25"
              >
                <button
                  type="button"
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="font-semibold text-[#1B241E] text-lg pr-4">{item.q}</span>
                  <div className="shrink-0 ml-4">
                    {isOpen ? (
                      <div className="bg-amber-500/20 p-2 rounded-full text-amber-700">
                        <Minus className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="bg-[#1B241E]/[0.06] p-2 rounded-full text-[#5C6860]">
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
                  <div className="px-6 pb-6 text-[#424D45] leading-relaxed">{item.a}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
