"use client";

import { Trash2 } from "lucide-react";
import { removeFromCartAction } from "~/entities/cart";
import { useCartAction } from "~/entities/cart";

interface RemoveFromCartButtonProps {
  jewelryId: number;
  isLoggedIn: boolean;
  /** Optional style override (used by the catalog card). */
  className?: string;
}

export function RemoveFromCartButton({
  jewelryId,
  isLoggedIn,
  className,
}: RemoveFromCartButtonProps) {
  const { execute, isPending } = useCartAction(removeFromCartAction, {
    successMessage: "Removed from cart",
  });

  if (!isLoggedIn) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => execute(jewelryId)}
      disabled={isPending}
      className={className ?? "flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded border border-red-300 bg-white text-red-700 text-sm font-medium hover:bg-red-50 hover:border-red-400 transition disabled:opacity-50 disabled:pointer-events-none"}
    >
      <span>Remove from cart</span>
      <Trash2 size={16} strokeWidth={1.8} />
    </button>
  );
}
