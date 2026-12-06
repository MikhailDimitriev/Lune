"use client";

import type { RefObject } from "react";

import { FormError } from "../FormError";
import { JewelryImagePreview } from "../JewelryImagePreview";

interface JewelryImageUploadProps {
  fileInputRef: RefObject<HTMLInputElement | null>;
  selectedFile: File | null;
  previewUrl: string | null;
  imageError: string | null;
  onFileChange: (file: File | null) => void | Promise<void>;
  onRemove: () => void;
  isPending: boolean;
  isUploading: boolean;
  uploadProgress: number;
  canRemove: boolean;
}

export function JewelryImageUpload({
  fileInputRef,
  selectedFile,
  previewUrl,
  imageError,
  onFileChange,
  onRemove,
  isPending,
  isUploading,
  uploadProgress,
  canRemove,
}: JewelryImageUploadProps) {
  const isInteractive = !isPending && !isUploading;

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Image</label>
      <div
        className={`flex flex-col justify-center w-1/3 aspect-square border-2 border-dashed border-gray-300 rounded-lg text-center bg-white hover:bg-gray-50 hover:border-gray-400 transition-colors ${
          isInteractive ? "cursor-pointer" : "cursor-default"
        } ${previewUrl ? "p-1" : "p-6"}`}
        onClick={() => {
          if (isInteractive) {
            fileInputRef.current?.click();
          }
        }}
      >
        <input
          type="file"
          accept="image/*"
          disabled={!isInteractive}
          ref={fileInputRef}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            void onFileChange(file);
          }}
        />
        {previewUrl ? (
          <div className="w-full flex flex-col h-full items-center justify-center">
            <JewelryImagePreview
              src={previewUrl}
              alt={
                selectedFile
                  ? "Selected jewelry preview"
                  : "Current jewelry image"
              }
              className="h-3/4 min-h-0"
            />
            <p className="w-full text-sm text-gray-900 font-medium truncate">
              {selectedFile?.name ?? "Uploaded image"}
            </p>
            {isUploading && (
              <div className="w-full px-2 space-y-1">
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-gray-900 transition-[width] duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Uploading... {uploadProgress}%
                </p>
              </div>
            )}
            {canRemove && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onRemove();
                }}
                disabled={isPending}
                className="text-md text-red-500 hover:text-red-700 underline"
              >
                {isUploading ? "Cancel" : "Remove"}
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
