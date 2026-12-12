import type { Metadata } from "next";

// Без своего metadata 404 отдаётся с title и description главной,
// и «битые» URL выглядят в отчётах вебмастеров как дубли главной.
// noindex для not-found Next добавляет сам, второй раз не объявляем.
export const NOT_FOUND_METADATA: Metadata = {
  title: "Страница не найдена — Mute",
  description: "Такой страницы на mute.ac нет: ссылка устарела или в адресе опечатка.",
};
