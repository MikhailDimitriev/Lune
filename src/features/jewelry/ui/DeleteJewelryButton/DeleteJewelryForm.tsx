"use client";

import { useActionState } from "react";

import { FormError } from "../FormError";
import type { DeleteJewelryAction } from "../../model/types";

interface DeleteJewelryFormProps {
  action: DeleteJewelryAction;
  name: string;
}

const INITIAL_STATE = { success: true } as const;

export function DeleteJewelryForm({
  action,
  name,
}: DeleteJewelryFormProps) {
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);
  const error = state.success ? undefined : state.error;

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
      className="mt-6 space-y-2 border-t border-white/10 pt-6"
    >
      <FormError error={error} />
      <button
        type="submit"
        disabled={isPending}
        className="w-full px-4 py-3 rounded font-medium border border-red-500/40 bg-red-500/10 text-red-300 transition hover:bg-red-500/20 disabled:opacity-50 disabled:pointer-events-none"
      >
        {isPending ? "Deleting..." : "Delete Jewelry"}
      </button>
    </form>
  );
}
