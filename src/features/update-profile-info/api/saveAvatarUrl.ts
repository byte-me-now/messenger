import { doc, setDoc } from "firebase/firestore";
import { db } from "@/shared/config/firebase/config.ts";

export const saveAvatarUrl = async (url: string, userId: string) => {
  try {
    await setDoc(
      doc(db, "users", userId),
      {
        avatarUrl: url,
      },
      { merge: true },
    );

    return "Успешное сохранение аватарки!";
  } catch (e) {
    console.error(`Ошибка при записи: ${e}`);

    return null;
  }
};
