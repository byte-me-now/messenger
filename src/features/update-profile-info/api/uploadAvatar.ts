import { supabase } from "@/shared/config/supabase/config.ts";

export const uploadAvatar = async (file: File, userId: string) => {
  if (!file.type.startsWith("image/")) return;
  if (file.size > 2 * 1024 * 1024) return;

  const path = `${userId}/avatar.png`;

  const { error } = await supabase.storage.from("avatar").upload(path, file, {
    upsert: true,
  });

  if (error) {
    console.error(error);

    return null;
  }

  const { data: publicUrl } = supabase.storage
    .from("avatar")
    .getPublicUrl(path);

  return publicUrl.publicUrl;
};
