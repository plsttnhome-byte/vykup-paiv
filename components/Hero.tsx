import Image from "next/image";
import WheatIcon from "./icons/WheatIcon";
import { IconArrowRight } from "./icons/Icons";
import WaveDivider from "./WaveDivider";

const stats = [
  { value: "200+", label: "викуплених паїв" },
  { value: "1", label: "рік на ринку" },
  { value: "24", label: "області України" },
  { value: "100%", label: "нотаріальне оформлення" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(var(--vh,1vh)*78_-_65px)] w-full flex-col justify-center overflow-hidden sm:min-h-[calc(var(--vh,1vh)*100)]"
    >
      <Image
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=80"
        alt="Золоте пшеничне поле в промінні сонця"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-[116px] text-center sm:pb-24 sm:pt-24">
        <h1 className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-5xl font-black leading-[1.05] tracking-tight text-white drop-shadow-md sm:text-7xl lg:text-8xl">
          <span>Купуємо</span>
          <WheatIcon className="animate-sway h-11 w-auto text-amber sm:h-16 lg:h-[4.25rem]" />
          <span>земельні паї</span>
        </h1>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-amber-100 md:text-base">
          Купуємо або орендуємо ваш пай — швидко, вигідно та безпечно
        </p>

        <a
          href="#form"
          className="btn-primary pulse-cta mt-6 inline-flex items-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-lg shadow-black/25 sm:mt-10 sm:text-lg"
        >
          Оцінити ділянку
          <IconArrowRight className="h-5 w-5" />
        </a>

        <div className="z-10 mb-2 mt-8 grid w-full max-w-5xl grid-cols-2 items-center justify-center gap-4 sm:mb-3 sm:mt-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative flex w-full flex-col items-center justify-center px-4 text-center"
            >
              <span className="mb-1 block w-full text-center text-3xl font-extrabold text-white drop-shadow-sm md:text-4xl">
                {stat.value}
              </span>
              <span className="block w-full text-center text-xs font-semibold uppercase tracking-wider text-white/80 md:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <WaveDivider />
    </section>
  );
}
