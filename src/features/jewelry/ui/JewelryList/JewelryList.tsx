import { JewelryCard } from "../JewelryCard";

interface JewelryItem {
  id: number;
  type: string;
  price: number | string;
  name: string;
  image: string;
}

interface JewelryListProps {
  jewelries: JewelryItem[];
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export default function JewelryList({
  jewelries,
  isLoggedIn,
  isAdmin,
}: JewelryListProps) {
  return (
    <ul
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      role="list"
    >
      {jewelries.map((jewelry) => (
        <li key={jewelry.id}>
          <JewelryCard
            id={jewelry.id}
            type={jewelry.type}
            price={jewelry.price}
            name={jewelry.name}
            image={jewelry.image}
            isLoggedIn={isLoggedIn}
            isAdmin={isAdmin}
          />
        </li>
      ))}
    </ul>
  );
}
