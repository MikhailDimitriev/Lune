import { AboutSection } from "./ui/about-section";
import { CollectionPreview } from "./ui/collection-preview";
import { CollectionsSection } from "./ui/collections";
import { CraftSection } from "./ui/craft-section";
import { Hero } from "./ui/hero";
import { ReviewsSection } from "./ui/reviews";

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
