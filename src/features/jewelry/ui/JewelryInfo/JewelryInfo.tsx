interface JewelryInfoProps {
  type: string;
  name: string;
  price: number;
}

export function JewelryInfo({ type, name, price }: JewelryInfoProps) {
  return (
    <div className="flex flex-col gap-4">
      <span className="star-after text-[12px] uppercase tracking-[0.3em] text-dark/60">
        {type}
      </span>

      <h1 className="text-5xl! lg:text-6xl! leading-[1.05] text-dark">{name}</h1>

      <p className="font-display text-3xl font-medium tracking-wide text-dark/90">
        ${price.toFixed(2)}
      </p>
    </div>
  );
}
