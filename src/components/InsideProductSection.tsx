import { Carousel, type CarouselItem } from './Carousel';

const PRODUCT_PAGES: CarouselItem[] = [
  { id: 'prod-1', label: 'Página do Livro 01' },
  { id: 'prod-2', label: 'Página do Livro 02' },
  { id: 'prod-3', label: 'Página do Livro 03' },
  { id: 'prod-4', label: 'Página do Livro 04' },
  { id: 'prod-5', label: 'Página do Livro 05' },
  { id: 'prod-6', label: 'Página do Livro 06' },
  { id: 'prod-7', label: 'Página do Livro 07' },
  { id: 'prod-8', label: 'Página do Livro 08' },
  { id: 'prod-9', label: 'Página do Livro 09' },
  { id: 'prod-10', label: 'Página do Livro 10' },
];

export function InsideProductSection() {
  return (
    <section className="bg-sage-light py-16 px-4 md:py-24 overflow-hidden border-b border-[#1B241E]/[0.08]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#1B241E] mb-4 tracking-tight text-balance">
            Conheça o Produto por Dentro
          </h2>
          <p className="text-base md:text-lg text-[#3D4A40]">
            Deslize para ver como o material é por dentro.
          </p>
        </div>
        <Carousel
          items={PRODUCT_PAGES}
          aspectClass="aspect-[540/762]"
          cardWidthClass="w-[260px] sm:w-[300px] md:w-[340px]"
          frameSurfaceClass="bg-[#F4F7F4]"
          autoPlayMs={3400}
          ratioLabel="540:762"
        />
      </div>
    </section>
  );
}
