"use client";

import { ymReachGoal } from "@/lib/metrika";
import { tmrReachGoal } from "@/lib/topMailRu";
import { captureCta } from "@/lib/acquisition";

/**
 * «Открыть Mute» на странице «Итогов». Обычная ссылка, работает и без JS.
 * Адрес ведёт в корень веб-версии, а не на /welcome, поэтому общий обработчик
 * MetrikaGoals её не видит: цель open_web и cookie mute_cta (по ней
 * регистрации попадают в отчёт по страницам лендинга) ставим здесь сами.
 */
export default function YearReviewOpenButton({
  href,
  placement,
  className,
  children,
}: {
  href: string;
  placement: "cta" | "gone";
  className?: string;
  children: React.ReactNode;
}) {
  const onClick = () => {
    const url = new URL(href);
    captureCta("year-review", placement);
    ymReachGoal("open_web", { href: `${url.origin}${url.pathname}`, page: "year-review", placement });
    tmrReachGoal("open_web");
  };
  return (
    <a href={href} className={className} data-placement={`year-review-${placement}`} onClick={onClick}>
      {children}
    </a>
  );
}
