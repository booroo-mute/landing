import type { Metadata } from "next";
import YearReviewPublic from "@/components/yearReview/YearReviewPublic";

// Ссылку на «Итоги» убрали, итоги истекли или бэкенд не ответил: та же
// страница, что с карточкой, но на её месте одна строка текста.
// noindex для not-found Next добавляет сам.
export const metadata: Metadata = {
  title: "Ссылка больше не работает — Mute",
  description: "Владелец убрал ссылку на свои итоги года, или они уже недоступны.",
};

export default function YearReviewGone() {
  return <YearReviewPublic card={null} />;
}
