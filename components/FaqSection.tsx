import JsonLd from "./JsonLd";
import { FAQ_ITEMS, type FaqItem } from "@/lib/faq";
import { faqPageSchema } from "@/lib/schema";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

interface FaqSectionProps {
  /** Подмножество вопросов (по умолчанию — все) */
  items?: FaqItem[];
  /** Отключить JSON-LD (если FAQPage уже объявлен на странице) */
  withSchema?: boolean;
  /** Фон секции: главная чередует тёмный и основной, по умолчанию тёмный */
  tone?: "tertiary" | "primary";
  /** Язык заголовка секции (сами вопросы приходят в items). */
  locale?: Locale;
}

// Серверный компонент: текст вопросов и ответов присутствует в HTML
// (details/summary), краулеры видят его без JavaScript.
export default function FaqSection({ items = FAQ_ITEMS, withSchema = true, tone = "tertiary", locale = "ru" }: FaqSectionProps) {
  return (
    <section className={`w-full py-16 md:py-20 lg:!py-[132px] ${tone === "primary" ? "bg-background-primary" : "bg-background-tertiary"}`}>
      <div className="container">
        {withSchema && <JsonLd data={faqPageSchema(items)} />}
        <h2 className="title-large text-center">{getUi(locale).faq.heading}</h2>
        <div className="mt-6 md:mt-8 max-w-[920px] mx-auto flex flex-col">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-[#1F1F1F] py-4 md:py-5"
            >
              <summary className="title-medium-semibold cursor-pointer list-none flex items-center justify-between gap-4 marker:content-none">
                {/* h3 внутри summary: вопрос входит в структуру заголовков под
                    «Частыми вопросами». Размер и вес наследуются от summary. */}
                <h3>{item.question}</h3>
                <span
                  aria-hidden="true"
                  className="font-offbit text-2xl text-text-secondary group-open:rotate-45 transition-transform shrink-0"
                >
                  +
                </span>
              </summary>
              <p className="body-text text-text-secondary mt-3 md:mt-4 max-w-[820px]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
