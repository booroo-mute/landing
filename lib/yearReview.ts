/**
 * «Итоги года» по ссылке-приглашению: mute.ac/itogi/2026/<token>.
 *
 * Данные берём у бэкенда (публичный GET /api/year-review/public/:token,
 * без авторизации): имя, тип и три числа, больше ничего. На проде бэкенд
 * живёт на том же хосте, 127.0.0.1:3001. Локально можно направить на стенд:
 * MUTE_API_INTERNAL_URL=https://mute.alextsknf.com.
 *
 * У публичного роута лимит 60 запросов в минуту на IP. Без заголовка все
 * запросы лендинга пришли бы с 127.0.0.1 в одну корзину, и превью в чате
 * упирались бы в 429. Бэкенд доверяет X-Forwarded-For от loopback
 * (trust proxy 'loopback'), поэтому передаём IP посетителя дальше.
 */

export const YEAR_REVIEW_YEAR = 2026;

const API = (process.env.MUTE_API_INTERNAL_URL ?? "http://127.0.0.1:3001").replace(/\/+$/, "");
// Как TOKEN_RE в backend/contexts/yearReview/yearReviewContext.js: 16 знаков base64url.
const TOKEN_RE = /^[A-Za-z0-9_-]{16}$/;

export interface YearReviewCard {
  year: number;
  displayName: string;
  archetype: string;
  seconds: number;
  calls: number;
  friendsTotal: number;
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
      friendsTotal: Number(card.friendsTotal) || 0,
    };
  } catch {
    return null;
  }
}

/**
 * Названия типов, как в вебклиенте (locales/ru.json, yearReview.archetypes).
 * Тип, о котором лендинг ещё не знает, показываем как «Завсегдатай» —
 * то же правило, что в приложении.
 */
const ARCHETYPES: Record<string, string> = {
  recruit: "Новобранец",
  insider: "Свой человек",
  regular: "Завсегдатай",
  veteran: "Ветеран связи",
  legend: "Легенда Mute",
};

export const knownArchetype = (id: string) => (id in ARCHETYPES ? id : "regular");
export const archetypeName = (id: string) => ARCHETYPES[knownArchetype(id)];

export const hoursOf = (seconds: number) => Math.round((Number(seconds) || 0) / 3600);

const rules = new Intl.PluralRules("ru");
function plural(n: number, one: string, few: string, many: string) {
  const c = rules.select(n);
  return c === "one" ? one : c === "few" ? few : many;
}

/** Три числа карточки с подписями, как statHours/statCalls/statFriends в приложении. */
export function cardStats(card: YearReviewCard) {
  const hours = hoursOf(card.seconds);
  return [
    { value: hours, label: plural(hours, "час", "часа", "часов") },
    { value: card.calls, label: plural(card.calls, "звонок", "звонка", "звонков") },
    { value: card.friendsTotal, label: plural(card.friendsTotal, "друг всего", "друга всего", "друзей всего") },
  ];
}

/** «312 часов в голосе, 418 звонков, 23 друга. Итоги 2026 в Mute.» */
export function cardDescription(card: YearReviewCard) {
  const hours = hoursOf(card.seconds);
  return `${hours} ${plural(hours, "час", "часа", "часов")} в голосе, ${card.calls} ${plural(card.calls, "звонок", "звонка", "звонков")}, ${card.friendsTotal} ${plural(card.friendsTotal, "друг", "друга", "друзей")}. Итоги ${card.year} в Mute.`;
}
