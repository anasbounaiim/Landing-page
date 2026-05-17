const oilBenefits = [
  {
    fr: "Nourrir sans alourdir",
    ar: "تغذية دون ثقل",
    copyFr:
      "Les huiles végétales de graines apportent des lipides naturels qui aident à préserver la souplesse de la peau et la douceur des cheveux.",
    copyAr:
      "تمنح زيوت البذور دهونا نباتية طبيعية تساعد على الحفاظ على مرونة البشرة ونعومة الشعر.",
  },
  {
    fr: "Renforcer la barrière cutanée",
    ar: "دعم حاجز البشرة",
    copyFr:
      "Une application régulière aide à limiter la sensation de sécheresse et à soutenir le confort de la peau au quotidien.",
    copyAr:
      "يساعد الاستخدام المنتظم على تقليل الإحساس بالجفاف ودعم راحة البشرة يوميا.",
  },
  {
    fr: "Apporter de l’éclat",
    ar: "تعزيز الإشراقة",
    copyFr:
      "Les antioxydants naturellement présents dans certaines graines participent à un aspect plus lumineux et reposé.",
    copyAr:
      "تساهم مضادات الأكسدة الموجودة طبيعيا في بعض البذور في مظهر أكثر إشراقا وراحة.",
  },
  {
    fr: "Adoucir les zones sèches",
    ar: "تنعيم المناطق الجافة",
    copyFr:
      "Quelques gouttes peuvent être utilisées sur les zones rugueuses, les pointes sèches ou en massage léger après la douche.",
    copyAr:
      "يمكن استخدام بضع قطرات على المناطق الخشنة أو أطراف الشعر الجافة أو أثناء تدليك خفيف بعد الاستحمام.",
  },
  {
    fr: "Protéger la fibre capillaire",
    ar: "حماية ألياف الشعر",
    copyFr:
      "En soin avant shampoing ou en finition, les huiles de graines aident à lisser la fibre et à réduire l’apparence des frisottis.",
    copyAr:
      "كعناية قبل الغسل أو كلمسة نهائية، تساعد زيوت البذور على تنعيم الشعر وتقليل مظهر الهيشان.",
  },
  {
    fr: "Créer un rituel sensoriel",
    ar: "خلق طقس حسي",
    copyFr:
      "La texture huileuse invite à ralentir: réchauffer entre les mains, masser doucement, puis laisser la peau absorber.",
    copyAr:
      "القوام الزيتي يدعو إلى التمهل: تدفئة الزيت بين اليدين، التدليك بلطف، ثم ترك البشرة تمتصه.",
  },
];

export function OilBenefits() {
  return (
    <section className="oil-benefits-bg section-logo-bg relative overflow-hidden bg-[#f7f5ee] px-6 py-18 md:px-20 md:py-24">
      <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
        <div className="md:sticky md:top-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sage-muted">
            Bienfaits des huiles | فوائد الزيوت
          </p>
          <h2 className="font-sans text-[42px] font-semibold leading-[0.95] tracking-[-0.03em] text-sage-deep md:text-[58px]">
            Pourquoi choisir
            <br />
            les huiles de graines?
          </h2>
          <p className="mt-6 max-w-[380px] text-sm leading-6 text-sage-deep/72">
            Les huiles de graines sont appréciées pour leur richesse botanique:
            elles accompagnent les gestes simples de nutrition, de massage et de
            protection quotidienne.
          </p>
          <p
            className="mt-4 max-w-[380px] font-arabic text-sm leading-7 text-sage-deep/72"
            dir="rtl"
            lang="ar"
          >
            تتميز زيوت البذور بغناها النباتي، وتناسب طقوس العناية اليومية
            للتغذية، التدليك، والحماية اللطيفة.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {oilBenefits.map((item) => (
            <article
              className="rounded-[24px] border border-sage-deep/10 bg-white/75 p-6 shadow-[0_18px_38px_rgba(38,55,47,0.07)]"
              key={item.fr}
            >
              <h3 className="text-2xl font-semibold leading-tight text-sage-deep">
                {item.fr}
              </h3>
              <p
                className="mt-2 font-arabic text-lg text-sage-muted"
                dir="rtl"
                lang="ar"
              >
                {item.ar}
              </p>
              <p className="mt-5 text-sm leading-6 text-sage-deep/72">
                {item.copyFr}
              </p>
              <p
                className="mt-3 font-arabic text-sm leading-7 text-sage-deep/72"
                dir="rtl"
                lang="ar"
              >
                {item.copyAr}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
