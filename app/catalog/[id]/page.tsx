import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getJewelryById } from "~/features/jewelry/index.server";
import { parsePositiveInt } from "~/shared/lib/params";
import { JewelryPage } from "~/_pages/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

function getValidJewelryId(id: string): number {
  const jewelryId = parsePositiveInt(id);

  if (jewelryId === null) {
    notFound();
  }

  return jewelryId;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    return {
      title: "Jewelry not found — Lune",
      description: "The requested jewelry item could not be found.",
    };
  }

  return {
    title: `${jewelry.name} — Lune`,
    description: `${jewelry.name} (${jewelry.type}) — ${jewelry.price.toNumber().toFixed(2)} USD.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    notFound();
  }

  return <JewelryPage jewelry={jewelry} />;
}
