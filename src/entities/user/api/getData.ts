import { doc, getDoc } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";

export const getData = async () => {
  const user = await getAuthSession();

  if (user) {
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      localStorage.setItem("data", JSON.stringify(docSnap.data()));
    }

    return { uid: user.uid };
  }

  return null;
};
