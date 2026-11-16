interface JewelryInfoProps {
  type: string;
  name: string;
  price: number;
}

export function JewelryInfo({ type, name, price }: JewelryInfoProps) {
  return (
    <div className="flex flex-col gap-2">

      <span className="text-[16px] tracking-widest uppercase font-semibold">
        {type}
      </span>

      <h1 className="font-bold text-dark text-4xl!">
        {name}
      </h1>

      <div className="flex items-baseline gap-4">
        <p className="text-xl lg:text-2xl font-display font-medium tracking-wide">
          ${Number(price).toFixed(2)}
        </p>
      </div>
    </div>
  );
}
