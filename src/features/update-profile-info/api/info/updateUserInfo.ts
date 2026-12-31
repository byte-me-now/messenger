import type { UserData, Profile } from "@/entities/user/api/types";
import { doc, writeBatch } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

type Changes = { userId: string } & Profile &
  Pick<UserData, "dateOfBirth" | "country">;

export default async function updateUserInfo({
  userId,
  name,
  surname,
  bio,
  dateOfBirth,
  country,
}: Changes) {
  const batch = writeBatch(db);
  const card = { name, surname, bio };

  batch.update(doc(db, "users", userId), { ...card, dateOfBirth, country });
  batch.update(doc(db, "profiles", userId), card);
  await batch.commit();
}
