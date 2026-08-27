import { IconPhoneCall, IconArrowRight } from "./icons/Icons";

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-1.5 border-t border-white/10 bg-[#2C3E2D] px-2.5 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.18)] lg:hidden">
      <a
        href="tel:+380672866999"
        className="flex min-w-0 items-center gap-1 text-base font-bold text-white"
      >
        <IconPhoneCall className="h-5 w-5 shrink-0 text-amber" />
        <span className="truncate">+380 67 286 69 99</span>
      </a>
      <a
        href="#form"
        className="nav-cta inline-flex shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full px-3.5 py-3 text-base"
      >
        Оцінити ділянку
        <IconArrowRight className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}
