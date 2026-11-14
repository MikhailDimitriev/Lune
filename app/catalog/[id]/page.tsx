import { getJewelryById } from "~/features/jewelry/api/queries";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const jewelryId = parseInt(id, 10);

  const jewelry = await getJewelryById(jewelryId);

  return (
    <main className="bg-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <nav className="mb-6">
          <a
            href="/catalog"
            className="text-dark hover:underline text-sm"
          >
            Back to catalog
          </a>
        </nav>

        {jewelry ? (
          <article className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
            <h1 className="text-2xl font-bold text-dark mb-2">
              Jewelry #{jewelryId}
            </h1>
            <p className="text-gray-500">
              Product page for <span className="font-medium">{jewelry.name}</span>
            </p>
          </article>
        ) : (
          <div className="text-center py-20">
            <h1 className="text-2xl font-bold text-dark">Jewelry #{jewelryId}</h1>
            <p className="mt-2 text-gray-500">Product not found.</p>
          </div>
        )}
      </div>
    </main>
  );
}
