import { supabase } from "@/shared/config/supabase/config.ts";

export const removeAvatars = async (userId: string) => {
  const { data: files } = await supabase.storage.from("avatar").list(userId);

  if (files && files.length > 0) {
    const filesToRemove = files.map((f) => `${userId}/${f.name}`);

    await supabase.storage.from("avatar").remove(filesToRemove);
  }
};
