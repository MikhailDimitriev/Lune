import { craftItems } from "../../model/craftData";
import { CraftItem } from "../CraftItem";

const CraftList = () => {
  return (
    <div className="grid w-full max-w-7xl grid-cols-2 divide-gold/15 lg:grid-cols-4 lg:divide-x">
      {craftItems.map((item) => (
        <CraftItem key={item.title} {...item} />
      ))}
    </div>
  );
};

export default CraftList;
