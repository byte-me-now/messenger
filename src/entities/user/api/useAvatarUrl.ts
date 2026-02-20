import type { UserData } from "@/entities/user/api/types.ts";
import { doc, getDoc } from "firebase/firestore";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";
import { db } from "@/shared/config/firebase/config.ts";

export const useAvatarUrl = async () => {
  const user = await getAuthSession();

  if (user?.uid) {
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data() as UserData;

      return data.avatarUrl;
    }
  }

  return null;
};
