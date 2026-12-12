import { notFound } from "next/navigation";

// Any address under /en without a page of its own lands here, so the visitor
// gets the English 404 (app/en/not-found.tsx) and not the Russian one from
// app/global-not-found.tsx. Like every notFound() from a dynamic route on
// this site, the response is a 404 whose body is drawn in the browser.
export default function EnCatchAll() {
  notFound();
}
