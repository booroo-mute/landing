import { notFound } from "next/navigation";

// Любой адрес под /ja без своей страницы попадает сюда, чтобы посетитель
// увидел японскую 404 (app/ja/not-found.tsx), а не русскую из
// app/global-not-found.tsx. Как и у остальных notFound() из динамических
// маршрутов сайта, ответ 404, тело рисуется в браузере.
export default function JaCatchAll() {
  notFound();
}
