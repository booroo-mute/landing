"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ButtonPrimary from "./ButtonPrimary";
import { useOS } from "@/components/OSProvider";
import { useLocale } from "@/components/LocaleProvider";
import { EN_LIVE, localePath } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { webAppUrl, pageIdFromPath } from "@/lib/webApp";

const navClass = "body-text text-text-secondary hover:text-accent transition-colors whitespace-nowrap";

export default function Header() {
  const os = useOS();
  const locale = useLocale();
  const ui = getUi(locale);
  const t = ui.header;
  const other = ui.footer.otherLanguage;
  const home = localePath(locale, "/");
  const isMobile = os === "mobile" || os === "other";
  const icon = os === "macos" ? "/macos.svg" : "/windows.svg";
  const pathname = usePathname();

  const handleLogoClick = (e: React.MouseEvent) => {
    if (pathname === home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }
  };

  return (
    <header className="sticky top-0 bg-background-primary z-50">
      <div className="container h-[64px] md:h-[72px] lg:h-[80px] flex items-center justify-between">
        <Link href={home} onClick={handleLogoClick} className="shrink-0">
          <Image src="/logo.svg" alt={t.logoAlt} width={92} height={24} className="w-[72px] md:w-[82px] lg:w-[92px] h-auto" />
        </Link>
        <div className="flex items-center gap-3 md:gap-6">
          {/* Состав и подписи ссылок, вместе с историей замеров: lib/ui/<язык>.ts */}
          {t.nav.map((item) =>
            item.external ? (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className={`${item.show} ${navClass}`}>
                {item.label}
              </a>
            ) : (
              <Link key={item.href} href={item.href} className={`${item.show} ${navClass}`}>
                {item.label}
              </Link>
            ),
          )}
          {/* Переключатель языка стоит только в английской шапке: в русской
              идёт замер ссылок, её состав не меняем. */}
          {EN_LIVE && locale === "en" && (
            <a href={other.href} hrefLang={other.hrefLang} className={navClass}>
              {other.short}
            </a>
          )}
          {isMobile ? (
            <ButtonPrimary href={webAppUrl(pageIdFromPath(pathname), "header")} target="_blank" className="whitespace-nowrap max-sm:px-3">{t.openMute}</ButtonPrimary>
          ) : (
            <ButtonPrimary icon={icon} href={localePath(locale, "/download")} placement="header">{t.download}</ButtonPrimary>
          )}
        </div>
      </div>
    </header>
  );
}
