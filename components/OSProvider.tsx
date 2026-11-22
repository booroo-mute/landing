"use client";

import { createContext, useContext, useSyncExternalStore, ReactNode } from "react";

export type OS = "windows" | "macos" | "mobile" | "other";

const OSContext = createContext<OS | null>(null);

export function useOS(): OS {
  const os = useContext(OSContext);
  if (!os) {
    throw new Error("useOS must be used within OSProvider");
  }
  return os;
}

function isMobileDevice(userAgent: string): boolean {
  return /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|tablet/i.test(userAgent);
}

// Краулеры с мобильным UA (Googlebot Smartphone, YandexMobileBot, Lighthouse)
// остаются на «other»: иначе /download через 500 мс уводит их на
// beta.mute.ac/welcome с noindex, и поисковик исключает саму страницу.
// Защита стояла с 14.09.2026 и пропала 9.10 (a6d8b7e); к 22.11 Search Console
// показывал /download в «Исключено тегом noindex» и 0 показов за неделю.
export const BOT_UA = /bot|crawl|spider|lighthouse|headless|pagespeed|slurp|bingpreview/i;

const subscribe = () => () => {};
const serverOS = (): OS => "other";
function clientOS(): OS {
  const userAgent = navigator.userAgent.toLowerCase();
  if (BOT_UA.test(userAgent)) return "other";
  if (isMobileDevice(userAgent) || (userAgent.includes("mac") && navigator.maxTouchPoints > 1)) return "mobile";
  if (userAgent.includes("mac")) return "macos";
  if (userAgent.includes("win")) return "windows";
  return "other";
}

export function OSProvider({ children }: { children: ReactNode }) {
  const os = useSyncExternalStore(subscribe, clientOS, serverOS);
  return <OSContext.Provider value={os}>{children}</OSContext.Provider>;
}
