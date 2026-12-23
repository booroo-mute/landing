// Строка под заголовком переводов документов: силу имеет русский текст,
// перевод дан для удобства. По умолчанию английская; для /ja японская.
export default function TranslationNotice({ ruHref, locale = "en" }: { ruHref: string; locale?: "en" | "ja" }) {
  const box = "body-text text-text-secondary mt-4 border border-[#1F1F1F] p-4";
  const link = "text-accent hover:underline";
  if (locale === "ja") {
    return (
      <p className={box}>このページは参考のための日本語訳です。<a href={ruHref} hrefLang="ru" className={link}>ロシア語版</a>が正本です。法的効力を持つのはロシア語版のみです。</p>
    );
  }
  return (
    <p className={box}>
      This is an English translation for convenience. The{" "}
      <a href={ruHref} hrefLang="ru" className={link}>
        Russian version
      </a>{" "}
      is the legally binding one.
    </p>
  );
}
