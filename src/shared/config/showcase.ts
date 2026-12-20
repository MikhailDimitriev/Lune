/**
 * Photos of the current Lune catalog, cropped closer to the jewelry and used
 * as decorative images on the home page. Each piece appears only once on the
 * page (hero: Night Sky; category cards: Pearl Constellation, Crescent Whisper,
 * Crystal Dewdrop, Moonlit Blossom).
 */
import crystalTeardropImg from "~/shared/assets/showcase/crystal-teardrop.webp";
import littleStarImg from "~/shared/assets/showcase/little-star.webp";
import moonlightDuetImg from "~/shared/assets/showcase/moonlight-duet.webp";
import pearlBlossomImg from "~/shared/assets/showcase/pearl-blossom.webp";
import starfallImg from "~/shared/assets/showcase/starfall.webp";
import starlightCascadeImg from "~/shared/assets/showcase/starlight-cascade.webp";

export const showcaseImages = {
  // collection preview (sides)
  starlightCascade: starlightCascadeImg.src,
  moonlightDuet: moonlightDuetImg.src,
  // about section (arch)
  starfall: starfallImg.src,
  // reviews
  crystalTeardrop: crystalTeardropImg.src,
  littleStar: littleStarImg.src,
  pearlBlossom: pearlBlossomImg.src,
} as const;
