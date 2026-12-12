import FeatureItem from "./FeatureItem";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

// Карточки и страницы, на которые они ведут: lib/ui/<язык>.ts (features).
export default function FeatureList({ locale = "ru" }: { locale?: Locale }) {
  return (
    <section className="w-full py-16 md:py-20 lg:!py-[132px] bg-background-primary">
      <div className="container grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-10 md:gap-x-6 lg:gap-x-5 gap-y-12 md:gap-y-14 lg:gap-y-16">
        {getUi(locale).features.map((item) => (
          <FeatureItem key={item.title} title={item.title} description={item.description} icon={item.icon} href={item.href} />
        ))}
      </div>
    </section>
  );
}
