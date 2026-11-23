"use client";

import { Input } from "~/shared/ui/input";
import { BackButton } from "~/shared/ui/back-button";
import { VALID_JEWELRY_TYPES, JEWELRY_TYPE_LABELS } from "../../lib/constants";
import { useJewelryForm } from "~/features/jewelry";
import { JewelryImageUpload } from "~/features/jewelry";
import { JewelryTypeSelect } from "~/features/jewelry";
import { AddJewelryButton } from "../AddJewelryButton";
import { FormError } from "../FormError";

export function AddJewelryForm() {
  const {
    formAction,
    selectedFile,
    previewUrl,
    imageError,
    handleFileChange,
    handleRemoveFile,
    isPending,
    error,
  } = useJewelryForm();

  return (
    <form action={formAction} className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6">
      <BackButton href={"catalog"} />

      <FormError error={error} />

      <Input
        label="Name"
        name="name"
        type="text"
        placeholder="Jewelry name"
        required
        disabled={isPending}
      />
      <Input
        label="Price"
        name="price"
        type="number"
        placeholder="0.00"
        required
        disabled={isPending}
      />
      <JewelryImageUpload
        selectedFile={selectedFile}
        previewUrl={previewUrl}
        imageError={imageError}
        onFileChange={handleFileChange}
        onRemove={handleRemoveFile}
        isPending={isPending}
      />
      <JewelryTypeSelect
        options={VALID_JEWELRY_TYPES.map((type) => ({
          value: type,
          label: JEWELRY_TYPE_LABELS[type],
        }))}
        required
        disabled={isPending}
      />
      <AddJewelryButton isPending={isPending} />
    </form>
  );
}
