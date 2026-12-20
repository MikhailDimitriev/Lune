import Link from "next/link";
import CollectionsList from "../CollectionsList/CollectionsList";

export const CollectionsSection = () => {
  return (
    <section className="inline-padding bg-dark py-20 lg:py-24">
      <div className="custom-text-gold flex flex-col items-center gap-12">
        <div className="flex flex-col gap-4">
          <p className="eyebrow">Collections</p>

          <h2>Find your magic</h2>
        </div>

        <CollectionsList />

        <Link href="/catalog" className="btn-gold">
          View all collections <span aria-hidden>✦</span>
        </Link>
      </div>
    </section>
  );
};
