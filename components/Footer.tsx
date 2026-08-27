import WheatIcon from "./icons/WheatIcon";
import { IconTelegram, IconTikTok } from "./icons/Icons";

const navLinks = [
  { label: "Про нас", href: "#about" },
  { label: "Як це працює", href: "#how" },
  { label: "Оренда", href: "#guarantees" },
  { label: "Питання", href: "#faq" },
];

export default function Footer() {
  return (
    <footer id="contacts" className="bg-[#2C3E2D] pb-24 pt-6 text-cream md:pb-12 md:pt-12">
      <div className="mx-auto max-w-5xl border-t border-cream/10 px-6 pt-4 md:pt-6">
        <div className="grid grid-cols-1 gap-12 text-center md:grid-cols-[1.8fr_1fr_1.8fr] md:gap-10 md:text-left">
          <div className="order-2 flex flex-col items-center gap-3 md:order-none md:items-start">
            <div className="flex h-7 items-center gap-2">
              <WheatIcon className="h-7 w-auto text-amber" />
              <span className="font-heading text-lg font-semibold text-cream">
                Викуп Паїв
              </span>
            </div>
            <p className="max-w-sm text-center text-sm leading-relaxed text-cream/70 md:text-left">
              Терміновий та безпечний викуп сільськогосподарських земельних паїв по всій Україні.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://t.me/PashaTimoshenko"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#229ED9] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:bg-[#1c8bc0]"
              >
                <IconTelegram className="h-4 w-4" />
              </a>
              <a
                href="https://www.tiktok.com/@paveltimoshenko88?_r=1&_t=ZS-99CoH6CU9yP"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition-all duration-200 hover:scale-110 hover:bg-amber hover:text-white"
              >
                <IconTikTok className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="hidden flex-col items-center gap-3 md:order-none md:flex md:items-start">
            <div className="flex h-7 items-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-amber/90">
                Навігація
              </span>
            </div>
            <nav className="flex flex-col items-center gap-4 md:items-start">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-cream/80 transition-colors duration-200 hover:text-amber"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="order-1 flex flex-col items-center gap-3 md:order-none md:items-start">
            <div className="flex h-7 items-center">
              <span className="text-sm font-semibold uppercase tracking-wide text-amber/90">
                Контакти
              </span>
            </div>

            <a
              href="tel:+380672866999"
              className="flex w-full flex-col items-center justify-center gap-0 rounded-full bg-[#FAF6EC] px-6 py-2.5 text-center leading-snug shadow-md transition-shadow duration-200 hover:shadow-lg"
            >
              <span className="text-lg font-bold text-[#1B3B2B]">
                Зателефонувати
              </span>
              <span className="text-base font-semibold text-[#1B3B2B]">
                +380 67 286 69 99
              </span>
            </a>

            <a
              href="https://t.me/PashaTimoshenko"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26A5E4] px-5 py-2 text-white shadow-sm transition-colors duration-200 hover:bg-[#1e8fc7]"
            >
              <IconTelegram className="h-4 w-4 shrink-0" />
              <span className="text-sm font-semibold">
                Написати в Telegram
              </span>
            </a>

            <p className="text-sm text-cream/70">Щодня, 8:00–20:00</p>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 border-t border-cream/10 pt-5 text-center text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Викуп Паїв. Усі права захищені.</p>
          <span aria-hidden>·</span>
          <a href="#" className="transition hover:text-amber">
            Політика конфіденційності
          </a>
        </div>
      </div>
    </footer>
  );
}
