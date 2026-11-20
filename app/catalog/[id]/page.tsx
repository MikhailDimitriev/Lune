import type { Metadata } from "next";
import { getJewelryById } from "~/features/jewelry/api/queries";
import { JewelryPage } from "~/_pages/catalog";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const jewelryId = parseInt(id, 10);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    return {
      title: "Jewelry not found — Lune",
      description: "The requested jewelry item could not be found.",
    };
  }

  return {
    title: `${jewelry.name} — Lune`,
    description: `${jewelry.name} (${jewelry.type}) — ${Number(jewelry.price).toFixed(2)} USD.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const jewelryId = parseInt(id, 10);

  return <JewelryPage jewelryId={jewelryId} />;
}
