import updateUserInfo from "../info/updateUserInfo";
export const saveAvatarUrl = (avatarUrl: string, userId: string) =>
  updateUserInfo({ userId, avatarUrl });
