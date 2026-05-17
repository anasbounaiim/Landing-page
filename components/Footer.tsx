import Image from "next/image";

export function Footer() {
  return (
    <footer id="contact" className="bg-sage-deep px-6 py-12 text-warm-ivory md:px-20">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] md:items-end">
        <div>
          <div className="flex items-center gap-5">
            <div className="grid h-20 w-20 place-items-center rounded-full border border-white/15 bg-white/10">
              <Image
                src="/Turath.svg"
                alt="Turath"
                width={62}
                height={84}
                className="h-16 w-auto brightness-0 invert"
              />
            </div>
            <div>
              <p className="text-3xl font-semibold leading-none">Turath</p>
              <p className="mt-2 font-arabic text-xl text-warm-sand" dir="rtl" lang="ar">
                تراث
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-[330px] text-sm leading-6 text-warm-ivory/72">
            Turath transforme la richesse des graines en rituels de soin
            naturels pour la peau et les cheveux.
          </p>
          <p className="mt-4 max-w-[330px] font-arabic text-sm leading-7 text-warm-sand/90" dir="rtl" lang="ar">
            توراث يحول غنى البذور إلى طقوس عناية طبيعية للبشرة والشعر.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-warm-sand">
              Navigation
            </h3>
            <div className="mt-4 grid gap-2 text-sm text-warm-ivory/75">
              <a href="#benefits">Bienfaits</a>
              <a href="#seeds">Graines</a>
              <a href="#products">Produits</a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-warm-sand">
              Contact
            </h3>
            <div className="mt-4 grid gap-2 text-sm text-warm-ivory/75">
              <a href="mailto:contact@turath.ma">contact@turath.ma</a>
              <span>Casablanca, Maroc</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-warm-sand">
              Langues
            </h3>
            <p className="mt-4 font-arabic text-sm leading-7 text-warm-ivory/75" dir="rtl" lang="ar">
              الموقع بالفرنسية والعربية، ويمكن تكييف النصوص حسب منتجاتكم.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
