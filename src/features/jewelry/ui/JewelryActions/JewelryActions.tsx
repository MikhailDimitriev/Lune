import { AddToCartButton } from "~/features/jewelry/ui/AddToCartButton";
import { EditLink } from "~/features/jewelry/ui/EditLink";

interface JewelryActionsProps {
  id: number;
  isLoggedIn: boolean;
  isAdmin: boolean;
}

export function JewelryActions({
  id,
  isLoggedIn,
  isAdmin,
}: JewelryActionsProps) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center mt-4">
      <AddToCartButton isLoggedIn={isLoggedIn} />
      <EditLink id={id} isAdmin={isAdmin} />
    </div>
  );
}
