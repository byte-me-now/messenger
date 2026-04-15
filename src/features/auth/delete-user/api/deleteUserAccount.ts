import {
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
  User,
} from "firebase/auth";

const deleteUserAccount = async (password: string, user: User) => {
  try {
    if (!user.email) {
      return { status: false, error: "У пользователя отсутствует почта" };
    }
    const credential = EmailAuthProvider.credential(user.email, password);

    await reauthenticateWithCredential(user, credential); // обновление сессии пользователя
    await deleteUser(user);

    return { status: true };
  } catch (err: any) {
    console.error("Delete Auth User Error:", err);

    return { status: false, error: err.code || err.message };
  }
};

export default deleteUserAccount;
