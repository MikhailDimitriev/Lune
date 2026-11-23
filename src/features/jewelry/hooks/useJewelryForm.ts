"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";

import { addJewelryAction, type AddJewelryResult } from "../api/addJewelry";
import { VALIDATION_ERRORS } from "../lib/constants";
import { isValidImageFile } from "../lib/validation";

export function useJewelryForm() {
  const [state, formAction, isPending] = useActionState<
    AddJewelryResult,
    FormData
  >(addJewelryAction, { success: false, error: "" });

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);

  const releasePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  useEffect(() => releasePreviewUrl, [releasePreviewUrl]);

  const handleFileChange = (file: File | null): boolean => {
    releasePreviewUrl();
    setSelectedFile(null);
    setPreviewUrl(null);

    if (!file) {
      setImageError(null);
      return false;
    }

    if (!isValidImageFile(file)) {
      setImageError(VALIDATION_ERRORS.invalidImage);
      return false;
    }

    const url = URL.createObjectURL(file);
    previewUrlRef.current = url;
    setSelectedFile(file);
    setPreviewUrl(url);
    setImageError(null);

    return true;
  };

  const handleRemoveFile = () => {
    releasePreviewUrl();
    setSelectedFile(null);
    setPreviewUrl(null);
    setImageError(null);
  };

  return {
    formAction,
    selectedFile,
    previewUrl,
    imageError,
    handleFileChange,
    handleRemoveFile,
    isPending,
    error: state.success ? undefined : state.error,
  };
}
