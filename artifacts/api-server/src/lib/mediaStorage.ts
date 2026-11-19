import { Storage } from "@google-cloud/storage";

// Replit's sidecar supplies credentials; never copy credentials into the app.
export const mediaStorage = new Storage({
  credentials: {
    audience: "replit",
    subject_token_type: "access_token",
    token_url: "http://127.0.0.1:1106/token",
    type: "external_account",
    credential_source: {
      url: "http://127.0.0.1:1106/credential",
      format: { type: "json", subject_token_field_name: "access_token" },
    },
    universe_domain: "googleapis.com",
  },
  projectId: "",
});

export function getStudioMediaFile(filename: string) {
  const bucket = process.env.DEFAULT_OBJECT_STORAGE_BUCKET_ID;
  if (!bucket) throw new Error("Studio media storage is not configured");
  return mediaStorage.bucket(bucket).file(`public/ouaf/${filename}`);
}
