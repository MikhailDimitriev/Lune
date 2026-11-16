interface JewelryDescriptionProps {
  name: string;
}

export function JewelryDescription({ name }: JewelryDescriptionProps) {
  return (
    <div className="pt-6 border-t border-gray-200/60">
      <h2 className="text-3xl! font-display font-medium mb-4 tracking-wide">
        About this piece
      </h2>
      <p className="leading-relaxed max-w-md">
        Each piece is crafted with care and attention to detail.
        {` ` + name} is a timeless addition to your jewelry
        collection, designed to be treasured for years to come.
      </p>
    </div>
  );
}
