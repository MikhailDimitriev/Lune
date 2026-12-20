import { AddToCartButton, RemoveFromCartButton } from "~/entities/cart";
import { EditLink } from "../EditLink";

interface JewelryActionsProps {
  id: number;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isAdded: boolean;
}

const primaryButton =
  "flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-dark px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-gold-light transition hover:bg-gold hover:text-dark disabled:pointer-events-none disabled:opacity-50";
const secondaryButton =
  "flex w-full cursor-pointer items-center justify-center gap-3 rounded-full border border-dark/30 px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-dark transition hover:border-dark disabled:pointer-events-none disabled:opacity-50";

export function JewelryActions({
  id,
  isLoggedIn,
  isAdmin,
  isAdded,
}: JewelryActionsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex-1">
        {isAdded ? (
          <RemoveFromCartButton
            jewelryId={id}
            isLoggedIn={isLoggedIn}
            className={secondaryButton}
          />
        ) : (
          <AddToCartButton
            jewelryId={id}
            isLoggedIn={isLoggedIn}
            className={primaryButton}
          />
        )}
      </div>
      <EditLink id={id} isAdmin={isAdmin} />
    </div>
  );
}
