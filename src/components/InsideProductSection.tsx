import { Carousel, type CarouselItem } from './Carousel';

const PRODUCT_PAGES: CarouselItem[] = [
  {
    id: 'prod-1',
    label: 'Torrada de abacate com ovo',
    imageUrl: 'https://i.imgur.com/pofnaCF.jpeg',
  },
  {
    id: 'prod-2',
    label: 'Omelete aberta de tomate-cereja',
    imageUrl: 'https://i.imgur.com/qAMczlZ.jpeg',
  },
  {
    id: 'prod-3',
    label: 'Tapioca de morango com iogurte',
    imageUrl: 'https://i.imgur.com/R83PCuf.jpeg',
  },
  {
    id: 'prod-4',
    label: 'Índice geral do livro',
    imageUrl: 'https://i.imgur.com/eWjSkPb.jpeg',
  },
  {
    id: 'prod-5',
    label: 'Wrap de frango com cenoura',
    imageUrl: 'https://i.imgur.com/o42Rqgv.jpeg',
  },
  {
    id: 'prod-6',
    label: 'Cuscuz com queijo coalho',
    imageUrl: 'https://i.imgur.com/EApfLs8.jpeg',
  },
  {
    id: 'prod-7',
    label: 'Panqueca americana de aveia',
    imageUrl: 'https://i.imgur.com/Gd652R3.jpeg',
  },
  {
    id: 'prod-8',
    label: 'Iogurte com morango e chia',
    imageUrl: 'https://i.imgur.com/eOks4xB.jpeg',
  },
  {
    id: 'prod-9',
    label: 'Crepioca de queijo com orégano',
    imageUrl: 'https://i.imgur.com/hcETuhq.jpeg',
  },
  {
    id: 'prod-10',
    label: 'Bolo de caneca de cacau',
    imageUrl: 'https://i.imgur.com/uPCQkcE.jpeg',
  },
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
          imageFitClass="object-contain"
          showArrows
          autoPlayMs={3400}
          ratioLabel="540:762"
          imageWidth={720}
          imageHeight={1016}
        />
      </div>
    </section>
  );
}
