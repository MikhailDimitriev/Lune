"use client";

import { Button } from "~/shared/ui/button";

interface AddJewelryButtonProps {
  isPending: boolean;
}

export function AddJewelryButton({ isPending }: AddJewelryButtonProps) {
  return (
    <Button
      type="submit"
      variant="primary"
      fullWidth
      disabled={isPending}
      className="py-3"
    >
      {isPending ? "Adding..." : "Add Jewelry"}
    </Button>
  );
}
