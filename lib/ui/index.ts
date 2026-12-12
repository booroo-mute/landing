import type { Locale } from "@/lib/i18n";
import { ru, type UiStrings } from "./ru";

export type { UiStrings };

// Английский словарь добавляется вместе с первыми страницами под /en; до
// тех пор маршрутов с locale="en" нет, и запасной вариант недостижим.
const DICTIONARIES: Partial<Record<Locale, UiStrings>> = { ru };

/** Строки общих компонентов для языка страницы. */
export function getUi(locale: Locale): UiStrings {
  return DICTIONARIES[locale] ?? ru;
}
