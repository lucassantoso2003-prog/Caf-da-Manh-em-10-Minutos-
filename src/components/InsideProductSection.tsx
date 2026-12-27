import { Carousel, type CarouselItem } from './Carousel';

const PRODUCT_PAGES: CarouselItem[] = [
  { id: 'prod-1', label: 'Receita 01' },
  { id: 'prod-2', label: 'Receita 02' },
  { id: 'prod-3', label: 'Receita 03' },
  { id: 'prod-4', label: 'Receita 04' },
  { id: 'prod-5', label: 'Receita 05' },
  { id: 'prod-6', label: 'Receita 06' },
  { id: 'prod-7', label: 'Receita 07' },
  { id: 'prod-8', label: 'Receita 08' },
  { id: 'prod-9', label: 'Receita 09' },
  { id: 'prod-10', label: 'Receita 10' },
];

export function InsideProductSection() {
  return (
    <section className="bg-[#FBE7C3] py-16 px-4 md:py-24 overflow-hidden border-b border-[#EBD9BC]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#3B2314] mb-4 tracking-tight text-balance">
            Veja as Receitas por Dentro
          </h2>
          <p className="text-base md:text-lg text-[#6B4F3A]">
            Omeletes, crepiocas, tapiocas, sanduíches e muito mais. Deslize para conhecer.
          </p>
        </div>
        <Carousel
          items={PRODUCT_PAGES}
          aspectClass="aspect-[540/762]"
          cardWidthClass="w-[260px] sm:w-[300px] md:w-[340px]"
          frameSurfaceClass="bg-[#FFFFFF]"
          autoPlayMs={3400}
          ratioLabel="540:762"
        />
      </div>
    </section>
  );
}
