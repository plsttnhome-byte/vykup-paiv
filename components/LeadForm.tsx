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

// "+38" is a fixed, non-editable prefix. Everything the user types is
// the 10-digit local number that follows it (e.g. "0672866999"), grouped
// as 3-3-2-2. Together "+38" + these 10 digits reconstruct the full
// valid "380672866999" international number.
const PHONE_SUFFIX_TEMPLATE = " XXX XXX XX XX";

function formatPhoneSuffix(digits: string) {
  let out = "";
  if (digits.length > 0) out += digits.slice(0, 3);
  if (digits.length > 3) out += " " + digits.slice(3, 6);
  if (digits.length > 6) out += " " + digits.slice(6, 8);
  if (digits.length > 8) out += " " + digits.slice(8, 10);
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
  const [phoneDigits, setPhoneDigits] = useState("");
  const phoneSuffixDisplay =
    phoneDigits.length > 0 ? " " + formatPhoneSuffix(phoneDigits) : "";
  const phone = "+38" + phoneSuffixDisplay;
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
    if (phoneDigits.length !== 10) {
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
                      <div className="relative">
                        <div
                          aria-hidden
                          className="pointer-events-none absolute inset-0 flex items-center whitespace-pre px-4 text-[16px]"
                        >
                          <span className="invisible">{phone}</span>
                          <span className="text-ink-soft/50">
                            {PHONE_SUFFIX_TEMPLATE.slice(
                              phoneSuffixDisplay.length
                            )}
                          </span>
                        </div>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          spellCheck={false}
                          value={phone}
                          onKeyDown={(e) => {
                            // the "+38" prefix (first 3 characters) is fixed —
                            // never let backspace/delete touch it
                            const caret = e.currentTarget.selectionStart ?? 0;
                            if (
                              caret < 3 &&
                              (e.key === "Backspace" || e.key === "Delete")
                            ) {
                              e.preventDefault();
                            }
                          }}
                          onChange={(e) => {
                            const input = e.target;
                            const raw = input.value;

                            if (!raw.startsWith("+38")) {
                              // the fixed "+38" prefix got cut into. None of
                              // what's left is ever a real subscriber digit,
                              // so snap the actual DOM value back immediately
                              // rather than relying on a state change (which
                              // React would skip if the digits didn't change).
                              if (raw.length === 0) {
                                // cleared in one action (select-all + delete)
                                // — let the user start fresh, but "+38"
                                // itself can never disappear
                                setPhoneDigits("");
                                input.value = "+38";
                                return;
                              }
                              if (phone.startsWith(raw)) {
                                // backspace ate into the prefix one
                                // character at a time (e.g. "+38" -> "+3") —
                                // restore exactly what was there before
                                input.value = phone;
                                return;
                              }
                              // otherwise the whole field was replaced
                              // outright (e.g. pasted a number without
                              // "+38") — read digits from what's actually
                              // there instead of discarding it
                              let pasted = raw.replace(/\D/g, "");
                              if (pasted.startsWith("380")) {
                                pasted = pasted.slice(3);
                              } else if (pasted.startsWith("38")) {
                                pasted = pasted.slice(2);
                              }
                              setPhoneDigits(pasted.slice(0, 10));
                              return;
                            }

                            const afterPrefix = raw.slice(3);
                            let newDigits = afterPrefix.replace(/\D/g, "");
                            if (newDigits.startsWith("380")) {
                              newDigits = newDigits.slice(3);
                            }
                            newDigits = newDigits.slice(0, 10);

                            // if the digit count didn't change but the raw
                            // string got shorter, the user backspaced over a
                            // formatting space that just got regenerated —
                            // drop the last real digit too so backspace
                            // never gets stuck
                            const toSet =
                              raw.length < phone.length &&
                              newDigits === phoneDigits &&
                              newDigits.length > 0
                                ? newDigits.slice(0, -1)
                                : newDigits;

                            setPhoneDigits(toSet);
                          }}
                          className={`${inputClass} relative bg-transparent`}
                        />
                      </div>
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
