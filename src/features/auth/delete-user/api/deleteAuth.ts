import {
  deleteUserAccount,
  deleteFirestoreInfo,
  deleteSupabaseAvatar,
} from "@/features/auth/delete-user/api";
import { getAuthSession } from "@/shared/lib/auth";

const deleteAuth = async (password: string) => {
  try {
    const user = await getAuthSession();

    if (!user || !user.email) {
      return { status: false, error: "Пользователь не найден" };
    }

    await deleteUserAccount(password, user);
    await deleteFirestoreInfo(user.uid);
    await deleteSupabaseAvatar(user.uid);

    return { status: true };
  } catch (err: any) {
    console.error("Delete account error:", err);

    return { status: false, error: err.code || err.message };
  }
};

export default deleteAuth;
