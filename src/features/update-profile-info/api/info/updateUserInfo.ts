import type { Profile } from "@/entities/user/api/types";
import { doc, writeBatch } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

type Changes = { userId: string } & (
  | Omit<Profile, "avatarUrl">
  | Pick<Profile, "avatarUrl">
);

export default async function updateUserInfo({ userId, ...fields }: Changes) {
  const batch = writeBatch(db);

  batch.update(doc(db, "users", userId), fields);
  batch.update(doc(db, "profiles", userId), fields);
  await batch.commit();
}
