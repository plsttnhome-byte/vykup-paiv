import type { Metadata } from "next";
import Script from "next/script";
import { Lora, Manrope } from "next/font/google";
import "./globals.css";

const setRealViewportHeightScript = `
(function () {
  function setVh() {
    document.documentElement.style.setProperty("--vh", window.innerHeight * 0.01 + "px");
  }
  setVh();
  window.addEventListener("orientationchange", function () {
    setTimeout(setVh, 150);
  });
})();
`;

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Викуп Паїв — швидкий та безпечний викуп земельних паїв по всій Україні",
  description:
    "Купуємо земельні паї по всій Україні, зокрема ділянки у довгостроковій оренді агрохолдингів. Офіційний договір, розрахунок через банк, виплата за 1 день.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${lora.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Script
          id="set-real-viewport-height"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: setRealViewportHeightScript }}
        />
        {children}
      </body>
    </html>
  );
}
