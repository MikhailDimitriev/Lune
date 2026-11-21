import { collectionsList } from "../../model/collectionsLinks";
import { CollectionCard } from "../CollectionCard";

const CollectionsList = () => {
  return (
    <div className="grid w-full grid-cols-2 gap-6 lg:grid-cols-4">
      {collectionsList.map((item) => (
        <CollectionCard key={item.category} {...item} />
      ))}
    </div>
  );
};

export default CollectionsList;
