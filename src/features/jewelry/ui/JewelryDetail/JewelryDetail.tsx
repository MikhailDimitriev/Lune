import type { Jewelry as PrismaJewelry } from "~/shared/db";

import { BackButton } from "~/shared/ui/back-button";
import { JewelryImage } from "../JewelryImage";
import { JewelryInfo } from "../JewelryInfo";
import { JewelryNotFound } from "../JewelryNotFound";
import { JewelryActions } from "../JewelryActions";
import { JewelryDescription } from "../JewelryDescription";

interface JewelryDetailProps {
  jewelry: PrismaJewelry | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAdded: boolean;
}

export function JewelryDetail({
  jewelry,
  isLoggedIn,
  isAdmin,
  isAdded,
}: JewelryDetailProps) {
  if (!jewelry) {
    return <JewelryNotFound />;
  }

  return (
    <main className="flex flex-col text-dark custom-bg-gold">
      <section className="flex-1 inline-padding pt-8 pb-12 lg:pt-16 lg:pb-24">
        <BackButton href={"catalog"} />

        <div className="relative mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="lg:col-span-1">
            <JewelryImage src={jewelry.image} alt={jewelry.name} />
          </div>

          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/40">
              <JewelryInfo
                type={jewelry.type}
                name={jewelry.name}
                price={Number(jewelry.price)}
              />

              <JewelryActions
                id={jewelry.id}
                isLoggedIn={isLoggedIn}
                isAdmin={isAdmin}
                isAdded={isAdded}
              />

              <JewelryDescription name={jewelry.name} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
