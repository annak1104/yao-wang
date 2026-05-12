type PublicMetadata = {
  role?: unknown;
};

export function isAdminMetadata(metadata: PublicMetadata | null | undefined) {
  return metadata?.role === "admin";
}
