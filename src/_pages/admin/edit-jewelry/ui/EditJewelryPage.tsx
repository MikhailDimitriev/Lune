import { mapPrismaJewelryToItem } from "~/entities/jewelry";
import { EditJewelryForm } from "~/features/jewelry";
import type { Jewelry } from "~/shared/db";

interface EditJewelryPageProps {
  jewelry: Jewelry;
}

export default function EditJewelryPage({ jewelry }: EditJewelryPageProps) {
  const { name, price, type, image } = mapPrismaJewelryToItem(jewelry);

  return (
    <main className="bg-dark py-6">
      <div className="w-full max-w-2xl mx-auto px-4">
        <h1 className="font-display text-3xl text-white mb-6">Edit Jewelry</h1>
        <EditJewelryForm
          key={jewelry.id}
          id={jewelry.id}
          initialValues={{ name, price, type, image }}
        />
      </div>
    </main>
  );
}
