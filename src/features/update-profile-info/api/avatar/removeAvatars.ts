import { supabase } from "@/shared/config/supabase/config";

export async function removeAvatars(uid: string, previous?: string) {
  const bucket = supabase.storage.from("avatar");

  if (previous) {
    const file = previous.split("/").pop();

    if (file && /^[a-zA-Z0-9_-]+\.webp$/.test(file))
      await bucket.remove([uid + "/" + file]);

    return;
  }
  const { data } = await bucket.list(uid);

  if (data?.length) await bucket.remove(data.map((f) => uid + "/" + f.name));
}
