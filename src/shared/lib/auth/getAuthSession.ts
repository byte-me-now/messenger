import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/shared/config/firebase/config";

const getAuthSession = (): Promise<User | null> => {
  return new Promise((resolve) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      resolve(user);
    });
  });
};

export default getAuthSession;
