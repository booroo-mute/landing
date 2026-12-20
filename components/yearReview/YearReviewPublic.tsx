import type { CSSProperties } from "react";
import type { StaticImageData } from "next/image";
import { manrope } from "@/lib/fontManrope";
import {
  YEAR_REVIEW_CTA_URL,
  archetypeArtAlt,
  archetypeName,
  cardRows,
  knownArchetype,
  type YearReviewCard,
} from "@/lib/yearReview";
import { ICON_PATHS, WORDMARK_PATH, WORDMARK_VIEWBOX } from "@/lib/yearReviewIcons";
import recruit from "@/assets/year-review/art/recruit.png";
import insider from "@/assets/year-review/art/insider.png";
import regular from "@/assets/year-review/art/regular.png";
import veteran from "@/assets/year-review/art/veteran.png";
import legend from "@/assets/year-review/art/legend.png";
import YearReviewOpenButton from "./YearReviewOpenButton";
import styles from "./YearReviewPublic.module.css";

/**
 * Страница «Итогов» по ссылке, такая же, как в вебклиенте
 * (YearReviewPublicPage.js, ветка year-review-design): ночь, снег, в центре
 * карточка с финального слайда, внизу «Открыть Mute». Без карточки
 * (ссылку убрали, итоги истекли) на её месте одна строка текста.
 *
 * Картинки рангов здесь исходные, 192 × 128: браузер увеличивает их без
 * сглаживания (image-rendering: pixelated). Копии 432 × 288 рядом нужны
 * только PNG превью, см. lib/yearReviewCard.tsx.
 */
const ART: Record<string, StaticImageData> = { recruit, insider, regular, veteran, legend };

// Снег, как SNOW в YearReviewChapters.js вебклиента: 36 снежинок, по одной
// на колонку, проход 7–12 с, с отрицательной задержкой, чтобы снег шёл
// с первой секунды. Разброс постоянный: одинаков на сервере и при каждом открытии.
const SNOW_FLAKES = 36;
const SNOW = Array.from({ length: SNOW_FLAKES }, (_, i) => {
  const rand = (salt: number) => {
    const v = Math.sin((i + 1) * salt) * 43758.5453;
    return v - Math.floor(v);
  };
  const fall = 7 + rand(12.9898) * 5;
  // Три знака: вывод не зависит от того, как движок печатает длинные дроби.
  return {
    "--x": `${((i + rand(78.233)) * (100 / SNOW_FLAKES)).toFixed(3)}%`,
    "--fall": `${fall.toFixed(3)}s`,
    "--delay": `${(-rand(39.425) * fall).toFixed(3)}s`,
  } as CSSProperties;
});

function Card({ card }: { card: YearReviewCard }) {
  const id = knownArchetype(card.archetype);
  const art = ART[id];
  return (
    <div className={styles.card}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.art} src={art.src} width={art.width} height={art.height} alt={archetypeArtAlt(id)} />
      <div className={styles.identity}>
        <div>
          <h1 className={styles.rank}>{archetypeName(id)}</h1>
          <p className={styles.user}>
            {card.displayName} · Итоги {card.year}
          </p>
        </div>
        <svg className={styles.brand} viewBox={WORDMARK_VIEWBOX} role="img" aria-label="Mute">
          <path d={WORDMARK_PATH} fill="currentColor" />
        </svg>
      </div>
      <dl className={styles.rows}>
        {cardRows(card).map((row) => (
          <div key={row.icon}>
            <dt>
              <svg width={20} height={20} viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden="true">
                <path d={ICON_PATHS[row.icon]} fill="currentColor" />
              </svg>
              {row.label}
            </dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function YearReviewPublic({ card }: { card: YearReviewCard | null }) {
  return (
    <main className={`${styles.page} ${manrope.variable}`}>
      <div className={styles.panel}>
        <div className={styles.snow} aria-hidden="true">
          {SNOW.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </div>
        <div className={styles.stage}>
          {card ? <Card card={card} /> : <h1 className={styles.gone}>Эта ссылка больше не работает.</h1>}
        </div>
        <div className={styles.footer}>
          <YearReviewOpenButton href={YEAR_REVIEW_CTA_URL} placement={card ? "cta" : "gone"} className={styles.button}>
            Открыть Mute
          </YearReviewOpenButton>
        </div>
      </div>
    </main>
  );
}
