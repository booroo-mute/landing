import CallCard from "./CallCard";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

// Скриншоты карточек по порядку: звонок, чат. Подписи: lib/ui/<язык>.ts (calls).
const CARD_IMAGES = ["/screenshots/mute-voice-chat-group-call.webp", "/screenshots/mute-voice-chat-text-chat.webp"];

export default function CallsCards({ locale = "ru" }: { locale?: Locale }) {
  const t = getUi(locale).calls;
  return (
    <section className="w-full py-16 md:py-20 lg:!py-[132px] bg-background-tertiary">
      <div className="container">
        <h2 className="title-large">{t.heading}</h2>
        <div className="mt-6 md:mt-8 flex flex-col md:flex-row gap-4 md:gap-6">
          {t.cards.map((card, i) => (
            <CallCard
              key={card.title}
              title={card.title}
              description={card.description}
              imageSrc={CARD_IMAGES[i]}
              imageAlt={card.imageAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
