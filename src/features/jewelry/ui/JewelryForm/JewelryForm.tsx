"use client";

import { BackButton } from "~/shared/ui/back-button";
import { Button } from "~/shared/ui/button";
import { Input } from "~/shared/ui/input";

import { useJewelryForm } from "../../hooks/useJewelryForm";
import { JEWELRY_TYPE_LABELS, VALID_JEWELRY_TYPES } from "../../lib/constants";
import type {
  JewelryFormAction,
  JewelryFormInitialValues,
} from "../../model/types";
import { FormError } from "../FormError";
import { JewelryImageUpload } from "../JewelryImageUpload";
import { JewelryTypeSelect } from "../JewelryTypeSelect";

interface JewelryFormProps {
  action: JewelryFormAction;
  initialValues?: JewelryFormInitialValues;
  submitLabel: string;
  pendingLabel: string;
  backHref?: string;
}

export function JewelryForm({
  action,
  initialValues,
  submitLabel,
  pendingLabel,
  backHref = "catalog",
}: JewelryFormProps) {
  const {
    values,
    handleValueChange,
    formAction,
    fileInputRef,
    selectedFile,
    uploadedImage,
    previewUrl,
    imageError,
    handleFileChange,
    handleRemoveFile,
    isPending,
    isUploading,
    uploadProgress,
    error,
  } = useJewelryForm({ action, initialValues });

  const isBusy = isPending || isUploading;

  return (
    <form
      action={formAction}
      className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 space-y-6"
    >
      <BackButton href={backHref} />

      <FormError error={error} />

      <input type="hidden" name="image" value={uploadedImage?.url ?? ""} />
      <input
        type="hidden"
        name="imagePublicId"
        value={uploadedImage?.publicId ?? ""}
      />

      <Input
        label="Name"
        name="name"
        type="text"
        placeholder="Jewelry name"
        required
        disabled={isBusy}
        value={values.name}
        onChange={(event) => handleValueChange("name", event.target.value)}
      />

      <Input
        label="Price"
        name="price"
        type="number"
        placeholder="0.00"
        min="0.01"
        step="0.01"
        required
        disabled={isBusy}
        value={values.price}
        onChange={(event) => handleValueChange("price", event.target.value)}
      />

      <JewelryImageUpload
        fileInputRef={fileInputRef}
        selectedFile={selectedFile}
        previewUrl={previewUrl}
        imageError={imageError}
        onFileChange={handleFileChange}
        onRemove={handleRemoveFile}
        isPending={isPending}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        canRemove={Boolean(uploadedImage) || isUploading}
      />

      <JewelryTypeSelect
        options={VALID_JEWELRY_TYPES.map((type) => ({
          value: type,
          label: JEWELRY_TYPE_LABELS[type],
        }))}
        value={values.type}
        onChange={(value) => handleValueChange("type", value)}
        required
        disabled={isBusy}
      />

      <Button
        type="submit"
        variant="primary"
        fullWidth
        disabled={isBusy}
        className="py-3"
      >
        {isUploading
          ? "Uploading image..."
          : isPending
            ? pendingLabel
            : submitLabel}
      </Button>
    </form>
  );
}
