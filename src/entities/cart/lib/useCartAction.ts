"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ActionResult } from "~/shared/lib/types";

type CartAction = (jewelryId: number) => Promise<ActionResult>;

export function useCartAction(action: CartAction) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const execute = async (jewelryId: number) => {
    setIsPending(true);
    try {
      const result = await action(jewelryId);
      if (!result.success) {
        console.error(result.error);
        return;
      }
      router.refresh();
    } catch (error) {
      console.error("Cart action failed", error);
    } finally {
      setIsPending(false);
    }
  };

  return { execute, isPending };
}
