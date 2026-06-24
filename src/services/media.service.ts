import axios from "axios";
import { env } from "@/lib/config/env";

/**
 * Uploads to Cloudinary (a third-party CDN, NOT our backend), so this service
 * uses a plain axios call rather than `apiClient`.
 *
 * Uses an UNSIGNED upload preset, so no secret is exposed to the browser — only
 * the public cloud name and unsigned preset, both safe to ship client-side.
 */
const uploadUrl = (resource: "image" | "video") =>
  `https://api.cloudinary.com/v1_1/${env.cloudinary.cloudName}/${resource}/upload`;

async function upload(resource: "image" | "video", file: File | Blob, extraQuery = ""): Promise<string> {
  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", env.cloudinary.uploadPreset);

  const { data } = await axios.post<{ secure_url: string }>(
    `${uploadUrl(resource)}${extraQuery}`,
    form,
    { withCredentials: false },
  );
  return data.secure_url;
}

export const mediaService = {
  /** Upload a single image and resolve to its secure CDN URL. */
  uploadImage(file: File | Blob): Promise<string> {
    return upload("image", file, "?quality=auto:best");
  },

  /** Upload a single video and resolve to its secure CDN URL. */
  uploadVideo(file: File | Blob): Promise<string> {
    return upload("video", file);
  },
};
