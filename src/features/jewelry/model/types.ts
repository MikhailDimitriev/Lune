import type { JewelryItem } from "~/entities/jewelry";
import type { ActionResult } from "~/shared/lib/types";

export type JewelryFormValues = {
  name: string;
  price: string;
  type: string;
};

export type JewelryFormInitialValues = Pick<
  JewelryItem,
  "name" | "price" | "type" | "image"
>;

export type JewelryFormResult = ActionResult & {
  data?: { jewelryId: number };
};

export type JewelryFormAction = (
  prevState: JewelryFormResult,
  formData: FormData,
) => Promise<JewelryFormResult>;

export type DeleteJewelryResult = ActionResult;

export type DeleteJewelryAction = (
  prevState: DeleteJewelryResult,
  formData: FormData,
) => Promise<DeleteJewelryResult>;

export type DeleteUploadedImageResult = ActionResult;

export type UploadSignature = {
  cloudName: string;
  apiKey: string;
  folder: string;
  publicId: string;
  timestamp: number;
  signature: string;
  allowedFormats: string;
};

export type CreateUploadSignatureResult =
  | { success: true; data: UploadSignature }
  | { success: false; error: string };
