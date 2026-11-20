import { Jewelry as PrismaJewelry } from "@/lib/generated/prisma/client";

import { BackButton } from "~/shared/ui/back-button";
import { JewelryImage } from "~/features/jewelry/ui/JewelryImage";
import { JewelryInfo } from "~/features/jewelry/ui/JewelryInfo";
import { JewelryNotFound } from "~/features/jewelry/ui/JewelryNotFound";
import { JewelryActions } from "~/features/jewelry/ui/JewelryActions";
import { JewelryDescription } from "~/features/jewelry/ui/JewelryDescription";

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
      <section className="flex-1 inline-padding pt-16 pb-24">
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
