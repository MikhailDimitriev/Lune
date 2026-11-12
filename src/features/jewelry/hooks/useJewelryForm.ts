"use client";

import { useActionState, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { addJewelryAction, type AddJewelryResult } from "~/features/jewelry";

interface UseJewelryFormOptions {
  initialName?: string;
  initialPrice?: string;
  initialType?: string;
  onSuccess?: () => void;
}

export function useJewelryForm({
  initialName = "",
  initialPrice = "",
  initialType = "",
  onSuccess,
}: UseJewelryFormOptions = {}) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState<AddJewelryResult, FormData>(
    addJewelryAction,
    { success: false, error: "" },
  );
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [name, setName] = useState<string>(initialName);
  const [price, setPrice] = useState<string>(initialPrice);
  const [type, setType] = useState<string>(initialType);

  useEffect(() => {
    if (state?.success) {
      onSuccess?.();
      router.push("/admin/add-jewelry");
    }
  }, [state?.success, router, onSuccess]);

  useEffect(() => {
    const error = (state as AddJewelryResult & { error?: string }).error;
    if (error) {
      setName("");
      setPrice("");
      setType("");
      setSelectedFileName("");
    }
  }, [state]);

  const handleFileChange = (fileName: string) => {
    setSelectedFileName(fileName);
  };

  const handleRemoveFile = () => {
    setSelectedFileName("");
  };

  return {
    formAction,
    name,
    setName,
    price,
    setPrice,
    type,
    setType,
    selectedFileName,
    setSelectedFileName,
    handleFileChange,
    handleRemoveFile,
    isPending,
    error: state.success ? undefined : (state as AddJewelryResult & { error?: string }).error,
  };
}
