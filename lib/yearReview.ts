/**
 * «Итоги года» по ссылке-приглашению: mute.ac/itogi/2026/<token>.
 *
 * Данные берём у бэкенда (публичный GET /api/year-review/public/:token,
 * без авторизации): имя, ранг, два числа и любимая игра, больше ничего
 * (игра — поле topGame; бэкенд без него отдаёт карточку без этой строки). На проде бэкенд
 * живёт на том же хосте, 127.0.0.1:3001. Локально можно направить на стенд:
 * MUTE_API_INTERNAL_URL=https://mute.alextsknf.com.
 *
 * У публичного роута лимит 60 запросов в минуту на IP. Без заголовка все
 * запросы лендинга пришли бы с 127.0.0.1 в одну корзину, и превью в чате
 * упирались бы в 429. Бэкенд доверяет X-Forwarded-For от loopback
 * (trust proxy 'loopback'), поэтому передаём IP посетителя дальше.
 */

import { WEB_APP_URL } from "@/lib/webApp";

export const YEAR_REVIEW_YEAR = 2026;

/**
 * Куда ведёт «Открыть Mute» на странице по ссылке: тот же адрес, что у кнопки
 * в вебклиенте (PUBLIC_CTA_URL в YearReviewPublicPage.js). Корень, а не
 * /welcome: вошедший попадает в приложение, остальные на экран входа.
 * По меткам видно, сколько людей пришло по ссылкам из итогов.
 */
export const YEAR_REVIEW_CTA_URL = `${new URL(WEB_APP_URL).origin}/?utm_source=year${YEAR_REVIEW_YEAR}&utm_medium=share`;

const API = (process.env.MUTE_API_INTERNAL_URL ?? "http://127.0.0.1:3001").replace(/\/+$/, "");
// Как TOKEN_RE в backend/contexts/yearReview/yearReviewContext.js: 16 знаков base64url.
const TOKEN_RE = /^[A-Za-z0-9_-]{16}$/;

export interface YearReviewCard {
  year: number;
  displayName: string;
  archetype: string;
  seconds: number;
  calls: number;
  /** Название первой игры года, по-русски, если оно есть. Игр нет: null. */
  game: string | null;
}

// Название приходит из каталога игр, но карточка не должна зависеть от его длины.
const GAME_NAME_MAX = 60;

function gameNameOf(topGame: unknown): string | null {
  if (!topGame || typeof topGame !== "object") return null;
  const { nameRu, name } = topGame as { nameRu?: unknown; name?: unknown };
  const text = [nameRu, name].find((v) => typeof v === "string" && v.trim()) as string | undefined;
  if (!text) return null;
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > GAME_NAME_MAX ? `${clean.slice(0, GAME_NAME_MAX - 1).trimEnd()}…` : clean;
}

/** Карточка по токену или null: ссылку убрали, итоги истекли, бэкенд молчит. */
export async function fetchYearReviewCard(
  token: string,
  forwardedFor?: string | null,
): Promise<YearReviewCard | null> {
  if (!TOKEN_RE.test(token)) return null;
  try {
    const res = await fetch(`${API}/api/year-review/public/${encodeURIComponent(token)}`, {
      headers: forwardedFor ? { "X-Forwarded-For": forwardedFor } : {},
      signal: AbortSignal.timeout(2000),
      // Столько же держит ответ бэкенд (Cache-Control max-age=300): убранная
      // ссылка перестаёт открываться не позже чем через 5 минут.
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const body = await res.json();
    const card = body?.data;
    if (!card || typeof card.displayName !== "string") return null;
    return {
      year: Number(card.year) || YEAR_REVIEW_YEAR,
      displayName: card.displayName,
      archetype: String(card.archetype || ""),
      seconds: Number(card.seconds) || 0,
      calls: Number(card.calls) || 0,
      game: gameNameOf(card.topGame),
    };
  } catch {
    return null;
  }
}

/**
 * Названия рангов, как в вебклиенте (locales/ru.json, yearReview.archetypes).
 * Ранг, о котором лендинг ещё не знает, показываем как «Хранитель» —
 * то же правило, что в приложении.
 */
const ARCHETYPES: Record<string, string> = {
  recruit: "Путник",
  insider: "Соратник",
  regular: "Хранитель",
  veteran: "Чемпион",
  legend: "Легенда Mute",
};

/** Что нарисовано на картинке ранга (yearReview.archetypes.<id>.art в вебклиенте). */
const ARCHETYPE_ART: Record<string, string> = {
  recruit: "Зелёный человечек Mute с походным рюкзаком стоит в траве под ночным небом.",
  insider: "Зелёный человечек Mute в оранжевых наушниках с микрофоном, рядом разлетается звук.",
  regular: "Зелёный человечек Mute в фиолетовом плаще с капюшоном и золотым медальоном, вокруг кружат искры.",
  veteran: "Зелёный человечек Mute в рыцарском шлеме с плюмажем держит золотой щит, над ним сияет зелёный кристалл.",
  legend: "Зелёный человечек Mute в короне и фиолетовой мантии держит золотой посох со звуковой волной, вокруг вьются звёзды.",
};

export const knownArchetype = (id: string) => (id in ARCHETYPES ? id : "regular");
export const archetypeName = (id: string) => ARCHETYPES[knownArchetype(id)];
export const archetypeArtAlt = (id: string) => ARCHETYPE_ART[knownArchetype(id)];

export const hoursOf = (seconds: number) => Math.round((Number(seconds) || 0) / 3600);

export type CardRowIcon = "clock" | "phone" | "dice";

/**
 * Строки карточки, как в приложении (finaleTime, finaleCalls, finaleGame и
 * hoursShort в locales/ru.json вебклиента). Строки игры нет, если игр нет.
 */
export function cardRows(card: YearReviewCard): { icon: CardRowIcon; label: string; value: string }[] {
  return [
    { icon: "clock", label: "Время в звонках", value: `${hoursOf(card.seconds)} ч` },
    { icon: "phone", label: "Всего звонков", value: String(card.calls) },
    ...(card.game ? [{ icon: "dice" as const, label: "Любимая игра", value: card.game }] : []),
  ];
}

/**
 * Заголовок превью в мессенджерах: «Я Чемпион в Mute · Итоги 2026».
 * Ранг «Легенда Mute» уже несёт название, второй раз его не пишем.
 * Цифры есть на картинке, поэтому заголовок и описание работают на продукт
 * (решение Алекса, 22.12.2026).
 */
export function cardTitle(card: YearReviewCard) {
  const rank = archetypeName(card.archetype);
  const where = rank.endsWith("Mute") ? "" : " в Mute";
  return `Я ${rank}${where} · Итоги ${card.year}`;
}

/** Описание превью: что такое Mute, одной строкой. Одинаковое для всех карточек. */
export const CARD_DESCRIPTION =
  "Играем и созваниваемся в Mute. Бесплатно, без VPN, с показом экрана со звуком. Присоединяйся!";
