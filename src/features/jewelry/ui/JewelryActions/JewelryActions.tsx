import { AddToCartButton } from "~/features/jewelry/ui/AddToCartButton";
import { RemoveFromCartButton } from "~/features/jewelry/ui/RemoveFromCartButton";
import { EditLink } from "~/features/jewelry/ui/EditLink";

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
