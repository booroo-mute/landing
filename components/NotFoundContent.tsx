import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

// Содержимое страницы 404. Его показывают два файла: app/(ru)/not-found.tsx
// (notFound() внутри русских страниц) и app/global-not-found.tsx (адрес, под
// который нет маршрута).
export default function NotFoundContent({ locale = "ru" }: { locale?: Locale }) {
  const t = getUi(locale).notFound;
  return (
    <>
      <Header />
      <main className="container">
        <div className="max-w-[920px] mx-auto pt-16 md:pt-24 lg:pt-[120px] pb-16 md:pb-24 lg:pb-[120px] text-center">
          <p className="font-offbit text-6xl md:text-7xl lg:text-8xl text-accent">404</p>
          <h1 className="title-large mt-4">{t.heading}</h1>
          <p className="title-medium text-text-secondary mt-4">
            {t.text}
          </p>
          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
            {t.links.map((link) => (
              <Link key={link.href} href={link.href} className="body-text text-accent hover:underline">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
