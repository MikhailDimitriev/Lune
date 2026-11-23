import braceletsImg from "~/shared/assets/collections/bracelets.png";
import earringsImg from "~/shared/assets/collections/earrings.png";
import necklaceImg from "~/shared/assets/collections/necklace.png";
import ringsImg from "~/shared/assets/collections/rings.png";

export const collectionsList = [
  { name: "Necklaces", type: "necklace", image: necklaceImg.src },
  { name: "Earrings", type: "earring", image: earringsImg.src },
  { name: "Rings", type: "ring", image: ringsImg.src },
  { name: "Bracelets", type: "bracelet", image: braceletsImg.src },
];

export type CollectionItemProps = (typeof collectionsList)[number];
