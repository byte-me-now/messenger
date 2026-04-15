import { supabase } from "@/shared/config/supabase/config.ts";

const deleteSupabaseAvatar = async (uid: string) => {
  try {
    const { data: files } = await supabase.storage.from("avatar").list(uid);

    if (files && files.length > 0) {
      await supabase.storage.from("avatar").remove([`${uid}/avatar.webp`]);

      return { status: true };
    }

    return { status: true, message: "Нет аватарки" };
  } catch (err: any) {
    console.error("Delete Supabase Avatar Error:", err);

    return { status: false, error: err.code || err.message };
  }
};

export default deleteSupabaseAvatar;
