import { headers } from "next/headers";
import { OG_SIZE, renderOgImage } from "@/lib/ogImage";
import { renderYearReviewCard } from "@/lib/yearReviewCard";
import { YEAR_REVIEW_YEAR, fetchYearReviewCard } from "@/lib/yearReview";

// Превью ссылки «Итогов» в Telegram, VK и WhatsApp: карточка владельца.
// Нет карточки (ссылку убрали, итоги истекли, бэкенд не ответил) — общая
// картинка раздела, а не ошибка: мессенджер закэширует то, что получит.
export const alt = "Итоги 2026 в Mute";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ year: string; token: string }> }) {
  const { year, token } = await params;
  const card = year === String(YEAR_REVIEW_YEAR)
    ? await fetchYearReviewCard(token, (await headers()).get("x-forwarded-for"))
    : null;
  if (!card) return renderOgImage({ title: `Итоги ${YEAR_REVIEW_YEAR} в Mute`, kicker: "Итоги года" });
  return renderYearReviewCard(card);
}
