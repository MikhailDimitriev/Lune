import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditJewelryPage } from "~/_pages/admin/edit-jewelry";
import { getJewelryById } from "~/features/jewelry/index.server";
import { parsePositiveInt } from "~/shared/lib/params";
import { createPageMetadata } from "~/shared/lib/seo";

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

export const metadata: Metadata = createPageMetadata({
  title: "Edit jewelry",
  description: "Edit a jewelry item.",
  path: "/admin/edit-jewelry",
  index: false,
});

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
