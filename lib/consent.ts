import type { Locale } from "./i18n";

// Согласие на аналитику. Ключ общий с баннером cookie: "1" значит «принято»
// (на русской версии так же записывается закрытие информационного баннера),
// "0" значит «отказ» (ставит только английский баннер).
const STORAGE_KEY = "mute_cookies_ok";
const CHANGE_EVENT = "mute-consent";

export type Consent = "1" | "0" | null;

// Запасное место для выбора, когда localStorage недоступен (приватный режим).
let memory: Consent = null;

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "1" || value === "0" ? value : memory;
  } catch {
    return memory;
  }
}

export function writeConsent(value: "1" | "0"): void {
  memory = value;
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // приватный режим: выбор живёт в памяти до перезагрузки страницы
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Подписка на смену выбора (для useSyncExternalStore). */
export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Можно ли писать аналитические cookie. На русской версии сайта да: по
 * политике (§8) продолжение использования сайта означает согласие. На
 * английской только после кнопки Accept в баннере.
 */
export function analyticsAllowed(locale: Locale): boolean {
  return locale === "ru" || readConsent() === "1";
}
