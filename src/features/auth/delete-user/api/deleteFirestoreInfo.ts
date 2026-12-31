import { doc, writeBatch } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

export default async function deleteFirestoreInfo(uid: string) {
  const batch = writeBatch(db);

  batch.delete(doc(db, "avatars", uid));
  batch.delete(doc(db, "profiles", uid));
  batch.delete(doc(db, "users", uid));
  await batch.commit();
}
