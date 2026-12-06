import braceletsImg from "~/shared/assets/collections/bracelets.webp";
import earringsImg from "~/shared/assets/collections/earrings.webp";
import necklaceImg from "~/shared/assets/collections/necklace.webp";
import ringsImg from "~/shared/assets/collections/rings.webp";

export const collectionsList = [
  { name: "Necklaces", type: "necklace", image: necklaceImg.src },
  { name: "Earrings", type: "earring", image: earringsImg.src },
  { name: "Rings", type: "ring", image: ringsImg.src },
  { name: "Bracelets", type: "bracelet", image: braceletsImg.src },
];

export type CollectionItemProps = (typeof collectionsList)[number];
