import Image from "next/image";
import Reveal from "./Reveal";
import WheatIcon from "./icons/WheatIcon";
import { IconCheck, IconChevronDown } from "./icons/Icons";

const points = [
  "Працюємо офіційно з 2018 року",
  "Власна юридична команда супроводу угод",
  "По всій Україні, без виїзду власника",
];

export default function AboutUs() {
  return (
    <section id="about" className="bg-[#FAF6EC] px-6 py-12 md:py-16">
      <div
        aria-hidden
        className="scroll-hint-arrow -mt-12 mb-6 flex flex-col items-center gap-1 text-[#8A7D6A] md:hidden"
      >
        <span className="text-xs tracking-wide">Гортайте далі</span>
        <IconChevronDown className="h-4 w-4" />
      </div>

      <div className="mx-auto grid max-w-6xl items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="mx-auto max-w-2xl text-center lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:justify-center lg:text-left">
          <h2 className="font-heading text-2xl font-bold text-[#1B3B2B] md:text-3xl">
            Про нас
          </h2>
          <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-[#1B3B2B] lg:mx-0" />
          <p className="mt-5 text-base leading-relaxed text-[#3A2E1F] md:text-lg">
            Ми — надійний партнер для власників земель по всій Україні.
            Допомагаємо швидко, вигідно та з 100% юридичною безпекою
            реалізувати право на свій земельний пай.
          </p>

          <ul className="mx-auto mt-7 inline-flex flex-col items-start gap-4 text-left lg:mx-0">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-soft text-green">
                  <IconCheck className="h-3.5 w-3.5" />
                </span>
                <span className="text-base leading-relaxed text-[#3A2E1F] md:text-lg">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="hidden lg:flex">
          <div className="relative min-h-[320px] w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1515276427842-f85802d514a2?auto=format&fit=crop&w=1200&h=1200&q=80"
              alt="Руки фермера тримають стиглі колоски пшениці"
              fill
              sizes="560px"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#EADEC9] bg-cream-card shadow-md"
            >
              <WheatIcon className="h-6 w-auto text-amber-dark" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
