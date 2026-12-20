"use client";

import { ShoppingCart } from "lucide-react";
import { addToCartAction } from "~/entities/cart";
import { useCartAction } from "~/entities/cart";

interface AddToCartButtonProps {
  jewelryId: number;
  isLoggedIn: boolean;
  /** Optional style override (used by the catalog card). */
  className?: string;
}

export function AddToCartButton({
  jewelryId,
  isLoggedIn,
  className,
}: AddToCartButtonProps) {
  const { execute, isPending } = useCartAction(addToCartAction, {
    successMessage: "Added to cart",
  });

  if (!isLoggedIn) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => execute(jewelryId)}
      disabled={isPending}
      className={className ?? "flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded border border-dark bg-dark text-white text-sm font-medium hover:opacity-70 transition disabled:opacity-50 disabled:pointer-events-none"}
    >
      <span>Add to cart</span>
      <ShoppingCart size={16} strokeWidth={1.8} />
    </button>
  );
}
