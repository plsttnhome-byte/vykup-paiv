"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import { IconChevronDown } from "./icons/Icons";

const faqItems = [
  {
    q: "Чи можна продати пай, який в оренді агрохолдингу?",
    a: "Так. Наявність чинного договору оренди не заважає продажу — ми викуповуємо пай разом із правом оренди й переоформлюємо власність без розірвання договору з орендарем.",
  },
  {
    q: "Скільки коштує оформлення угоди?",
    a: "Для вас — безкоштовно. Оцінку, юридичну перевірку та нотаріальне оформлення ми оплачуємо самостійно. Ви отримуєте повну узгоджену суму без жодних вирахувань.",
  },
  {
    q: "Що робити, якщо я не в Україні або пай у спадок?",
    a: "Це не проблема. Угоду можна оформити за довіреністю через нотаріуса за кордоном, а спадковий пай — після отримання свідоцтва про право на спадщину, з оформленням якого ми теж допомагаємо.",
  },
  {
    q: "Чи безпечно передавати документи на паї?",
    a: "Так. Ми не забираємо оригінали документів до підписання договору. Копії використовуються виключно для оцінки й перевірки права власності, а сама угода фіксується у нотаріуса.",
  },
  {
    q: "Скільки часу займає весь процес?",
    a: "Зазвичай від заявки до отримання грошей минає від 1 до 5 днів — залежно від того, наскільки швидко зібрані документи на ділянку.",
  },
  {
    q: "Чи є прихована комісія?",
    a: "Ні. Сума, яку ми називаємо після оцінки, — це те, що ви отримаєте на рахунок. Жодних комісій, відсотків чи додаткових утримань.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#F3EFE6] px-6 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <Reveal className="max-md:mt-4">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-amber md:hidden" />
          <span className="block text-center text-sm font-semibold uppercase tracking-wide text-amber-dark">
            Питання й відповіді
          </span>
          <h2 className="mb-6 mt-3 text-center text-3xl font-bold text-green-dark max-md:text-4xl sm:text-4xl md:mb-8">
            Поширені запитання
          </h2>
        </Reveal>

        <div className="mt-2">
          {faqItems.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={item.q} delay={i * 60} className="mb-4 last:mb-0">
                <div className="overflow-hidden rounded-2xl border border-[#EADEC9] bg-white shadow-sm">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                  >
                    <span className="text-base font-semibold text-green-dark sm:text-lg">
                      {item.q}
                    </span>
                    <IconChevronDown
                      className={`faq-chevron h-5 w-5 shrink-0 text-green transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className="faq-panel grid transition-[grid-template-rows] duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-soft sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
