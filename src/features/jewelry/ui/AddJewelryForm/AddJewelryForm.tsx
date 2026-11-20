"use client";

import { Input } from "~/shared/ui/input";
import { JewelryImageUpload } from "~/features/jewelry";
import { JewelryTypeSelect } from "~/features/jewelry";
import { VALID_JEWELRY_TYPES, JEWELRY_TYPE_LABELS } from "../../lib/constants";
import { AddJewelryButton } from "../AddJewelryButton";
import { FormError } from "../FormError";
import { useJewelryForm } from "~/features/jewelry";
import { BackButton } from "~/shared/ui/back-button";

export function AddJewelryForm() {
  const {
    formAction,
    name,
    setName,
    price,
    setPrice,
    type,
    setType,
    selectedFileName,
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
        value={name}
        onChange={(event) => setName(event.target.value)}
        required
        disabled={isPending}
      />
      <Input
        label="Price"
        name="price"
        type="number"
        placeholder="0.00"
        value={price}
        onChange={(event) => setPrice(event.target.value)}
        required
        disabled={isPending}
      />
      <JewelryImageUpload
        selectedFileName={selectedFileName}
        onFileChange={handleFileChange}
        onRemove={handleRemoveFile}
        isPending={isPending}
      />
      <JewelryTypeSelect
        value={type}
        onChange={setType}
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
