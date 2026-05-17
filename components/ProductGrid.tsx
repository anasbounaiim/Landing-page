import Image from "next/image";

const products = [
  "/ps_1.png",
  "/ps_2.png",
  "/ps_3.png",
  "/ps_4.png",
  "/ps_5.png",
  "/ps_6.png",
  "/ps_7.png",
];

export function ProductGrid() {
  return (
    <section id="products" className="section-logo-bg relative overflow-hidden bg-warm-ivory px-6 pb-20 md:px-20 md:pb-24">
      <div className="mb-10 max-w-[640px]">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sage-muted">
          Produits | المنتجات
        </p>
        <h2 className="font-sans text-[38px] font-semibold leading-none tracking-[-0.03em] text-sage-deep md:text-[54px]">
          Des soins pensés autour des graines
        </h2>
      </div>

      <div className="-mx-6 overflow-hidden px-6 md:-mx-20 md:px-20">
        <div className="flex gap-6 overflow-x-auto pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {products.map((src, index) => (
            <figure
              className="group min-w-[82%] overflow-hidden rounded-[30px] bg-sage-mist shadow-[0_24px_48px_rgba(38,55,47,0.10)] sm:min-w-[48%] lg:min-w-[34%]"
              key={src}
            >
              <Image
                src={src}
                alt={`Shooting Turath ${index + 1}`}
                width={900}
                height={900}
                className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-[0.88fr_1.12fr] md:items-center">
        <figure className="overflow-hidden rounded-[28px] bg-sage-mist">
          <Image
            src="/ps_4.png"
            alt="Turath skincare product"
            width={760}
            height={520}
            className="h-full max-h-[470px] w-full object-cover"
          />
        </figure>
        <div>
          <h2 className="max-w-[350px] font-sans text-[42px] font-semibold leading-[0.95] tracking-[-0.03em] text-sage-deep md:text-[56px]">
            Soin pur
            <br />
            par nature
          </h2>
          <p className="mt-6 max-w-[360px] text-sm leading-6 text-sage-deep/72 md:text-[15px]">
            Les huiles de graines apportent des acides gras, des antioxydants
            végétaux et une texture confortable pour une routine quotidienne
            plus simple.
          </p>
          <p className="mt-4 max-w-[360px] font-arabic text-sm leading-7 text-sage-deep/72" dir="rtl" lang="ar">
            زيوت البذور تساعد على تغذية البشرة، دعم راحتها، ومنحها مظهرا
            صحيا وناعما كل يوم.
          </p>
        </div>
      </div>
    </section>
  );
}
