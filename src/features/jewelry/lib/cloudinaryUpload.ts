import type { UploadSignature } from "../model/types";

export type CloudinaryUploadResult = {
  url: string;
  publicId: string;
};

type UploadJewelryImageOptions = {
  onProgress?: (percent: number) => void;
  signal?: AbortSignal;
};

const REQUEST_TIMEOUT_MS = 60_000;

function createAbortError(): Error {
  const error = new Error("Upload aborted");
  error.name = "AbortError";

  return error;
}

export function uploadJewelryImage(
  file: File,
  signature: UploadSignature,
  options: UploadJewelryImageOptions = {},
): Promise<CloudinaryUploadResult> {
  return new Promise((resolve, reject) => {
    if (options.signal?.aborted) {
      reject(createAbortError());
      return;
    }

    const xhr = new XMLHttpRequest();
    const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
      signature.cloudName,
    )}/image/upload`;

    xhr.open("POST", endpoint);
    xhr.timeout = REQUEST_TIMEOUT_MS;

    const handleAbort = () => xhr.abort();

    options.signal?.addEventListener("abort", handleAbort, { once: true });

    const cleanup = () => {
      options.signal?.removeEventListener("abort", handleAbort);
    };

    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || !options.onProgress) {
        return;
      }

      const percent = Math.min(
        100,
        Math.round((event.loaded / event.total) * 100),
      );

      options.onProgress(percent);
    };

    xhr.onload = () => {
      cleanup();

      if (xhr.status < 200 || xhr.status >= 300) {
        reject(new Error("Cloudinary upload failed"));
        return;
      }

      try {
        const body = JSON.parse(xhr.responseText) as {
          secure_url?: unknown;
          public_id?: unknown;
        };

        if (
          typeof body.secure_url !== "string" ||
          typeof body.public_id !== "string"
        ) {
          reject(new Error("Cloudinary upload returned an invalid response"));
          return;
        }

        resolve({ url: body.secure_url, publicId: body.public_id });
      } catch {
        reject(new Error("Cloudinary upload returned an invalid response"));
      }
    };

    xhr.onerror = () => {
      cleanup();
      reject(new Error("Cloudinary upload failed"));
    };

    xhr.ontimeout = () => {
      cleanup();
      reject(new Error("Cloudinary upload timed out"));
    };

    xhr.onabort = () => {
      cleanup();
      reject(createAbortError());
    };

    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", signature.apiKey);
    formData.append("timestamp", String(signature.timestamp));
    formData.append("folder", signature.folder);
    formData.append("public_id", signature.publicId);
    formData.append("allowed_formats", signature.allowedFormats);
    formData.append("signature", signature.signature);

    xhr.send(formData);
  });
}
