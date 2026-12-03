import { CraftsmanshipPage } from "~/_pages/craftsmanship";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Craftsmanship — Lune",
  description:
    "How Lune jewelry is made: materials, handcrafting, quality control and care.",
};

export default function CraftsmanshipPageRoute() {
  return <CraftsmanshipPage />;
}
