import Image from "next/image";
import Link from "next/link";
import { LANGUAGE_LINKS, otherLanguages, type Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

type FooterLink = { href: string; label: string; external?: boolean };

const linkClass = "body-text text-text-secondary hover:text-accent transition-colors no-underline";

function FooterAnchor({ href, label, external }: FooterLink) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={linkClass}>
      {label}
    </Link>
  );
}

// Группы ссылок и подписи: lib/ui/<язык>.ts (footer).
export default function Footer({ locale = "ru" }: { locale?: Locale }) {
  const t = getUi(locale).footer;
  return (
    <footer>
      <div className="container border-b border-[#1F1F1F]"></div>
      <div className="h-8 md:h-10 lg:h-[48px]"></div>
      <div className="container">
        <nav aria-label={t.navAriaLabel} className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 md:gap-x-8">
          {t.groups.map(({ title, links }) => (
            <div key={title}>
              {/* Абзац, а не заголовок: названия колонок повторяются на каждой
                  странице и попадали в её структуру четырьмя лишними h2. */}
              <p className="body-text text-text-primary font-semibold mb-3 md:mb-4">{title}</p>
              <ul className="flex flex-col gap-2 md:gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <FooterAnchor {...link} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="h-8 md:h-10"></div>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            {/* PNG с говорящим именем, а не SVG: поиск по картинкам берёт логотип
                отсюда, векторные файлы он почти не индексирует. */}
            <Image src="/mute-logo.png" alt={t.logoAlt} width={32} height={32} unoptimized />
            {/* Год подставляется при сборке: страницы статические, так что он
                сменится с первой выкладкой нового года, без правки руками. */}
            <span className="body-text text-text-secondary">© {new Date().getFullYear()} Mute</span>
          </div>
          <nav aria-label={t.docsAriaLabel} className="flex flex-wrap gap-4 md:gap-6">
            {t.legal.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
            {/* Обычная ссылка, а не Link: у языков разные корневые layout. */}
            {otherLanguages(locale).map((l) => {
              const link = LANGUAGE_LINKS[l];
              return (
                <a key={l} href={link.href} hrefLang={link.hrefLang} lang={link.hrefLang} className={linkClass}>
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
      <div className="h-8 md:h-10 lg:h-[48px]"></div>
    </footer>
  );
}
