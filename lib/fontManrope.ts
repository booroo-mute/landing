import { Manrope } from "next/font/google";

// Manrope — шрифт приложения; на лендинге он нужен только странице «Итогов»
// (components/yearReview). Отдельным модулем, а не в lib/fonts.ts: тот
// подключает SiteShell, и шрифт прелоадился бы на каждой странице сайта.
export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});
