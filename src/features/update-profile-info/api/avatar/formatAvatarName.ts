export const formatAvatarName = (fileName: string, userId: string) => {
  const safeName = fileName.replace(/\.[^/.]+$/, "") + ".webp";
  const cleanName = safeName.replace(/[^a-zA-Z0-9.-]/g, "_");

  return `${userId}/${cleanName}`;
};
