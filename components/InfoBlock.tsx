import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

// Цвета четырёх фраз бегущей строки, по порядку из словаря (info.marquee).
const MARQUEE_COLORS = ["text-accent", "text-accent-red", "text-accent-orange", "text-accent-blue"];
// Две половины ленты: вторая начинается с третьей фразы, чтобы шов не был виден.
const MARQUEE_HALVES = [
  [0, 1, 2, 3, 0, 1],
  [2, 3, 0, 1, 2, 3],
];

export default function InfoBlock({ locale = "ru" }: { locale?: Locale }) {
  const t = getUi(locale).info;
  return (
    <section className="w-full pt-16 md:pt-24 lg:!pt-[132px]">
      <div className="container">
        <p className="title-large text-left w-full md:w-[85%] lg:w-[70%] whitespace-pre-line">
          {t.manifesto}
        </p>
      </div>
      <div className="mt-16 md:mt-24 lg:mt-[160px] overflow-hidden relative h-[64px] md:h-[80px] lg:h-[96px] flex items-center">
        <div className="marquee flex whitespace-nowrap">
          {MARQUEE_HALVES.map((half, h) => (
            <div key={h} className="flex shrink-0">
              {half.map((n, i) => (
                <span key={i} className="title-accent text-text-primary mx-3 md:mx-4 lg:mx-[20px]"><span className={MARQUEE_COLORS[n]}>{t.marquee[n]}</span></span>
              ))}
            </div>
          ))}
        </div>
        <div className="absolute left-0 top-0 h-full w-[60px] md:w-[100px] lg:w-[160px] bg-gradient-to-r from-background-primary to-transparent pointer-events-none"></div>
        <div className="absolute right-0 top-0 h-full w-[60px] md:w-[100px] lg:w-[160px] bg-gradient-to-l from-background-primary to-transparent pointer-events-none"></div>
      </div>
    </section>
  );
}
