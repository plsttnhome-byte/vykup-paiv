import Reveal from "./Reveal";
import {
  IconFileText,
  IconDocumentLock,
  IconBanknote,
  IconShieldCheck,
  IconKey,
  IconArrowRight,
} from "./icons/Icons";

const guarantees = [
  {
    icon: IconFileText,
    title: "Викуповуємо паї в оренді",
    desc: "Ділянка передана в оренду агрохолдингу чи фермеру? Це не перешкода — переоформлюємо право власності без розірвання чинного договору оренди.",
  },
  {
    icon: IconDocumentLock,
    title: "Офіційний договір",
    desc: "Купівля-продаж оформлюється у нотаріуса відповідно до земельного законодавства України. Жодних розписок і сірих схем.",
  },
  {
    icon: IconBanknote,
    title: "Розрахунок через банк",
    desc: "Кошти надходять безготівково на ваш особистий рахунок одразу після підписання договору — прозоро й з підтвердженням.",
  },
  {
    icon: IconShieldCheck,
    title: "Без передоплат і комісій",
    desc: "Оцінка та юридична перевірка — безкоштовні. Ви не платите нічого, доки не підписано договір і не отримано гроші.",
  },
];

export default function Guarantees() {
  return (
    <section id="guarantees" className="bg-green-soft/60 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-md:mt-4">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-amber md:hidden" />
          <h2 className="mb-3 text-center text-3xl font-bold text-green-dark max-md:text-4xl sm:text-4xl md:mb-4">
            Пай в оренді агрохолдингу?
            <br className="hidden sm:block" /> Це не перешкода
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto mb-6 max-w-xl text-center text-lg text-ink-soft md:mb-8">
            Розуміємо головні побоювання власників паїв — тому працюємо максимально прозоро
          </p>
        </Reveal>

        <div className="mt-2 grid gap-6 sm:grid-cols-2">
          {guarantees.map((g, i) => (
            <Reveal
              key={g.title}
              delay={i * 90}
              className="flex gap-4 rounded-2xl border border-[#EADEC9] bg-cream-card p-6 shadow-[0_4px_20px_-8px_rgba(58,46,31,0.12)] sm:p-7"
            >
              <div className="flex shrink-0 items-center justify-center rounded-xl bg-[#E8F0EC] p-3 text-[#1B3B2B]">
                <g.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-dark">
                  {g.title}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">
                  {g.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={360} className="mt-6">
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-amber/30 bg-amber-soft/50 p-6 text-center sm:flex-row sm:justify-between sm:p-7 sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-amber-dark">
                <IconKey className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-dark">
                  Не хочете продавати? Здайте пай в оренду нам
                </h3>
                <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-ink-soft">
                  Крім викупу, ми самі орендуємо землю у власників на
                  вигідних умовах і з офіційним договором — без посередників
                  і без зобов&apos;язання продавати.
                </p>
              </div>
            </div>

            <a
              href="#form"
              className="btn-primary inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-amber-dark/25"
            >
              Дізнатись про оренду
              <IconArrowRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
