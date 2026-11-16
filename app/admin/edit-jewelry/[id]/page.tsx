import {BackButton} from "~/shared/ui/back-button";

interface EditJewelryPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditJewelryPage({
  params,
}: EditJewelryPageProps) {
  const { id } = await params;

  return (
    <main className="bg-white px-4 py-8">
      <BackButton href={"catalog"} />

      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-dark mb-6">
          Edit Jewelry #{id}
        </h1>
        <p className="text-gray-500">
          Edit page for jewelry <span className="font-medium">#{id}</span>.
        </p>
      </div>
    </main>
  );
}
