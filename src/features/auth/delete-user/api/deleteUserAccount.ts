import {
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  User,
} from "firebase/auth";
import { deleteFirestoreInfo } from "@/features/auth/delete-user/api/index.ts";

const deleteUserAccount = async (password: string, user: User) => {
  try {
    if (!user.email) {
      return { status: false, error: "У пользователя отсутствует почта" };
    }
    const credential = EmailAuthProvider.credential(user.email, password);

    await reauthenticateWithCredential(user, credential); // обновление сессии пользователя
    await deleteFirestoreInfo(user.uid); // удаление данных из FireStore
    await deleteUser(user); // удаление аккаунта в Auth

    return { status: true };
  } catch (err: any) {
    console.error("Delete Auth User Error:", err);

    throw { message: err.code || err.message };
  }
};

export default deleteUserAccount;
