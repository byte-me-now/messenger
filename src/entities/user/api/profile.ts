import type { Profile, UserData } from "./types";
import { doc, getDoc, setDoc, writeBatch } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

const publicFields = (user: UserData): Profile => ({
  name: user.name?.trim().slice(0, 50) || "Пользователь",
  surname: user.surname?.slice(0, 50) || "",
  bio: user.bio?.slice(0, 240) || "",
});

export async function saveProfile(uid: string, data: UserData) {
  const batch = writeBatch(db);

  batch.set(doc(db, "users", uid), data);
  batch.set(doc(db, "profiles", uid), publicFields(data));
  await batch.commit();
}

export async function syncProfile(uid: string, user: UserData) {
  const ref = doc(db, "profiles", uid);
  const current = (await getDoc(ref)).data();
  const profile = publicFields(user);
  const avatarVersion = current?.avatarVersion as string | undefined;

  // Пересобираем старые карточки только из разрешённых публичных полей.
  if (
    !current ||
    Object.keys(current).some(
      (key) => !(key in profile) && key !== "avatarVersion",
    )
  ) {
    await setDoc(ref, avatarVersion ? { ...profile, avatarVersion } : profile);
  } else if (
    Object.entries(profile).some(([key, value]) => current[key] !== value)
  ) {
    await setDoc(ref, profile, { merge: true });
  }

  return avatarVersion;
}
