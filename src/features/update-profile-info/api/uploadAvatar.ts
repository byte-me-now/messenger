import { supabase } from "@/shared/config/supabase/config.ts";

export const uploadAvatar = async (file: File, userId: string) => {
  if (!file.type.startsWith("image/")) return;
  if (file.size > 2 * 1024 * 1024) return;

  const { data: files } = await supabase.storage.from("avatar").list(userId);

  if (files && files.length > 0) {
    const filesToRemove = files.map((f) => `${userId}/${f.name}`);

    await supabase.storage.from("avatar").remove(filesToRemove);
  }

  const fileExt = file.name.split(".").pop();
  const path = `${userId}/avatar.${fileExt}`;

  const { error } = await supabase.storage.from("avatar").upload(path, file, {
    upsert: true,
  });

  if (error) {
    console.error("Upload error", error);

    return null;
  }

  const { data: publicUrl } = supabase.storage
    .from("avatar")
    .getPublicUrl(path);

  return publicUrl.publicUrl;
};
