import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  deleteUser,
} from "firebase/auth";
import { getAuthSession } from "@/shared/lib/auth";

export const deleteUserAccount = async (password: string) => {
  const user = await getAuthSession();

  if (user) {
    try {
      const email = user.email;

      if (email) {
        const credential = EmailAuthProvider.credential(email, password);

        await reauthenticateWithCredential(user, credential);
        await deleteUser(user);
        console.log("Аккаунт успешно удален братааан !");

        return true;
      }
    } catch (e) {
      console.error(e);

      return false;
    }
  }

  console.error("Ошибка при получения пользователя");
};
