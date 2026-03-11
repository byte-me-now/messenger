import { useRevalidator } from "react-router-dom";
import React from "react";
import { useThemeContext } from "@/pages/profile/model/user-context.ts";
import { OVERLAYS } from "@/pages/profile/model/consts.ts";
import { uploadAvatar } from "@/features/update-profile-info/api/avatar/uploadAvatar.ts";
import { getAuthSession } from "@/shared/lib/auth/getSession.ts";
import { saveAvatarUrl } from "@/features/update-profile-info/api/avatar/saveAvatarUrl.ts";
import UploadAvatar from "@/features/update-profile-info/ui/UploadAvatar.tsx";
import { FormUpdateInfo } from "@/features/update-profile-info/ui/FormUpdateInfo.tsx";

interface ProfileOverlayProps {
  onClose: () => void;
  srcAvatar: string;
  name: string;
  surname: string;
}

const EditProfileOverlay = ({
  onClose,
  srcAvatar,
  name,
  surname,
}: ProfileOverlayProps) => {
  const { activeOverlay } = useThemeContext();
  const { revalidate } = useRevalidator();

  const isOpen = activeOverlay === OVERLAYS.PROFILE;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;

    const file = e.target.files[0];
    const user = await getAuthSession();

    if (user?.uid) {
      const url = await uploadAvatar(file, user.uid);

      if (url) {
        const response = await saveAvatarUrl(url, user.uid);

        if (response) {
          onClose();
          revalidate();
        }
      }
    }
  };

  return (
    <div
      className={`
        fixed top-0 right-0 w-full h-full bg-gray-600 z-50
        transition-transform duration-300 mt-5 pt-8 px-2
        ${isOpen ? "translate-x-0" : "translate-x-full"}
      `}
    >
      <UploadAvatar handleFileChange={handleFileChange} srcAvatar={srcAvatar} />

      <FormUpdateInfo name={name} surname={surname} onClose={onClose} />
    </div>
  );
};

export default EditProfileOverlay;
