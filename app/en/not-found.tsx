import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata: Metadata = {
  title: "Page not found | Mute",
  description: "There is no such page on mute.ac: the link is out of date or the address has a typo.",
};

export default function NotFoundEn() {
  return <NotFoundContent locale="en" />;
}
