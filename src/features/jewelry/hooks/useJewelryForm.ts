"use client";

import { useActionState, useCallback, useEffect, useRef, useState } from "react";

import { VALIDATION_ERRORS } from "../lib/constants";
import { isValidImageFile } from "../lib/validation";
import type {
  JewelryFormAction,
  JewelryFormInitialValues,
  JewelryFormResult,
  JewelryFormValues,
} from "../model/types";

interface UseJewelryFormOptions {
  action: JewelryFormAction;
  initialValues?: JewelryFormInitialValues;
}

const INITIAL_STATE: JewelryFormResult = { success: true };

export function useJewelryForm({
  action,
  initialValues,
}: UseJewelryFormOptions) {
  const [state, baseFormAction, isPending] = useActionState<
    JewelryFormResult,
    FormData
  >(action, INITIAL_STATE);

  const [values, setValues] = useState<JewelryFormValues>({
    name: initialValues?.name ?? "",
    price: initialValues ? String(initialValues.price) : "",
    type: initialValues?.type ?? "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialValues?.image ?? null,
  );
  const [imageError, setImageError] = useState<string | null>(null);

  const error = state.success ? undefined : state.error;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);

  const releasePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  useEffect(() => releasePreviewUrl, [releasePreviewUrl]);

  const resetFileSelection = useCallback(() => {
    releasePreviewUrl();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    setSelectedFile(null);
    setPreviewUrl(initialValues?.image ?? null);
    setImageError(null);
  }, [initialValues?.image, releasePreviewUrl]);

  const handleValueChange = (field: keyof JewelryFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleFileChange = (file: File | null): boolean => {
    releasePreviewUrl();
    setSelectedFile(null);
    setPreviewUrl(initialValues?.image ?? null);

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
    resetFileSelection();
  };

  const formAction = useCallback(
    (formData: FormData) => {
      resetFileSelection();
      return baseFormAction(formData);
    },
    [baseFormAction, resetFileSelection],
  );

  return {
    values,
    handleValueChange,
    formAction,
    fileInputRef,
    selectedFile,
    previewUrl,
    imageError,
    handleFileChange,
    handleRemoveFile,
    isPending,
    error,
  };
}
