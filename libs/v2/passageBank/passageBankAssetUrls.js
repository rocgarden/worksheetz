// /libs/v2/passageBank/passageBankAssetUrls.js

const PASSAGE_BANK_ASSET_BUCKET = "passage-bank-assets";

export function getPassageBankAssetPublicUrl(storagePath) {
  if (
    typeof storagePath !== "string" ||
    !storagePath.trim()
  ) {
    return null;
  }

  const baseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_V2_URL;

  if (!baseUrl) {
    return null;
  }

  const normalizedBaseUrl =
    baseUrl.replace(/\/+$/, "");

  const normalizedStoragePath =
    storagePath
      .trim()
      .replace(/^\/+/, "");

  return (
    `${normalizedBaseUrl}` +
    `/storage/v1/object/public/` +
    `${PASSAGE_BANK_ASSET_BUCKET}/` +
    `${normalizedStoragePath}`
  );
}