import { testAvatars } from "./avatars.mjs";
// Run against the local demo project only.
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  collection,
  getDoc,
  setDoc,
  getDocs,
  query,
  where,
  updateDoc,
  deleteDoc,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

const apps = [];
const denied = (promise) =>
  assert.rejects(promise, { code: "permission-denied" });
async function account(name) {
  const app = initializeApp(
    { projectId: "demo-messenger", apiKey: "demo-key" },
    name,
  );
  apps.push(app);
  const auth = getAuth(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, "127.0.0.1", 8085);
  const {
    user: { uid },
  } = await createUserWithEmailAndPassword(
    auth,
    crypto.randomUUID() + "@example.com",
    "test-12345",
  );
  const profile = { name, surname: "", bio: "" };
  await setDoc(doc(db, "users", uid), {
    ...profile,
    email: "private@example.com",
  });
  await denied(
    setDoc(doc(db, "profiles", uid), {
      ...profile,
      email: "private@example.com",
    }),
  );
  await setDoc(doc(db, "profiles", uid), profile);
  return { uid, db };
}

try {
  const [a, b, c] = await Promise.all(["Маша", "Антон", "Вера"].map(account));
  await testAvatars(a, b, denied);
  const details = { dateOfBirth: "2001-05-24", country: "ru" };
  await updateDoc(doc(a.db, "users", a.uid), details);
  for (const [key, value] of Object.entries(details)) {
    await denied(updateDoc(doc(a.db, "profiles", a.uid), { [key]: value }));
    assert.equal((await getDoc(doc(a.db, "users", a.uid))).get(key), value);
  }
  const members = [a.uid, b.uid].sort();
  const ref = ({ db }) => doc(db, "friendships", members.join(":"));
  const messages = (user) => collection(ref(user), "messages");
  const text = { text: "Привет!", sender: a.uid, sentAt: serverTimestamp() };
  const request = { members, sender: a.uid, status: "pending" };
  const accepted = { status: "accepted" };

  await denied(getDoc(doc(b.db, "users", a.uid)));
  await denied(updateDoc(doc(b.db, "profiles", a.uid), { name: "чужое имя" }));
  assert.equal(
    (await getDoc(doc(b.db, "profiles", a.uid))).data().name,
    "Маша",
  );
  await denied(setDoc(ref(a), { ...request, ...accepted }));
  await denied(setDoc(ref(c), request));
  await setDoc(ref(a), request);
  await denied(updateDoc(ref(a), accepted));
  await denied(addDoc(messages(a), text));
  await denied(getDoc(ref(c)));
  await denied(deleteDoc(ref(c)));
  assert.equal(
    (
      await getDocs(
        query(
          collection(b.db, "friendships"),
          where("members", "array-contains", b.uid),
        ),
      )
    ).size,
    1,
  );
  await updateDoc(ref(b), accepted);
  await denied(addDoc(messages(b), text));
  await denied(addDoc(messages(a), { ...text, text: "   " }));
  await addDoc(messages(a), text);
  assert.equal((await getDocs(messages(b))).size, 1);
  await denied(getDocs(messages(c)));
  await addDoc(collection(a.db, "users", a.uid, "notes"), text);
  await denied(getDocs(collection(b.db, "users", a.uid, "notes")));
  await deleteDoc(ref(a));
  await denied(getDocs(messages(b)));
  await denied(addDoc(messages(a), text));
  await setDoc(ref(a), request);
  await deleteDoc(ref(b));
  console.log("OK: profiles, requests, messages, notes and removal");
} finally {
  await Promise.all(apps.map((app) => deleteApp(app)));
}
