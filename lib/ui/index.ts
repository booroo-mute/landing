import type { Locale } from "@/lib/i18n";
import { ru, type UiStrings } from "./ru";
import { en } from "./en";
import { ja } from "./ja";

export type { UiStrings };

const DICTIONARIES: Record<Locale, UiStrings> = { ru, en, ja };

/** Строки общих компонентов для языка страницы. */
export function getUi(locale: Locale): UiStrings {
  return DICTIONARIES[locale];
}
