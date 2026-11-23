"use client";

import { addJewelryAction } from "~/features/jewelry";
import { JewelryForm } from "../JewelryForm";

export function AddJewelryForm() {
  return (
    <JewelryForm
      action={addJewelryAction}
      submitLabel="Add Jewelry"
      pendingLabel="Adding..."
      requireImage
    />
  );
}
