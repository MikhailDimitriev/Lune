/**
 * Category cards on the home page ("Find your magic").
 * Model photos wearing pieces from the current Lune catalog:
 * Pearl Constellation, Crescent Whisper, Crystal Dewdrop, Moonlit Blossom.
 * The previous photos are still in this folder (necklace.webp, earrings.webp...).
 */
import braceletsImg from "~/shared/assets/collections/bracelets-model.webp";
import earringsImg from "~/shared/assets/collections/earrings-model.webp";
import necklaceImg from "~/shared/assets/collections/necklace-model.webp";
import ringsImg from "~/shared/assets/collections/rings-model.webp";

export const collectionsList = [
  { name: "Necklaces", type: "necklace", image: necklaceImg.src },
  { name: "Earrings", type: "earring", image: earringsImg.src },
  { name: "Rings", type: "ring", image: ringsImg.src },
  { name: "Bracelets", type: "bracelet", image: braceletsImg.src },
];

export type CollectionItemProps = (typeof collectionsList)[number];
