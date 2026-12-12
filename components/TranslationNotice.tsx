// Строка под заголовком английских переводов документов: силу имеет русский
// текст, английский дан для удобства.
export default function TranslationNotice({ ruHref }: { ruHref: string }) {
  return (
    <p className="body-text text-text-secondary mt-4 border border-[#1F1F1F] p-4">
      This is an English translation for convenience. The{" "}
      <a href={ruHref} hrefLang="ru" className="text-accent hover:underline">
        Russian version
      </a>{" "}
      is the legally binding one.
    </p>
  );
}
