import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditJewelryPage } from "~/_pages/admin/edit-jewelry";
import { getJewelryById } from "~/features/jewelry/index.server";
import { parsePositiveInt } from "~/shared/lib/params";

interface EditJewelryPageProps {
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
}: EditJewelryPageProps): Promise<Metadata> {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    return {
      title: "Jewelry not found — Lune",
      description: "The requested jewelry item could not be found.",
    };
  }

  return {
    title: `Edit ${jewelry.name} — Lune`,
    description: `Edit ${jewelry.name} (${jewelry.type}).`,
  };
}

export default async function EditJewelryRoute({
  params,
}: EditJewelryPageProps) {
  const jewelryId = getValidJewelryId((await params).id);
  const jewelry = await getJewelryById(jewelryId);

  if (!jewelry) {
    notFound();
  }

  return <EditJewelryPage jewelry={jewelry} />;
}
