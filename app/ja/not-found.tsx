import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata: Metadata = {
  title: "ページが見つかりません | Mute",
  description: "お探しのページは見つかりませんでした。リンクが古いか、アドレスに誤りがある可能性があります。",
};

export default function NotFoundJa() {
  return <NotFoundContent locale="ja" />;
}
