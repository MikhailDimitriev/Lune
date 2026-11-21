"use client";

import { useRef } from "react";

interface JewelryImageUploadProps {
  selectedFileName: string;
  onFileChange: (fileName: string) => void;
  onRemove: () => void;
  isPending: boolean;
}

export function JewelryImageUpload({
  selectedFileName,
  onFileChange,
  onRemove,
  isPending,
}: JewelryImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRemoveFile = () => {
    onRemove();
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">Image</label>
      <div
        className="flex flex-col justify-center w-1/3 aspect-square border-2 border-dashed border-gray-300 rounded-lg p-6 text-center bg-white hover:bg-gray-50 hover:border-gray-400 transition-colors cursor-pointer"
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
          required
          disabled={isPending}
          ref={fileInputRef}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            onFileChange(file ? file.name : "");
          }}
        />
        {selectedFileName ? (
          <div className="w-full flex flex-col items-center justify-center gap-2">
            <p className="text-sm text-gray-900 font-medium">{selectedFileName}</p>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                handleRemoveFile();
              }}
              disabled={isPending}
              className="text-md text-red-500 hover:text-red-700 underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Click to upload image</p>
        )}
      </div>
    </div>
  );
}
