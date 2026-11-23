"use client";

import type { RefObject } from "react";

import { FormError } from "../FormError";
import { JewelryImagePreview } from "~/features/jewelry";

interface JewelryImageUploadProps {
  fileInputRef: RefObject<HTMLInputElement | null>;
  selectedFile: File | null;
  previewUrl: string | null;
  imageError: string | null;
  onFileChange: (file: File | null) => boolean;
  onRemove: () => void;
  isPending: boolean;
  requireImage: boolean;
}

export function JewelryImageUpload({
  fileInputRef,
  selectedFile,
  previewUrl,
  imageError,
  onFileChange,
  onRemove,
  isPending,
  requireImage,
}: JewelryImageUploadProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Image</label>
      <div
        className={`flex flex-col justify-center w-1/3 aspect-square border-2 border-dashed border-gray-300 rounded-lg text-center bg-white hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer ${previewUrl ? "p-1" : "p-6"}`}
        onClick={() => {
          if (!isPending) {
            fileInputRef.current?.click();
          }
        }}
      >
        <input
          type="file"
          name="image"
          accept="image/*"
          required={requireImage}
          disabled={isPending}
          ref={fileInputRef}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            const accepted = onFileChange(file);

            if (!accepted && event.target) {
              event.target.value = "";
            }
          }}
        />
        {previewUrl ? (
          <div className="w-full flex flex-col h-full items-center justify-center">
            <JewelryImagePreview
              src={previewUrl}
              alt={selectedFile ? "Selected jewelry preview" : "Current jewelry image"}
              className="h-3/4 min-h-0"
            />
            <p className="w-full text-sm text-gray-900 font-medium truncate">
              {selectedFile?.name ?? "Current image"}
            </p>
            {selectedFile && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onRemove();
                }}
                disabled={isPending}
                className="text-md text-red-500 hover:text-red-700 underline"
              >
                Remove
              </button>
            )}
          </div>
        ) : (
          <p className="text-sm text-gray-500">Click to upload image</p>
        )}
      </div>
      <FormError error={imageError} />
    </div>
  );
}
