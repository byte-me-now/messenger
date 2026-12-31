import assert from "node:assert/strict";
import {
  doc,
  getDoc,
  getDocs,
  collection,
  setDoc,
  deleteDoc,
  deleteField,
  writeBatch,
} from "firebase/firestore";

export async function testAvatars({ uid, db }, other, denied) {
  const avatar = doc(db, "avatars", uid);
  const profile = doc(db, "profiles", uid);
  const peer = doc(other.db, "avatars", uid);

  function save(image) {
    const version = doc(collection(db, "avatars")).id;
    const batch = writeBatch(db);
    batch.update(profile, { avatarVersion: version });
    batch.set(avatar, { version, image });
    return batch.commit();
  }

  const webp = "data:image/webp;base64," + "A".repeat(64000);
  const jpeg = "data:image/jpeg;base64,/9j/AAAA";
  await save(webp);
  assert.equal((await getDoc(peer)).data().image, webp);
  await denied(getDocs(collection(other.db, "avatars")));
  await denied(setDoc(peer, (await getDoc(avatar)).data()));
  await denied(deleteDoc(peer));
  await denied(save("https://example.com/photo"));
  await denied(save("data:image/svg+xml;base64,AAAA"));
  await denied(save(webp + "A".repeat(2048)));
  assert.equal((await getDoc(avatar)).data().image, webp);

  await save(jpeg);
  assert.equal((await getDoc(peer)).data().image, jpeg);
  const batch = writeBatch(db);
  batch.delete(avatar);
  batch.update(profile, { avatarVersion: deleteField() });
  await batch.commit();
  assert.equal((await getDoc(peer)).exists(), false);
  assert.equal((await getDoc(profile)).data().avatarVersion, undefined);
  console.log("OK: avatar upload, access, size, replacement and deletion");
}
