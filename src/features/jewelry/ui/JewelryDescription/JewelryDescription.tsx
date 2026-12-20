import { getJewelryDescription } from "../../model/descriptions";

interface JewelryDescriptionProps {
  name: string;
}

export function JewelryDescription({ name }: JewelryDescriptionProps) {
  return (
    <p className="border-t border-dark/10 pt-6 text-lg leading-relaxed text-dark/75">
      {getJewelryDescription(name)}
    </p>
  );
}
