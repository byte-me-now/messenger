import type { UserData } from "./types";
import { doc, getDoc } from "firebase/firestore";
import { redirect } from "react-router-dom";
import { saveProfile, syncProfile } from "./profile";
import { db } from "@/shared/config/firebase/config";
import { getAuthSession } from "@/shared/lib/auth";

export const getData = async () => {
  const user = await getAuthSession();

  if (!user) return redirect("/login");
  const registered = user.metadata.creationTime;
  const createdAt = registered ? new Date(registered).toISOString() : undefined;

  localStorage.removeItem("data");
  const snapshot = await getDoc(doc(db, "users", user.uid));
  const data = snapshot.data() as UserData | undefined;

  if (data) {
    const avatarVersion = await syncProfile(user.uid, data);

    return {
      ...data,
      created_at: createdAt ?? data.created_at,
      id: user.uid,
      avatarVersion,
    };
  }
  // Восстановление, если регистрация прервалась после создания учётной записи.
  const initial: UserData = {
    name: "Пользователь",
    surname: "",
    country: "",
    dateOfBirth: "",
    email: user.email || "",
    created_at: createdAt ?? "",
  };

  await saveProfile(user.uid, initial);

  return { ...initial, id: user.uid };
};
