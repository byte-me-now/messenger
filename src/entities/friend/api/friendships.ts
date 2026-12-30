import {
  collection,
  doc,
  deleteDoc,
  query,
  where,
  updateDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";

export type Friendship = {
  sender: string;
  members: [string, string];
  status: "pending" | "accepted";
};

const links = collection(db, "friendships");
const pair = (a: string, b: string) => [a, b].sort();

export const pairId = (a: string, b: string) => pair(a, b).join(":");
export const myLinks = (uid: string) =>
  query(links, where("members", "array-contains", uid));

export const invite = (uid: string, id: string) =>
  setDoc(doc(links, pairId(uid, id)), {
    members: pair(uid, id),
    sender: uid,
    status: "pending",
  });
export const accept = (uid: string, id: string) =>
  updateDoc(doc(links, pairId(uid, id)), { status: "accepted" });
export const remove = (uid: string, id: string) =>
  deleteDoc(doc(links, pairId(uid, id)));
