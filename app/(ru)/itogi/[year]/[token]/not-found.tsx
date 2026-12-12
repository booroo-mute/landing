import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ButtonPrimary from "@/components/ButtonPrimary";
import { webAppUrl } from "@/lib/webApp";

// Ссылку на «Итоги» убрали, итоги истекли или бэкенд не ответил.
// noindex для not-found Next добавляет сам.
export const metadata: Metadata = {
  title: "Ссылка больше не работает — Mute",
  description: "Владелец убрал ссылку на свои итоги года, или они уже недоступны.",
};

export default function YearReviewGone() {
  return (
    <>
      <Header />
      <main className="container">
        <div className="max-w-[920px] mx-auto pt-16 md:pt-24 lg:pt-[120px] pb-16 md:pb-24 lg:pb-[120px] text-center">
          <h1 className="title-large">Эта ссылка больше не работает.</h1>
          <div className="mt-8 md:mt-10 flex justify-center">
            <ButtonPrimary href={webAppUrl("year-review", "gone")} placement="year-review-gone">
              Открыть Mute
            </ButtonPrimary>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
