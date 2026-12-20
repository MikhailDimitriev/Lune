import type { JewelryItem } from "~/entities/jewelry";
import { JewelryCard } from "../JewelryCard";

interface JewelryListProps {
  jewelries: JewelryItem[];
  isLoggedIn: boolean;
  isAdmin: boolean;
  addedJewelryIds: number[];
}

export default function JewelryList({
  jewelries,
  isLoggedIn,
  isAdmin,
  addedJewelryIds,
}: JewelryListProps) {
  const addedIdsSet = new Set(addedJewelryIds);

  return (
    <ul
      className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 pb-12"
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
            isAdded={addedIdsSet.has(jewelry.id)}
          />
        </li>
      ))}
    </ul>
  );
}
