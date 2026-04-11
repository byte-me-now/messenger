import {
  reauthenticateWithCredential,
  EmailAuthProvider,
  deleteUser,
} from "firebase/auth";
import { getAuthSession } from "@/shared/lib/auth";

export const deleteUserAccount = async (password: string) => {
  const user = await getAuthSession();

  if (user) {
    const email = user.email;

    if (email) {
      const credential = EmailAuthProvider.credential(email, password);

      reauthenticateWithCredential(user, credential)
        .then(() => {
          deleteUser(user)
            .then(() => {
              return { status: true };
            })
            .catch((err) => {
              return { status: false, error: err.code };
            });
        })
        .catch((err) => {
          return { status: false, error: err.code };
        });
    }
  }

  return { status: false, error: "Ошибка при получении пользователя. api.ts" };
};
