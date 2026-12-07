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
      <p className="block text-sm font-medium">Image</p>
      <div className="w-1/3">
        <input
          type="file"
          accept="image/*"
          disabled={!isInteractive}
          ref={fileInputRef}
          className="hidden"
          aria-label="Choose jewelry image"
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            void onFileChange(file);
          }}
        />
        <button
          type="button"
          disabled={!isInteractive}
          aria-label={previewUrl ? "Change jewelry image" : "Upload jewelry image"}
          className={`flex w-full aspect-square flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white text-center transition-colors hover:border-gray-400 hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900 disabled:cursor-default disabled:hover:border-gray-300 disabled:hover:bg-white ${
            previewUrl ? "p-1" : "p-6"
          }`}
          onClick={() => {
            fileInputRef.current?.click();
          }}
        >
          {previewUrl ? (
            <div className="flex h-full w-full min-h-0 flex-col items-center justify-center">
              <JewelryImagePreview
                src={previewUrl}
                alt={
                  selectedFile
                    ? "Selected jewelry preview"
                    : "Current jewelry image"
                }
                className="h-3/4 min-h-0"
              />
              <p className="w-full truncate text-sm font-medium text-gray-900">
                {selectedFile?.name ?? "Uploaded image"}
              </p>
              {isUploading && (
                <div className="w-full space-y-1 px-2">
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
            </div>
          ) : (
            <p className="text-sm text-gray-500">Click to upload image</p>
          )}
        </button>
        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            disabled={isPending}
            className="mt-2 w-full text-center text-md text-red-500 underline hover:text-red-700 disabled:cursor-default disabled:opacity-60"
          >
            {isUploading ? "Cancel upload" : "Remove image"}
          </button>
        )}
      </div>
      <FormError error={imageError} />
    </div>
  );
}
