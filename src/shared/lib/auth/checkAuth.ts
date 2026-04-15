import { redirect } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { getAuthSession } from "@/shared/lib/auth";
import { db } from "@/shared/config/firebase/config.ts";

const checkAuth = async () => {
  const user = await getAuthSession();

  if (user) {
    const docSnap = await getDoc(doc(db, "users", user.uid));

    if (!docSnap.exists()) {
      return redirect("/login");
    }

    return redirect("/profile");
  }

  return redirect("/login");
};

export default checkAuth;
