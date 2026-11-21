"use client";

import { useActionState, useState } from "react";

import { addJewelryAction, type AddJewelryResult } from "../api/addJewelry";

export function useJewelryForm() {
  const [state, formAction, isPending] = useActionState<
    AddJewelryResult,
    FormData
  >(addJewelryAction, { success: false, error: "" });

  const [selectedFileName, setSelectedFileName] = useState<string>("");

  return {
    formAction,
    selectedFileName,
    handleFileChange: setSelectedFileName,
    handleRemoveFile: () => setSelectedFileName(""),
    isPending,
    error: state.success ? undefined : state.error,
  };
}
