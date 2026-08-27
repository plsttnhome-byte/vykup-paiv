import Reveal from "./Reveal";
import { IconClipboard, IconScale, IconShieldCheck, IconBanknote } from "./icons/Icons";

const steps = [
  {
    icon: IconClipboard,
    title: "Заявка",
    desc: "Залишаєте заявку — вказуєте область і площу ділянки. Це займає одну хвилину.",
  },
  {
    icon: IconScale,
    title: "Оцінка",
    desc: "Оцінюємо ділянку дистанційно за документами та нормативно-грошовою оцінкою.",
  },
  {
    icon: IconShieldCheck,
    title: "Юридична перевірка",
    desc: "Юрист перевіряє право власності, договір оренди та відсутність обтяжень.",
  },
  {
    icon: IconBanknote,
    title: "Виплата за 1 день",
    desc: "Підписуємо договір у нотаріуса й того ж дня переказуємо кошти на ваш рахунок.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-cream py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-md:mt-4">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-amber md:hidden" />
          <h2 className="mb-3 text-center text-3xl font-bold text-green-dark max-md:text-4xl sm:text-4xl md:mb-4">
            Як це працює
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <p className="mx-auto mb-6 max-w-xl text-center text-lg text-ink-soft md:mb-8">
            Чотири прості кроки від заявки до грошей на вашому рахунку
          </p>
        </Reveal>

        <div className="relative mt-2 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div
            aria-hidden
            className="pointer-events-none absolute left-[13%] right-[13%] top-8 hidden border-t-2 border-dashed border-green/25 lg:block"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-8 top-8 bottom-[97px] block w-0 -translate-x-1/2 border-l-2 border-dashed border-green/25 sm:hidden"
          />
          {steps.map((step, i) => (
            <Reveal
              key={step.title}
              delay={i * 110}
              className="relative flex flex-row items-start gap-4 text-left sm:flex-col sm:items-center sm:text-center"
            >
              <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-green/25 bg-cream-card shadow-sm">
                <step.icon className="h-7 w-7 text-green" />
              </div>
              <div className="flex flex-1 flex-col sm:items-center">
                <span className="text-xs font-semibold uppercase tracking-wide text-amber-dark sm:mt-4">
                  Крок {i + 1}
                </span>
                <h3 className="mt-1 text-xl font-semibold text-green-dark">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft sm:max-w-[240px]">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
