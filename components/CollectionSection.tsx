import Image from "next/image";

const seedBenefits = [
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Nigella%20Sativa%20Seed.jpg?width=900",
    fr: "Nigelle",
    ar: "الحبة السوداء",
    benefitFr: "Aide à apaiser, purifier et protéger la peau.",
    benefitAr: "تساعد على تهدئة البشرة وتنقيتها وحمايتها.",
  },
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Photo_des_noyaux_concass%C3%A9s_des_fruits_d_arganier.jpg?width=900",
    fr: "Argan",
    ar: "الأرغان",
    benefitFr: "Riche et nourrissante pour l’éclat et la souplesse.",
    benefitAr: "غنية ومغذية للمرونة والإشراق الطبيعي.",
  },
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Almonds_-_in_shell%2C_shell_cracked_open%2C_shelled%2C_blanched.jpg?width=900",
    fr: "Amande",
    ar: "اللوز",
    benefitFr: "Adoucit les zones sèches et apporte du confort.",
    benefitAr: "تمنح نعومة وراحة للمناطق الجافة.",
  },
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sesame_seeds_closeup.jpg?width=900",
    fr: "Sésame",
    ar: "السمسم",
    benefitFr: "Améliore le confort au toucher et convient aux massages.",
    benefitAr: "يساعد على الراحة والنعومة ويناسب التدليك.",
  },
  {
    image:
      "https://commons.wikimedia.org/wiki/Special:Redirect/file/One_half_of_a_coconut.jpg?width=900",
    fr: "Coco",
    ar: "جوز الهند",
    benefitFr: "Protège la fibre capillaire et apporte une texture satinée.",
    benefitAr: "يساعد على حماية الشعر ومنحه ملمسا ناعما.",
  },
];

export function CollectionSection() {
  return (
    <section id="seeds" className="section-logo-bg relative overflow-hidden bg-warm-ivory px-6 pb-20 pt-8 md:px-20 md:pb-24 md:pt-16">
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sage-muted">
            Graines | البذور
          </p>
          <h2 className="font-sans text-[42px] font-semibold leading-[0.95] tracking-[-0.03em] text-sage-deep md:text-[56px]">
            Les bénéfices
            <br />
            des graines
          </h2>
        </div>
        <p className="max-w-[390px] font-arabic text-sm leading-7 text-sage-deep/72" dir="rtl" lang="ar">
          كل بذرة تحمل فائدة مختلفة للعناية: تغذية، راحة، حماية ولمعان طبيعي
          للبشرة والشعر.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {seedBenefits.map((seed) => (
          <article
            className="overflow-hidden rounded-[22px] border border-sage-deep/10 bg-white/65 shadow-[0_18px_38px_rgba(38,55,47,0.08)]"
            key={seed.fr}
          >
            <img src={seed.image} alt={seed.fr} className="h-48 w-full object-cover" />
            <div className="p-5">
              <div className="mb-3 flex items-baseline justify-between gap-3">
                <h3 className="text-2xl font-semibold text-sage-deep">{seed.fr}</h3>
                <span className="font-arabic text-lg text-sage-muted" dir="rtl" lang="ar">
                  {seed.ar}
                </span>
              </div>
              <p className="text-sm leading-6 text-sage-deep/70">{seed.benefitFr}</p>
              <p className="mt-3 font-arabic text-sm leading-7 text-sage-deep/70" dir="rtl" lang="ar">
                {seed.benefitAr}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {[
          ["Nutrition", "تغذية", "Les huiles de graines apportent des lipides végétaux qui aident la peau à rester souple.", "تمنح زيوت البذور تغذية نباتية تساعد البشرة على الحفاظ على مرونتها."],
          ["Éclat", "إشراق", "Les antioxydants naturels soutiennent une apparence plus lumineuse et reposée.", "تدعم مضادات الأكسدة الطبيعية مظهرا أكثر إشراقا وراحة."],
          ["Confort", "راحة", "Les textures fines enveloppent la peau sans effet lourd ni fini collant.", "القوام الخفيف يريح البشرة دون إحساس ثقيل أو لاصق."],
        ].map(([fr, ar, copyFr, copyAr]) => (
          <article className="rounded-[22px] bg-sage-mist p-7" key={fr}>
            <h3 className="text-3xl font-semibold text-sage-deep">{fr}</h3>
            <p className="mt-2 font-arabic text-xl text-sage-muted" dir="rtl" lang="ar">
              {ar}
            </p>
            <p className="mt-5 text-sm leading-6 text-sage-deep/72">{copyFr}</p>
            <p className="mt-3 font-arabic text-sm leading-7 text-sage-deep/72" dir="rtl" lang="ar">
              {copyAr}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
