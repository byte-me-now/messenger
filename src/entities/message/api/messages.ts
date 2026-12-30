import {
  addDoc,
  collection,
  limit,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";
import { pairId } from "@/entities/friend/api/friendships";

export interface Message {
  id: string;
  sender: string;
  text: string;
  sentAt: Timestamp;
}

function thread(uid: string, id: string) {
  return uid === id
    ? collection(db, "users", uid, "notes")
    : collection(db, "friendships", pairId(uid, id), "messages");
}

export const history = (uid: string, id: string, count: number) =>
  query(thread(uid, id), orderBy("sentAt", "desc"), limit(count));

export const send = (uid: string, id: string, text: string) =>
  addDoc(thread(uid, id), {
    sender: uid,
    text: text.trim(),
    sentAt: serverTimestamp(),
  });
