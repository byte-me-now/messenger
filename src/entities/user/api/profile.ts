import type { Profile, UserData } from "./types";
import { doc, getDoc, setDoc, writeBatch } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

const publicFields = (user: UserData, uid: string): Profile => ({
  name: user.name?.trim().slice(0, 50) || "Пользователь",
  surname: user.surname?.slice(0, 50) || "",
  avatarUrl:
    user.avatarUrl?.startsWith(
      "https://xhnzrzkpvmzmmlpxwxlb.supabase.co/storage/v1/object/public/avatar/" +
        uid +
        "/",
    ) && user.avatarUrl.length <= 1024
      ? user.avatarUrl
      : "",
  bio: user.bio?.slice(0, 240) || "",
});

export async function saveProfile(uid: string, data: UserData) {
  const batch = writeBatch(db);

  batch.set(doc(db, "users", uid), data);
  batch.set(doc(db, "profiles", uid), publicFields(data, uid));
  await batch.commit();
}

// Старые учётные записи содержат только закрытый документ users.
export async function syncProfile(uid: string, user: UserData) {
  const ref = doc(db, "profiles", uid);
  const current = (await getDoc(ref)).data();
  const profile = publicFields(user, uid);

  if (
    Object.entries(profile).some(([key, value]) => current?.[key] !== value)
  ) {
    await setDoc(ref, profile);
  }
}
