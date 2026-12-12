import NotFoundContent from "@/components/NotFoundContent";
import { NOT_FOUND_METADATA } from "@/lib/notFoundMeta";

// notFound() из русских страниц. Адреса без маршрута обслуживает
// app/global-not-found.tsx: при двух корневых layout общий not-found
// собрать не из чего.
export const metadata = NOT_FOUND_METADATA;

export default function NotFound() {
  return <NotFoundContent />;
}
