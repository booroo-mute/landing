import { Golos_Text } from "next/font/google";

// Один экземпляр шрифта на весь сайт: его подключают оба корневых layout
// и страница 404, поэтому вызов next/font вынесен из layout сюда.
export const golosText = Golos_Text({
  variable: "--font-golos",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});
