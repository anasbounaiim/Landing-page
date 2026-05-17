import Image from "next/image";
import { Navbar } from "./Navbar";

const heroProducts = [
  "/ps_1.png",
  "/ps_2.png",
  "/ps_3.png",
  "/ps_4.png",
  "/ps_5.png",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[720px] overflow-hidden bg-[radial-gradient(circle_at_74%_38%,rgba(230,211,177,0.24),transparent_28%),radial-gradient(circle_at_12%_28%,rgba(163,177,138,0.18),transparent_25%),linear-gradient(135deg,#1f3029_0%,#3e5c50_62%,#6f7f68_100%)] px-6 pb-10 pt-28 md:min-h-[760px] md:px-16 md:pt-32"
    >
      <Navbar />

      <div className="relative z-10 grid min-h-[560px] gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div className="max-w-[460px] text-warm-ivory">
          <Image
            src="/Turath.svg"
            alt="Turath logo"
            width={88}
            height={118}
            className="mb-8 h-24 w-auto brightness-0 invert"
            priority
          />

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-warm-sand">
            Huiles de graines botaniques
          </p>
          <h2 className="font-sans text-[48px] font-semibold leading-[0.9] tracking-[-0.04em] md:text-[74px]">
            Le pouvoir
            <br />
            naturel des
            <br />
            graines
          </h2>
          <p className="mt-7 max-w-[420px] text-sm leading-6 text-warm-ivory/78 md:text-[15px]">
            Des soins Turath inspirés du patrimoine, formulés avec des huiles
            de graines pour nourrir la peau et les cheveux.
          </p>
          <p
            className="mt-3 max-w-[420px] font-arabic text-sm leading-7 text-warm-sand/90 md:text-base"
            dir="rtl"
            lang="ar"
          >
            عناية طبيعية بزيوت البذور للبشرة والشعر.
          </p>

          <a
            href="#seeds"
            className="mt-9 inline-flex rounded-full bg-warm-ivory px-8 py-3 text-sm font-semibold text-sage-deep transition hover:bg-warm-sand"
          >
            Découvrir
          </a>
        </div>

        <div className="relative mx-auto h-[470px] w-full max-w-[590px] md:h-[560px]">
          <div className="absolute left-1/2 top-1/2 h-[70%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-sand/30 blur-3xl" />
          <div className="absolute inset-x-16 bottom-12 h-24 rounded-[100%] bg-sage-deep/45 blur-2xl" />
          <div className="hero-carousel absolute inset-0 z-10">
            {heroProducts.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`Turath product ${index + 1}`}
                className="hero-slide absolute left-1/2 top-1/2 max-h-[88%] w-[78%] -translate-x-1/2 -translate-y-1/2 object-contain drop-shadow-[0_34px_46px_rgba(21,32,27,0.42)]"
                style={{ animationDelay: `${index * 3}s` }}
              />
            ))}
          </div>

        </div>
      </div>

      <h1 className="pointer-events-none absolute -bottom-8 left-1/2 z-0 w-[130%] -translate-x-1/2 text-center font-serif text-[29vw] font-medium leading-none text-warm-ivory/14 md:-bottom-28 md:text-[250px] lg:text-[320px]">
        turath
      </h1>
      <Image
        src="/Turath.svg"
        alt=""
        width={520}
        height={720}
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-28 z-0 hidden h-[460px] w-auto opacity-[0.04] brightness-0 invert md:block"
      />
    </section>
  );
}
