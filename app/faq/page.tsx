import { FaqPage } from "~/_pages/faq";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — Lune",
  description:
    "Answers about ring sizing, jewelry care, custom pieces and returns at Lune.",
};

export default function FaqPageRoute() {
  return <FaqPage />;
}
