import { Carousel, type CarouselItem } from './Carousel';

const TESTIMONIALS: CarouselItem[] = [
  {
    id: 'dep-1',
    label: 'Depoimento 01',
    sublabel: 'Aluna com receitas em prática',
  },
  {
    id: 'dep-2',
    label: 'Depoimento 02',
    sublabel: 'Aluna com receitas em prática',
  },
  {
    id: 'dep-3',
    label: 'Depoimento 03',
    sublabel: 'Aluna com receitas em prática',
  },
  {
    id: 'dep-4',
    label: 'Depoimento 04',
    sublabel: 'Aluna com receitas em prática',
  },
  {
    id: 'dep-5',
    label: 'Depoimento 05',
    sublabel: 'Aluna com receitas em prática',
  },
  {
    id: 'dep-6',
    label: 'Depoimento 06',
    sublabel: 'Aluna com receitas em prática',
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-sage-light py-16 px-4 md:py-24 overflow-hidden border-b border-[#1B241E]/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B241E] mb-4 tracking-tight text-balance">
            O que dizem sobre nós
          </h2>
          <p className="text-base md:text-lg text-[#3D4A40]">
            Veja os resultados e mensagens de quem já colocou as receitas em prática.
          </p>
        </div>
        <Carousel
          items={TESTIMONIALS}
          aspectClass="aspect-[9/16]"
          cardWidthClass="w-[280px] sm:w-[320px] md:w-[350px]"
          frameSurfaceClass="bg-[#F4F7F4]"
          imageFitClass="object-contain p-2"
          showArrows={false}
          autoPlayMs={3600}
          ratioLabel="9:16"
        />
      </div>
    </section>
  );
}
