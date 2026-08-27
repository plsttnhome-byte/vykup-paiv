"use client";

import { useState } from "react";
import WheatIcon from "./icons/WheatIcon";
import {
  IconArrowRight,
  IconMenu,
  IconClose,
  IconPhoneCall,
} from "./icons/Icons";

const navLinks = [
  { label: "Про нас", href: "#about" },
  { label: "Як це працює", href: "#how" },
  { label: "Оренда", href: "#guarantees" },
  { label: "Питання", href: "#faq" },
  { label: "Контакти", href: "#contacts" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        textRendering: "optimizeLegibility",
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      }}
      className="antialiased fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0D1F17] py-2 lg:py-5"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2">
          <WheatIcon className="h-8 w-auto text-amber lg:h-7" />
          <span className="font-heading text-xl font-semibold text-white lg:text-lg">
            Викуп Паїв
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="antialiased text-sm font-medium tracking-wide text-white transition-colors duration-200 hover:text-[#DA913C]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-6">
          <a
            href="tel:+380672866999"
            className="hidden items-center gap-1.5 text-base font-semibold text-white transition-colors duration-200 hover:text-[#DA913C] md:text-lg lg:flex"
          >
            <IconPhoneCall className="h-4 w-4 shrink-0 md:h-[18px] md:w-[18px]" />
            +380 67 286 69 99
          </a>
          <a
            href="#form"
            className="nav-cta pulse-cta hidden items-center justify-center gap-2 rounded-full px-4 py-2 text-sm lg:inline-flex"
          >
            Оцінити ділянку
            <IconArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition-colors lg:hidden"
          >
            {menuOpen ? (
              <IconClose className="h-6 w-6" />
            ) : (
              <IconMenu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        className="mobile-menu-panel grid overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out lg:hidden"
        style={{ gridTemplateRows: menuOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-2 bg-[#2C3E2D] px-5 pb-5 pt-2 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="antialiased rounded-full bg-white/10 px-4 py-3 text-center text-base font-medium tracking-wide text-white transition-colors duration-200 hover:bg-white/20 active:bg-white/25"
              >
                {link.label}
              </a>
            ))}

            <a
              href="tel:+380672866999"
              onClick={() => setMenuOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-full bg-cream px-4 py-3 text-base font-semibold text-[#2C3E2D] transition-colors duration-200 hover:bg-white active:bg-white/90"
            >
              <IconPhoneCall className="h-4 w-4 shrink-0" />
              +380 67 286 69 99
            </a>

            <a
              href="#form"
              onClick={() => setMenuOpen(false)}
              className="nav-cta mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-base"
            >
              Оцінити ділянку
              <IconArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
