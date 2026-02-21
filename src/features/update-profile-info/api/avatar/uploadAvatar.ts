import { supabase } from "@/shared/config/supabase/config.ts";
import { removeAvatars } from "@/features/update-profile-info/api/avatar/removeAvatars.ts";
import { avatarCompress } from "@/features/update-profile-info/api/avatar/avatarCompress.ts";
import { formatAvatarName } from "@/features/update-profile-info/api/avatar/formatAvatarName.ts";

export const uploadAvatar = async (file: File, userId: string) => {
  if (!file.type.startsWith("image/")) return;

  await removeAvatars(userId);
  const compressedAvatar = await avatarCompress(file);
  const path = formatAvatarName(file.name, userId);

  console.log(2);
  await supabase.storage.from("avatar").upload(path, compressedAvatar, {
    upsert: true,
  });

  const { data: publicUrl } = supabase.storage
    .from("avatar")
    .getPublicUrl(path);

  return publicUrl.publicUrl;
};
