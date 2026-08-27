"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";
import { IconPhoneCall, IconArrowRight, IconShieldCheck } from "./icons/Icons";

const REGIONS = [
  "Вінницька",
  "Волинська",
  "Дніпропетровська",
  "Донецька",
  "Житомирська",
  "Закарпатська",
  "Запорізька",
  "Івано-Франківська",
  "Київська",
  "Кіровоградська",
  "Луганська",
  "Львівська",
  "Миколаївська",
  "Одеська",
  "Полтавська",
  "Рівненська",
  "Сумська",
  "Тернопільська",
  "Харківська",
  "Херсонська",
  "Хмельницька",
  "Черкаська",
  "Чернівецька",
  "Чернігівська",
];

const CADASTRAL_PATTERN = /^\d{10}:\d{2}:\d{3}:\d{4}$/;

function formatPhone(raw: string) {
  const allDigits = raw.replace(/\D/g, "");

  // nothing typed yet — stay fully empty, no forced "+380"
  if (allDigits.length === 0) return "";

  // everything left is just a fragment of (or exactly) the bare country
  // code with no real subscriber digit after it — e.g. the user backspaced
  // their last digit, or only "3"/"38"/"380" exist so far. There's no real
  // number content, so collapse all the way back to empty instead of
  // leaving "+380" (or "38", "+3", etc.) dangling.
  if ("380".startsWith(allDigits)) return "";

  let digits: string;
  if (allDigits.startsWith("380")) {
    // country code fully present — everything after it is the subscriber number
    digits = allDigits.slice(3);
  } else if (allDigits.startsWith("0")) {
    // pasted/typed a local number like "0672866999" — drop the leading 0
    digits = allDigits.slice(1);
  } else {
    digits = allDigits;
  }
  digits = digits.slice(0, 9);

  let out = "+380";
  if (digits.length > 0) {
    out += ` (${digits.slice(0, 2)}` + (digits.length >= 2 ? ")" : "");
  }
  if (digits.length > 2) out += " " + digits.slice(2, 5);
  if (digits.length > 5) out += " " + digits.slice(5, 7);
  if (digits.length > 7) out += " " + digits.slice(7, 9);
  return out;
}

const inputClass =
  "w-full rounded-xl border border-[#EADEC9] bg-cream px-4 py-3.5 text-[16px] text-ink placeholder:text-ink-soft/60 outline-none transition focus:border-green focus:ring-2 focus:ring-green/20";

type Intent = "sell" | "rent";

