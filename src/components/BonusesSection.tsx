import { CircleCheck } from 'lucide-react';

interface BonusItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

const BONUSES: BonusItem[] = [
  {
    id: 'bonus-1',
    tag: 'Bônus 01',
    title: 'Mercado Inteligente',
    subtitle: 'Listas de compras semanais para levar só o que você vai usar e evitar desperdício.',
    imageUrl: 'https://i.imgur.com/LO8hcym.jpeg',
  },
  {
    id: 'bonus-2',
    tag: 'Bônus 02',
    title: 'Congelou, Tá Pronto',
    subtitle: '101 cafés da manhã para preparar com antecedência e só aquecer na correria.',
    imageUrl: 'https://i.imgur.com/HJOigmT.jpeg',
  },
  {
    id: 'bonus-3',
    tag: 'Bônus 03',
    title: 'Doce Sem Culpa',
    subtitle: '90 sobremesas sem açúcar adicionado para quando bater aquela vontade.',
    imageUrl: 'https://i.imgur.com/nZDExgv.jpeg',
  },
  {
    id: 'bonus-4',
    tag: 'Bônus 04',
    title: 'Manhã Low Carb',
    subtitle: '60 cafés da manhã com menos carboidrato e muito sabor.',
    imageUrl: 'https://i.imgur.com/bz0BoeV.jpeg',
  },
  {
    id: 'bonus-5',
    tag: 'Bônus 05',
    title: 'Café de Quem Treina',
    subtitle: 'Ideias com mais proteína para antes ou depois do treino.',
    imageUrl: 'https://i.imgur.com/GI8vz3a.jpeg',
  },
];

export function BonusesSection() {
  return (
    <section className="bg-[#FFF8EC] py-16 px-4 md:py-20 border-b border-[#EBD9BC]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#3B2314] mb-4 tracking-tight text-balance">
            Na Super Oferta, você ainda leva 5 bônus
          </h2>
          <p className="text-base sm:text-lg text-[#6B4F3A]">
            Tudo para organizar as compras, adiantar a semana e variar o cardápio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xs sm:max-w-none mx-auto">
          {BONUSES.map((bonus, index) => {
            const isLastFullWidth = index === BONUSES.length - 1;
            return (
              <div
                key={bonus.id}
                className={`w-full ${
                  isLastFullWidth ? 'sm:col-span-2' : ''
                } bg-[#FFFFFF] p-4 sm:p-5 md:p-6 rounded-2xl border border-[#EBD9BC] shadow-sm relative overflow-hidden group hover:-translate-y-1 hover:border-[#C2410C]/50 transition-all duration-200 flex flex-col`}
              >
                <div className="flex items-center justify-between gap-2 mb-4 text-xs font-semibold tracking-wider uppercase">
                  <span className="text-[#6B4F3A]">{bonus.tag}</span>
                  <span className="bg-[#FBE7C3] text-[#9A3412] px-2.5 py-1 rounded-full whitespace-nowrap text-[10px] sm:text-xs">
                    Incluso na Super Oferta
                  </span>
                </div>

                <div
                  className={`aspect-square w-full ${
                    isLastFullWidth ? 'max-w-[600px] mx-auto' : ''
                  } rounded-2xl bg-[#FFF8EC] border border-[#EBD9BC] group-hover:border-[#C2410C]/45 relative overflow-hidden mb-4 transition-colors flex flex-col items-center justify-center`}
                >
                  <img
                    src={bonus.imageUrl}
                    alt={bonus.title}
                    width={600}
                    height={600}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-center text-center mb-4">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#3B2314] leading-snug">
                    {bonus.title}
                  </h3>
                  <p className="text-sm text-[#6B4F3A] leading-relaxed mt-2">{bonus.subtitle}</p>
                </div>

                <ul className="space-y-3 mt-auto border-t border-[#EBD9BC] pt-4">
                  <li className="flex items-center justify-center gap-2.5 text-[#3B2314] font-medium">
                    <CircleCheck className="w-5 h-5 text-[#C2410C] shrink-0" />
                    <span>Acesso Imediato</span>
                  </li>
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
