import { Carousel, type CarouselItem } from './Carousel';

/**
 * Altere para `true` para exibir a seção de depoimentos novamente
 * assim que os depoimentos reais forem adicionados.
 */
export const SHOW_TESTIMONIALS = false;

const TESTIMONIALS: CarouselItem[] = [
  {
    id: 'dep-1',
    label: 'Depoimento 01',
  },
  {
    id: 'dep-2',
    label: 'Depoimento 02',
  },
  {
    id: 'dep-3',
    label: 'Depoimento 03',
  },
  {
    id: 'dep-4',
    label: 'Depoimento 04',
  },
  {
    id: 'dep-5',
    label: 'Depoimento 05',
  },
  {
    id: 'dep-6',
    label: 'Depoimento 06',
  },
];

export function TestimonialsSection() {
  if (!SHOW_TESTIMONIALS) {
    return null;
  }

  return (
    <section className="bg-[#FFFFFF] py-16 px-4 md:py-24 overflow-hidden border-b border-[#EBD9BC]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#3B2314] mb-4 tracking-tight text-balance">
            Quem já preparou, conta como foi
          </h2>
          <p className="text-base md:text-lg text-[#6B4F3A]">
            Veja as mensagens de quem colocou as receitas na mesa.
          </p>
        </div>
        <Carousel
          items={TESTIMONIALS}
          aspectClass="aspect-[9/16]"
          cardWidthClass="w-[280px] sm:w-[320px] md:w-[350px]"
          frameSurfaceClass="bg-[#FFF8EC]"
          imageFitClass="object-contain p-2"
          showArrows={false}
          autoPlayMs={3600}
          ratioLabel="9:16"
        />
      </div>
    </section>
  );
}
