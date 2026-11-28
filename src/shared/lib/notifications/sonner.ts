"use client";

import { toast } from "sonner";

import type { Notifier } from "./types";

export const notifier: Notifier = {
  success: (message) => {
    toast.success(message);
  },
  error: (message) => {
    toast.error(message);
  },
};
