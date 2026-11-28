"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { notifier as defaultNotifier } from "~/shared/lib/notifications/sonner";
import type { Notifier } from "~/shared/lib/notifications/types";
import type { ActionResult } from "~/shared/lib/types";

type CartAction = (jewelryId: number) => Promise<ActionResult>;

interface UseCartActionOptions {
  successMessage?: string;
  notifier?: Notifier;
}

export function useCartAction(
  action: CartAction,
  {
    successMessage,
    notifier = defaultNotifier,
  }: UseCartActionOptions = {},
) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const execute = async (jewelryId: number) => {
    setIsPending(true);
    try {
      const result = await action(jewelryId);
      if (!result.success) {
        notifier.error(result.error);
        return;
      }

      notifier.success(successMessage ?? "Done");
      router.refresh();
    } catch {
      notifier.error("Something went wrong");
    } finally {
      setIsPending(false);
    }
  };

  return { execute, isPending };
}
