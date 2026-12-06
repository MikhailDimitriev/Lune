"use client";

import {
  useActionState,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { createUploadSignatureAction } from "~/features/jewelry";
import { deleteUploadedImageAction } from "~/features/jewelry";
import { uploadJewelryImage } from "../lib/cloudinaryUpload";
import { VALIDATION_ERRORS } from "../lib/constants";
import { validateImageFile } from "../lib/validation";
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

export type UploadedImage = {
  url: string;
  publicId: string;
};

const INITIAL_STATE: JewelryFormResult = { success: true };

function deleteOrphanImage(publicId: string): void {
  void deleteUploadedImageAction(publicId).catch(() => undefined);
}

function isAbortError(error: unknown): boolean {
  return error instanceof Error && error.name === "AbortError";
}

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
    price: initialValues ? initialValues.price.toFixed(2) : "",
    type: initialValues?.type ?? "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedImage, setUploadedImage] = useState<UploadedImage | null>(
    null,
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    initialValues?.image ?? null,
  );
  const [imageError, setImageError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const error = state.success ? undefined : state.error;
  const initialImage = initialValues?.image ?? null;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewUrlRef = useRef<string | null>(null);
  const uploadedImageRef = useRef<UploadedImage | null>(null);
  const uploadControllerRef = useRef<AbortController | null>(null);

  const setUploadedImageValue = useCallback(
    (value: UploadedImage | null) => {
      uploadedImageRef.current = value;
      setUploadedImage(value);
    },
    [],
  );

  const releasePreviewUrl = useCallback(() => {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current);
      previewUrlRef.current = null;
    }
  }, []);

  const clearFileInput = useCallback(() => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const restorePreview = useCallback(() => {
    releasePreviewUrl();
    setPreviewUrl(uploadedImageRef.current?.url ?? initialImage);
  }, [initialImage, releasePreviewUrl]);

  const cancelUpload = useCallback(() => {
    const controller = uploadControllerRef.current;
    uploadControllerRef.current = null;
    controller?.abort();
    setIsUploading(false);
    setUploadProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      uploadControllerRef.current?.abort();
      releasePreviewUrl();
    };
  }, [releasePreviewUrl]);

  const handleValueChange = (field: keyof JewelryFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleRemoveFile = useCallback(() => {
    // While a new upload is running, "Remove" only cancels it and keeps
    // the previously uploaded image (if any).
    if (uploadControllerRef.current) {
      cancelUpload();
      setSelectedFile(null);
      setImageError(null);
      restorePreview();
      clearFileInput();
      return;
    }

    const current = uploadedImageRef.current;
    setUploadedImageValue(null);

    if (current) {
      deleteOrphanImage(current.publicId);
    }

    setSelectedFile(null);
    setImageError(null);
    restorePreview();
    clearFileInput();
  }, [
    cancelUpload,
    clearFileInput,
    restorePreview,
    setUploadedImageValue,
  ]);

  const handleFileChange = useCallback(
    async (file: File | null): Promise<void> => {
      if (!file) {
        handleRemoveFile();
        return;
      }

      const validation = validateImageFile(file);

      if (!validation.success) {
        setImageError(validation.error);
        clearFileInput();
        return;
      }

      cancelUpload();

      const previous = uploadedImageRef.current;

      releasePreviewUrl();

      const objectUrl = URL.createObjectURL(file);
      previewUrlRef.current = objectUrl;
      setSelectedFile(file);
      setPreviewUrl(objectUrl);
      setImageError(null);
      setIsUploading(true);
      setUploadProgress(0);

      const controller = new AbortController();
      uploadControllerRef.current = controller;

      try {
        const signatureResult = await createUploadSignatureAction();

        if (controller.signal.aborted) {
          return;
        }

        if (!signatureResult.success) {
          setImageError(signatureResult.error);
          setSelectedFile(null);
          restorePreview();
          clearFileInput();
          return;
        }

        const uploaded = await uploadJewelryImage(file, signatureResult.data, {
          signal: controller.signal,
          onProgress: (percent) => {
            if (!controller.signal.aborted) {
              setUploadProgress(percent);
            }
          },
        });

        if (controller.signal.aborted) {
          deleteOrphanImage(uploaded.publicId);
          return;
        }

        setUploadedImageValue(uploaded);
        releasePreviewUrl();
        setPreviewUrl(uploaded.url);
        setUploadProgress(100);
        clearFileInput();

        // The previous upload is no longer referenced by the form, so it is
        // safe to remove. Never touch the image already stored in the database.
        if (previous) {
          deleteOrphanImage(previous.publicId);
        }
      } catch (uploadError) {
        if (isAbortError(uploadError) || controller.signal.aborted) {
          return;
        }

        setImageError(VALIDATION_ERRORS.uploadFailed);
        setSelectedFile(null);
        restorePreview();
        clearFileInput();
      } finally {
        if (uploadControllerRef.current === controller) {
          uploadControllerRef.current = null;
          setIsUploading(false);
          setUploadProgress(0);
        }
      }
    },
    [
      cancelUpload,
      clearFileInput,
      handleRemoveFile,
      releasePreviewUrl,
      restorePreview,
      setUploadedImageValue,
    ],
  );

  const formAction = useCallback(
    (formData: FormData) => baseFormAction(formData),
    [baseFormAction],
  );

  return {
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
  };
}
