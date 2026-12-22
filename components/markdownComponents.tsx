import { Children, isValidElement, type ReactNode } from "react";
import type { Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import MarkdownImage from "./MarkdownImage";
import { withWebAppUtm } from "@/lib/webApp";

/**
 * Плагины remark для всех статей. Без remark-gfm react-markdown понимает
 * только CommonMark, и pipe-таблицы статус-постов уезжали в текст с «|».
 */
export const articleRemarkPlugins = [remarkGfm];

/** Таблицы: общий рендер для статей, релизов и инструкций. */
export const tableMarkdownComponents: Pick<Components, "table" | "thead" | "th" | "td"> = {
  table: ({ children }) => (
    <div className="overflow-x-auto mb-6">
      <table className="w-full border-collapse text-left">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="text-text-primary">{children}</thead>,
  th: ({ children }) => (
    <th className="body-text font-semibold py-3 pr-4 border-b border-[#1F1F1F] align-top">{children}</th>
  ),
  td: ({ children }) => (
    <td className="body-text text-text-secondary py-3 pr-4 border-b border-[#1F1F1F] align-top">{children}</td>
  ),
};

/** Текст hast-узла целиком (для проверки формы абзаца). */
function hastText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const n = node as { type?: string; value?: string; children?: unknown[] };
  if (n.type === "text") return n.value ?? "";
  return (n.children ?? []).map(hastText).join("");
}

/**
 * Абзац частых вопросов: «**Вопрос?** Ответ». Вопрос в таком абзаце
 * выносится на отдельную строку, чтобы ответ читался под ним, а не в
 * продолжение жирного текста, и становится заголовком h3 (см. FaqParagraph).
 * Распознаётся по форме: первый узел абзаца — strong, который заканчивается
 * вопросительным знаком.
 */
function isFaqParagraph(node: unknown): boolean {
  const n = node as { children?: Array<{ type?: string; tagName?: string }> } | undefined;
  const first = n?.children?.[0];
  if (!first || first.type !== "element" || first.tagName !== "strong") return false;
  return /\?\s*$/.test(hastText(first).trim());
}

/**
 * Вопрос как h3, ответ абзацем под ним. Вид тот же, что был у жирной строки
 * внутри абзаца: размер текста статьи, а не размер раздела. Заголовком вопрос
 * сделан ради структуры документа: по ней поиск и нейросети делят страницу на
 * фрагменты, и пара «вопрос и ответ» становится отдельным фрагментом.
 */
function FaqParagraph({ children }: { children: ReactNode }) {
  const [question, ...answer] = Children.toArray(children);
  const questionText = isValidElement<{ children?: ReactNode }>(question) ? question.props.children : question;
  return (
    <>
      <h3 className="body-text text-text-primary font-semibold mb-3">{questionText}</h3>
      <p className="body-text text-text-secondary mb-5 md:mb-6">{answer}</p>
    </>
  );
}

/**
 * Единый набор переопределений react-markdown для длинных статей
 * (блог и гайды по играм). `eagerSrc` — первая картинка статьи, её грузим
 * сразу, остальные лениво. `page` — идентификатор страницы для UTM на
 * ссылках в веб-версию (см. lib/webApp.ts).
 */
export function articleMarkdownComponents(eagerSrc: string | null = null, page = "article"): Components {
  return {
    h2: ({ children }) => (
      <h2 className="title-medium-semibold mt-8 md:mt-10 mb-3 md:mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="title-medium-semibold mt-6 md:mt-8 mb-2 md:mb-3">{children}</h3>
    ),
    p: ({ children, node }) =>
      isFaqParagraph(node) ? (
        <FaqParagraph>{children}</FaqParagraph>
      ) : (
        <p className="body-text text-text-secondary mb-5 md:mb-6">{children}</p>
      ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside space-y-3 md:space-y-4 mb-5">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside space-y-3 md:space-y-4 mb-5">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="body-text text-text-secondary">{children}</li>
    ),
    strong: ({ children }) => (
      <strong className="text-text-primary font-semibold">{children}</strong>
    ),
    a: ({ href, children }) => (
      <a href={withWebAppUtm(href, page)} className="text-accent hover:underline">{children}</a>
    ),
    code: ({ children }) => (
      <code className="bg-white/10 px-1.5 py-0.5 rounded text-sm text-text-primary">{children}</code>
    ),
    img: ({ src, alt }) => (
      <MarkdownImage src={src} alt={alt} eager={typeof src === "string" && src === eagerSrc} />
    ),
    ...tableMarkdownComponents,
  };
}
