import { showcaseImages } from "~/shared/config/showcase";

export type ReviewsItemProps = {
  text: string;
  name: string;
  product: string;
  image: string;
};

export const reviews: ReviewsItemProps[] = [
  {
    text: "The bracelet is even more beautiful in person. I feel so special wearing it.",
    name: "Alina",
    product: "Crystal Teardrop",
    image: showcaseImages.crystalTeardrop,
  },
  {
    text: "You can feel the love and attention in every detail. Absolutely stunning.",
    name: "Marie",
    product: "Little Star",
    image: showcaseImages.littleStar,
  },
  {
    text: "My new favorite jewelry brand. Everything is magical.",
    name: "Sofia",
    product: "Pearl Blossom",
    image: showcaseImages.pearlBlossom,
  },
];