export default function LeadForm() {
  const [intent, setIntent] = useState<Intent>("sell");
  const [cadastral, setCadastral] = useState("");
  const [region, setRegion] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!CADASTRAL_PATTERN.test(cadastral.trim())) {
      nextErrors.cadastral =
        "Введіть кадастровий номер у форматі 0000000000:00:000:0000";
    }
    if (!region) {
      nextErrors.region = "Оберіть область";
    }
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.length !== 12) {
      nextErrors.phone = "Введіть повний номер телефону";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          intent,
          cadastral: cadastral.trim(),
          region,
          name: name.trim(),
          phone,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }
      setSubmitted(true);
    } catch {
      setSubmitError(
        "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="form" className="bg-cream py-12 md:py-16">
      <div className="mx-auto max-w-2xl px-6">
        <Reveal>
          <div className="rounded-3xl border border-[#EADEC9] bg-cream-card p-6 shadow-[0_12px_40px_-12px_rgba(58,46,31,0.18)] sm:p-12">
            {submitted ? (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-soft text-green">
                  <IconShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-green-dark">
                  Заявку прийнято!
                </h3>
                <p className="mt-2 max-w-sm text-ink-soft">
                  Наш спеціаліст зателефонує вам протягом 15 хвилин, щоб
                  обговорити {intent === "rent" ? "умови оренди" : "оцінку ділянки"}.
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-center text-3xl font-bold text-green-dark sm:text-4xl">
                  {intent === "rent"
                    ? "Дізнайтесь умови оренди вашого паю"
                    : "Дізнайтесь вартість вашого паю"}
                </h2>
                <p className="mx-auto mt-3 hidden max-w-md text-center text-ink-soft md:block">
                  Безкоштовна консультація протягом 15 хвилин, без жодних
                  зобов&apos;язань
                </p>

                <div className="mx-auto mt-4 flex max-w-sm gap-1.5 rounded-full border border-[#EADEC9] bg-cream p-1 md:mt-6">
                  <button
                    type="button"
                    onClick={() => setIntent("sell")}
                    className={`flex-1 whitespace-nowrap rounded-full border-2 px-2 py-2.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm ${
                      intent === "sell"
                        ? "border-green-dark bg-green-dark text-white"
                        : "border-green-dark bg-transparent text-ink-soft hover:bg-green-dark/5"
                    }`}
                  >
                    Хочу продати
                  </button>
                  <button
                    type="button"
                    onClick={() => setIntent("rent")}
                    className={`flex-1 whitespace-nowrap rounded-full border-2 px-2 py-2.5 text-xs font-semibold transition-colors duration-200 sm:px-4 sm:text-sm ${
                      intent === "rent"
                        ? "border-green-dark bg-green-dark text-white"
                        : "border-green-dark bg-transparent text-ink-soft hover:bg-green-dark/5"
                    }`}
                  >
                    Хочу здати в оренду
                  </button>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-4 md:mt-6">
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
                    <div>
                      <label
                        htmlFor="cadastral"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Кадастровий номер
                      </label>
                      <input
                        id="cadastral"
                        name="cadastral"
                        type="text"
                        required
                        value={cadastral}
                        onChange={(e) => setCadastral(e.target.value)}
                        placeholder="0000000000:00:000:0000"
                        className={inputClass}
                      />
                      {errors.cadastral && (
                        <p className="mt-1.5 text-sm text-red-600">
                          {errors.cadastral}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="region"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Область
                      </label>
                      <select
                        id="region"
                        name="region"
                        required
                        value={region}
                        onChange={(e) => setRegion(e.target.value)}
                        className={`${inputClass} ${
                          region ? "" : "text-ink-soft/60"
                        }`}
                      >
                        <option value="" disabled>
                          Оберіть область
                        </option>
                        {REGIONS.map((r) => (
                          <option key={r} value={r} className="text-ink">
                            {r}
                          </option>
                        ))}
                      </select>
                      {errors.region && (
                        <p className="mt-1.5 text-sm text-red-600">
                          {errors.region}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Ваше ім&apos;я (необов&apos;язково)
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Іван"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-ink"
                      >
                        Номер телефону
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        spellCheck={false}
                        value={phone}
                        onChange={(e) => {
                          const newRaw = e.target.value;
                          const oldDigits = phone.replace(/\D/g, "");
                          const newRawDigits = newRaw.replace(/\D/g, "");
                          // if the digit count didn't change but the string got
                          // shorter, the user backspaced over a mask character
                          // (e.g. the closing bracket) that just got regenerated —
                          // drop the last real digit too so backspace never gets stuck
                          const toFormat =
                            newRaw.length < phone.length &&
                            newRawDigits === oldDigits &&
                            newRawDigits.length > 0
                              ? newRawDigits.slice(0, -1)
                              : newRaw;
                          setPhone(formatPhone(toFormat));
                        }}
                        placeholder="+380 (XX) XXX-XX-XX"
                        className={inputClass}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-sm text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-base font-semibold text-white shadow-md shadow-amber-dark/25 disabled:cursor-not-allowed disabled:opacity-70 md:mt-6"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="h-5 w-5 animate-spin"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4Z"
                          />
                        </svg>
                        Надсилаємо...
                      </>
                    ) : (
                      <>
                        {intent === "rent"
                          ? "Отримати консультацію щодо оренди"
                          : "Отримати оцінку безкоштовно"}
                        <IconArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>

                  {submitError && (
                    <p className="mt-3 text-center text-sm text-red-600">
                      {submitError}
                    </p>
                  )}

                  <p className="mt-4 hidden items-center justify-center gap-1.5 text-sm text-ink-soft md:flex">
                    <IconPhoneCall className="h-4 w-4 text-green" />
                    Передзвонимо протягом 15 хвилин
                  </p>
                </form>
              </>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
