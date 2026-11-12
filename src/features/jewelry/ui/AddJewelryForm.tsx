"use client";

import { Input } from "~/shared/ui/input";
import { JewelryImageUpload } from "./JewelryImageUpload";
import { JewelryTypeSelect } from "./JewelryTypeSelect";
import { AddJewelryButton } from "./AddJewelryButton";
import { FormError } from "./FormError";
import { useJewelryForm } from "../hooks/useJewelryForm";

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
    <form action={formAction} className="w-1/3 mx-auto my-12 space-y-4 text-white">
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
        required
        disabled={isPending}
      />
      <AddJewelryButton isPending={isPending} />
    </form>
  );
}
