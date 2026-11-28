import { mapPrismaJewelryToItem } from "~/entities/jewelry";
import { DeleteJewelryButton, EditJewelryForm } from "~/features/jewelry";
import type { Jewelry } from "~/shared/db";

interface EditJewelryPageProps {
  jewelry: Jewelry;
}

export default function EditJewelryPage({ jewelry }: EditJewelryPageProps) {
  const { name, price, type, image } = mapPrismaJewelryToItem(jewelry);

  return (
    <main className="bg-dark py-6 inline-padding">
      <div className="w-full max-w-2xl mx-auto">
        <h1 className="font-display text-3xl text-white mb-6">Edit Jewelry</h1>

        <EditJewelryForm
          key={`edit-${jewelry.id}`}
          id={jewelry.id}
          initialValues={{ name, price, type, image }}
        />

        <DeleteJewelryButton
          key={`delete-${jewelry.id}`}
          id={jewelry.id}
          name={name}
        />
      </div>
    </main>
  );
}
