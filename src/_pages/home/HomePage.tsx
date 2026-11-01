import { AboutSection } from "~/widgets/about-section";
import { CollectionPreview } from "~/widgets/collection-preview";
import { CollectionsSection } from "~/widgets/collections";
import { CraftSection } from "~/widgets/craft-section";
import { Hero } from "~/widgets/hero";
import { ReviewsSection } from "~/widgets/reviews";

export default function HomePage() {
  return (
    <main>
      <Hero />

      <CollectionPreview />

      <CollectionsSection />

      <AboutSection />

      <CraftSection />

      <ReviewsSection />
    </main>
  );
}
