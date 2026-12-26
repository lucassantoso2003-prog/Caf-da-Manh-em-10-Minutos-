import { CircleCheck } from 'lucide-react';

interface BonusItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  value: string;
}

const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    tag: 'Bônus 01',
    title: 'Café da Manhã Express',
    subtitle: 'Cafés da manhã rápidos e práticos que te deixam saciada até o almoço',
    value: 'R$ 97,00',
  },
  {
    id: 'bonus-2',
    tag: 'Bônus 02',
    title: 'Calculadora + Cardápios por Objetivo',
    subtitle: 'Descubra quanto você precisa comer e receba cardápios prontos para o seu objetivo',
    value: 'R$ 85,00',
  },
  {
    id: 'bonus-3',
    tag: 'Bônus 03',
    title: 'Lanchinho Saudável Todo Dia',
    subtitle: 'Um lanche gostoso e saudável para cada dia, sem precisar apelar para besteiras',
    value: 'R$ 87,00',
  },
  {
    id: 'bonus-4',
    tag: 'Bônus 04',
    title: 'Receitas Sem Glúten, Sem Lactose e Vegetarianas',
    subtitle: 'Opções deliciosas para quem tem restrições ou quer variar o cardápio',
    value: 'R$ 95,00',
  },
];

export function BonusesSection() {
  return (
    <section className="bg-greige-light py-16 px-4 md:py-20 border-b border-[#1B241E]/[0.08]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B241E] mb-4 tracking-tight text-balance">
            E você ainda leva esses Bônus Exclusivos
          </h2>
          <p className="text-base sm:text-lg text-[#424D45]">
            Adicionando a Super Oferta, você garante presentes incríveis.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-xs sm:max-w-none mx-auto">
          {BONUSES.map((bonus) => (
            <div
              key={bonus.id}
              className="w-full sm:w-[calc(50%-0.75rem)] bg-[#F6F4EF] p-4 sm:p-5 md:p-6 rounded-2xl border border-[#1B241E]/10 shadow-sm relative overflow-hidden group hover:-translate-y-1 hover:border-amber-600/50 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 mb-4 text-xs font-semibold tracking-wider uppercase">
                <span className="text-[#5C6860]">{bonus.tag}</span>
                <span className="text-amber-700 whitespace-nowrap">Hoje é de graça</span>
              </div>

              <div className="aspect-square w-full rounded-2xl bg-[#EAE6DF]/70 border border-[#1B241E]/12 group-hover:border-amber-600/45 relative overflow-hidden mb-4 transition-colors flex flex-col items-center justify-center">
                <span className="text-[#526055] font-semibold text-sm tracking-wider tabular-nums select-none">
                  1:1
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-center text-center mb-4">
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#1B241E] leading-snug">
                  {bonus.title}
                </h3>
                <p className="text-sm text-[#424D45] leading-relaxed mt-2">{bonus.subtitle}</p>
              </div>

              <p className="text-[#68736B] line-through text-xs sm:text-sm mb-4 tabular-nums text-center">
                Vendido separadamente por {bonus.value}
              </p>

              <ul className="space-y-3 mt-auto border-t border-[#1B241E]/10 pt-4">
                <li className="flex items-center justify-center gap-2.5 text-[#2A352D] font-medium">
                  <CircleCheck className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Acesso Imediato</span>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
