import { collection, doc, writeBatch, deleteField } from "firebase/firestore";
import { avatarCompress } from "./avatarCompress";
import { db } from "@/shared/config/firebase/config";
import { cacheAvatar } from "@/entities/user/api/avatar";

export async function uploadAvatar(file: File | null, uid: string) {
  const ref = doc(db, "avatars", uid);
  const batch = writeBatch(db);
  const version = doc(collection(db, "avatars")).id;
  const image = file ? await avatarCompress(file) : null;

  if (image) batch.set(ref, { image, version });
  else batch.delete(ref);
  batch.update(doc(db, "profiles", uid), {
    avatarVersion: image ? version : deleteField(),
  });
  await batch.commit();
  cacheAvatar(uid, version, image);
}
