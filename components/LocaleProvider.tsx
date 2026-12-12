"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";

// Язык страницы для клиентских компонентов (шапка, кнопки, баннеры). Его
// задаёт корневой layout через SiteShell; серверные компоненты получают
// язык пропом locale.
const LocaleContext = createContext<Locale>("ru");

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}
