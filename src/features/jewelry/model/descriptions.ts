/**
 * Product descriptions shown on the product page, keyed by product name.
 * Kept in code (no database change). Unknown names fall back to a generic text.
 */
export const JEWELRY_DESCRIPTIONS: Record<string, string> = {
  "Starlight Cascade":
    "Statement earrings that fall like a shower of starlight: a crystal star, a sparkling butterfly and fine gold chains with freshwater pearls, finished with faceted crystal drops that catch every movement.",
  "Crystal Dewdrop":
    "A slender gold band crowned with a pear-cut crystal, framed by tiny crystal leaves and seed pearls — like a drop of morning dew resting on a twig.",
  "Starlight Dew":
    "A dainty ring scattered with tiny crystal stars and seed pearls. Delicate enough to wear every day, bright enough to feel like a small wish on your finger.",
  "Moonlit Blossom":
    "An open gold bangle finished with two crystal flowers with pearl centres, and a tiny crystal drop that sways as you move.",
  "Crystal Teardrop":
    "A fine gold charm bracelet with little crystal stars, pearl drops and faceted crystal teardrops — a soft, constant shimmer at your wrist.",
  "Little Star":
    "Small crystal star earrings with a pearl heart and two short chains ending in a pearl and a crystal drop. Quiet sparkle for every day.",
  Starfall:
    "A whisper-thin gold necklace with a crystal star pendant and three tiny cascading chains of pearls and crystal drops — our signature piece.",
  "Night Sky":
    "A delicate chain necklace set with crystal stars and pearls, with three tiny crystal drops at its centre, like a small constellation resting on your collarbone.",
  "Crescent Whisper":
    "Crescent earrings set with crystals and a single pearl, with a light cascade of fine chains and crystal drops below.",
  "Pearl Constellation":
    "A choker of luminous freshwater pearls with three crystal stars and a tiny crystal teardrop at the centre.",
  "Pearl Blossom":
    "A fine gold ring with a crystal-petal flower and a lustrous pearl at its heart — romantic, light and easy to stack.",
  "Moonlight Duet":
    "Two strands in one: freshwater pearls and a fine crystal-set gold chain, joined by a crystal star clasp with a tiny drop.",
};

export function getJewelryDescription(name: string): string {
  return (
    JEWELRY_DESCRIPTIONS[name] ??
    `Each piece is crafted with care and attention to detail. ${name} is a timeless addition to your jewelry collection, designed to be treasured for years to come.`
  );
}
