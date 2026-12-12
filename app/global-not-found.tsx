import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import NotFoundContent from "@/components/NotFoundContent";
import { NOT_FOUND_METADATA } from "@/lib/notFoundMeta";
import { metadata as ruMetadata } from "./(ru)/layout";

// 404 для адресов, под которые нет маршрута. Корневых layout два, поэтому
// Next не может собрать общий not-found и рендерит этот файл без layout
// (experimental.globalNotFound в next.config.ts): обвязку <html>, стили и
// шрифт он подключает сам через SiteShell, а метаданные сайта берёт из
// русского layout, чтобы <head> страницы 404 не отличался от прежнего.
export const metadata: Metadata = { ...ruMetadata, ...NOT_FOUND_METADATA };

export default function GlobalNotFound() {
  return (
    <SiteShell locale="ru">
      <NotFoundContent />
    </SiteShell>
  );
}
