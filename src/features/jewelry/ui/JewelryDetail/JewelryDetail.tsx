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
      <section className="inline-padding pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <BackButton
            href="catalog"
            className="mb-8 text-[12px] uppercase tracking-[0.2em] text-dark/70 hover:text-dark hover:no-underline"
          />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
            <JewelryImage src={jewelry.image} alt={jewelry.name} />

            <div className="flex w-full max-w-lg flex-col gap-8">
              <JewelryInfo
                type={jewelry.type}
                name={jewelry.name}
                price={Number(jewelry.price)}
              />

              <JewelryDescription name={jewelry.name} />

              <JewelryActions
                id={jewelry.id}
                isLoggedIn={isLoggedIn}
                isAdmin={isAdmin}
                isAdded={isAdded}
              />

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
