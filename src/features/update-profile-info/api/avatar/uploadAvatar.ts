import { avatarCompress } from "./avatarCompress";
import { formatAvatarName } from "./formatAvatarName";
import { supabase } from "@/shared/config/supabase/config";

export async function uploadAvatar(file: File, userId: string) {
  if (!file.type.startsWith("image/"))
    throw new Error("Файл не является изображением");
  const compressed = await avatarCompress(file);
  const path = formatAvatarName(crypto.randomUUID(), userId);
  const bucket = supabase.storage.from("avatar");
  const { error } = await bucket.upload(path, compressed, {
    contentType: "image/webp",
  });

  if (error) throw error;

  return bucket.getPublicUrl(path).data.publicUrl;
}
