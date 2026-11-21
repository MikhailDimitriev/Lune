import { AddToCartButton, RemoveFromCartButton } from "~/entities/cart";
import { EditLink } from "../EditLink";

interface JewelryActionsProps {
  id: number;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAdded: boolean;
}

export function JewelryActions({
  id,
  isLoggedIn,
  isAdmin,
  isAdded,
}: JewelryActionsProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center mt-4">
      {isAdded ? (
        <RemoveFromCartButton jewelryId={id} isLoggedIn={isLoggedIn} />
      ) : (
        <AddToCartButton jewelryId={id} isLoggedIn={isLoggedIn} />
      )}
      <EditLink id={id} isAdmin={isAdmin} />
    </div>
  );
}
