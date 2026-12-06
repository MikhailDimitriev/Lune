"use client";

import { buildCloudinaryImageUrl } from "./cloudinaryImageUrl";

type CloudinaryLoaderProps = {
  src: string;
  width: number;
};

export default function cloudinaryLoader({
  src,
  width,
}: CloudinaryLoaderProps): string {
  return buildCloudinaryImageUrl(src, width);
}
