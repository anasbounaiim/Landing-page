import Image from "next/image";

export function IntroSection() {
  return (
    <section id="benefits" className="section-logo-bg relative grid gap-10 overflow-hidden bg-warm-ivory px-6 py-16 md:grid-cols-[0.95fr_1.05fr] md:items-center md:px-20 md:py-20">
      <div className="max-w-[430px]">
        <Image
          src="/Turath.svg"
          alt="Turath"
          width={86}
          height={116}
          className="mb-8 h-20 w-auto opacity-80"
        />
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-sage-muted">
          Français | العربية
        </p>
        <h2 className="font-sans text-[42px] font-semibold leading-[0.95] tracking-[-0.03em] text-sage-deep md:text-[56px]">
          Une routine
          <br />
          simple pour la peau
          <br />
          et les cheveux
        </h2>
        <p className="mt-7 text-sm leading-6 text-sage-deep/72 md:text-[15px]">
          Turath met en valeur les graines connues dans les rituels de soin:
          nigelle, argan, amande, coco et chanvre. Chaque formule cherche la
          douceur, le confort et l’éclat sans surcharger la peau.
        </p>
        <p
          className="mt-4 font-arabic text-sm leading-7 text-sage-deep/72 md:text-[16px]"
          dir="rtl"
          lang="ar"
        >
          توراث يبرز قيمة البذور في العناية اليومية: الحبة السوداء، الأرغان،
          اللوز، جوز الهند والقنب. تركيبات ناعمة تمنح البشرة راحة ولمعانا
          طبيعيا.
        </p>
        <a
          href="#benefits"
          className="mt-9 inline-flex rounded-full bg-sage-muted px-9 py-3 text-sm font-semibold text-white transition hover:bg-sage-olive"
        >
          Voir les bénéfices
        </a>
      </div>

      <div className="relative mx-auto aspect-[1.08/1] w-full max-w-[520px]">
        <div className="absolute inset-8 rounded-full bg-warm-sand/45 blur-3xl" />
        <Image
          src="/ps_1.png"
          alt="Turath skincare jar"
          width={760}
          height={640}
          className="relative h-full w-full object-contain drop-shadow-[0_28px_38px_rgba(38,55,47,0.22)]"
          priority
        />
      </div>
    </section>
  );
}
